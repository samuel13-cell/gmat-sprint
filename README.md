# GMAT sprint

A small study website for a two-week GMAT plan: a daily planner, topic notes with worked examples, 123 practice questions, an error log, a mock score tracker, an exam-day timeline and an ISB application guide. It also lists free GMAT resources by day, GMAT Club question sets by topic, and twenty colleges to apply to besides ISB, with job figures, work visa rules, fees, scholarships and deadlines.

**Live site:** https://samuel13-cell.github.io/gmat-sprint/

It is plain HTML, CSS and JavaScript. There is nothing to install or build. Progress stays in each visitor's own browser.

## What is where

| Path | What it holds |
| --- | --- |
| `index.html` | The page itself |
| `css/site.css` | All styling. Colours are at the top |
| `js/plan.js` | The day-by-day plan and its clock times |
| `js/notes.js`, `extra.js` | Topic notes, worked examples, formula sheet |
| `js/guides.js` | Section guides, exam day, ISB, links, glossary |
| `js/club.js`, `free.js` | GMAT Club sets, free tests and video lessons |
| `js/colleges.js` | Twenty colleges: jobs, visas, fees, scholarships, deadlines |
| `js/questions.js` | Practice questions with answers and solutions |
| `js/ui.js`, `store.js`, `drill.js`, `pages.js`, `app.js` | Icons and helpers, saved progress, practice sessions, pages, navigation |
| `tools/verify.js` | Recomputes the answers. Run `node tools/verify.js` |

## Notes

The practice questions were written for this plan and are not official GMAT questions. This is a personal study site with no link to GMAC, mba.com, ISB or any college named in it.

Facts were checked on 27 and 28 December 2026. The sources are on the "Links and glossary" and "Colleges" pages. One fee, MDI Gurgaon's, comes from admissions sites because the college's page would not show it.

The font is Lexend, used under the SIL Open Font License in `fonts/OFL.txt`.
