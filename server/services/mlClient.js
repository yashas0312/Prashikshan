'use strict';
const axios = require('axios');

const ML_SERVICE_URL  = process.env.ML_SERVICE_URL || 'http://localhost:8000/predict';
const ML_INSIGHTS_URL = ML_SERVICE_URL.replace(/\/predict$/, '/insights');
const TIMEOUT_MS      = 2000;

function localFallbackTier(score) {
  const percentage = score > 1.0 ? score : score * 100;
  if (percentage >= 80) return 'legend';
  if (percentage >= 50) return 'intermediate';
  return 'beginner';
}

/**
 * Evaluates skill scores via Python ML service with resilient timeout and local fallback.
 * @param {Object} skillScores - Map of skill names to scores (0.0–1.0 or 0–100)
 * @returns {Promise<Object>} Map of skill names to tier labels
 */
async function predictSkillLevels(skillScores = {}) {
  const normalizedScores = {};
  for (const [key, val] of Object.entries(skillScores)) {
    const rawVal = Number(val);
    const num = Number.isFinite(rawVal) ? rawVal : 0;
    normalizedScores[key.toLowerCase().trim()] = num > 1.0 ? num / 100.0 : num;
  }
  try {
    const response = await axios.post(
      ML_SERVICE_URL,
      { skills: normalizedScores },
      { timeout: TIMEOUT_MS, headers: { 'Content-Type': 'application/json' } }
    );
    if (response.data && response.data.levels) {
      const levels = {};
      for (const [skill, level] of Object.entries(response.data.levels)) {
        const normLevel = String(level).toLowerCase();
        levels[skill] = ['beginner', 'intermediate', 'legend'].includes(normLevel)
          ? normLevel
          : localFallbackTier(normalizedScores[skill] || 0);
      }
      return levels;
    }
  } catch (error) {
    console.warn(`[ML Client] Flask service unreachable (${error.message}). Using local fallback.`);
  }
  const fallbackLevels = {};
  for (const [skill, score] of Object.entries(normalizedScores)) {
    fallbackLevels[skill] = localFallbackTier(score);
  }
  return fallbackLevels;
}

/**
 * Calls /insights on the Flask ML service with all 5 report inputs.
 *
 * Returns the 4 ML outputs:
 *   predicted_levels          – { skill: tier }
 *   skill_gaps                – [{ skill, current_level, gap_severity, reason }]
 *   ranked_skills_for_courses – [skill, …] ordered by learning priority
 *   suggested_technologies    – [{ technology, rationale, learning_path, priority }]
 *
 * Returns null when the ML service is unavailable — caller must degrade gracefully.
 *
 * @param {object} opts
 *   skills            {object}   skill → score (input 1: quiz scores)
 *   selectedSkills    {string[]} (input 2: selected skills)
 *   assessmentHistory {object[]} { skill, score, level } (input 3: performance)
 *   interests         {string[]} (input 4: learning preferences)
 *   techTrends        {object}   skill → relevance 0–1 (input 5: trend data)
 */
async function getMLInsights({
  skills            = {},
  selectedSkills    = [],
  assessmentHistory = [],
  interests         = [],
  techTrends        = {},
} = {}) {
  const normalizedSkills = {};
  for (const [key, val] of Object.entries(skills)) {
    const num = Number(val);
    normalizedSkills[key.toLowerCase().trim()] =
      Number.isFinite(num) ? (num > 1.0 ? num / 100.0 : num) : 0;
  }

  const payload = {
    skills:             normalizedSkills,
    selected_skills:    selectedSkills.map((s) => String(s).toLowerCase().trim()),
    assessment_history: assessmentHistory,
    interests:          interests.map((s) => String(s).toLowerCase().trim()),
    tech_trends:        techTrends,
  };

  try {
    const response = await axios.post(ML_INSIGHTS_URL, payload, {
      timeout: TIMEOUT_MS * 3,   // 6 s — richer computation
      headers: { 'Content-Type': 'application/json' },
    });
    return response.data || null;
  } catch (error) {
    console.warn(`[ML Client] /insights unreachable (${error.message}). Returning null.`);
    return null;
  }
}

// Local fallback helpers mirroring the Flask /insights logic.
// Used when the Python ML service is unavailable so that all four report
// outputs remain functional.

const LEVEL_ORDER = { beginner: 0, intermediate: 1, legend: 2 };

// Platform skills assessable in Prashikshan — mirrors ml/app.py ALL_PLATFORM_SKILLS.
// Skill gaps are only reported for skills the platform can actually assess/recommend.
const PLATFORM_SKILLS = new Set([
  'html', 'css', 'javascript', 'react', 'nodejs', 'python',
  'mongodb', 'sql', 'git', 'dsa', 'java', 'cloud', 'os', 'dbms', 'ml',
]);

// Skill → next recommended skills (progression graph), mirrors ml/app.py
const SKILL_PROGRESSION = {
  html:       ['css',        'javascript'],
  css:        ['javascript', 'react'],
  javascript: ['react',      'nodejs'],
  react:      ['nodejs'],
  nodejs:     ['mongodb',    'sql',       'cloud'],
  python:     ['sql',        'cloud'],
  sql:        ['mongodb',    'dbms'],
  mongodb:    ['nodejs',      'cloud'],
  java:       ['sql',        'dsa'],
  dsa:        ['java',       'python',    'javascript'],
  git:        ['nodejs',     'cloud'],
  cloud:      ['nodejs',     'python',    'dsa'],
  os:         ['cloud',      'dsa'],
  dbms:       ['sql',        'mongodb'],
  ml:         ['python',     'cloud'],
};

/**
 * Output 2 fallback – Skill Gap Identification.
 * levels: { skill: tier }, interests: [skill], techTrends: { skill: relevance }
 */
function localSkillGaps(levels = {}, interests = [], techTrends = {}) {
  const normInterests = new Set(interests.map((i) => String(i).toLowerCase().trim()));
  const gaps = [];
  const allSkills = new Set([
    ...Object.keys(levels),
    ...normInterests,
    ...Object.keys(techTrends).map((t) => t.toLowerCase()),
  ]);
  for (const skill of allSkills) {
    if (!PLATFORM_SKILLS.has(skill)) continue;   // only platform-assessable skills
    const level = levels[skill];
    const lvlInt = level ? (LEVEL_ORDER[level] ?? -1) : -1;
    let severity = 0;
    const reasons = [];
    if (!level || level === 'beginner') { severity += 0.5; reasons.push('low proficiency'); }
    if (normInterests.has(skill) && lvlInt < 1) { severity += 0.3; reasons.push('matches your interests'); }
    if ((techTrends[skill] || 0) > 0.6 && lvlInt < 1) { severity += 0.2; reasons.push('in-demand technology'); }
    if (severity > 0) {
      gaps.push({
        skill,
        current_level: level || 'not_assessed',
        gap_severity: Math.min(severity, 1),
        reason: reasons.join('; '),
      });
    }
  }
  gaps.sort((a, b) => b.gap_severity - a.gap_severity);
  return gaps.slice(0, 8);
}

/**
 * Output 4 fallback – Suggested Technologies with learning paths.
 */
function localSuggestedTechnologies(levels = {}, interests = [], skillGaps = []) {
  const legendSkills = new Set(Object.keys(levels).filter((s) => levels[s] === 'legend'));
  const normInterests = new Set(interests.map((i) => String(i).toLowerCase().trim()));
  const suggestions = new Map();

  const buildPath = (target) => {
    const path = [];
    for (const [pre, nexts] of Object.entries(SKILL_PROGRESSION)) {
      if (nexts.includes(target) && (!levels[pre] || levels[pre] === 'beginner')) path.push(pre);
    }
    path.push(target);
    return path.slice(0, 4);
  };

  const addSuggestion = (tech, score, rationale) => {
    if (legendSkills.has(tech)) return;
    const existing = suggestions.get(tech);
    if (!existing || existing.score < score) {
      suggestions.set(tech, {
        score,
        technology:    tech,
        current_level: levels[tech] || 'not_assessed',
        rationale:     Array.from(new Set([...(existing ? existing.rationales : []), rationale])).join('; '),
        rationales:    Array.from(new Set([...(existing ? existing.rationales : []), rationale])),
        learning_path: buildPath(tech),
      });
    } else {
      existing.rationales = Array.from(new Set([...existing.rationales, rationale]));
      existing.rationale = existing.rationales.join('; ');
    }
  };

  for (const gap of skillGaps) {
    for (const tech of (SKILL_PROGRESSION[gap.skill] || [])) {
      let score = 0.5;
      if (normInterests.has(tech)) score += 0.3;
      addSuggestion(tech, score, `bridges gap in ${gap.skill}`);
    }
  }
  for (const interest of normInterests) {
    if (!PLATFORM_SKILLS.has(interest)) continue;    // only platform-assessable skills
    if (!suggestions.has(interest) && !legendSkills.has(interest)) {
      addSuggestion(interest, 0.4, 'matches your interests');
    }
  }

  return Array.from(suggestions.values())
    .sort((a, b) => b.score - a.score)
    .slice(0, 6)
    .map(({ score, rationales, ...rest }) => ({
      ...rest,
      priority: score >= 0.7 ? 'high' : score >= 0.5 ? 'medium' : 'low',
    }));
}

/**
 * Ranked skills used to select courses (output 3 support), local fallback.
 */
function localRankSkills(levels = {}, interests = [], skillGaps = []) {
  const normInterests = new Set(interests.map((i) => String(i).toLowerCase().trim()));
  const gapSkills = new Set(skillGaps.map((g) => g.skill));
  const scored = {};
  for (const [skill, level] of Object.entries(levels)) {
    let s = 0;
    if (level === 'beginner') s += 0.5;
    else if (level === 'intermediate') s += 0.3;
    if (normInterests.has(skill)) s += 0.3;
    if (gapSkills.has(skill)) s += 0.2;
    if (s > 0) scored[skill] = s;
  }
  return Object.keys(scored).sort((a, b) => scored[b] - scored[a]);
}

module.exports = { predictSkillLevels, localFallbackTier, getMLInsights, localSkillGaps, localSuggestedTechnologies, localRankSkills };
