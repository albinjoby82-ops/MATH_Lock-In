# MATH Lock-In

Cram site for **MATH20290 Multivariable Calculus for Engineers** (UCD, 2026/27).

Two modes:

- **Exam path** (default): core questions matched to the official exam topic list (6 questions, see Exam info), plus a fully explained walkthrough of the sample exam at the end. Each topic starts with a short from-scratch explanation and a quick check question.
- **Off the exam path**: the rest of the homework on the exam topics, by chapter (69 parts). Level curves come last (not named on the exam sheet). First order ODEs, variation of parameters and n-th order ODEs are not on the final, so they are left off the site (still in `content/full/`).

**The Drill, Quick start and the mock exams** sit at the top of the contents as five collapsible banners (tap a banner to open or close it).

- **Drill** (`content/core/11-drill.txt`, topic ids `dr-*`): short ladders on three topics, linearization (Q3), gradients and directional derivatives (Q4) and second order ODEs with a non-zero right side (Q6(b)). 15 pages, 50 questions. Each page is one small pattern done a few times, with the pattern hidden until you open it; the last page of each ladder is in the exam's wording. Page G0 has a tap-and-watch direction dial (`{{demo:dial}}`): turn the direction and watch the rate of change. The link `#drill` opens the first drill page.

- **Quick start**: a recap to do before the mocks. One page per exam-path topic (1.1 to 5.2) with the recipe for the topic and one or two exam-level questions with step-by-step solutions (24 questions). Also as a PDF, `mocks/quick-start.pdf` (questions first, then recipes and worked solutions).
- **Mock exam A, B, C**: three full practice papers written in the layout and wording of the sample exam, six questions each on the official Q1 to Q6 topics. The papers are in `mocks/` as PDFs (LaTeX sources in `mocks/tex/`). On the site each exam question is **one page**: the opening of the question, then every part in order with its own solution (one step at a time, or all at once). A bar at the top of the page jumps between Q1 to Q6 and between the parts. A is closest to the sample exam; B and C bring in the other question types from the problem sheets and the lecture notes examples, so the three together touch every exam topic.

These are practice papers written for this site, not official UCD papers. Every answer was checked with a computer algebra system.

**Exam info** (button at the top of the contents, press E, or open `#exam`): date, time, place, countdown, marking rules, each exam question linked to its topics, and what is not on the exam. `exam-info.png` is the original sheet.

**Live site:** https://albinjoby82-ops.github.io/MATH_Lock-In/

## How to use it

1. Pick a topic, read the Method box.
2. Try the question on paper.
3. Reveal steps one at a time (Space). Mark it "Got it" or "Need to redo".

Progress is saved in your browser.

**Bookmarks**: tap ☆ on any question (on Quick start and mock pages, the star is on each question or part), or press B. Bookmarked questions are listed in the ★ Bookmarks banner at the top of the contents; tap one to jump straight to it, × to remove it. Saved in your browser.

Every exam-path question has a **Similar question** button (or press S): a different type of question on the same topic, with a full worked solution. The types come from the kinds of examples in the lecture notes, the problem sheets and the sample exam, and stay inside the official exam topic list.

## Editing

Mock exam questions and solutions live in `content/core/7-mock-a.txt`, `8-mock-b.txt` and `9-mock-c.txt` (topic ids starting `mk`), and Quick start lives in `content/core/10-quick-start.txt` (topic ids `qs-<name>`, each one recapping the exam-path topic `c-<name>`). Neither needs similar questions, and each topic is shown as one page. If you change a mock question, change `mocks/tex/` to match and rebuild the PDF with `pdflatex`. The Quick start PDF is printed from the same content (the site's questions and solutions laid out for A4), so rebuild it after changing that file.

Questions live in `content/core/*.txt` (pass path) and `content/full/*.txt` (all homework; the site shows the part of it that is off the exam path). Similar questions live in `content/sim/*.txt`, keyed by question id (`@sim c-limits-0`). After editing, run `python3 build.py` to regenerate `data.js`.

Sheets 1 to 3 follow the official solutions. Sheets 4 and 5 have no official full solutions yet: those were worked by hand, checked against the sheet's short answers and verified with a computer algebra system.
