// Generates public/Kalin-Cammrina-Resume.pdf from the resume content.
import PDFDocument from "pdfkit";
import { createWriteStream, mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const target = fileURLToPath(new URL("../public/Kalin-Cammrina-Resume.pdf", import.meta.url));
mkdirSync(dirname(target), { recursive: true });

const doc = new PDFDocument({
  size: "A4",
  margins: { top: 46, bottom: 46, left: 46, right: 46 },
  info: {
    Title: "P Kalin Cammrina — Resume",
    Author: "P Kalin Cammrina",
    Subject: "Computer Science Engineering Student · Cloud & Mobile Systems Engineer",
    Keywords: "JavaScript, Python, Java, Cloud Computing, Cyber Security, Mobile Development",
  },
});
doc.pipe(createWriteStream(target));

const M = 46;
const W = doc.page.width - M * 2;
const INK = "#0A1020";
const BODY = "#2B3446";
const MUTED = "#5A6478";
const ACCENT = "#1558C9";
const LINE = "#D6DCEA";
let y = M;

const bottom = () => doc.page.height - M;

function ensure(height) {
  if (y + height > bottom()) {
    doc.addPage();
    y = M;
  }
}

function sectionHeading(text) {
  ensure(46);
  y += 12;
  doc
    .font("Helvetica-Bold")
    .fontSize(8)
    .fillColor(ACCENT)
    .text(text.toUpperCase(), M, y, { width: W, characterSpacing: 1.4 });
  y += 12;
  doc.moveTo(M, y).lineTo(M + W, y).lineWidth(0.6).strokeColor(LINE).stroke();
  y += 9;
}

function paragraph(text) {
  doc.font("Helvetica").fontSize(9).fillColor(BODY);
  const height = doc.heightOfString(text, { width: W, lineGap: 2.4 });
  ensure(height + 4);
  doc.text(text, M, y, { width: W, lineGap: 2.4 });
  y += height + 5;
}

function bullets(items) {
  for (const item of items) {
    doc.font("Helvetica").fontSize(8.6).fillColor(MUTED);
    const height = doc.heightOfString(item, { width: W - 22, lineGap: 1.8 });
    ensure(height + 3);
    doc.fillColor(ACCENT).text("•", M + 3, y, { width: 10 });
    doc.fillColor(MUTED).text(item, M + 15, y, { width: W - 15, lineGap: 1.8 });
    y += height + 2.5;
  }
}

function entry(title, meta, items) {
  const titleWidth = W - 170;
  doc.font("Helvetica-Bold").fontSize(9.6).fillColor(INK);
  const titleHeight = doc.heightOfString(title, { width: titleWidth });
  ensure(titleHeight + 16);
  doc.text(title, M, y, { width: titleWidth });
  doc
    .font("Helvetica")
    .fontSize(8)
    .fillColor(MUTED)
    .text(meta, M + titleWidth + 12, y + 1, { width: 158, align: "right" });
  y += titleHeight + 4;
  bullets(items);
  y += 6;
}

/* ---------- header ---------- */
doc.font("Helvetica-Bold").fontSize(25).fillColor(INK).text("P Kalin Cammrina", M, y, { width: W });
y += 31;
doc
  .font("Helvetica-Bold")
  .fontSize(8)
  .fillColor(ACCENT)
  .text("CLOUD & MOBILE SYSTEMS ENGINEER", M, y, { width: W, characterSpacing: 1.6 });
y += 16;
doc
  .font("Helvetica")
  .fontSize(8.3)
  .fillColor(MUTED)
  .text(
    "+91 9645819045   ·   kalincammrina@gmail.com   ·   linkedin.com/in/kalin-cammrina   ·   github.com/kalincammrina   ·   Trivandrum, India",
    M,
    y,
    { width: W, lineGap: 2 },
  );
y += 18;
doc.moveTo(M, y).lineTo(M + W, y).lineWidth(1).strokeColor(INK).stroke();
y += 2;

/* ---------- profile ---------- */
sectionHeading("Profile");
paragraph(
  "Third-year Computer Science Engineering student focused on building highly responsive client experiences in mobile application development, cloud platforms, and cybersecurity frameworks. Resourceful and quick to adapt, combining structural academic methodologies with active independent project design to deliver optimized software systems.",
);

/* ---------- skills ---------- */
sectionHeading("Skills");
paragraph("JavaScript (ES6+) · Python · Java · HTML5 & CSS3 · VS Code · Git & GitHub · Red Hat Enterprise Linux");

/* ---------- experience ---------- */
sectionHeading("Experience");
entry("Mobile App Developer", "WhiteHat Jr\n06/2020 — 08/2021", [
  "Created multi-scenario mobile mini-games and educational platform UI prototypes.",
  "Implemented dynamic motion components and device event listeners.",
]);
entry("AI Enhanced UI UX Internship", "Academic Internship\n03/06/26 — 03/07/26", [
  "Integrated artificial intelligence APIs to enhance user interface responsiveness.",
  "Collaborated on building intuitive dynamic web application frames.",
]);
entry("Frontend Developer Intern", "Academic Internship\n29/12/25 — 19/01/26", [
  "Completed a two-week internship developing frontend UI.",
  "Built interface components using Python Django.",
]);
entry("Artificial Intelligence Internship", "Technical Training\n08/06/26 — 03/07/26", [
  "Explored machine learning regression constructs and foundational database sorting systems.",
]);

/* ---------- projects ---------- */
sectionHeading("Projects");
entry("Mentor Connect", "Web prototype", [
  "Constructed web prototype layouts facilitating communication between mentors and learners.",
]);
entry("SRM Hackathon — Finalist", "National-level final round", [
  "Advanced to the national-level final evaluation round by coding functional prototype structures.",
]);

/* ---------- education ---------- */
sectionHeading("Education");
entry("B.E. Computer Science and Engineering", "2024 — 2028\n3rd Year", [
  "KPR Institute of Engineering and Technology — Specialization: Cloud Computing Honours.",
  "Current academic standing: CGPA 7.82.",
]);

/* ---------- credentials ---------- */
sectionHeading("Credentials");
bullets([
  "WhiteHat Jr — Certified Mobile App Developer",
  "Red Hat Certified System Administrator (RHCSA)",
  "NPTEL — Cloud Computing",
  "NPTEL — Practical Cyber Security for Cyber Security Practitioners",
  "NPTEL — Cyber Security and Privacy",
  "NPTEL — Privacy and Security in Online Social Media",
  "NPTEL — Introduction to Industry 4.0 and Industrial IoT",
]);

/* ---------- languages ---------- */
sectionHeading("Languages");
paragraph(
  "English (Fluent) · Malayalam (Native) · Tamil (Fluent) · Hindi (Conversational) · German (Basics)",
);

doc.end();
console.log(`Resume written to ${target}`);
