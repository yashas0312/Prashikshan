'use strict';
/**
 * reportRoutes.js
 * ─────────────────────────────────────────────────────────────────────────────
 * GET  /api/report/me          → stream a personalized progress-report PDF
 *
 * Generates the PDF on-the-fly using pdfkit (already a project dependency).
 * No file is written to disk — the PDF is piped directly to the response so
 * the student can download it immediately.
 *
 * Data sources (all real, never hardcoded):
 *   User              — name, email, branch, college, cgpa, yearOfStudy
 *   Enrollment        — completed + ongoing courses (populated with Course)
 *   Assessment        — all completed assessments (results[])
 *   Application       — only accepted/selected internships (populated with Internship)
 *   Certificate       — all VALID certificates (populated with Course)
 */

const express     = require('express');
const PDFDoc      = require('pdfkit');
const User        = require('../models/User');
const Enrollment  = require('../models/Enrollment');
const Assessment  = require('../models/Assessment');
const Application = require('../models/Application');
const Certificate = require('../models/Certificate');
const { requireAuth, allowRoles } = require('../lib/auth');

const router = express.Router();

// ─── Colour palette (matches existing project branding) ──────────────────────
const C = {
  emerald:     '#1c563e',
  emeraldDark: '#153f2e',
  gold:        '#b8922a',
  goldLight:   '#f5e9c0',
  mint:        '#d8f0e4',
  offWhite:    '#f8faf6',
  textDark:    '#172119',
  textMid:     '#3a5443',
  textLight:   '#6b7a6e',
  border:      '#d5ded3',
  rowAlt:      '#f4f8f0',
  white:       '#ffffff',
};

// ─── PDF helpers ──────────────────────────────────────────────────────────────

function fmtDate(d) {
  if (!d) return 'N/A';
  return new Date(d).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric',
  });
}

function cap(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Draws a full-width horizontal rule at the current doc.y position.
 */
function rule(doc, indent = 0) {
  const L = 50 + indent;
  const R = doc.page.width - 50;
  doc.moveTo(L, doc.y).lineTo(R, doc.y).lineWidth(0.5).strokeColor(C.border).stroke();
}

/**
 * Draws a section heading band.
 * Returns the new doc.y after the heading.
 */
function sectionHeading(doc, title) {
  doc.moveDown(0.6);
  const y = doc.y;
  const W = doc.page.width - 100;
  doc.rect(50, y, W, 20).fill(C.emerald);
  doc.font('Helvetica-Bold').fontSize(9).fillColor(C.white)
     .text(title.toUpperCase(), 58, y + 6, { width: W - 16 });
  doc.moveDown(0.1);
  doc.y = y + 26;
}

/**
 * Draws a two-column key: value row.
 * Advances doc.y by the row height.
 */
function infoRow(doc, label, value, alternate = false) {
  const y    = doc.y;
  const W    = doc.page.width - 100;
  const colW = W / 2;
  if (alternate) doc.rect(50, y, W, 16).fill(C.rowAlt);
  doc.font('Helvetica-Bold').fontSize(8.5).fillColor(C.textMid)
     .text(label, 54, y + 4, { width: colW - 8, lineBreak: false });
  doc.font('Helvetica').fontSize(8.5).fillColor(C.textDark)
     .text(value || 'N/A', 54 + colW, y + 4, { width: colW - 8, lineBreak: false });
  doc.y = y + 18;
}

/**
 * Draws a table header row.
 * cols: [{ label, width }]
 */
function tableHeader(doc, cols) {
  const y = doc.y;
  doc.rect(50, y, doc.page.width - 100, 18).fill(C.mint);
  let x = 54;
  for (const col of cols) {
    doc.font('Helvetica-Bold').fontSize(8).fillColor(C.emeraldDark)
       .text(col.label, x, y + 5, { width: col.width - 4, lineBreak: false });
    x += col.width;
  }
  doc.y = y + 20;
}

/**
 * Draws a single table data row.
 * cells: string[]  — must match cols array length
 */
function tableRow(doc, cols, cells, alternate = false) {
  // Measure maximum height needed for any wrapping cell
  let maxH = 16;
  cols.forEach((col, i) => {
    const h = doc.heightOfString(cells[i] || 'N/A', { width: col.width - 8, fontSize: 8 });
    if (h + 10 > maxH) maxH = h + 10;
  });

  // Page-break guard
  if (doc.y + maxH > doc.page.height - 70) {
    doc.addPage();
    pageFooter(doc);
  }

  const y = doc.y;
  if (alternate) doc.rect(50, y, doc.page.width - 100, maxH).fill(C.rowAlt);

  let x = 54;
  for (let i = 0; i < cols.length; i++) {
    doc.font('Helvetica').fontSize(8).fillColor(C.textDark)
       .text(cells[i] || 'N/A', x, y + 5, { width: cols[i].width - 8, lineBreak: true });
    x += cols[i].width;
  }
  doc.y = y + maxH;
}

/** Draws the repeating page footer with page number. */
function pageFooter(doc) {
  const W   = doc.page.width;
  const H   = doc.page.height;
  const bot = H - 38;
  doc.rect(0, bot, W, 38).fill(C.emerald);
  doc.font('Helvetica').fontSize(7).fillColor(C.mint)
     .text('Prashikshan · NEP 2020 Aligned Career Pathway Platform', 50, bot + 8, {
       width: W - 100, align: 'center',
     });
  doc.font('Helvetica').fontSize(7).fillColor('#a8d8bc')
     .text(`Page ${doc.bufferedPageRange().start + doc.bufferedPageRange().count}`,
           50, bot + 20, { width: W - 100, align: 'center' });
}

// ─── Main PDF builder ─────────────────────────────────────────────────────────

function buildReportPDF(doc, { user, completed, ongoing, assessments, internships, certificates, generatedAt }) {
  const W  = doc.page.width;
  const PW = W - 100; // printable width (50 margin each side)

  // ── Cover / Header ──────────────────────────────────────────────────────────
  // Emerald header bar
  doc.rect(0, 0, W, 100).fill(C.emerald);
  // Gold accent stripe
  doc.rect(0, 100, W, 4).fill(C.gold);

  // Platform name
  doc.font('Helvetica-Bold').fontSize(13).fillColor(C.goldLight)
     .text('PRASHIKSHAN', 50, 20, { align: 'left' });
  doc.font('Helvetica').fontSize(8.5).fillColor(C.mint)
     .text('NEP-Aligned Career Pathway Platform', 50, 36);

  // Report title (right-aligned)
  doc.font('Helvetica-Bold').fontSize(18).fillColor(C.white)
     .text('STUDENT PROGRESS REPORT', 0, 28, { align: 'right', width: W - 50 });
  doc.font('Helvetica').fontSize(8).fillColor(C.mint)
     .text(`Generated: ${fmtDate(generatedAt)}`, 0, 52, { align: 'right', width: W - 50 });

  doc.y = 115;

  // ── Student Information ─────────────────────────────────────────────────────
  sectionHeading(doc, 'Student Information');
  infoRow(doc, 'Full Name',         user.name,            false);
  infoRow(doc, 'Email',             user.email,           true);
  if (user.collegeName)
    infoRow(doc, 'College / University', user.collegeName, false);
  if (user.branch)
    infoRow(doc, 'Branch / Department', user.branch,       user.collegeName ? true : false);
  if (user.yearOfStudy)
    infoRow(doc, 'Year of Study',   String(user.yearOfStudy), true);
  if (user.cgpa != null && user.cgpa !== '')
    infoRow(doc, 'CGPA',            String(user.cgpa),     false);
  if (user.graduationYear)
    infoRow(doc, 'Expected Graduation', String(user.graduationYear), true);

  // ── Completed Courses ───────────────────────────────────────────────────────
  sectionHeading(doc, `Completed Courses (${completed.length})`);

  if (completed.length === 0) {
    doc.font('Helvetica').fontSize(9).fillColor(C.textLight)
       .text('No completed courses yet.', 54, doc.y + 4);
    doc.moveDown(0.6);
  } else {
    const cols = [
      { label: 'Course Title',   width: Math.round(PW * 0.44) },
      { label: 'Code',           width: Math.round(PW * 0.14) },
      { label: 'Credits',        width: Math.round(PW * 0.12) },
      { label: 'Status',         width: Math.round(PW * 0.14) },
      { label: 'Completed On',   width: Math.round(PW * 0.16) },
    ];
    tableHeader(doc, cols);
    let totalCredits = 0;
    completed.forEach((e, i) => {
      const credits = e.course?.credits || 0;
      totalCredits += credits;
      tableRow(doc, cols, [
        e.course?.title   || 'N/A',
        e.course?.code    || 'N/A',
        String(credits),
        'Completed',
        fmtDate(e.completedAt),
      ], i % 2 === 1);
    });
    // Total row
    const y = doc.y;
    doc.rect(50, y, PW, 18).fill(C.goldLight);
    doc.font('Helvetica-Bold').fontSize(8.5).fillColor(C.textDark)
       .text(`Total Credits Earned from Completed Courses: ${totalCredits}`,
             54, y + 5, { width: PW - 8 });
    doc.y = y + 22;
  }

  // ── Ongoing Courses ─────────────────────────────────────────────────────────
  sectionHeading(doc, `Ongoing Courses (${ongoing.length})`);

  if (ongoing.length === 0) {
    doc.font('Helvetica').fontSize(9).fillColor(C.textLight)
       .text('No courses currently in progress.', 54, doc.y + 4);
    doc.moveDown(0.6);
  } else {
    const cols = [
      { label: 'Course Title',   width: Math.round(PW * 0.50) },
      { label: 'Code',           width: Math.round(PW * 0.15) },
      { label: 'Progress',       width: Math.round(PW * 0.15) },
      { label: 'Status',         width: Math.round(PW * 0.20) },
    ];
    tableHeader(doc, cols);
    ongoing.forEach((e, i) => {
      tableRow(doc, cols, [
        e.course?.title || 'N/A',
        e.course?.code  || 'N/A',
        `${e.progress || 0}%`,
        'In Progress',
      ], i % 2 === 1);
    });
  }

  // ── Assessment Performance ──────────────────────────────────────────────────
  // Flatten all assessment results, keeping the most recent entry per skill
  const skillMap = new Map(); // skill → result
  for (const a of assessments) {
    for (const r of (a.results || [])) {
      const existing = skillMap.get(r.skill);
      if (!existing || new Date(a.completedAt) > new Date(existing._assessedAt)) {
        skillMap.set(r.skill, { ...r, _assessedAt: a.completedAt });
      }
    }
  }
  const skillRows = [...skillMap.values()];

  sectionHeading(doc, `Assessment Performance (${skillRows.length} skill${skillRows.length !== 1 ? 's' : ''})`);

  if (skillRows.length === 0) {
    doc.font('Helvetica').fontSize(9).fillColor(C.textLight)
       .text('No assessments completed yet.', 54, doc.y + 4);
    doc.moveDown(0.6);
  } else {
    const cols = [
      { label: 'Skill',         width: Math.round(PW * 0.26) },
      { label: 'Score',         width: Math.round(PW * 0.14) },
      { label: 'Total Marks',   width: Math.round(PW * 0.14) },
      { label: 'Percentage',    width: Math.round(PW * 0.14) },
      { label: 'Level',         width: Math.round(PW * 0.16) },
      { label: 'Assessed On',   width: Math.round(PW * 0.16) },
    ];
    tableHeader(doc, cols);
    skillRows.forEach((r, i) => {
      tableRow(doc, cols, [
        cap(r.skill),
        String(r.score ?? 'N/A'),
        String(r.total ?? 'N/A'),
        r.percentage != null ? `${r.percentage}%` : 'N/A',
        cap(r.level || 'beginner'),
        fmtDate(r._assessedAt),
      ], i % 2 === 1);
    });
  }

  // ── Accepted Internships ────────────────────────────────────────────────────
  sectionHeading(doc, `Accepted Internships (${internships.length})`);

  if (internships.length === 0) {
    doc.font('Helvetica').fontSize(9).fillColor(C.textLight)
       .text('No accepted internships on record.', 54, doc.y + 4);
    doc.moveDown(0.6);
  } else {
    const cols = [
      { label: 'Company',    width: Math.round(PW * 0.26) },
      { label: 'Role',       width: Math.round(PW * 0.26) },
      { label: 'Status',     width: Math.round(PW * 0.16) },
      { label: 'Credits',    width: Math.round(PW * 0.12) },
      { label: 'Applied On', width: Math.round(PW * 0.20) },
    ];
    tableHeader(doc, cols);
    internships.forEach((app, i) => {
      tableRow(doc, cols, [
        app.internship?.organization || 'N/A',
        app.internship?.title        || 'N/A',
        cap(app.status),
        String(app.internship?.credits ?? 'N/A'),
        fmtDate(app.createdAt),
      ], i % 2 === 1);
    });
  }

  // ── Certificates ────────────────────────────────────────────────────────────
  sectionHeading(doc, `Earned Certificates (${certificates.length})`);

  if (certificates.length === 0) {
    doc.font('Helvetica').fontSize(9).fillColor(C.textLight)
       .text('No certificates earned yet.', 54, doc.y + 4);
    doc.moveDown(0.6);
  } else {
    const cols = [
      { label: 'Certificate ID',  width: Math.round(PW * 0.26) },
      { label: 'Course',          width: Math.round(PW * 0.36) },
      { label: 'Credits',         width: Math.round(PW * 0.12) },
      { label: 'Issued On',       width: Math.round(PW * 0.26) },
    ];
    tableHeader(doc, cols);
    certificates.forEach((cert, i) => {
      tableRow(doc, cols, [
        cert.certificateId,
        cert.course?.title || 'N/A',
        String(cert.course?.credits ?? 'N/A'),
        fmtDate(cert.issuedAt),
      ], i % 2 === 1);
    });
  }

  // Footer on last page
  pageFooter(doc);
}

// ─── Route ───────────────────────────────────────────────────────────────────

router.get('/me', requireAuth, allowRoles('student'), async (req, res, next) => {
  try {
    const studentId = req.auth.sub;

    // Fetch all data in parallel
    const [user, allEnrollments, assessments, acceptedApps, certificates] = await Promise.all([
      User.findById(studentId).lean(),
      Enrollment.find({ student: studentId })
        .populate('course', 'title code credits')
        .lean(),
      Assessment.find({ student: studentId, status: 'completed' })
        .sort({ completedAt: 1 })
        .lean(),
      Application.find({
        student:  studentId,
        status:   { $in: ['accepted', 'selected', 'in-progress', 'completed'] },
      }).populate('internship', 'title organization credits').lean(),
      Certificate.find({ student: studentId, status: 'VALID' })
        .populate('course', 'title code credits')
        .lean(),
    ]);

    if (!user) return res.status(404).json({ error: 'Student not found.' });

    const completed = allEnrollments.filter((e) => e.status === 'completed');
    const ongoing   = allEnrollments.filter((e) => e.status === 'enrolled');

    // Stream PDF directly to the response
    const name     = (user.name || 'Student').replace(/[^a-zA-Z0-9 _-]/g, '').trim() || 'Student';
    const filename = `${name.replace(/\s+/g, '_')}_Progress_Report.pdf`;

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);

    const doc = new PDFDoc({
      size: 'A4',
      margins: { top: 50, bottom: 60, left: 50, right: 50 },
      autoFirstPage: true,
      bufferPages: true,
      info: {
        Title:   `${name} — Progress Report`,
        Author:  'Prashikshan Platform',
        Subject: 'Student Progress Report',
      },
    });

    doc.pipe(res);

    buildReportPDF(doc, {
      user,
      completed,
      ongoing,
      assessments,
      internships:  acceptedApps,
      certificates,
      generatedAt:  new Date(),
    });

    doc.end();
  } catch (err) {
    next(err);
  }
});

module.exports = router;
