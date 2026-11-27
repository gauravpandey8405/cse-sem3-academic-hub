# B.Tech CSE Semester-III Student Hub

An interactive, client-side academic and project management web application built with vanilla **HTML5, CSS3, and JavaScript** for the **B.Tech Computer Science & Engineering Semester-III** curriculum (2025–26 scheme onwards).

Designed so **any student** can enter their own academic records, track attendance, manage deadlines, showcase projects/micro-credentials, and back up their data locally—with zero backend setup required.

**Live Demo:** [https://gauravpandey8405.github.io/cse-sem3-academic-hub/](https://gauravpandey8405.github.io/cse-sem3-academic-hub/)

---

## Key Features

- **Student Profile & Cumulative CGPA:** Enter name, enrollment number, section, prior CGPA/credits, and GitHub/portfolio URL with automatic browser persistence.
- **Official Semester-III Marks & SGPA Simulator:** Enforces exact component-level maximums across all **9 subjects (800 total marks, 24 credits)** for Theory (End Sem, Mid Sem, Quiz/Assignment) and Practical (End Sem, Labwork & Sessional), calculating live grades, percentage, SGPA, and projected CGPA.
- **Contact-Hour Attendance Tracker (28 hrs/week):** Tracks Lectures, Tutorials, and Practicals (`15L - 1T - 12P`) per subject with live **75% eligibility alerts** showing how many classes you can miss or need to attend.
- **Deadlines Manager:** Log subject-tagged assignments, lab files, vivas, and exams sorted chronologically by due date.
- **Projects, Labs & Micro-Credential Portfolio:** Add, search, sort, and filter entries (`Front End Web Dev`, `DSA & Java`, `OOPM`, `Micro Credential-I`, `AI & Research`, `Hackathons`) with interactive detail modals.
- **Syllabus Prep, Habits & Daily Routine:** Track coding practice counts, syllabus topics, daily habit streaks, and customizable schedule/meal notes.
- **Multi-Student Portability & Utilities:**
  - **Load Demo Data** for instant walkthroughs and viva demonstrations
  - **Export / Import JSON** to back up or transfer student profiles across devices
  - **Dark / Light Mode** toggle and **Print Report** layout

---

## Semester-III Scheme Overview

| Code | Category | Subject Name | Total Marks | L-T-P | Credits |
| :--- | :---: | :--- | :---: | :---: | :---: |
| `P25BT301CS` | BSC-5 | Energy & Environment Engineering | 100 | 3-1-0 | 4 |
| `P25BT302CS` | HSMC-4 | Organizational Behaviour & Negotiation | 100 | 3-0-0 | 3 |
| `P25CS303` | PCC-1 | Discrete Structure | 100 | 3-0-0 | 3 |
| `P25CS304` | PCC-2 | Data Structures | 150 | 3-0-2 | 4 |
| `P25CS305` | PCC-3 | Object Oriented Programming & Methodology | 150 | 3-0-2 | 4 |
| `P25CS306` | PCC-4 | Problem Solving using Java | 50 | 0-0-4 | 2 |
| `P25CS309` | PCC-5 | Front End Web Development | 50 | 0-0-2 | 1 |
| `P25BT307CS` | VSEC-2 | Soft Skills & Aptitude-I | 50 | 0-0-2 | 1 |
| `P25BT308CS` | SS-3 | Micro Credential-I | 50 | 0-0-0 | 2 |
| **Total** | — | **9 Subjects** | **800** | **15-1-12** | **24** |

---

## Tech Stack

- **HTML5** — Semantic structure and native `<dialog>` modals
- **CSS3** — CSS custom properties for theming, CSS Grid/Flexbox responsive layouts, and `@media print` styling
- **Vanilla JavaScript (ES6+)** — DOM manipulation, `localStorage` state persistence, real-time calculations, and JSON file export/import

---

## Project Structure

```text
cse-sem3-academic-hub/
├── index.html
├── styles.css
├── app.js
└── README.md
```

---

## Run Locally

1. Clone the repository:
   ```bash
   git clone [https://github.com/gauravpandey8405/cse-sem3-academic-hub.git](https://github.com/gauravpandey8405/cse-sem3-academic-hub.git)
   ```
2. Open the folder and launch `index.html` directly in your browser (or use the **Live Server** extension in VS Code).

---

## Author

**Gaurav Pandey**  
B.Tech CSE, Prestige Institute of Engineering Management and Research (PIEMR), Indore  
GitHub: [@gauravpandey8405](https://github.com/gauravpandey8405)