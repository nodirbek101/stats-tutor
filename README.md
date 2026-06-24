# Statistics and Probability full tutorial — Frankfurt School (Ch 1–13)

Personal tutoring workspace for the *Statistics & Probability* course (Schira-based deck:
`../stats new .pdf`, 471 pp). All 13 chapters are complete — every chapter has both a
study-guide PDF and a self-contained interactive app.

**▶ Start here:** open `index.html` in your browser for a clickable landing page linking every study guide and interactive app.

Each chapter folder contains:
- `ChNN_StudyGuide.pdf` — full textbook-style LaTeX study guide (intuition → formula → worked example → common mistake → self-check).
- `ChNN_interactive.html` — a self-contained interactive app (open by double-click, no install).
- `figures/` — matplotlib-generated figures used in the PDF.

The shared layer (`assets/shared.css`, `assets/site.js`) provides the palette, page shell,
per-Part theming, the injected sticky chapter nav, the index card grid, and three reusable
teaching primitives the chapter apps build on: `.howto` callouts, `.selfcheck` reveal blocks,
and `.gloss` jargon tooltips.

## How we work
Teaching rules: simple → one analogy; complex → full numeric walkthrough; always
intuition → formula → worked example → common mistake; never skip steps; one self-check
per concept (answer hidden); one chapter at a time; every computation verified in Python.

## Chapters

Titles below match `STATS_CHAPTERS` in `assets/site.js` (the canonical source used by
the index grid and the sticky nav).

| Ch | Part | Title | PDF | Interactive |
|----|------|-------|:---:|:-----------:|
| 1  | I   | Statistical Attributes & Variables   | ✅ | ✅ |
| 2  | I   | Measures of Location & Dispersion    | ✅ | ✅ |
| 3  | I   | Two-Dimensional Distributions        | ✅ | ✅ |
| 4  | I   | Linear Regression                    | ✅ | ✅ |
| 5  | II  | Combinatorics & Counting             | ✅ | ✅ |
| 6  | II  | Fundamentals of Probability          | ✅ | ✅ |
| 7  | II  | Random Variables (1D)                | ✅ | ✅ |
| 8  | II  | Multidimensional Random Variables    | ✅ | ✅ |
| 9  | II  | Special Distributions                | ✅ | ✅ |
| 10 | II  | Limit Theorems                       | ✅ | ✅ |
| 11 | III | Point Estimators                     | ✅ | ✅ |
| 12 | III | Interval Estimators                  | ✅ | ✅ |
| 13 | III | Statistical Testing                  | ✅ | ✅ |

Parts: **I** Descriptive Statistics (gold) · **II** Probability Theory (teal) · **III** Inferential Statistics (violet).
