const express = require('express');
const Assessment = require('../models/Assessment');
const DailyRevision = require('../models/DailyRevision');
const Enrollment = require('../models/Enrollment');
const User = require('../models/User');
const { getMixedQuiz } = require('../services/quizService');
const { generateQuizForSkills } = require('../services/geminiService');
const { predictSkillLevels, localFallbackTier, getMLInsights, localSkillGaps, localSuggestedTechnologies, localRankSkills } = require('../services/mlClient');
const { requireAuth, allowRoles } = require('../lib/auth');
const { parseResume } = require('../services/resumeParser');
const multer = require('multer');

const router = express.Router();
const normalizeSkill = (skill) => String(skill || '').trim().toLowerCase();

// Multer: memory storage, 5 MB limit, PDF/DOCX only
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter(_req, file, cb) {
    const allowed = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/msword',
    ];
    if (allowed.includes(file.mimetype)) cb(null, true);
    else cb(new Error('Only PDF and DOCX files are accepted.'));
  },
});

function getTodayString() {
  return new Date().toISOString().slice(0, 10);
}

// Aliases that the resume parser produces which don't literally match ALL_SKILLS tokens.
// Keys are lowercase; values are the canonical ALL_SKILLS token.
const SKILL_ALIASES = {
  'node.js':      'nodejs',
  'node js':      'nodejs',
  'node':         'nodejs',
  'react.js':     'react',
  'reactjs':      'react',
  'react native': 'react',
  'javascript':   'javascript',
  'js':           'javascript',
  'typescript':   'javascript',   // no ts slot — nearest match
  'html5':        'html',
  'css3':         'css',
  'mongo':        'mongodb',
  'mongo db':     'mongodb',
  'mysql':        'sql',
  'postgresql':   'sql',
  'postgres':     'sql',
  'pl/sql':       'sql',
  'data structures': 'dsa',
  'data structures and algorithms': 'dsa',
  'data structures & algorithms': 'dsa',
  'aws':          'cloud',
  'azure':        'cloud',
  'gcp':          'cloud',
  'cloud computing': 'cloud',
  'operating systems': 'os',
  'operating system': 'os',
  'database management': 'dbms',
  'database management system': 'dbms',
  'dbms':         'dbms',
  'git/github':   'git',
  'github':       'git',
};

const ALL_ASSESSMENT_SKILLS = new Set([
  'html','css','javascript','react','nodejs','python','mongodb',
  'sql','git','dsa','java','cloud','os','dbms',
]);

/**
 * Maps a raw skill string from the resume parser to the canonical ALL_SKILLS
 * token used by the assessment system, or returns null if no match exists.
 */
function mapToAssessmentSkill(raw) {
  const lower = String(raw || '').trim().toLowerCase();
  if (!lower) return null;
  // Direct match (after lowercasing)
  if (ALL_ASSESSMENT_SKILLS.has(lower)) return lower;
  // Alias match
  if (SKILL_ALIASES[lower]) return SKILL_ALIASES[lower];
  // Partial / substring match for multi-word entries, whole-word only
  // e.g. "Core Java" -> "java", "Advanced Python" -> "python"
  // Uses word-boundary check to avoid "Photoshop" matching "os"
  for (const token of ALL_ASSESSMENT_SKILLS) {
    const re = new RegExp('(?<![a-z])' + token + '(?![a-z])', 'i');
    if (re.test(lower)) return token;
  }
  return null;
}

// POST /api/assessments/parse-resume
router.post('/parse-resume', requireAuth, allowRoles('student'), upload.single('resume'), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Please upload a PDF or DOCX resume file.' });
    const parsed = await parseResume(req.file.buffer, req.file.mimetype);
    // Collect every skill string the parser found — from both flat skills and
    // all items inside skill categories (e.g. "Programming: Java, Python").
    const rawSkills = [
      ...(parsed.skills || []),
      ...(parsed.skillCategories || []).flatMap((c) => c.items || []),
    ];
    // Map each raw skill to its canonical ALL_SKILLS token, then de-duplicate.
    const mapped = [...new Set(rawSkills.map(mapToAssessmentSkill).filter(Boolean))];
    return res.json({ skills: mapped });
  } catch (error) {
    next(error);
  }
});

router.post('/start', requireAuth, allowRoles('student'), async (req, res, next) => {
  try {
    const skills = [...new Set((req.body.skills || []).map(normalizeSkill).filter(Boolean))].slice(0, 7);
    if (!skills.length) return res.status(400).json({ error: 'Select at least one skill to begin the assessment.' });
    const questions = skills.flatMap((skill) => getMixedQuiz(skill).map((question) => ({ skill, prompt: question.question, options: question.options, answer: question.answer })));
    if (!questions.length) return res.status(400).json({ error: 'Questions are not available for the selected skills.' });
    const assessment = await Assessment.create({ student: req.auth.sub, questions, expiresAt: new Date(Date.now() + 30 * 60 * 1000) });
    return res.status(201).json({ assessmentId: assessment.id, expiresAt: assessment.expiresAt, questions: assessment.questions.map((question, index) => ({ id: index, skill: question.skill, prompt: question.prompt, options: question.options })) });
  } catch (error) { next(error); }
});

router.post('/:id/submit', requireAuth, allowRoles('student'), async (req, res, next) => {
  try {
    const assessment = await Assessment.findOne({ _id: req.params.id, student: req.auth.sub });
    if (!assessment) return res.status(404).json({ error: 'Assessment not found.' });
    if (assessment.status === 'completed') return res.status(409).json({ error: 'This assessment has already been submitted.' });
    if (assessment.expiresAt < new Date()) return res.status(410).json({ error: 'This assessment has expired. Please start again.' });

    const answers = Array.isArray(req.body.answers) ? req.body.answers : [];
    const answerById = new Map(answers.map((answer) => [Number(answer.id), answer.value]));
    if (assessment.questions.some((_question, index) => !answerById.has(index))) return res.status(400).json({ error: 'Answer every question before submitting.' });

    const buckets = new Map();
    assessment.questions.forEach((question, index) => {
      const current = buckets.get(question.skill) || { skill: question.skill, score: 0, total: 0 };
      current.total += 1;
      if (answerById.get(index) === question.answer) current.score += 1;
      buckets.set(question.skill, current);
    });

    const rawResults = [...buckets.values()].map((item) => {
      const percentage = Math.round((item.score / item.total) * 100);
      return { ...item, percentage };
    });

    // ML Microservice evaluation with Node resiliency
    const scoreMap = {};
    rawResults.forEach((item) => { scoreMap[item.skill] = item.percentage / 100.0; });
    const mlPredictedLevels = await predictSkillLevels(scoreMap);

    const results = rawResults.map((item) => {
      const rawLevel = mlPredictedLevels[item.skill] || localFallbackTier(item.percentage);
      // Coerce to canonical 3-tier value — guards against any unexpected ML output
      const validLevels = ['beginner', 'intermediate', 'legend'];
      const level = validLevels.includes(rawLevel) ? rawLevel : localFallbackTier(item.percentage);
      return { ...item, level };
    });

    assessment.results = results;
    assessment.status = 'completed';
    assessment.completedAt = new Date();
    await assessment.save();

    const user = await User.findById(req.auth.sub);
    for (const result of results) {
      const existing = user.skillProfile.find((skill) => skill.skill === result.skill);
      if (existing) Object.assign(existing, { level: result.level, score: result.percentage, assessedAt: new Date() });
      else user.skillProfile.push({ skill: result.skill, level: result.level, score: result.percentage });
    }

    user.skills = [...new Set([...user.skills.map(normalizeSkill), ...results.map((result) => result.skill)])];
    user.isAssessed = true;
    user.credits.push({ sourceType: 'assessment', sourceId: assessment._id, title: 'Skill assessment', credits: 1, grade: 'Completed' });
    await user.save();

    return res.json({ results, creditAwarded: 1, user: { isAssessed: user.isAssessed, skillProfile: user.skillProfile } });
  } catch (error) { next(error); }
});

router.get('/history/me', requireAuth, allowRoles('student'), async (req, res, next) => {
  try {
    const assessments = await Assessment.find({ student: req.auth.sub, status: 'completed' }).select('results completedAt').sort({ completedAt: -1 }).limit(12);
    return res.json({ assessments });
  } catch (error) { next(error); }
});

// GET /api/assessments/daily-revision
router.get('/daily-revision', requireAuth, allowRoles('student'), async (req, res, next) => {
  try {
    const today = getTodayString();
    let revision = await DailyRevision.findOne({ student: req.auth.sub, date: today }).populate('courses', 'title code');

    if (revision) {
      return res.json({
        dailyRevision: {
          id: revision._id,
          date: revision.date,
          completed: revision.completed,
          score: revision.score,
          percentage: revision.percentage,
          questions: revision.questions.map((q, idx) => ({ id: idx, skill: q.skill, prompt: q.prompt, options: q.options })),
        },
        completed: revision.completed
      });
    }

    // Generate fresh daily questions based on the user's assessed skills and proficiency levels
    const user = await User.findById(req.auth.sub);

    // Use skills from the user's skill profile (set by the most recent assessment).
    // Fall back to a default set only if no assessment has been completed yet.
    let assessedSkills = (user.skillProfile || [])
      .filter(sp => sp.skill && sp.level)
      .map(sp => ({ skill: normalizeSkill(sp.skill), level: sp.level }));

    if (!assessedSkills.length) {
      assessedSkills = ['javascript', 'react', 'python', 'html', 'css']
        .map(s => ({ skill: s, level: 'beginner' }));
    }

    // Build 5 questions distributed across assessed skills.
    // Pick questions matching each skill's assessed proficiency level.
    let questions = [];
    const skillCount = assessedSkills.length;

    for (let i = 0; i < assessedSkills.length && questions.length < 5; i++) {
      const { skill, level } = assessedSkills[i];
      const local = getMixedQuiz(skill); // already returns 1 per level tier (3 total)
      if (local.length > 0) {
        // Pick one question; rotate through pool to spread coverage
        const pick = local[i % local.length];
        questions.push({ skill, prompt: pick.question, options: pick.options, answer: pick.answer });
      }
    }

    // If we still need more questions to reach 5, cycle through assessed skills again
    let cycle = 0;
    while (questions.length < 5 && assessedSkills.length > 0) {
      const { skill } = assessedSkills[cycle % skillCount];
      const local = getMixedQuiz(skill);
      if (local.length > 0) {
        const pick = local[Math.floor(Math.random() * local.length)];
        // avoid exact duplicate prompts
        if (!questions.find(q => q.prompt === pick.question)) {
          questions.push({ skill, prompt: pick.question, options: pick.options, answer: pick.answer });
        }
      }
      cycle++;
      if (cycle > skillCount * 10) break; // safety exit
    }

    questions = questions.slice(0, 5);

    // Collect course IDs for enrolled courses (kept for DailyRevision schema compatibility)
    const enrollments = await Enrollment.find({ student: req.auth.sub, status: 'enrolled' }).select('course');
    const activeCourseIds = enrollments.map(e => e.course).filter(Boolean);

    try {
      revision = await DailyRevision.create({
        student: req.auth.sub,
        date: today,
        courses: activeCourseIds,
        questions,
        completed: false
      });
    } catch (createErr) {
      if (createErr?.code === 11000) {
        revision = await DailyRevision.findOne({ student: req.auth.sub, date: today });
      } else {
        throw createErr;
      }
    }

    return res.json({
      dailyRevision: {
        id: revision._id,
        date: revision.date,
        completed: false,
        score: 0,
        percentage: 0,
        questions: revision.questions.map((q, idx) => ({ id: idx, skill: q.skill, prompt: q.prompt, options: q.options })),
      },
      completed: false
    });
  } catch (error) { next(error); }
});

// POST /api/assessments/daily-revision/submit
router.post('/daily-revision/submit', requireAuth, allowRoles('student'), async (req, res, next) => {
  try {
    const today = getTodayString();
    const revision = await DailyRevision.findOne({ student: req.auth.sub, date: today });
    if (!revision) return res.status(404).json({ error: 'Daily revision test for today was not found.' });
    if (revision.completed) return res.status(409).json({ error: 'You have already completed today\'s revision test.' });

    const answers = Array.isArray(req.body.answers) ? req.body.answers : [];
    const answerMap = new Map(answers.map(a => [Number(a.id), a.value]));

    let correctCount = 0;
    revision.questions.forEach((q, idx) => {
      if (answerMap.get(idx) === q.answer) correctCount += 1;
    });

    const percentage = Math.round((correctCount / Math.max(revision.questions.length, 1)) * 100);
    revision.score = correctCount;
    revision.percentage = percentage;
    revision.completed = true;
    revision.completedAt = new Date();

    let creditAwarded = 0;
    if (!revision.creditAwarded) {
      const user = await User.findById(req.auth.sub);
      user.credits.push({
        sourceType: 'daily_revision',
        sourceId: revision._id,
        title: `Daily Revision (${today})`,
        credits: 0.1,
        grade: 'Completed'
      });
      await user.save();
      revision.creditAwarded = true;
      creditAwarded = 0.1;
    }

    await revision.save();

    return res.json({
      message: 'Daily revision completed successfully!',
      score: correctCount,
      total: revision.questions.length,
      percentage,
      creditAwarded,
      completedAt: revision.completedAt
    });
  } catch (error) { next(error); }
});

// GET /api/assessments/analytics/me
router.get('/analytics/me', requireAuth, allowRoles('student'), async (req, res, next) => {
  try {
    const studentId = req.auth.sub;
    const [user, assessments, revisions] = await Promise.all([
      User.findById(studentId),
      Assessment.find({ student: studentId, status: 'completed' }).sort({ completedAt: 1 }).limit(30),
      DailyRevision.find({ student: studentId, completed: true }).sort({ completedAt: 1 }).limit(30)
    ]);

    // Build Growth Velocity Timeline (last 14-30 days)
    const pointsMap = new Map();

    assessments.forEach(a => {
      if (!a.completedAt) return;
      const day = a.completedAt.toISOString().slice(0, 10);
      const avgScore = a.results.length ? Math.round(a.results.reduce((s, r) => s + r.percentage, 0) / a.results.length) : 0;
      pointsMap.set(day, { date: day, assessmentScore: avgScore, revisionScore: pointsMap.get(day)?.revisionScore || 0 });
    });

    revisions.forEach(r => {
      if (!r.completedAt && !r.date) return;
      const day = r.date || r.completedAt.toISOString().slice(0, 10);
      const current = pointsMap.get(day) || { date: day, assessmentScore: 0, revisionScore: 0 };
      current.revisionScore = r.percentage;
      pointsMap.set(day, current);
    });

    const timeline = Array.from(pointsMap.values()).sort((a, b) => a.date.localeCompare(b.date));

    // Skill Matrix — show ONLY the skills the student has actually selected
    // and been assessed on (across all completed assessments).
    // Source of truth: user.skillProfile, which is written on every assessment
    // submission and accumulates skills across reassessments.
    // We never pad with platform defaults — a student who selected 3 skills
    // sees exactly 3 entries, not 14.
    const userProfileMap = new Map((user.skillProfile || []).map(sp => [sp.skill.toLowerCase(), sp]));

    const skillMatrix = [...userProfileMap.values()].map(sp => ({
      skill:      sp.skill,
      level:      sp.level      || 'beginner',
      score:      sp.score      || 0,
      assessedAt: sp.assessedAt || null,
    })).sort((a, b) => {
      // Most recently assessed first
      if (a.assessedAt && b.assessedAt) return new Date(b.assessedAt) - new Date(a.assessedAt);
      if (a.assessedAt) return -1;
      if (b.assessedAt) return 1;
      return 0;
    });

    // Credit Breakdown by Source
    const creditBreakdown = {
      assessment: 0,
      course: 0,
      internship: 0,
      daily_revision: 0,
      total: 0
    };

    (user.credits || []).forEach(c => {
      const type = c.sourceType || 'assessment';
      if (creditBreakdown[type] !== undefined) {
        creditBreakdown[type] += c.credits;
      }
      creditBreakdown.total += c.credits;
    });

    return res.json({
      timeline,
      skillMatrix,
      creditBreakdown
    });
  } catch (error) { next(error); }
});


// ─── GET /api/assessments/ml-insights ────────────────────────────────────────
// Full ML insights endpoint: assembles all 5 report inputs from real DB data,
// calls the Flask /insights endpoint, and returns all 4 ML outputs including
// actual courses from the PRASHIKSHAN database.
//
// Inputs assembled here:
//   1. Quiz scores       — user.skillProfile[].score (from latest assessment)
//   2. Selected skills   — user.skills (all assessed skills)
//   3. Assessment history— Assessment.find for this student
//   4. Interests         — user.interests
//   5. Tech trend data   — derived from INDUSTRY_ROLES skill demand (server-side)
//
// Outputs returned:
//   predicted_levels        — { skill: tier }
//   skill_gaps              — [{ skill, current_level, gap_severity, reason }]
//   recommended_courses     — actual Course documents from DB, matched by ranked_skills
//   suggested_technologies  — [{ technology, rationale, learning_path, priority }]
//
// Falls back to rule-based computation when Flask is unavailable.

router.get('/ml-insights', requireAuth, allowRoles('student'), async (req, res, next) => {
  try {
    const Course = require('../models/Course');

    const [user, assessments] = await Promise.all([
      User.findById(req.auth.sub).lean(),
      Assessment.find({ student: req.auth.sub, status: 'completed' })
        .sort({ completedAt: -1 })
        .limit(10)
        .lean(),
    ]);

    if (!user) return res.status(404).json({ error: 'Student not found.' });

    // ── Input 1: Quiz scores from skillProfile ──────────────────────────
    const skillScores = {};
    for (const sp of (user.skillProfile || [])) {
      skillScores[sp.skill] = (sp.score || 0) / 100.0;
    }

    // ── Input 2: Selected skills ─────────────────────────────────────────
    const selectedSkills = user.skills || [];

    // ── Input 3: Assessment history ──────────────────────────────────────
    const assessmentHistory = [];
    for (const a of assessments) {
      for (const r of (a.results || [])) {
        assessmentHistory.push({
          skill:  r.skill,
          score:  r.percentage,
          level:  r.level,
        });
      }
    }

    // ── Input 4: Learning preferences / interests ─────────────────────────
    const interests = user.interests || [];

    // ── Input 5: Technology trend data from INDUSTRY_ROLES ───────────────
    // Build a simple relevance map: skills that appear in multiple industry
    // roles get a higher relevance score (0–1 range).
    const ROLE_SKILLS = {
      javascript: 0.95, typescript: 0.90, react:     0.90, nodejs:  0.85,
      python:     0.95, sql:        0.85, mongodb:   0.75, git:     0.80,
      cloud:      0.85, docker:     0.80, java:      0.75, dsa:     0.80,
      css:        0.70, html:       0.65, dbms:      0.70, os:      0.65,
      ml:         0.80, security:   0.75,
    };
    const techTrends = ROLE_SKILLS;

    // ── Call Flask ML service ─────────────────────────────────────────────
    const mlResult = await getMLInsights({
      skills:            skillScores,
      selectedSkills,
      assessmentHistory,
      interests,
      techTrends,
    });

    // ── Build output 3: Recommended Courses from DB ───────────────────────
    // Use ranked_skills from ML (or local fallback) to pick relevant courses.
    const predictedLevelsFallback = Object.fromEntries(
      Object.entries(skillScores).map(([s, v]) => [s, localFallbackTier(v)])
    );

    const localGaps = mlResult ? null : localSkillGaps(predictedLevelsFallback, interests, techTrends);
    const localTechs = mlResult ? null : localSuggestedTechnologies(predictedLevelsFallback, interests, localGaps || []);
    const localRanked = mlResult ? null : localRankSkills(predictedLevelsFallback, interests, localGaps || []);

    const rankedSkills = (mlResult && mlResult.ranked_skills_for_courses && mlResult.ranked_skills_for_courses.length)
      ? mlResult.ranked_skills_for_courses
      : (localRanked && localRanked.length ? localRanked : Object.keys(skillScores));

    const enrolledCourseIds = new Set(
      (await Enrollment.find({ student: req.auth.sub }).select('course').lean())
        .map((e) => String(e.course))
    );

    const allCourses = await Course.find({ published: true }).lean();
    const normalize  = (v) => String(v || '').trim().toLowerCase();

    // Score every course by how many of its skills appear in rankedSkills
    // (earlier in the list = higher priority = higher score)
    const courseScores = allCourses.map((c) => {
      const cs = (c.skills || []).map(normalize);
      let score = 0;
      cs.forEach((s) => {
        const rank = rankedSkills.indexOf(s);
        if (rank !== -1) score += (rankedSkills.length - rank);
      });
      return { course: c, score, enrolled: enrolledCourseIds.has(String(c._id)) };
    });

    const recommendedCourses = courseScores
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 6)
      .map((x) => ({
        _id:        x.course._id,
        code:       x.course.code,
        title:      x.course.title,
        level:      x.course.level,
        skills:     x.course.skills,
        credits:    x.course.credits,
        hours:      x.course.hours,
        enrolled:   x.enrolled,
        mlMatchTag: `Prioritised for your learning path`,
      }));

    // ── Assemble response ─────────────────────────────────────────────────
    const predictedLevels = mlResult
      ? mlResult.predicted_levels
      : predictedLevelsFallback;

    return res.json({
      mlServiceAvailable:     Boolean(mlResult),
      predicted_levels:       predictedLevels,
      skill_gaps:             mlResult ? mlResult.skill_gaps               : (localGaps || []),
      recommended_courses:    recommendedCourses,
      suggested_technologies: mlResult ? mlResult.suggested_technologies  : (localTechs || []),
      // Pass through ranked skills so the frontend can display them
      ranked_skills:          rankedSkills.slice(0, 8),
    });
  } catch (err) { next(err); }
});

module.exports = router;
