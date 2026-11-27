const STORAGE_KEY = "btech_cse_sem3_universal_hub_v1";

// Official B.Tech CSE Semester-III Scheme (Applicable from Session 2025-26 onwards)
const SCHEME_SUBJECTS = [
  {
    code: "P25BT301CS",
    category: "BSC-5",
    name: "Energy & Environment Engineering",
    max: { thEnd: 70, thMid: 20, thQuiz: 10, prEnd: 0, prLab: 0 },
    totalMax: 100,
    hours: { l: 3, t: 1, p: 0 },
    credits: 4
  },
  {
    code: "P25BT302CS",
    category: "HSMC-4",
    name: "Organizational Behaviour & Negotiation",
    max: { thEnd: 70, thMid: 20, thQuiz: 10, prEnd: 0, prLab: 0 },
    totalMax: 100,
    hours: { l: 3, t: 0, p: 0 },
    credits: 3
  },
  {
    code: "P25CS303",
    category: "PCC-1",
    name: "Discrete Structure",
    max: { thEnd: 70, thMid: 20, thQuiz: 10, prEnd: 0, prLab: 0 },
    totalMax: 100,
    hours: { l: 3, t: 0, p: 0 },
    credits: 3
  },
  {
    code: "P25CS304",
    category: "PCC-2",
    name: "Data Structures",
    max: { thEnd: 70, thMid: 20, thQuiz: 10, prEnd: 30, prLab: 20 },
    totalMax: 150,
    hours: { l: 3, t: 0, p: 2 },
    credits: 4
  },
  {
    code: "P25CS305",
    category: "PCC-3",
    name: "Object Oriented Programming & Methodology",
    max: { thEnd: 70, thMid: 20, thQuiz: 10, prEnd: 30, prLab: 20 },
    totalMax: 150,
    hours: { l: 3, t: 0, p: 2 },
    credits: 4
  },
  {
    code: "P25CS306",
    category: "PCC-4",
    name: "Problem Solving using Java",
    max: { thEnd: 0, thMid: 0, thQuiz: 0, prEnd: 30, prLab: 20 },
    totalMax: 50,
    hours: { l: 0, t: 0, p: 4 },
    credits: 2
  },
  {
    code: "P25CS309",
    category: "PCC-5",
    name: "Front End Web Development",
    max: { thEnd: 0, thMid: 0, thQuiz: 0, prEnd: 30, prLab: 20 },
    totalMax: 50,
    hours: { l: 0, t: 0, p: 2 },
    credits: 1
  },
  {
    code: "P25BT307CS",
    category: "VSEC-2",
    name: "Soft Skills & Aptitude-I",
    max: { thEnd: 0, thMid: 0, thQuiz: 0, prEnd: 30, prLab: 20 },
    totalMax: 50,
    hours: { l: 0, t: 0, p: 2 },
    credits: 1
  },
  {
    code: "P25BT308CS",
    category: "SS-3",
    name: "Micro Credential-I",
    max: { thEnd: 0, thMid: 0, thQuiz: 0, prEnd: 0, prLab: 50 },
    totalMax: 50,
    hours: { l: 0, t: 0, p: 0 },
    credits: 2
  }
];

function createEmptyMarks() {
  const marks = {};
  SCHEME_SUBJECTS.forEach((s) => {
    marks[s.code] = { thEnd: "", thMid: "", thQuiz: "", prEnd: "", prLab: "" };
  });
  return marks;
}

function createEmptyAttendance() {
  const att = {};
  SCHEME_SUBJECTS.forEach((s) => {
    if (s.hours.l + s.hours.t + s.hours.p > 0) {
      att[s.code] = { attended: 0, total: 0 };
    }
  });
  return att;
}

function createBlankState() {
  return {
    theme: "light",
    profile: {
      name: "",
      enroll: "",
      section: "",
      priorCgpa: "",
      priorCredits: 40,
      github: ""
    },
    marks: createEmptyMarks(),
    attendance: createEmptyAttendance(),
    deadlines: [],
    projects: [],
    studyCount: 0,
    studyTopics: [
      { id: "t1", label: "P25CS303: Sets, Relations & Graph Theory", done: false },
      { id: "t2", label: "P25CS304: Stacks, Queues, Trees & Graphs", done: false },
      { id: "t3", label: "P25CS305: OOP Pillars, Inheritance & Polymorphism", done: false },
      { id: "t4", label: "P25CS306: Java Collections & Exception Handling", done: false },
      { id: "t5", label: "P25CS309: Semantic HTML, CSS Grid & JS DOM", done: false },
      { id: "t6", label: "P25BT308CS: Micro Credential-I Certification", done: false }
    ],
    habitStreak: 0,
    habits: [
      { id: "h1", label: "1 Hour Focused Coding Practice", done: false },
      { id: "h2", label: "Workout / Outdoor Sports (30 min)", done: false },
      { id: "h3", label: "Revise Today's Lecture Notes", done: false }
    ],
    routine: {
      morning: "",
      college: "",
      evening: "",
      night: ""
    }
  };
}

function createDemoState() {
  const demo = createBlankState();
  demo.profile = {
    name: "Aarav Verma",
    enroll: "0863CS251042",
    section: "CSE-A (2025-26)",
    priorCgpa: 8.3,
    priorCredits: 40,
    github: "https://github.com/example-student"
  };
  demo.marks = {
    P25BT301CS: { thEnd: 56, thMid: 17, thQuiz: 9, prEnd: "", prLab: "" },
    P25BT302CS: { thEnd: 54, thMid: 16, thQuiz: 8, prEnd: "", prLab: "" },
    P25CS303: { thEnd: 58, thMid: 18, thQuiz: 9, prEnd: "", prLab: "" },
    P25CS304: { thEnd: 61, thMid: 19, thQuiz: 9, prEnd: 27, prLab: 18 },
    P25CS305: { thEnd: 59, thMid: 17, thQuiz: 9, prEnd: 26, prLab: 18 },
    P25CS306: { thEnd: "", thMid: "", thQuiz: "", prEnd: 27, prLab: 19 },
    P25CS309: { thEnd: "", thMid: "", thQuiz: "", prEnd: 28, prLab: 19 },
    P25BT307CS: { thEnd: "", thMid: "", thQuiz: "", prEnd: 25, prLab: 18 },
    P25BT308CS: { thEnd: "", thMid: "", thQuiz: "", prEnd: "", prLab: 46 }
  };
  demo.attendance = {
    P25BT301CS: { attended: 19, total: 24 },
    P25BT302CS: { attended: 15, total: 18 },
    P25CS303: { attended: 14, total: 18 },
    P25CS304: { attended: 26, total: 30 },
    P25CS305: { attended: 22, total: 30 },
    P25CS306: { attended: 21, total: 24 },
    P25CS309: { attended: 11, total: 12 },
    P25BT307CS: { attended: 9, total: 12 }
  };
  demo.deadlines = [
    { id: 101, subject: "P25CS304", title: "BST & Graph Traversal Lab File", date: "2026-12-03", done: false },
    { id: 102, subject: "P25CS309", title: "Front End Web Dev Mini Project Viva", date: "2026-12-06", done: false },
    { id: 103, subject: "P25BT308CS", title: "Upload Micro Credential-I Certificate", date: "2026-12-10", done: true }
  ];
  demo.projects = [
    {
      id: 201,
      title: "Semester-III Academic & Marks Simulator",
      category: "Front End Web Dev",
      status: "Completed",
      date: "2026-11",
      tech: ["HTML5", "CSS Grid", "JavaScript", "LocalStorage"],
      summary: "Interactive client-side dashboard modeling the B.Tech CSE Sem-III credit and marking scheme.",
      notes: "Built for P25CS309 practical evaluation with real-time SGPA/CGPA computation, 75% attendance tracking, and JSON export.",
      repo: "https://github.com/example-student"
    },
    {
      id: 202,
      title: "Java Console Library & Queue Manager",
      category: "DSA & Java",
      status: "In Progress",
      date: "2026-10",
      tech: ["Java", "Collections", "PriorityQueue", "OOP"],
      summary: "Menu-driven book circulation engine demonstrating custom data structures and OOP principles.",
      notes: "Combines P25CS304 Data Structures and P25CS306 Java Problem Solving labs with O(log n) search and priority waitlists.",
      repo: "https://github.com/example-student"
    },
    {
      id: 203,
      title: "Cloud Foundations Micro-Credential",
      category: "Micro Credential-I",
      status: "Certified",
      date: "2026-09",
      tech: ["Cloud Basics", "IAM", "Linux", "Networking"],
      summary: "Completed hands-on cloud labs and assessment badge for P25BT308CS sessional evaluation.",
      notes: "Covered virtual machines, storage buckets, and basic deployment workflows.",
      repo: "https://github.com/example-student"
    }
  ];
  demo.studyCount = 14;
  demo.studyTopics[0].done = true;
  demo.studyTopics[1].done = true;
  demo.studyTopics[4].done = true;
  demo.habitStreak = 5;
  demo.habits[0].done = true;
  demo.routine = {
    morning: "7:00 AM Gym / Stretch + Oats & Sprouts",
    college: "9:30 AM - 4:30 PM Classes & Labs + Balanced Lunch",
    evening: "5:30 PM DSA / Java Practice + Evening Walk",
    night: "9:00 PM Project Work & Next-day Revision"
  };
  return demo;
}

let state = loadState();
let activeCategory = "All";
let currentModalProjectId = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createBlankState();
    const parsed = JSON.parse(raw);
    const base = createBlankState();
    return {
      ...base,
      ...parsed,
      profile: { ...base.profile, ...(parsed.profile || {}) },
      marks: { ...base.marks, ...(parsed.marks || {}) },
      attendance: { ...base.attendance, ...(parsed.attendance || {}) },
      routine: { ...base.routine, ...(parsed.routine || {}) }
    };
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

function getGradeFromPercent(pct) {
  if (pct >= 90) return { letter: "O", gp: 10 };
  if (pct >= 80) return { letter: "A+", gp: 9 };
  if (pct >= 70) return { letter: "A", gp: 8 };
  if (pct >= 60) return { letter: "B+", gp: 7 };
  if (pct >= 50) return { letter: "B", gp: 6 };
  if (pct >= 40) return { letter: "C", gp: 5 };
  return { letter: "F", gp: 0 };
}

function applyTheme() {
  document.documentElement.dataset.theme = state.theme;
  document.getElementById("theme-toggle").textContent =
    state.theme === "dark" ? "Light Mode" : "Dark Mode";
}

function renderProfile() {
  const p = state.profile;
  document.getElementById("student-name").value = p.name;
  document.getElementById("student-enroll").value = p.enroll;
  document.getElementById("student-section").value = p.section;
  document.getElementById("prior-cgpa").value = p.priorCgpa;
  document.getElementById("prior-credits").value = p.priorCredits;
  document.getElementById("student-github").value = p.github;

  const metaParts = [];
  if (p.name) metaParts.push(p.name);
  if (p.enroll) metaParts.push(p.enroll);
  if (p.section) metaParts.push(p.section);
  metaParts.push("B.Tech CSE Sem-III (2025–26 Scheme)");
  document.getElementById("header-student-meta").textContent = metaParts.join(" • ");

  document.getElementById("footer-student").textContent = p.name
    ? `${p.name}${p.enroll ? " (" + p.enroll + ")" : ""} • B.Tech CSE Semester-III`
    : "B.Tech CSE Semester-III Academic Hub (2025–26 Scheme)";

  const ghLink = document.getElementById("footer-github");
  if (p.github) {
    ghLink.href = p.github;
    ghLink.textContent = p.github.replace(/^https?:\/\//, "");
    ghLink.classList.remove("hidden");
  } else {
    ghLink.classList.add("hidden");
  }
}

function buildMarksTable() {
  const tbody = document.getElementById("marks-tbody");
  const fields = ["thEnd", "thMid", "thQuiz", "prEnd", "prLab"];

  tbody.innerHTML = SCHEME_SUBJECTS.map((sub) => {
    const m = state.marks[sub.code] || {};
    const cells = fields
      .map((field) => {
        const maxVal = sub.max[field];
        if (maxVal === 0) return `<td class="na-cell">&mdash;</td>`;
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
              data-code="${sub.code}"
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
      <tr data-row="${sub.code}">
        <td><strong>${sub.code}</strong></td>
        <td>${sub.category}</td>
        <td class="text-left">${escapeHtml(sub.name)}</td>
        ${cells}
        <td><strong data-row-total="${sub.code}">0</strong> / ${sub.totalMax}</td>
        <td>${ltp}</td>
        <td>${sub.credits}</td>
        <td><span class="grade-pill grade-empty" data-row-grade="${sub.code}">&mdash;</span></td>
      </tr>
    `;
  }).join("");

  updateMarksSummary();
}

function updateMarksSummary() {
  const totals = { thEnd: 0, thMid: 0, thQuiz: 0, prEnd: 0, prLab: 0, grand: 0 };
  let totalCredits = 0;
  let weightedGradePoints = 0;
  let anySubjectHasInput = false;

  SCHEME_SUBJECTS.forEach((sub) => {
    const m = state.marks[sub.code] || {};
    const activeFields = ["thEnd", "thMid", "thQuiz", "prEnd", "prLab"].filter(
      (f) => sub.max[f] > 0
    );

    let subObt = 0;
    let hasInput = false;

    activeFields.forEach((f) => {
      const raw = m[f];
      if (raw !== "" && raw !== null && raw !== undefined && !Number.isNaN(Number(raw))) {
        const val = Math.min(sub.max[f], Math.max(0, Number(raw)));
        subObt += val;
        totals[f] += val;
        hasInput = true;
      }
    });

    totals.grand += subObt;

    const totalEl = document.querySelector(`[data-row-total="${sub.code}"]`);
    const gradeEl = document.querySelector(`[data-row-grade="${sub.code}"]`);
    if (totalEl) totalEl.textContent = Number.isInteger(subObt) ? subObt : subObt.toFixed(1);

    if (hasInput) {
      anySubjectHasInput = true;
      const pct = (subObt / sub.totalMax) * 100;
      const { letter, gp } = getGradeFromPercent(pct);
      totalCredits += sub.credits;
      weightedGradePoints += gp * sub.credits;

      if (gradeEl) {
        gradeEl.textContent = `${letter} (${gp})`;
        gradeEl.className = `grade-pill ${letter === "F" ? "grade-fail" : ""}`;
      }
    } else if (gradeEl) {
      gradeEl.textContent = "—";
      gradeEl.className = "grade-pill grade-empty";
    }
  });

  document.getElementById("sum-th-end").textContent = formatNum(totals.thEnd);
  document.getElementById("sum-th-mid").textContent = formatNum(totals.thMid);
  document.getElementById("sum-th-quiz").textContent = formatNum(totals.thQuiz);
  document.getElementById("sum-pr-end").textContent = formatNum(totals.prEnd);
  document.getElementById("sum-pr-lab").textContent = formatNum(totals.prLab);
  document.getElementById("sum-total-obt").textContent = formatNum(totals.grand);

  const overallPct = (totals.grand / 800) * 100;
  const sgpa = anySubjectHasInput && totalCredits > 0 ? weightedGradePoints / totalCredits : 0;

  const priorCgpa = Number(state.profile.priorCgpa);
  const priorCredits = Number(state.profile.priorCredits) || 0;
  let projectedCgpa = sgpa;

  if (!Number.isNaN(priorCgpa) && state.profile.priorCgpa !== "" && priorCredits > 0) {
    if (anySubjectHasInput && totalCredits > 0) {
      projectedCgpa = (priorCgpa * priorCredits + sgpa * totalCredits) / (priorCredits + totalCredits);
    } else {
      projectedCgpa = priorCgpa;
    }
  }

  document.getElementById("kpi-total-marks").textContent = `${formatNum(totals.grand)} / 800`;
  document.getElementById("kpi-percentage").textContent = `${overallPct.toFixed(1)}%`;
  document.getElementById("kpi-sgpa").textContent = sgpa.toFixed(2);
  document.getElementById("kpi-cgpa").textContent = projectedCgpa.toFixed(2);
}

function formatNum(num) {
  return Number.isInteger(num) ? String(num) : num.toFixed(1);
}

function renderAttendance() {
  const grid = document.getElementById("attendance-grid");
  let sumAttended = 0;
  let sumTotal = 0;

  const activeSubjects = SCHEME_SUBJECTS.filter(
    (s) => s.hours.l + s.hours.t + s.hours.p > 0
  );

  grid.innerHTML = activeSubjects
    .map((sub) => {
      const rec = state.attendance[sub.code] || { attended: 0, total: 0 };
      sumAttended += rec.attended;
      sumTotal += rec.total;

      const pct = rec.total > 0 ? (rec.attended / rec.total) * 100 : null;
      const badgeClass =
        pct === null ? "att-neutral" : pct >= 75 ? "att-safe" : "att-low";
      const badgeText = pct === null ? "No classes" : `${pct.toFixed(1)}%`;

      let guidance = "Log classes to track 75% eligibility.";
      if (pct !== null) {
        if (pct >= 75) {
          const canMiss = Math.floor(rec.attended / 0.75 - rec.total);
          guidance =
            canMiss > 0
              ? `Safe: can miss up to ${canMiss} class${canMiss > 1 ? "es" : ""}.`
              : "On target: attend next class to stay >= 75%.";
        } else {
          const need = Math.ceil((0.75 * rec.total - rec.attended) / 0.25);
          guidance = `Low: attend next ${need} class${need > 1 ? "es" : ""} consecutively.`;
        }
      }

      const hrs = sub.hours.l + sub.hours.t + sub.hours.p;
      return `
        <article class="att-card">
          <div class="att-head">
            <div>
              <div class="att-title">${escapeHtml(sub.name)}</div>
              <small class="muted">${sub.code} &bull; ${hrs} hrs/wk (${sub.hours.l}L-${sub.hours.t}T-${sub.hours.p}P)</small>
            </div>
            <span class="att-badge ${badgeClass}">${badgeText}</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width: ${pct ? Math.min(100, pct) : 0}%; background: ${pct !== null && pct < 75 ? "var(--danger)" : "var(--accent)"};"></div>
          </div>
          <small class="muted">${guidance}</small>
          <div class="att-actions">
            <span><strong>${rec.attended}</strong> / ${rec.total} classes</span>
            <div class="att-btn-group no-print">
              <button class="mini-btn" data-att-code="${sub.code}" data-att-action="present" type="button">+ Present</button>
              <button class="mini-btn" data-att-code="${sub.code}" data-att-action="absent" type="button">+ Absent</button>
              <button class="mini-btn" data-att-code="${sub.code}" data-att-action="reset" type="button">Reset</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  const overallPct = sumTotal > 0 ? (sumAttended / sumTotal) * 100 : 0;
  document.getElementById("attendance-overall-pct").textContent = `${overallPct.toFixed(1)}% (${sumAttended}/${sumTotal})`;
  const bar = document.getElementById("attendance-overall-bar");
  bar.style.width = `${Math.min(100, overallPct)}%`;
  bar.style.background = sumTotal > 0 && overallPct < 75 ? "var(--danger)" : "var(--accent)";
}

function populateDeadlineDropdown() {
  const select = document.getElementById("deadline-subject");
  const options = [
    `<option value="General">General / College</option>`,
    ...SCHEME_SUBJECTS.map(
      (s) => `<option value="${s.code}">${s.code} — ${escapeHtml(s.name)}</option>`
    )
  ];
  select.innerHTML = options.join("");
}

function renderDeadlines() {
  const list = document.getElementById("deadline-list");
  if (state.deadlines.length === 0) {
    list.innerHTML = `<li class="empty-state">No deadlines added yet. Add an assignment, lab submission, or exam date above.</li>`;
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

  if (sortBy === "date-desc") {
    filtered.sort((a, b) => b.date.localeCompare(a.date));
  } else if (sortBy === "date-asc") {
    filtered.sort((a, b) => a.date.localeCompare(b.date));
  } else if (sortBy === "status") {
    filtered.sort((a, b) => a.status.localeCompare(b.status));
  }

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state">No entries yet. Click <strong>+ Add Entry</strong> above to add your project, lab build, or Micro Credential-I certificate.</div>`;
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
          <div class="pill-group">
            ${p.tech.map((t) => `<span class="pill">${escapeHtml(t)}</span>`).join("")}
          </div>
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
  document.getElementById("modal-tech").innerHTML = project.tech
    .map((t) => `<span class="pill">${escapeHtml(t)}</span>`)
    .join("");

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

function renderAll() {
  applyTheme();
  renderProfile();
  buildMarksTable();
  renderAttendance();
  renderDeadlines();
  renderProjects();
  renderStudy();
  renderHabits();
  renderRoutine();
}

function setupEventListeners() {
  // Topbar controls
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
    const slug = (state.profile.name || "student")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${slug || "student"}-cse-sem3-hub.json`;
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
          marks: { ...base.marks, ...(imported.marks || {}) },
          attendance: { ...base.attendance, ...(imported.attendance || {}) },
          routine: { ...base.routine, ...(imported.routine || {}) }
        };
        saveState();
        renderAll();
      } catch {
        alert("Invalid JSON file. Please import a file exported from this app.");
      }
      e.target.value = "";
    };
    reader.readAsText(file);
  });

  // Profile autosave
  let profileTimer;
  document.getElementById("profile-form").addEventListener("input", () => {
    state.profile = {
      name: document.getElementById("student-name").value.trim(),
      enroll: document.getElementById("student-enroll").value.trim(),
      section: document.getElementById("student-section").value.trim(),
      priorCgpa: document.getElementById("prior-cgpa").value,
      priorCredits: Number(document.getElementById("prior-credits").value) || 0,
      github: document.getElementById("student-github").value.trim()
    };
    saveState();
    renderProfile();
    updateMarksSummary();

    const msg = document.getElementById("profile-saved-msg");
    msg.textContent = "Saved";
    clearTimeout(profileTimer);
    profileTimer = setTimeout(() => {
      msg.textContent = "";
    }, 1500);
  });

  // Marks inputs (in-place update keeps keyboard focus smooth)
  document.getElementById("marks-tbody").addEventListener("input", (e) => {
    const input = e.target.closest(".mark-input");
    if (!input) return;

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

    if (!state.marks[code]) state.marks[code] = {};
    state.marks[code][field] = val;
    saveState();
    updateMarksSummary();
  });

  document.getElementById("btn-clear-marks").addEventListener("click", () => {
    state.marks = createEmptyMarks();
    saveState();
    buildMarksTable();
  });

  // Attendance buttons
  document.getElementById("attendance-grid").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-att-code]");
    if (!btn) return;
    const { attCode, attAction } = btn.dataset;
    if (!state.attendance[attCode]) state.attendance[attCode] = { attended: 0, total: 0 };

    if (attAction === "present") {
      state.attendance[attCode].attended += 1;
      state.attendance[attCode].total += 1;
    } else if (attAction === "absent") {
      state.attendance[attCode].total += 1;
    } else if (attAction === "reset") {
      state.attendance[attCode] = { attended: 0, total: 0 };
    }
    saveState();
    renderAttendance();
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
    const entry = {
      id: Date.now(),
      title: document.getElementById("proj-title").value.trim(),
      category: document.getElementById("proj-category").value,
      status: document.getElementById("proj-status").value,
      date: document.getElementById("proj-date").value,
      tech: document
        .getElementById("proj-tech")
        .value.split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      summary: document.getElementById("proj-summary").value.trim(),
      notes: document.getElementById("proj-notes").value.trim(),
      repo: document.getElementById("proj-repo").value.trim()
    };

    state.projects.unshift(entry);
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
    const id = e.target.dataset.openModal;
    if (id) openProjectModal(id);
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

  // Study checklist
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
    const toggleId = e.target.dataset.toggleStudy;
    if (toggleId) {
      const topic = state.studyTopics.find((t) => t.id === toggleId);
      if (topic) topic.done = e.target.checked;
      saveState();
      renderStudy();
    }
    const delId = e.target.dataset.delStudy;
    if (delId) {
      state.studyTopics = state.studyTopics.filter((t) => t.id !== delId);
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
    const toggleId = e.target.dataset.toggleHabit;
    if (toggleId) {
      const habit = state.habits.find((h) => h.id === toggleId);
      if (habit) habit.done = e.target.checked;
      saveState();
      renderHabits();
    }
    const delId = e.target.dataset.delHabit;
    if (delId) {
      state.habits = state.habits.filter((h) => h.id !== delId);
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
    setTimeout(() => {
      status.textContent = "";
    }, 1800);
  });
}

function init() {
  populateDeadlineDropdown();
  renderAll();
  setupEventListeners();
}

init();