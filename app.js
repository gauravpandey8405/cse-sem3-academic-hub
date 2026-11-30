const STORAGE_KEY = "piemr_dual_mode_student_hub_v4";

// Official B.Tech CSE Semester-III Scheme (2025-26 Onwards)
const CSE_SEM3_SUBJECTS = [
  { code: "P25BT301CS", category: "BSC-5", name: "Energy & Environment Engineering", max: { thEnd: 70, thMid: 20, thQuiz: 10, prEnd: 0, prLab: 0 }, totalMax: 100, hours: { l: 3, t: 1, p: 0 }, credits: 4 },
  { code: "P25BT302CS", category: "HSMC-4", name: "Organizational Behaviour & Negotiation", max: { thEnd: 70, thMid: 20, thQuiz: 10, prEnd: 0, prLab: 0 }, totalMax: 100, hours: { l: 3, t: 0, p: 0 }, credits: 3 },
  { code: "P25CS303", category: "PCC-1", name: "Discrete Structure", max: { thEnd: 70, thMid: 20, thQuiz: 10, prEnd: 0, prLab: 0 }, totalMax: 100, hours: { l: 3, t: 0, p: 0 }, credits: 3 },
  { code: "P25CS304", category: "PCC-2", name: "Data Structures", max: { thEnd: 70, thMid: 20, thQuiz: 10, prEnd: 30, prLab: 20 }, totalMax: 150, hours: { l: 3, t: 0, p: 2 }, credits: 4 },
  { code: "P25CS305", category: "PCC-3", name: "Object Oriented Programming & Methodology", max: { thEnd: 70, thMid: 20, thQuiz: 10, prEnd: 30, prLab: 20 }, totalMax: 150, hours: { l: 3, t: 0, p: 2 }, credits: 4 },
  { code: "P25CS306", category: "PCC-4", name: "Problem Solving using Java", max: { thEnd: 0, thMid: 0, thQuiz: 0, prEnd: 30, prLab: 20 }, totalMax: 50, hours: { l: 0, t: 0, p: 4 }, credits: 2 },
  { code: "P25CS309", category: "PCC-5", name: "Front End Web Development", max: { thEnd: 0, thMid: 0, thQuiz: 0, prEnd: 30, prLab: 20 }, totalMax: 50, hours: { l: 0, t: 0, p: 2 }, credits: 1 },
  { code: "P25BT307CS", category: "VSEC-2", name: "Soft Skills & Aptitude-I", max: { thEnd: 0, thMid: 0, thQuiz: 0, prEnd: 30, prLab: 20 }, totalMax: 50, hours: { l: 0, t: 0, p: 2 }, credits: 1 },
  { code: "P25BT308CS", category: "SS-3", name: "Micro Credential-I", max: { thEnd: 0, thMid: 0, thQuiz: 0, prEnd: 0, prLab: 50 }, totalMax: 50, hours: { l: 0, t: 0, p: 0 }, credits: 2 }
];

// Sample Other Branch Preset (ECE Sem-III) for quick testing
const SAMPLE_ECE_SUBJECTS = [
  { code: "P25EC301", category: "BSC-5", name: "Mathematics-III", max: { thEnd: 70, thMid: 20, thQuiz: 10, prEnd: 0, prLab: 0 }, totalMax: 100, hours: { l: 3, t: 1, p: 0 }, credits: 4 },
  { code: "P25EC302", category: "PCC-1", name: "Electronic Devices & Circuits", max: { thEnd: 70, thMid: 20, thQuiz: 10, prEnd: 30, prLab: 20 }, totalMax: 150, hours: { l: 3, t: 0, p: 2 }, credits: 4 },
  { code: "P25EC303", category: "PCC-2", name: "Digital System Design", max: { thEnd: 70, thMid: 20, thQuiz: 10, prEnd: 30, prLab: 20 }, totalMax: 150, hours: { l: 3, t: 0, p: 2 }, credits: 4 },
  { code: "P25EC304", category: "PCC-3", name: "Network Analysis", max: { thEnd: 70, thMid: 20, thQuiz: 10, prEnd: 0, prLab: 0 }, totalMax: 100, hours: { l: 3, t: 0, p: 0 }, credits: 3 },
  { code: "P25EC305", category: "PCC-4", name: "Signals & Systems", max: { thEnd: 70, thMid: 20, thQuiz: 10, prEnd: 0, prLab: 0 }, totalMax: 100, hours: { l: 3, t: 0, p: 0 }, credits: 3 },
  { code: "P25EC306", category: "PCC-5", name: "Embedded Systems Lab", max: { thEnd: 0, thMid: 0, thQuiz: 0, prEnd: 30, prLab: 20 }, totalMax: 50, hours: { l: 0, t: 0, p: 4 }, credits: 2 },
  { code: "P25EC307", category: "SS-3", name: "Micro Credential-I", max: { thEnd: 0, thMid: 0, thQuiz: 0, prEnd: 0, prLab: 50 }, totalMax: 50, hours: { l: 0, t: 0, p: 0 }, credits: 2 }
];

function cloneSubjects(list) {
  return list.map((s) => ({ ...s, max: { ...s.max }, hours: { ...s.hours } }));
}

function createWorkspace(title, subjects) {
  const marks = {};
  const flags = {};
  const attendance = {};
  subjects.forEach((s) => {
    marks[s.code] = { thEnd: "", thMid: "", thQuiz: "", prEnd: "", prLab: "" };
    flags[s.code] = "";
    if (s.hours.l + s.hours.t + s.hours.p > 0) {
      attendance[s.code] = { attended: 0, total: 0 };
    }
  });
  return { title, subjects: cloneSubjects(subjects), marks, flags, attendance, replacements: [] };
}

function syncWorkspaceMaps(ws) {
  ws.subjects.forEach((s) => {
    if (!ws.marks[s.code]) ws.marks[s.code] = { thEnd: "", thMid: "", thQuiz: "", prEnd: "", prLab: "" };
    if (ws.flags[s.code] === undefined) ws.flags[s.code] = "";
    if (s.hours.l + s.hours.t + s.hours.p > 0 && !ws.attendance[s.code]) {
      ws.attendance[s.code] = { attended: 0, total: 0 };
    }
  });
}

function createBlankState() {
  return {
    theme: "light",
    activeMode: "cse",
    profile: {
      name: "",
      enroll: "",
      branch: "B.Tech CSE — Semester III",
      programme: "B.Tech",
      section: "",
      github: ""
    },
    priorSemesters: [
      { id: 1, label: "Semester I", sgpa: "", credits: 20 },
      { id: 2, label: "Semester II", sgpa: "", credits: 20 }
    ],
    workspaces: {
      cse: createWorkspace("B.Tech CSE Semester-III (2025–26 Scheme)", CSE_SEM3_SUBJECTS),
      other: createWorkspace("Other Branch Custom Scheme", [])
    },
    deadlines: [],
    projects: [],
    studyCount: 0,
    studyTopics: [
      { id: "t1", label: "P25CS303: Sets, Relations & Graph Theory", done: false },
      { id: "t2", label: "P25CS304: Stacks, Queues, Trees & Graphs", done: false },
      { id: "t3", label: "P25CS305: OOP Pillars, Inheritance & Polymorphism", done: false },
      { id: "t4", label: "P25CS306: Java Collections & Exception Handling", done: false },
      { id: "t5", label: "P25CS309: Semantic HTML, CSS Grid & JS DOM", done: false }
    ],
    habitStreak: 0,
    habits: [
      { id: "h1", label: "1 Hour Focused Practice", done: false },
      { id: "h2", label: "Workout / Outdoor Sports (30 min)", done: false },
      { id: "h3", label: "Revise Today's Lecture Notes", done: false }
    ],
    routine: { morning: "", college: "", evening: "", night: "" }
  };
}

function createDemoState() {
  const demo = createBlankState();
  demo.profile = {
    name: "Aarav Verma",
    enroll: "0863CS251042",
    branch: "B.Tech CSE — Semester III",
    programme: "B.Tech",
    section: "CSE-A (2025-26)",
    github: "https://github.com/example-student"
  };
  demo.priorSemesters = [
    { id: 1, label: "Semester I", sgpa: 8.3, credits: 20 },
    { id: 2, label: "Semester II", sgpa: 8.4, credits: 20 }
  ];
  demo.workspaces.cse.marks = {
    P25BT301CS: { thEnd: 56, thMid: 17, thQuiz: 9, prEnd: "", prLab: "" },
    P25BT302CS: { thEnd: 54, thMid: 16, thQuiz: 8, prEnd: "", prLab: "" },
    P25CS303: { thEnd: 58, thMid: 18, thQuiz: 9, prEnd: "", prLab: "" },
    P25CS304: { thEnd: 62, thMid: 19, thQuiz: 9, prEnd: 28, prLab: 19 },
    P25CS305: { thEnd: 59, thMid: 17, thQuiz: 9, prEnd: 26, prLab: 18 },
    P25CS306: { thEnd: "", thMid: "", thQuiz: "", prEnd: 27, prLab: 19 },
    P25CS309: { thEnd: "", thMid: "", thQuiz: "", prEnd: 28, prLab: 19 },
    P25BT307CS: { thEnd: "", thMid: "", thQuiz: "", prEnd: 25, prLab: 18 },
    P25BT308CS: { thEnd: "", thMid: "", thQuiz: "", prEnd: "", prLab: 46 }
  };
  demo.workspaces.cse.attendance = {
    P25BT301CS: { attended: 19, total: 24 },
    P25BT302CS: { attended: 15, total: 18 },
    P25CS303: { attended: 13, total: 18 },
    P25CS304: { attended: 26, total: 30 },
    P25CS305: { attended: 20, total: 30 },
    P25CS306: { attended: 21, total: 24 },
    P25CS309: { attended: 11, total: 12 },
    P25BT307CS: { attended: 9, total: 12 }
  };
  demo.workspaces.cse.replacements = [
    { id: 301, subjectCode: "P25CS305", date: "2026-11-18", type: "duty", reason: "Smart India Hackathon Internal Round", classes: 3, status: "Approved", note: "Duty leave signed by HOD" },
    { id: 302, subjectCode: "P25CS303", date: "2026-11-24", type: "makeup", reason: "Saturday Remedial Tutorial", classes: 2, status: "Approved", note: "Attended extra remedial class" },
    { id: 303, subjectCode: "P25BT301CS", date: "2026-11-28", type: "duty", reason: "Tech Workshop Volunteering", classes: 1, status: "Pending", note: "Submitted to coordinator" }
  ];
  demo.workspaces.other = createWorkspace("B.Tech ECE Semester-III (Sample)", SAMPLE_ECE_SUBJECTS);
  demo.deadlines = [
    { id: 101, subject: "P25CS304", title: "BST & Graph Traversal Lab File", date: "2026-12-03", done: false },
    { id: 102, subject: "P25CS309", title: "Front End Web Dev Mini Project Viva", date: "2026-12-06", done: false }
  ];
  demo.projects = [
    {
      id: 201,
      title: "Multi-Branch Academic & Replacement Attendance Hub",
      category: "Web / Software",
      status: "Completed",
      date: "2026-11",
      tech: ["HTML5", "CSS Grid", "JavaScript", "CSV/JSON Upload"],
      summary: "Dual-mode PIEMR academic tracker with custom branch criteria ingestion and duty-leave attendance replacement.",
      notes: "Built with vanilla JS, local storage persistence, official PIEMR grading scale, and live 75% recovery calculations.",
      repo: "https://github.com/example-student"
    }
  ];
  demo.studyCount = 14;
  demo.studyTopics[0].done = true;
  demo.studyTopics[1].done = true;
  demo.habitStreak = 5;
  demo.habits[0].done = true;
  demo.routine = {
    morning: "7:00 AM Gym + High-Protein Breakfast",
    college: "9:30 AM - 4:30 PM Classes & Labs",
    evening: "5:30 PM Coding Practice + Sports",
    night: "9:00 PM Project Work & Revision"
  };
  return demo;
}

let state = loadState();
let activeCategory = "All";
let currentModalProjectId = null;

function activeWS() {
  return state.workspaces[state.activeMode];
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createBlankState();
    const parsed = JSON.parse(raw);
    const base = createBlankState();
    const merged = {
      ...base,
      ...parsed,
      profile: { ...base.profile, ...(parsed.profile || {}) },
      priorSemesters: Array.isArray(parsed.priorSemesters) ? parsed.priorSemesters : base.priorSemesters,
      workspaces: {
        cse: { ...base.workspaces.cse, ...(parsed.workspaces?.cse || {}) },
        other: { ...base.workspaces.other, ...(parsed.workspaces?.other || {}) }
      },
      routine: { ...base.routine, ...(parsed.routine || {}) }
    };
    syncWorkspaceMaps(merged.workspaces.cse);
    syncWorkspaceMaps(merged.workspaces.other);
    return merged;
  } catch {
    return createBlankState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function formatNum(num) {
  return Number.isInteger(num) ? String(num) : Number(num).toFixed(1);
}

// Official PIEMR Grading Scale (Absolute marking rounded to nearest integer)
function getPiemrGrade(rawPercent, flag = "", programme = "B.Tech") {
  if (flag === "I") return { letter: "I", gp: 0, desc: "Incomplete", tone: "fail" };
  if (flag === "W") return { letter: "W", gp: 0, desc: "Withdrawal", tone: "fail" };
  if (flag === "Φ") return { letter: "Φ", gp: 0, desc: "Cancelled (UFM)", tone: "fail" };

  const rounded = Math.round(rawPercent);
  let base;
  if (rounded >= 91) base = { letter: "A+", gp: 10, desc: "Outstanding", tone: "normal" };
  else if (rounded >= 81) base = { letter: "A", gp: 9, desc: "Excellent", tone: "normal" };
  else if (rounded >= 71) base = { letter: "B+", gp: 8, desc: "Very Good", tone: "normal" };
  else if (rounded >= 61) base = { letter: "B", gp: 7, desc: "Good", tone: "normal" };
  else if (rounded >= 51) base = { letter: "C+", gp: 6, desc: "Average", tone: "normal" };
  else if (rounded >= 41) base = { letter: "C", gp: 5, desc: "Satisfactory", tone: "normal" };
  else if (programme === "M.Tech" && rounded === 40) {
    base = { letter: "D", gp: 4, desc: "Marginal (M.Tech.)", tone: "marginal" };
  } else if (programme !== "M.Tech" && rounded >= 31) {
    base = { letter: "D", gp: 4, desc: "Marginal (B.Tech.)", tone: "marginal" };
  } else {
    base = { letter: "F", gp: 0, desc: "Fail", tone: "fail" };
  }

  if (flag === "#" || flag === "»") base.letter = `${base.letter}${flag}`;
  return base;
}

function showSchemeFeedback(message, isError = false) {
  const el = document.getElementById("scheme-upload-feedback");
  el.textContent = message;
  el.className = `feedback-banner ${isError ? "error" : ""}`;
  el.classList.remove("hidden");
  setTimeout(() => el.classList.add("hidden"), 4500);
}

function parseDelimitedLine(line) {
  if (line.includes("\t")) return line.split("\t").map((c) => c.trim());
  const cells = [];
  let cur = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "," && !inQuotes) {
      cells.push(cur.trim());
      cur = "";
    } else {
      cur += ch;
    }
  }
  cells.push(cur.trim());
  return cells;
}

function normalizeSubjectRecord(raw, idx) {
  const code = String(raw.code || `SUB${idx + 1}`).trim().toUpperCase();
  const category = String(raw.category || "PCC").trim();
  const name = String(raw.name || `Subject ${idx + 1}`).trim();

  const thEnd = Math.max(0, Number(raw.thEnd ?? raw.max?.thEnd ?? 0) || 0);
  const thMid = Math.max(0, Number(raw.thMid ?? raw.max?.thMid ?? 0) || 0);
  const thQuiz = Math.max(0, Number(raw.thQuiz ?? raw.max?.thQuiz ?? 0) || 0);
  const prEnd = Math.max(0, Number(raw.prEnd ?? raw.max?.prEnd ?? 0) || 0);
  const prLab = Math.max(0, Number(raw.prLab ?? raw.max?.prLab ?? 0) || 0);
  const totalMax = thEnd + thMid + thQuiz + prEnd + prLab;

  const l = Math.max(0, Number(raw.l ?? raw.hours?.l ?? 0) || 0);
  const t = Math.max(0, Number(raw.t ?? raw.hours?.t ?? 0) || 0);
  const p = Math.max(0, Number(raw.p ?? raw.hours?.p ?? 0) || 0);
  const credits = Math.max(0, Number(raw.credits ?? 0) || 0);

  if (!code || !name || totalMax <= 0 || credits <= 0) return null;
  return { code, category, name, max: { thEnd, thMid, thQuiz, prEnd, prLab }, totalMax, hours: { l, t, p }, credits };
}

function parseTabularSubjects(text) {
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (lines.length === 0) throw new Error("No subject rows provided.");

  const firstCells = parseDelimitedLine(lines[0]).map((h) => h.toLowerCase().replace(/[^a-z0-9]/g, ""));
  const hasHeader = firstCells.includes("code") || firstCells.includes("subjectcode") || firstCells.includes("credits");

  let startRow = 0;
  let colMap = { code: 0, cat: 1, name: 2, thEnd: 3, thMid: 4, thQuiz: 5, prEnd: 6, prLab: 7, l: 8, t: 9, p: 10, cr: 11 };

  if (hasHeader) {
    startRow = 1;
    const find = (aliases) => firstCells.findIndex((h) => aliases.includes(h));
    colMap = {
      code: find(["code", "subjectcode"]),
      cat: find(["category", "cat"]),
      name: find(["name", "subjectname", "subject"]),
      thEnd: find(["thend", "theoryend", "theoryendsem", "endsemtheory"]),
      thMid: find(["thmid", "theorymid", "midsem", "midsemexam"]),
      thQuiz: find(["thquiz", "quiz", "assignment", "quizassignment"]),
      prEnd: find(["prend", "practicalend", "practicalendsem"]),
      prLab: find(["prlab", "lab", "sessional", "labworksessional"]),
      l: find(["l", "lecture", "lectures"]),
      t: find(["t", "tutorial", "tutorials"]),
      p: find(["p", "practical", "practicals"]),
      cr: find(["credits", "credit", "totalcredits"])
    };
    if (colMap.code === -1 || colMap.name === -1 || colMap.cr === -1) {
      throw new Error("Header must include code, name, and credits. Download the CSV template for exact format.");
    }
  }

  const subjects = [];
  for (let i = startRow; i < lines.length; i++) {
    const row = parseDelimitedLine(lines[i]);
    const get = (idx, fallback = 0) => (idx >= 0 && row[idx] !== undefined ? row[idx] : fallback);
    const rec = normalizeSubjectRecord(
      {
        code: get(colMap.code, ""),
        category: get(colMap.cat, "PCC"),
        name: get(colMap.name, ""),
        thEnd: get(colMap.thEnd, 0),
        thMid: get(colMap.thMid, 0),
        thQuiz: get(colMap.thQuiz, 0),
        prEnd: get(colMap.prEnd, 0),
        prLab: get(colMap.prLab, 0),
        l: get(colMap.l, 0),
        t: get(colMap.t, 0),
        p: get(colMap.p, 0),
        credits: get(colMap.cr, 0)
      },
      i
    );
    if (rec) subjects.push(rec);
  }

  if (subjects.length === 0) {
    throw new Error("No valid subjects found. Ensure credits and total max marks are greater than 0.");
  }
  return subjects;
}

function parseUploadedSchemeFile(filename, content) {
  if (filename.toLowerCase().endsWith(".json")) {
    const parsed = JSON.parse(content);
    const list = Array.isArray(parsed) ? parsed : parsed.subjects;
    if (!Array.isArray(list) || list.length === 0) throw new Error("JSON must contain a subjects array.");
    const subjects = list.map(normalizeSubjectRecord).filter(Boolean);
    if (subjects.length === 0) throw new Error("No valid subjects found in JSON.");
    return {
      title: (!Array.isArray(parsed) && parsed.schemeTitle) || filename.replace(/\.json$/i, ""),
      subjects
    };
  }
  return {
    title: filename.replace(/\.csv$/i, ""),
    subjects: parseTabularSubjects(content)
  };
}

function applyTheme() {
  document.documentElement.dataset.theme = state.theme;
  document.getElementById("theme-toggle").textContent = state.theme === "dark" ? "Light Mode" : "Dark Mode";
}

function renderModeUI() {
  const isOther = state.activeMode === "other";
  document.getElementById("mode-btn-cse").classList.toggle("active", !isOther);
  document.getElementById("mode-btn-other").classList.toggle("active", isOther);
  document.getElementById("other-branch-panel").classList.toggle("hidden", !isOther);
  document.getElementById("th-remove-col").classList.toggle("hidden", !isOther);
  document.getElementById("tf-remove-col").classList.toggle("hidden", !isOther);
  document.getElementById("other-branch-title").value = state.workspaces.other.title;
}

function renderProfile() {
  const p = state.profile;
  document.getElementById("student-name").value = p.name;
  document.getElementById("student-enroll").value = p.enroll;
  document.getElementById("student-branch").value = p.branch;
  document.getElementById("student-programme").value = p.programme || "B.Tech";
  document.getElementById("student-section").value = p.section;
  document.getElementById("student-github").value = p.github;

  const metaParts = [];
  if (p.name) metaParts.push(p.name);
  if (p.enroll) metaParts.push(p.enroll);
  metaParts.push(activeWS().title);
  document.getElementById("header-student-meta").textContent = metaParts.join(" • ");

  document.getElementById("footer-student").textContent = p.name
    ? `${p.name}${p.enroll ? " (" + p.enroll + ")" : ""} • ${activeWS().title}`
    : `PIEMR Multi-Branch Academic Hub • ${activeWS().title}`;

  const ghLink = document.getElementById("footer-github");
  if (p.github) {
    ghLink.href = p.github;
    ghLink.textContent = p.github.replace(/^https?:\/\//, "");
    ghLink.classList.remove("hidden");
  } else {
    ghLink.classList.add("hidden");
  }
}

function renderPriorSemesters() {
  const container = document.getElementById("prior-sem-list");
  if (state.priorSemesters.length === 0) {
    container.innerHTML = `<div class="muted">No previous semesters added. Click "+ Add Previous Semester" to include earlier SGPAs in CGPA.</div>`;
    return;
  }

  container.innerHTML = state.priorSemesters
    .map(
      (sem) => `
      <div class="prior-sem-row" data-prior-id="${sem.id}">
        <input type="text" data-prior-field="label" value="${escapeHtml(sem.label)}" placeholder="Semester I" aria-label="Semester label" />
        <input type="number" data-prior-field="sgpa" min="0" max="10" step="0.01" value="${escapeHtml(sem.sgpa)}" placeholder="SGPA" aria-label="SGPA" />
        <input type="number" data-prior-field="credits" min="0" max="40" step="0.5" value="${escapeHtml(sem.credits)}" placeholder="Credits" aria-label="Credits" />
        <button class="delete-btn no-print" data-del-prior="${sem.id}" type="button" aria-label="Remove semester">&times;</button>
      </div>
    `
    )
    .join("");
}

function buildMarksTable() {
  const ws = activeWS();
  const isOther = state.activeMode === "other";
  const tbody = document.getElementById("marks-tbody");
  const fields = ["thEnd", "thMid", "thQuiz", "prEnd", "prLab"];

  document.getElementById("active-scheme-subtitle").textContent = `Active Scheme: ${ws.title} (${ws.subjects.length} Subjects)`;

  if (ws.subjects.length === 0) {
    tbody.innerHTML = `<tr><td colspan="14" class="muted" style="padding:1.5rem;">No subjects loaded for Other Branch mode yet. Upload a CSV/JSON file, paste rows from Excel, click "Load ECE Sample", or add subjects manually above.</td></tr>`;
    updateMarksSummary();
    return;
  }

  tbody.innerHTML = ws.subjects
    .map((sub) => {
      const m = ws.marks[sub.code] || {};
      const currentFlag = ws.flags[sub.code] || "";

      const cells = fields
        .map((field) => {
          const maxVal = sub.max[field];
          if (!maxVal || maxVal === 0) return `<td class="na-cell">&mdash;</td>`;
          const val = m[field] === undefined ? "" : m[field];
          return `
            <td>
              <input
                type="number"
                class="mark-input"
                min="0"
                max="${maxVal}"
                step="0.5"
                placeholder="0-${maxVal}"
                value="${escapeHtml(val)}"
                data-code="${escapeHtml(sub.code)}"
                data-field="${field}"
                data-max="${maxVal}"
                aria-label="${escapeHtml(sub.name)} ${field}"
              />
            </td>
          `;
        })
        .join("");

      const ltp = `${sub.hours.l || "-"}-${sub.hours.t || "-"}-${sub.hours.p || "-"}`;

      return `
        <tr data-row="${escapeHtml(sub.code)}">
          <td><strong>${escapeHtml(sub.code)}</strong></td>
          <td>${escapeHtml(sub.category)}</td>
          <td class="text-left">${escapeHtml(sub.name)}</td>
          ${cells}
          <td><strong data-row-total="${escapeHtml(sub.code)}">0</strong> / ${sub.totalMax}</td>
          <td>${ltp}</td>
          <td>${sub.credits}</td>
          <td>
            <select class="flag-select" data-flag-code="${escapeHtml(sub.code)}" aria-label="Status flag">
              <option value="" ${currentFlag === "" ? "selected" : ""}>Regular</option>
              <option value="#" ${currentFlag === "#" ? "selected" : ""}># Grace</option>
              <option value="»" ${currentFlag === "»" ? "selected" : ""}>» Carried Fwd</option>
              <option value="I" ${currentFlag === "I" ? "selected" : ""}>I Incomplete</option>
              <option value="W" ${currentFlag === "W" ? "selected" : ""}>W Withdrawal</option>
              <option value="Φ" ${currentFlag === "Φ" ? "selected" : ""}>Φ UFM</option>
            </select>
          </td>
          <td>
            <span class="grade-pill grade-empty" data-row-grade="${escapeHtml(sub.code)}">&mdash;</span>
            <small class="grade-desc" data-row-desc="${escapeHtml(sub.code)}"></small>
          </td>
          ${
            isOther
              ? `<td class="no-print"><button class="delete-btn" data-remove-subject="${escapeHtml(sub.code)}" type="button" title="Remove subject">&times;</button></td>`
              : ""
          }
        </tr>
      `;
    })
    .join("");

  updateMarksSummary();
}

function updateMarksSummary() {
  const ws = activeWS();
  const obtTotals = { thEnd: 0, thMid: 0, thQuiz: 0, prEnd: 0, prLab: 0, grand: 0 };
  const maxTotals = { thEnd: 0, thMid: 0, thQuiz: 0, prEnd: 0, prLab: 0, grand: 0, l: 0, t: 0, p: 0, credits: 0 };

  let currentCredits = 0;
  let currentWeightedGP = 0;
  let anyEvaluated = false;
  const programme = state.profile.programme || "B.Tech";

  ws.subjects.forEach((sub) => {
    maxTotals.thEnd += sub.max.thEnd || 0;
    maxTotals.thMid += sub.max.thMid || 0;
    maxTotals.thQuiz += sub.max.thQuiz || 0;
    maxTotals.prEnd += sub.max.prEnd || 0;
    maxTotals.prLab += sub.max.prLab || 0;
    maxTotals.grand += sub.totalMax || 0;
    maxTotals.l += sub.hours.l || 0;
    maxTotals.t += sub.hours.t || 0;
    maxTotals.p += sub.hours.p || 0;
    maxTotals.credits += sub.credits || 0;

    const m = ws.marks[sub.code] || {};
    const flag = ws.flags[sub.code] || "";
    const isZeroOverride = flag === "I" || flag === "W" || flag === "Φ";
    const activeFields = ["thEnd", "thMid", "thQuiz", "prEnd", "prLab"].filter((f) => sub.max[f] > 0);

    let subObt = 0;
    let hasMarks = false;
    activeFields.forEach((f) => {
      const raw = m[f];
      if (raw !== "" && raw !== null && raw !== undefined && !Number.isNaN(Number(raw))) {
        const val = Math.min(sub.max[f], Math.max(0, Number(raw)));
        subObt += val;
        obtTotals[f] += val;
        hasMarks = true;
      }
    });

    obtTotals.grand += subObt;

    const totalEl = document.querySelector(`[data-row-total="${CSS.escape(sub.code)}"]`);
    const gradeEl = document.querySelector(`[data-row-grade="${CSS.escape(sub.code)}"]`);
    const descEl = document.querySelector(`[data-row-desc="${CSS.escape(sub.code)}"]`);

    if (totalEl) totalEl.textContent = formatNum(subObt);

    if (hasMarks || isZeroOverride) {
      anyEvaluated = true;
      const rawPct = sub.totalMax > 0 ? (subObt / sub.totalMax) * 100 : 0;
      const grade = getPiemrGrade(rawPct, flag, programme);
      currentCredits += sub.credits;
      currentWeightedGP += grade.gp * sub.credits;

      if (gradeEl) {
        gradeEl.textContent = `${grade.letter} (${grade.gp})`;
        gradeEl.className = `grade-pill ${
          grade.tone === "fail" ? "grade-fail" : grade.tone === "marginal" ? "grade-marginal" : ""
        }`;
      }
      if (descEl) {
        descEl.textContent = isZeroOverride ? grade.desc : `${Math.round(rawPct)}% • ${grade.desc}`;
      }
    } else {
      if (gradeEl) {
        gradeEl.textContent = "—";
        gradeEl.className = "grade-pill grade-empty";
      }
      if (descEl) descEl.textContent = "";
    }
  });

  document.getElementById("sum-th-end").textContent = formatNum(obtTotals.thEnd);
  document.getElementById("sum-th-mid").textContent = formatNum(obtTotals.thMid);
  document.getElementById("sum-th-quiz").textContent = formatNum(obtTotals.thQuiz);
  document.getElementById("sum-pr-end").textContent = formatNum(obtTotals.prEnd);
  document.getElementById("sum-pr-lab").textContent = formatNum(obtTotals.prLab);
  document.getElementById("sum-total-obt").textContent = formatNum(obtTotals.grand);

  document.getElementById("max-th-end").textContent = formatNum(maxTotals.thEnd);
  document.getElementById("max-th-mid").textContent = formatNum(maxTotals.thMid);
  document.getElementById("max-th-quiz").textContent = formatNum(maxTotals.thQuiz);
  document.getElementById("max-pr-end").textContent = formatNum(maxTotals.prEnd);
  document.getElementById("max-pr-lab").textContent = formatNum(maxTotals.prLab);
  document.getElementById("max-total").textContent = formatNum(maxTotals.grand);
  document.getElementById("max-ltp").textContent = `${maxTotals.l}-${maxTotals.t}-${maxTotals.p}`;
  document.getElementById("max-credits").textContent = formatNum(maxTotals.credits);

  const rawMarksPct = maxTotals.grand > 0 ? (obtTotals.grand / maxTotals.grand) * 100 : 0;
  const currentSgpa = anyEvaluated && currentCredits > 0 ? currentWeightedGP / currentCredits : 0;

  let cgpaNum = 0;
  let cgpaDen = 0;
  state.priorSemesters.forEach((sem) => {
    const sg = Number(sem.sgpa);
    const cr = Number(sem.credits);
    if (sem.sgpa !== "" && !Number.isNaN(sg) && cr > 0) {
      cgpaNum += sg * cr;
      cgpaDen += cr;
    }
  });
  if (anyEvaluated && currentCredits > 0) {
    cgpaNum += currentSgpa * currentCredits;
    cgpaDen += currentCredits;
  }

  const cgpa = cgpaDen > 0 ? cgpaNum / cgpaDen : 0;
  document.getElementById("kpi-total-marks").textContent = `${formatNum(obtTotals.grand)} / ${formatNum(maxTotals.grand)}`;
  document.getElementById("kpi-raw-pct").textContent = `${rawMarksPct.toFixed(1)}% raw`;
  document.getElementById("kpi-sgpa").textContent = currentSgpa.toFixed(2);
  document.getElementById("kpi-cgpa").textContent = cgpa.toFixed(2);
  document.getElementById("kpi-eq-pct").textContent = `${(cgpa * 10).toFixed(1)}%`;
}

// Effective attendance combining regular classes + approved duty leave (replaces absent) + approved makeup (adds session)
function getSubjectAttendanceStats(ws, code) {
  const reg = ws.attendance[code] || { attended: 0, total: 0 };
  let approvedDuty = 0;
  let approvedMakeup = 0;

  (ws.replacements || []).forEach((r) => {
    if (r.subjectCode === code && r.status === "Approved") {
      if (r.type === "duty") approvedDuty += Number(r.classes) || 0;
      else approvedMakeup += Number(r.classes) || 0;
    }
  });

  const effectiveAttended = reg.attended + approvedDuty + approvedMakeup;
  const effectiveTotal = Math.max(reg.total, reg.attended + approvedDuty) + approvedMakeup;

  return {
    regAttended: reg.attended,
    regTotal: reg.total,
    approvedDuty,
    approvedMakeup,
    approvedTotal: approvedDuty + approvedMakeup,
    effectiveAttended,
    effectiveTotal
  };
}

function renderAttendanceAndReplacements() {
  const ws = activeWS();
  const grid = document.getElementById("attendance-grid");
  const activeSubjects = ws.subjects.filter((s) => s.hours.l + s.hours.t + s.hours.p > 0);
  const weeklyHrs = activeSubjects.reduce((acc, s) => acc + s.hours.l + s.hours.t + s.hours.p, 0);
  document.getElementById("total-weekly-hours").textContent = weeklyHrs;

  let regSumAtt = 0;
  let regSumTot = 0;
  let effSumAtt = 0;
  let effSumTot = 0;

  if (activeSubjects.length === 0) {
    grid.innerHTML = `<div class="empty-state">No subjects with weekly contact hours in the active scheme.</div>`;
  } else {
    grid.innerHTML = activeSubjects
      .map((sub) => {
        const stats = getSubjectAttendanceStats(ws, sub.code);
        regSumAtt += stats.regAttended;
        regSumTot += stats.regTotal;
        effSumAtt += stats.effectiveAttended;
        effSumTot += stats.effectiveTotal;

        const effPct = stats.effectiveTotal > 0 ? (stats.effectiveAttended / stats.effectiveTotal) * 100 : null;
        const regPct = stats.regTotal > 0 ? (stats.regAttended / stats.regTotal) * 100 : null;

        const badgeClass = effPct === null ? "att-neutral" : effPct >= 75 ? "att-safe" : "att-low";
        const badgeText = effPct === null ? "No classes" : `${effPct.toFixed(1)}%`;

        let guidance = "Log classes to track 75% eligibility.";
        if (effPct !== null) {
          if (effPct >= 75) {
            const canMiss = Math.floor(stats.effectiveAttended / 0.75 - stats.effectiveTotal);
            guidance =
              canMiss > 0
                ? `Safe: can miss up to ${canMiss} class${canMiss > 1 ? "es" : ""}.`
                : "On target: attend next class to stay >= 75%.";
          } else {
            const dutyNeeded = Math.ceil(0.75 * stats.effectiveTotal - stats.effectiveAttended);
            const makeupNeeded = Math.ceil((0.75 * stats.effectiveTotal - stats.effectiveAttended) / 0.25);
            guidance = `Below 75%: need ${dutyNeeded} duty-leave replacement${dutyNeeded > 1 ? "s" : ""} OR attend ${makeupNeeded} upcoming/makeup class${makeupNeeded > 1 ? "es" : ""}.`;
          }
        }

        const repChip =
          stats.approvedTotal > 0
            ? `<span class="rep-chip">+${stats.approvedDuty} Duty / +${stats.approvedMakeup} Makeup (Reg: ${regPct !== null ? regPct.toFixed(1) + "%" : "0%"})</span>`
            : "";

        const hrs = sub.hours.l + sub.hours.t + sub.hours.p;
        return `
          <article class="att-card">
            <div class="att-head">
              <div>
                <div class="att-title">${escapeHtml(sub.name)}</div>
                <small class="muted">${escapeHtml(sub.code)} &bull; ${hrs} hrs/wk (${sub.hours.l}L-${sub.hours.t}T-${sub.hours.p}P)</small>
              </div>
              <span class="att-badge ${badgeClass}">${badgeText}</span>
            </div>
            ${repChip}
            <div class="progress-track">
              <div class="progress-fill" style="width: ${effPct ? Math.min(100, effPct) : 0}%; background: ${effPct !== null && effPct < 75 ? "var(--danger)" : "var(--accent)"};"></div>
            </div>
            <small class="muted">${guidance}</small>
            <div class="att-actions">
              <span><strong>${stats.effectiveAttended}</strong> / ${stats.effectiveTotal} eff.</span>
              <div class="att-btn-group no-print">
                <button class="mini-btn" data-att-code="${escapeHtml(sub.code)}" data-att-action="present" type="button">+ Present</button>
                <button class="mini-btn" data-att-code="${escapeHtml(sub.code)}" data-att-action="absent" type="button">+ Absent</button>
                <button class="mini-btn" data-att-code="${escapeHtml(sub.code)}" data-att-action="reset" type="button">Reset</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  const regOverallPct = regSumTot > 0 ? (regSumAtt / regSumTot) * 100 : 0;
  const effOverallPct = effSumTot > 0 ? (effSumAtt / effSumTot) * 100 : 0;
  const boost = effOverallPct - regOverallPct;

  document.getElementById("attendance-regular-pct").textContent = `${regOverallPct.toFixed(1)}%`;
  document.getElementById("attendance-overall-pct").textContent = `${effOverallPct.toFixed(1)}% (${effSumAtt}/${effSumTot})`;
  const bar = document.getElementById("attendance-overall-bar");
  bar.style.width = `${Math.min(100, effOverallPct)}%`;
  bar.style.background = effSumTot > 0 && effOverallPct < 75 ? "var(--danger)" : "var(--accent)";

  let dutyHrs = 0;
  let makeupHrs = 0;
  let pendingHrs = 0;
  (ws.replacements || []).forEach((r) => {
    const hrs = Number(r.classes) || 0;
    if (r.status === "Approved") {
      if (r.type === "duty") dutyHrs += hrs;
      else makeupHrs += hrs;
    } else if (r.status === "Pending") {
      pendingHrs += hrs;
    }
  });

  document.getElementById("rep-duty-hrs").textContent = dutyHrs;
  document.getElementById("rep-makeup-hrs").textContent = makeupHrs;
  document.getElementById("rep-pending-hrs").textContent = pendingHrs;
  document.getElementById("rep-boost-pct").textContent = `${boost >= 0 ? "+" : ""}${boost.toFixed(1)}%`;

  const tbody = document.getElementById("replacement-tbody");
  if (!ws.replacements || ws.replacements.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" class="muted" style="padding:1.25rem;">No replacement or duty-leave entries logged yet for this scheme.</td></tr>`;
    return;
  }

  const sorted = [...ws.replacements].sort((a, b) => b.date.localeCompare(a.date));
  tbody.innerHTML = sorted
    .map((r) => {
      const subObj = ws.subjects.find((s) => s.code === r.subjectCode);
      const subLabel = subObj ? `${subObj.code} — ${subObj.name}` : r.subjectCode;
      const typeLabel = r.type === "duty" ? "Duty Leave" : "Makeup Class";

      return `
        <tr>
          <td>${escapeHtml(r.date)}</td>
          <td class="text-left"><strong>${escapeHtml(subLabel)}</strong></td>
          <td><span class="badge">${typeLabel}</span></td>
          <td class="text-left">
            <div>${escapeHtml(r.reason)}</div>
            ${r.note ? `<small class="muted">${escapeHtml(r.note)}</small>` : ""}
          </td>
          <td><strong>${r.classes}</strong></td>
          <td>
            <select class="rep-status-select status-${escapeHtml(r.status)}" data-rep-status="${r.id}" aria-label="Approval status">
              <option value="Pending" ${r.status === "Pending" ? "selected" : ""}>Pending</option>
              <option value="Approved" ${r.status === "Approved" ? "selected" : ""}>Approved</option>
              <option value="Rejected" ${r.status === "Rejected" ? "selected" : ""}>Rejected</option>
            </select>
          </td>
          <td class="no-print">
            <button class="delete-btn" data-del-rep="${r.id}" type="button" aria-label="Delete entry">&times;</button>
          </td>
        </tr>
      `;
    })
    .join("");
}

function populateSubjectDropdowns() {
  const ws = activeWS();
  const subjectOptions = ws.subjects.map(
    (s) => `<option value="${escapeHtml(s.code)}">${escapeHtml(s.code)} — ${escapeHtml(s.name)}</option>`
  );

  document.getElementById("deadline-subject").innerHTML = [
    `<option value="General">General / College</option>`,
    ...subjectOptions
  ].join("");

  const contactSubjects = ws.subjects.filter((s) => s.hours.l + s.hours.t + s.hours.p > 0);
  const repOptions = (contactSubjects.length > 0 ? contactSubjects : ws.subjects).map(
    (s) => `<option value="${escapeHtml(s.code)}">${escapeHtml(s.code)} — ${escapeHtml(s.name)}</option>`
  );
  document.getElementById("rep-subject").innerHTML =
    repOptions.length > 0 ? repOptions.join("") : `<option value="">Add subjects first</option>`;
}

function renderDeadlines() {
  const list = document.getElementById("deadline-list");
  if (state.deadlines.length === 0) {
    list.innerHTML = `<li class="empty-state">No deadlines added yet.</li>`;
    return;
  }
  const sorted = [...state.deadlines].sort((a, b) => a.date.localeCompare(b.date));
  list.innerHTML = sorted
    .map(
      (item) => `
      <li class="item-row ${item.done ? "done" : ""}">
        <label class="item-left">
          <input type="checkbox" data-toggle-deadline="${item.id}" ${item.done ? "checked" : ""} />
          <span class="badge">${escapeHtml(item.subject)}</span>
          <span class="item-text">${escapeHtml(item.title)}</span>
          <small class="muted">Due: ${escapeHtml(item.date)}</small>
        </label>
        <button class="delete-btn no-print" data-del-deadline="${item.id}" type="button" aria-label="Delete">&times;</button>
      </li>
    `
    )
    .join("");
}

function renderProjects() {
  const grid = document.getElementById("project-grid");
  const searchTerm = document.getElementById("project-search").value.trim().toLowerCase();
  const sortBy = document.getElementById("project-sort").value;

  let filtered = state.projects.filter((p) => {
    const matchesCategory = activeCategory === "All" || p.category === activeCategory;
    const haystack = `${p.title} ${p.summary} ${p.notes} ${p.tech.join(" ")}`.toLowerCase();
    return matchesCategory && haystack.includes(searchTerm);
  });

  if (sortBy === "date-desc") filtered.sort((a, b) => b.date.localeCompare(a.date));
  else if (sortBy === "date-asc") filtered.sort((a, b) => a.date.localeCompare(b.date));
  else if (sortBy === "status") filtered.sort((a, b) => a.status.localeCompare(b.status));

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state">No entries yet. Click <strong>+ Add Entry</strong> above to showcase a project or certificate.</div>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (p) => `
      <article class="project-card">
        <div>
          <div class="card-top">
            <span class="badge">${escapeHtml(p.category)}</span>
            <span class="badge badge-status">${escapeHtml(p.status)}</span>
          </div>
          <h3>${escapeHtml(p.title)}</h3>
          <p>${escapeHtml(p.summary)}</p>
        </div>
        <div>
          <div class="pill-group">${p.tech.map((t) => `<span class="pill">${escapeHtml(t)}</span>`).join("")}</div>
          <div class="card-footer">
            <span class="muted">${escapeHtml(p.date)}</span>
            <button class="btn-link no-print" data-open-modal="${p.id}" type="button">View Details &rarr;</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

function openProjectModal(projectId) {
  const project = state.projects.find((p) => p.id === Number(projectId));
  if (!project) return;
  currentModalProjectId = project.id;

  document.getElementById("modal-category").textContent = project.category;
  document.getElementById("modal-status").textContent = project.status;
  document.getElementById("modal-title").textContent = project.title;
  document.getElementById("modal-date").textContent = `Timeline: ${project.date}`;
  document.getElementById("modal-summary").textContent = project.summary;
  document.getElementById("modal-notes").textContent = project.notes;
  document.getElementById("modal-tech").innerHTML = project.tech.map((t) => `<span class="pill">${escapeHtml(t)}</span>`).join("");

  const link = document.getElementById("modal-link");
  if (project.repo) {
    link.href = project.repo;
    link.classList.remove("hidden");
  } else {
    link.classList.add("hidden");
  }
  document.getElementById("project-modal").showModal();
}

function renderStudy() {
  document.getElementById("study-count").textContent = state.studyCount;
  const total = state.studyTopics.length;
  const done = state.studyTopics.filter((t) => t.done).length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  document.getElementById("study-progress-bar").style.width = `${pct}%`;
  document.getElementById("study-progress-text").textContent = `${pct}%`;

  document.getElementById("study-list").innerHTML = state.studyTopics
    .map(
      (t) => `
      <li class="check-row">
        <label>
          <input type="checkbox" data-toggle-study="${t.id}" ${t.done ? "checked" : ""} />
          <span>${escapeHtml(t.label)}</span>
        </label>
        <button class="delete-btn no-print" data-del-study="${t.id}" type="button" aria-label="Delete">&times;</button>
      </li>
    `
    )
    .join("");
}

function renderHabits() {
  document.getElementById("habit-streak").textContent = state.habitStreak;
  document.getElementById("habit-list").innerHTML = state.habits
    .map(
      (h) => `
      <li class="check-row">
        <label>
          <input type="checkbox" data-toggle-habit="${h.id}" ${h.done ? "checked" : ""} />
          <span>${escapeHtml(h.label)}</span>
        </label>
        <button class="delete-btn no-print" data-del-habit="${h.id}" type="button" aria-label="Delete">&times;</button>
      </li>
    `
    )
    .join("");
}

function renderRoutine() {
  document.getElementById("routine-morning").value = state.routine.morning;
  document.getElementById("routine-college").value = state.routine.college;
  document.getElementById("routine-evening").value = state.routine.evening;
  document.getElementById("routine-night").value = state.routine.night;
}

function renderWorkspaceViews() {
  renderModeUI();
  renderProfile();
  populateSubjectDropdowns();
  buildMarksTable();
  renderAttendanceAndReplacements();
}

function renderAll() {
  applyTheme();
  renderPriorSemesters();
  renderWorkspaceViews();
  renderDeadlines();
  renderProjects();
  renderStudy();
  renderHabits();
  renderRoutine();
}

function downloadCsvTemplate() {
  const csv = [
    "code,category,name,thEnd,thMid,thQuiz,prEnd,prLab,l,t,p,credits",
    'P25EC301,BSC-5,"Mathematics-III",70,20,10,0,0,3,1,0,4',
    'P25EC302,PCC-1,"Electronic Devices & Circuits",70,20,10,30,20,3,0,2,4',
    'P25EC303,PCC-2,"Digital System Design",70,20,10,30,20,3,0,2,4',
    'P25EC304,PCC-3,"Network Analysis",70,20,10,0,0,3,0,0,3',
    'P25EC305,PCC-4,"Embedded Systems Lab",0,0,0,30,20,0,0,4,2',
    'P25EC306,SS-3,"Micro Credential-I",0,0,0,0,50,0,0,0,2'
  ].join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "other-branch-subject-criteria-template.csv";
  a.click();
  URL.revokeObjectURL(url);
}

function setupEventListeners() {
  // Topbar
  document.getElementById("theme-toggle").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    applyTheme();
  });

  document.getElementById("btn-print").addEventListener("click", () => window.print());

  document.getElementById("btn-sample").addEventListener("click", () => {
    state = createDemoState();
    saveState();
    renderAll();
  });

  document.getElementById("btn-reset").addEventListener("click", () => {
    if (!confirm("Reset all student data to a blank dashboard?")) return;
    state = createBlankState();
    saveState();
    renderAll();
  });

  document.getElementById("btn-export").addEventListener("click", () => {
    const slug = (state.profile.name || "student").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${slug || "student"}-piemr-academic-hub.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById("import-file").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);
        const base = createBlankState();
        state = {
          ...base,
          ...imported,
          profile: { ...base.profile, ...(imported.profile || {}) },
          priorSemesters: Array.isArray(imported.priorSemesters) ? imported.priorSemesters : base.priorSemesters,
          workspaces: {
            cse: { ...base.workspaces.cse, ...(imported.workspaces?.cse || {}) },
            other: { ...base.workspaces.other, ...(imported.workspaces?.other || {}) }
          },
          routine: { ...base.routine, ...(imported.routine || {}) }
        };
        syncWorkspaceMaps(state.workspaces.cse);
        syncWorkspaceMaps(state.workspaces.other);
        saveState();
        renderAll();
      } catch {
        alert("Invalid JSON backup file.");
      }
      e.target.value = "";
    };
    reader.readAsText(file);
  });

  // Profile
  let profileTimer;
  document.getElementById("profile-form").addEventListener("input", () => {
    state.profile = {
      name: document.getElementById("student-name").value.trim(),
      enroll: document.getElementById("student-enroll").value.trim(),
      branch: document.getElementById("student-branch").value.trim(),
      programme: document.getElementById("student-programme").value,
      section: document.getElementById("student-section").value.trim(),
      github: document.getElementById("student-github").value.trim()
    };
    saveState();
    renderProfile();
    updateMarksSummary();

    const msg = document.getElementById("profile-saved-msg");
    msg.textContent = "Saved";
    clearTimeout(profileTimer);
    profileTimer = setTimeout(() => (msg.textContent = ""), 1500);
  });

  // Prior semesters
  document.getElementById("btn-add-prior-sem").addEventListener("click", () => {
    state.priorSemesters.push({
      id: Date.now(),
      label: `Semester ${state.priorSemesters.length + 1}`,
      sgpa: "",
      credits: 20
    });
    saveState();
    renderPriorSemesters();
  });

  document.getElementById("prior-sem-list").addEventListener("input", (e) => {
    const row = e.target.closest(".prior-sem-row");
    if (!row) return;
    const sem = state.priorSemesters.find((s) => s.id === Number(row.dataset.priorId));
    if (!sem) return;
    sem[e.target.dataset.priorField] = e.target.value;
    saveState();
    updateMarksSummary();
  });

  document.getElementById("prior-sem-list").addEventListener("click", (e) => {
    const delId = e.target.dataset.delPrior;
    if (!delId) return;
    state.priorSemesters = state.priorSemesters.filter((s) => s.id !== Number(delId));
    saveState();
    renderPriorSemesters();
    updateMarksSummary();
  });

  // Scheme Mode Switcher
  document.querySelector(".mode-switcher").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-scheme-mode]");
    if (!btn) return;
    state.activeMode = btn.dataset.schemeMode;
    saveState();
    renderWorkspaceViews();
  });

  // Other Branch Controls
  document.getElementById("other-branch-title").addEventListener("input", (e) => {
    state.workspaces.other.title = e.target.value.trim() || "Other Branch Custom Scheme";
    saveState();
    renderProfile();
    document.getElementById("active-scheme-subtitle").textContent = `Active Scheme: ${activeWS().title} (${activeWS().subjects.length} Subjects)`;
  });

  document.getElementById("btn-download-template").addEventListener("click", downloadCsvTemplate);

  document.getElementById("upload-scheme-file").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const { title, subjects } = parseUploadedSchemeFile(file.name, reader.result);
        state.workspaces.other.title = title;
        state.workspaces.other.subjects = subjects;
        syncWorkspaceMaps(state.workspaces.other);
        state.activeMode = "other";
        saveState();
        renderWorkspaceViews();
        showSchemeFeedback(`Uploaded ${subjects.length} subjects from "${file.name}".`);
      } catch (err) {
        showSchemeFeedback(err.message || "Could not parse scheme file.", true);
      }
      e.target.value = "";
    };
    reader.readAsText(file);
  });

  document.getElementById("upload-scheme-image").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      document.getElementById("scheme-image-preview").src = reader.result;
      document.getElementById("scheme-image-preview-wrap").classList.remove("hidden");
      document.getElementById("custom-subject-form").classList.remove("hidden");
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  });

  document.getElementById("btn-close-scheme-image").addEventListener("click", () => {
    document.getElementById("scheme-image-preview-wrap").classList.add("hidden");
  });

  document.getElementById("btn-toggle-paste").addEventListener("click", () => {
    document.getElementById("paste-scheme-form").classList.toggle("hidden");
  });

  document.getElementById("paste-scheme-form").addEventListener("submit", (e) => {
    e.preventDefault();
    try {
      const subjects = parseTabularSubjects(document.getElementById("paste-scheme-text").value);
      state.workspaces.other.subjects = subjects;
      syncWorkspaceMaps(state.workspaces.other);
      saveState();
      renderWorkspaceViews();
      e.target.reset();
      e.target.classList.add("hidden");
      showSchemeFeedback(`Imported ${subjects.length} subjects from pasted data.`);
    } catch (err) {
      showSchemeFeedback(err.message || "Could not parse pasted rows.", true);
    }
  });

  document.getElementById("btn-toggle-custom-subject").addEventListener("click", () => {
    document.getElementById("custom-subject-form").classList.toggle("hidden");
  });

  document.getElementById("custom-subject-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const ws = state.workspaces.other;
    const rec = normalizeSubjectRecord(
      {
        code: document.getElementById("cs-code").value,
        category: document.getElementById("cs-category").value,
        name: document.getElementById("cs-name").value,
        credits: document.getElementById("cs-credits").value,
        thEnd: document.getElementById("cs-th-end").value,
        thMid: document.getElementById("cs-th-mid").value,
        thQuiz: document.getElementById("cs-th-quiz").value,
        prEnd: document.getElementById("cs-pr-end").value,
        prLab: document.getElementById("cs-pr-lab").value,
        l: document.getElementById("cs-l").value,
        t: document.getElementById("cs-t").value,
        p: document.getElementById("cs-p").value
      },
      ws.subjects.length
    );

    if (!rec) {
      showSchemeFeedback("Enter a valid code, name, credits (>0), and at least one mark component (>0).", true);
      return;
    }
    if (ws.subjects.some((s) => s.code === rec.code)) {
      showSchemeFeedback(`Code "${rec.code}" already exists in Other Branch scheme.`, true);
      return;
    }

    ws.subjects.push(rec);
    syncWorkspaceMaps(ws);
    saveState();
    renderWorkspaceViews();
    e.target.reset();
    showSchemeFeedback(`Added "${rec.code} — ${rec.name}".`);
  });

  document.getElementById("btn-load-sample-branch").addEventListener("click", () => {
    state.workspaces.other = createWorkspace("B.Tech ECE Semester-III (Sample)", SAMPLE_ECE_SUBJECTS);
    state.activeMode = "other";
    saveState();
    renderWorkspaceViews();
    showSchemeFeedback("Loaded editable ECE Semester-III sample criteria.");
  });

  document.getElementById("btn-clear-other-subjects").addEventListener("click", () => {
    if (!confirm("Clear all subjects in the Other Branch workspace?")) return;
    state.workspaces.other = createWorkspace("Other Branch Custom Scheme", []);
    saveState();
    renderWorkspaceViews();
  });

  // Marks & Subject deletion
  document.getElementById("marks-tbody").addEventListener("input", (e) => {
    const input = e.target.closest(".mark-input");
    if (!input) return;
    const ws = activeWS();
    const { code, field, max } = input.dataset;
    const maxNum = Number(max);
    let val = input.value;

    if (val !== "") {
      let parsed = Number(val);
      if (parsed > maxNum) {
        parsed = maxNum;
        input.value = String(maxNum);
      } else if (parsed < 0) {
        parsed = 0;
        input.value = "0";
      }
      val = parsed;
    }

    if (!ws.marks[code]) ws.marks[code] = {};
    ws.marks[code][field] = val;
    saveState();
    updateMarksSummary();
  });

  document.getElementById("marks-tbody").addEventListener("change", (e) => {
    const select = e.target.closest(".flag-select");
    if (!select) return;
    activeWS().flags[select.dataset.flagCode] = select.value;
    saveState();
    updateMarksSummary();
  });

  document.getElementById("marks-tbody").addEventListener("click", (e) => {
    const code = e.target.dataset.removeSubject;
    if (!code || state.activeMode !== "other") return;
    const ws = state.workspaces.other;
    ws.subjects = ws.subjects.filter((s) => s.code !== code);
    delete ws.marks[code];
    delete ws.flags[code];
    delete ws.attendance[code];
    saveState();
    renderWorkspaceViews();
  });

  document.getElementById("btn-clear-marks").addEventListener("click", () => {
    const ws = activeWS();
    ws.subjects.forEach((s) => {
      ws.marks[s.code] = { thEnd: "", thMid: "", thQuiz: "", prEnd: "", prLab: "" };
      ws.flags[s.code] = "";
    });
    saveState();
    buildMarksTable();
  });

  // Regular Attendance
  document.getElementById("attendance-grid").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-att-code]");
    if (!btn) return;
    const ws = activeWS();
    const { attCode, attAction } = btn.dataset;
    if (!ws.attendance[attCode]) ws.attendance[attCode] = { attended: 0, total: 0 };

    if (attAction === "present") {
      ws.attendance[attCode].attended += 1;
      ws.attendance[attCode].total += 1;
    } else if (attAction === "absent") {
      ws.attendance[attCode].total += 1;
    } else if (attAction === "reset") {
      ws.attendance[attCode] = { attended: 0, total: 0 };
    }
    saveState();
    renderAttendanceAndReplacements();
  });

  // Replacement Attendance
  document.getElementById("replacement-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const subjectCode = document.getElementById("rep-subject").value;
    const date = document.getElementById("rep-date").value;
    const type = document.getElementById("rep-type").value;
    const classes = Math.max(1, Number(document.getElementById("rep-classes").value) || 1);
    const reason = document.getElementById("rep-reason").value.trim();
    const status = document.getElementById("rep-status").value;
    const note = document.getElementById("rep-note").value.trim();

    if (!subjectCode || !date || !reason) return;
    const ws = activeWS();
    ws.replacements.unshift({ id: Date.now(), subjectCode, date, type, classes, reason, status, note });
    saveState();
    renderAttendanceAndReplacements();
    e.target.reset();
    document.getElementById("rep-classes").value = "1";
  });

  document.getElementById("replacement-tbody").addEventListener("change", (e) => {
    const id = e.target.dataset.repStatus;
    if (!id) return;
    const item = activeWS().replacements.find((r) => r.id === Number(id));
    if (item) item.status = e.target.value;
    saveState();
    renderAttendanceAndReplacements();
  });

  document.getElementById("replacement-tbody").addEventListener("click", (e) => {
    const id = e.target.dataset.delRep;
    if (!id) return;
    const ws = activeWS();
    ws.replacements = ws.replacements.filter((r) => r.id !== Number(id));
    saveState();
    renderAttendanceAndReplacements();
  });

  // Deadlines
  document.getElementById("deadline-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const subject = document.getElementById("deadline-subject").value;
    const title = document.getElementById("deadline-title").value.trim();
    const date = document.getElementById("deadline-date").value;
    if (!title || !date) return;
    state.deadlines.push({ id: Date.now(), subject, title, date, done: false });
    saveState();
    renderDeadlines();
    e.target.reset();
  });

  document.getElementById("deadline-list").addEventListener("click", (e) => {
    const toggleId = e.target.dataset.toggleDeadline;
    if (toggleId) {
      const target = state.deadlines.find((d) => d.id === Number(toggleId));
      if (target) target.done = e.target.checked;
      saveState();
      renderDeadlines();
    }
    const delId = e.target.dataset.delDeadline;
    if (delId) {
      state.deadlines = state.deadlines.filter((d) => d.id !== Number(delId));
      saveState();
      renderDeadlines();
    }
  });

  // Projects
  document.getElementById("toggle-add-project").addEventListener("click", () => {
    document.getElementById("add-project-form").classList.toggle("hidden");
  });

  document.getElementById("add-project-form").addEventListener("submit", (e) => {
    e.preventDefault();
    state.projects.unshift({
      id: Date.now(),
      title: document.getElementById("proj-title").value.trim(),
      category: document.getElementById("proj-category").value,
      status: document.getElementById("proj-status").value,
      date: document.getElementById("proj-date").value,
      tech: document.getElementById("proj-tech").value.split(",").map((t) => t.trim()).filter(Boolean),
      summary: document.getElementById("proj-summary").value.trim(),
      notes: document.getElementById("proj-notes").value.trim(),
      repo: document.getElementById("proj-repo").value.trim()
    });
    saveState();
    renderProjects();
    e.target.reset();
    e.target.classList.add("hidden");
  });

  document.getElementById("filter-tabs").addEventListener("click", (e) => {
    const tab = e.target.closest(".tab");
    if (!tab) return;
    activeCategory = tab.dataset.category;
    document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    renderProjects();
  });

  document.getElementById("project-search").addEventListener("input", renderProjects);
  document.getElementById("project-sort").addEventListener("change", renderProjects);

  document.getElementById("project-grid").addEventListener("click", (e) => {
    if (e.target.dataset.openModal) openProjectModal(e.target.dataset.openModal);
  });

  const modal = document.getElementById("project-modal");
  document.getElementById("modal-close").addEventListener("click", () => modal.close());
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.close();
  });
  document.getElementById("modal-delete").addEventListener("click", () => {
    if (currentModalProjectId === null) return;
    state.projects = state.projects.filter((p) => p.id !== currentModalProjectId);
    saveState();
    renderProjects();
    modal.close();
  });

  // Study
  document.getElementById("study-inc").addEventListener("click", () => {
    state.studyCount += 1;
    saveState();
    renderStudy();
  });
  document.getElementById("study-dec").addEventListener("click", () => {
    state.studyCount = Math.max(0, state.studyCount - 1);
    saveState();
    renderStudy();
  });
  document.getElementById("study-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const label = document.getElementById("study-input").value.trim();
    if (!label) return;
    state.studyTopics.push({ id: `t_${Date.now()}`, label, done: false });
    saveState();
    renderStudy();
    e.target.reset();
  });
  document.getElementById("study-list").addEventListener("click", (e) => {
    if (e.target.dataset.toggleStudy) {
      const topic = state.studyTopics.find((t) => t.id === e.target.dataset.toggleStudy);
      if (topic) topic.done = e.target.checked;
      saveState();
      renderStudy();
    }
    if (e.target.dataset.delStudy) {
      state.studyTopics = state.studyTopics.filter((t) => t.id !== e.target.dataset.delStudy);
      saveState();
      renderStudy();
    }
  });

  // Habits
  document.getElementById("habit-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const label = document.getElementById("habit-input").value.trim();
    if (!label) return;
    state.habits.push({ id: `h_${Date.now()}`, label, done: false });
    saveState();
    renderHabits();
    e.target.reset();
  });
  document.getElementById("habit-list").addEventListener("click", (e) => {
    if (e.target.dataset.toggleHabit) {
      const habit = state.habits.find((h) => h.id === e.target.dataset.toggleHabit);
      if (habit) habit.done = e.target.checked;
      saveState();
      renderHabits();
    }
    if (e.target.dataset.delHabit) {
      state.habits = state.habits.filter((h) => h.id !== e.target.dataset.delHabit);
      saveState();
      renderHabits();
    }
  });
  document.getElementById("log-streak-btn").addEventListener("click", () => {
    state.habitStreak += 1;
    saveState();
    renderHabits();
  });

  // Routine
  document.getElementById("save-routine-btn").addEventListener("click", () => {
    state.routine = {
      morning: document.getElementById("routine-morning").value.trim(),
      college: document.getElementById("routine-college").value.trim(),
      evening: document.getElementById("routine-evening").value.trim(),
      night: document.getElementById("routine-night").value.trim()
    };
    saveState();
    const status = document.getElementById("routine-status");
    status.textContent = "Saved!";
    setTimeout(() => (status.textContent = ""), 1800);
  });
}

function init() {
  renderAll();
  setupEventListeners();
}

init();