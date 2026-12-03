# MATH Lock-In

Cram site for **MATH20290 Multivariable Calculus for Engineers** (UCD, 2026/27).

Two modes:

- **Exam path** (default): core questions matched to the official exam topic list (6 questions, see Exam info), plus a fully explained walkthrough of the sample exam at the end. Each topic starts with a short from-scratch explanation and a quick check question.
- **Off the exam path**: the rest of the homework on the exam topics, by chapter (69 parts). Level curves come last (not named on the exam sheet). First order ODEs, variation of parameters and n-th order ODEs are not on the final, so they are left off the site (still in `content/full/`).

**Mock exams** (parts 7 to 9 of the exam path, or the A / B / C buttons at the top of the contents): three full practice papers written in the layout and wording of the sample exam, six questions each on the official Q1 to Q6 topics. The papers are in `mocks/` as PDFs (LaTeX sources in `mocks/tex/`), and every part has a step-by-step solution on the site. A is closest to the sample exam; B and C bring in the other question types from the problem sheets and the lecture notes examples, so the three together touch every exam topic. They are practice papers written for this site, not official UCD papers. Every answer was checked with a computer algebra system.

**Exam info** (button at the top of the contents, press E, or open `#exam`): date, time, place, countdown, marking rules, each exam question linked to its topics, and what is not on the exam. `exam-info.png` is the original sheet.

**Live site:** https://albinjoby82-ops.github.io/MATH_Lock-In/

## How to use it

1. Pick a topic, read the Method box.
2. Try the question on paper.
3. Reveal steps one at a time (Space). Mark it "Got it" or "Need to redo".

Progress is saved in your browser.

Every exam-path question has a **Similar question** button (or press S): a different type of question on the same topic, with a full worked solution. The types come from the kinds of examples in the lecture notes, the problem sheets and the sample exam, and stay inside the official exam topic list.

## Editing

Mock exam questions and solutions live in `content/core/7-mock-a.txt`, `8-mock-b.txt` and `9-mock-c.txt` (topic ids starting `mk`: no similar question needed, and every part shows the whole exam question). If you change a mock question, change `mocks/tex/` to match and rebuild the PDF with `pdflatex`.

Questions live in `content/core/*.txt` (pass path) and `content/full/*.txt` (all homework; the site shows the part of it that is off the exam path). Similar questions live in `content/sim/*.txt`, keyed by question id (`@sim c-limits-0`). After editing, run `python3 build.py` to regenerate `data.js`.

Sheets 1 to 3 follow the official solutions. Sheets 4 and 5 have no official full solutions yet: those were worked by hand, checked against the sheet's short answers and verified with a computer algebra system.
