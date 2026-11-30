# PIEMR Multi-Branch Academic & Student Hub

An interactive, zero-backend academic management web application built with **HTML5, CSS3, and Vanilla JavaScript** for engineering students at **Prestige Institute of Engineering Management and Research (PIEMR), Indore**.

Built around the official **B.Tech CSE Semester-III Scheme (2025–26 onwards)** and official **PIEMR Grading Guidelines**, it also supports **any branch and semester** via custom subject criteria uploads and includes a live **Replacement & Duty-Leave Attendance** tracker.

**Live Website:** [https://gauravpandey8405.github.io/cse-sem3-academic-hub/](https://gauravpandey8405.github.io/cse-sem3-academic-hub/)  
**Repository:** [https://github.com/gauravpandey8405/cse-sem3-academic-hub](https://github.com/gauravpandey8405/cse-sem3-academic-hub)

---

## Key Features

### 1. Student Profile & Dynamic Previous Semesters
- Store student name, enrollment number, branch/semester, section, programme (**B.Tech.** or **M.Tech.**), and GitHub/portfolio URL.
- Add or remove unlimited prior semesters (SGPA + credits) to calculate cumulative CGPA automatically.

### 2. Dual-Mode SGPA & CGPA Calculator
- **Option 1 — Official CSE Semester-III Scheme:** Preloaded with all **9 official subjects, 800 total marks, 24 credits, and 28 weekly contact hours (`15L-1T-12P`)**. Automatically locks non-applicable mark columns and clamps values to each component's maximum.
- **Option 2 — Other Branch / Custom Subject Criteria Mode:** Designed for students from any other branch or semester:
  - **Upload Criteria (CSV / JSON):** Import subject schemes directly in the browser.
  - **CSV Template Download:** Export a ready-to-fill spreadsheet template.
  - **Paste from Excel / Google Sheets:** Paste comma- or tab-separated rows directly.
  - **Manual Subject Builder & ECE Sample:** Add/remove custom subjects or load a pre-built ECE sample.
  - **Side-by-Side Scheme Image Viewer:** Open a photo of your branch scheme on screen while entering criteria.

### 3. Official PIEMR Grading Engine & Examination Guidelines
- Implements the **absolute marking system rounded to the nearest integer** (`Math.round`).
- Supports programme-specific marginal passing rules (**B.Tech.:** `31–40%` = `D`; **M.Tech.:** `40%` only = `D`).
- Supports official grade-sheet notations: `#` (Grace), `»` (Carried Forward), `Φ` (Cancelled under UFM), `I` (Incomplete), and `W` (Withdrawal).
- Calculates **SGPA**, **CGPA**, and **Equivalent Percentage (`CGPA × 10`)** in real time.
- Includes a collapsible guidelines drawer covering the **15-day COE error-reporting rule** and **theory-only revaluation policy**.

### 4. Regular & Replacement Attendance Tracker
- Tracks lectures, tutorials, and practicals per subject with color-coded **75% eligibility alerts**.
- **Replacement & Duty-Leave Attendance Section:**
  - **Duty Leave** (hackathons, medical, college events): Replaces an absent mark with present without inflating total conducted classes.
  - **Makeup / Remedial Class:** Adds an extra attended session to both attended and total classes.
  - **Approval Workflow (`Pending`, `Approved`, `Rejected`):** Approved entries immediately update effective attendance and compute the exact boost over regular attendance.
  - **75% Recovery Calculator:** Displays how many duty leaves or consecutive upcoming classes are needed to reach 75%.

### 5. Deadlines, Portfolio & Daily Routine
- **Academic Deadlines:** Subject-tagged assignment, lab, and exam tracker sorted chronologically.
- **Projects & Micro-Credential Portfolio:** Filter, search, sort, and inspect entries in native `<dialog>` modals.
- **Study & Habit Tracker:** Practice problem counter, syllabus checklist with progress bar, habit streaks, and customizable daily routine/meal notes.
- **Portability & Utilities:** Automatic `localStorage` saving, **Load Demo Data** for quick presentations, **Export/Import JSON** backups, **Dark/Light Mode**, and **Print Report** (`@media print`).

---

## Official B.Tech CSE Semester-III Scheme (2025–26 Onwards)

| Code | Category | Subject Name | Theory (End / Mid / Quiz) | Practical (End / Lab) | Total Marks | L-T-P | Credits |
| :--- | :---: | :--- | :---: | :---: | :---: | :---: | :---: |
| `P25BT301CS` | BSC-5 | Energy & Environment Engineering | 70 / 20 / 10 | — | 100 | 3-1-0 | 4 |
| `P25BT302CS` | HSMC-4 | Organizational Behaviour & Negotiation | 70 / 20 / 10 | — | 100 | 3-0-0 | 3 |
| `P25CS303` | PCC-1 | Discrete Structure | 70 / 20 / 10 | — | 100 | 3-0-0 | 3 |
| `P25CS304` | PCC-2 | Data Structures | 70 / 20 / 10 | 30 / 20 | 150 | 3-0-2 | 4 |
| `P25CS305` | PCC-3 | Object Oriented Programming & Methodology | 70 / 20 / 10 | 30 / 20 | 150 | 3-0-2 | 4 |
| `P25CS306` | PCC-4 | Problem Solving using Java | — | 30 / 20 | 50 | 0-0-4 | 2 |
| `P25CS309` | PCC-5 | Front End Web Development | — | 30 / 20 | 50 | 0-0-2 | 1 |
| `P25BT307CS` | VSEC-2 | Soft Skills & Aptitude-I | — | 30 / 20 | 50 | 0-0-2 | 1 |
| `P25BT308CS` | SS-3 | Micro Credential-I | — | — / 50 | 50 | 0-0-0 | 2 |
| **Total** | — | **9 Subjects** | **350 / 100 / 50** | **150 / 150** | **800** | **15-1-12** | **24** |

---

## PIEMR Grading Scale & Formulas

| Grade | % Marks (Rounded Integer) | Grade Point | Description |
| :---: | :---: | :---: | :--- |
| `A+` | 91–100 | 10 | Outstanding |
| `A` | 81–90 | 9 | Excellent |
| `B+` | 71–80 | 8 | Very Good |
| `B` | 61–70 | 7 | Good |
| `C+` | 51–60 | 6 | Average |
| `C` | 41–50 | 5 | Satisfactory |
| `D` | 31–40 (B.Tech.) / 40 Only (M.Tech.) | 4 | Marginal |
| `F` / `I` / `W` | Below Passing / Incomplete / Withdrawal | 0 | Fail / Incomplete / Withdrawal |

- **SGPA:** $\text{SGPA} = \frac{\sum c_i p_i}{\sum c_i}$
- **CGPA:** $\text{CGPA} = \frac{\sum SG_j NC_j}{\sum NC_j}$
- **Equivalent Percentage:** $\text{Equivalent \%} = \text{CGPA obtained} \times 10$

---

## CSV Upload Format (For Other Branches)

To upload another branch's subject criteria, use the built-in **CSV Template** button or create a `.csv` file with these columns:

```csv
code,category,name,thEnd,thMid,thQuiz,prEnd,prLab,l,t,p,credits
P25EC301,BSC-5,"Mathematics-III",70,20,10,0,0,3,1,0,4
P25EC302,PCC-1,"Electronic Devices & Circuits",70,20,10,30,20,3,0,2,4
P25EC306,SS-3,"Micro Credential-I",0,0,0,0,50,0,0,0,2
```

---

## Tech Stack & Project Structure

- **HTML5:** Semantic sections, native `<dialog>` modals, `<details>` guidelines drawer
- **CSS3:** CSS Custom Properties (`:root` & `[data-theme="dark"]`), CSS Grid/Flexbox, `@media print`
- **Vanilla JavaScript (ES6+):** Event delegation, `localStorage`, `FileReader` API (CSV/JSON/Image), `Blob` API (exports)

```text
cse-sem3-academic-hub/
├── index.html
├── styles.css
├── app.js
└── README.md
```

---

## Run Locally

```bash
git clone [https://github.com/gauravpandey8405/cse-sem3-academic-hub.git](https://github.com/gauravpandey8405/cse-sem3-academic-hub.git)
cd cse-sem3-academic-hub
```

Open `index.html` directly in any modern browser or run it via the **Live Server** extension in VS Code.

---

## Project Credits

- **Developers:** Gaurav Pandey ([@gauravpandey8405](https://github.com/gauravpandey8405)), Aditya Gautam
- **Course:** Front End Web Development (`P25CS309`), Department of Computer Science & Engineering, PIEMR, Indore
- **Faculty Guide:** Dr. Charu V. Verma