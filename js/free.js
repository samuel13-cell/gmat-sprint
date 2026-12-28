// Free practice and lessons besides GMAT Club. Every offer was checked on the provider's own page on 27 December 2026.
const FREE_STEPS = [
  '<b>Official questions first.</b> The free Starter Kit has 70+ real ones. They run out around day 3 or 4.',
  '<b>Then GMAT Club.</b> Take the <a href="#gmat-club">set for today\'s topic</a>, level 605 to 655. The sets mix official questions with others.',
  '<b>For timed sections,</b> follow the calendar on this page. Most free offers expire, so the sign-up day matters.',
  '<b>Out of tests?</b> Take a 12-question <a href="https://gmatclub.com/quiz/gmat-mini-quiz/">GMAT Club mini test</a> or a <a href="#practice">timed set</a> here.'];
// [when, section, name, link, note]
const FREE_DAYS = [
  ['1 Jan, 1:30 pm, to 2 Jan, 1:30 pm', 'Quant, on the 2nd', 'GMAT Club tests', 'https://gmatclub.com/gmat-focus-tests/tests', 'GMAT Club lists New Year\'s Day as a free day for all its tests. You lose the questions when it ends, so review before 1:30 pm. Not open? Use the Experts\' Global Quant test instead.'],
  ['5 Jan', 'Data Insights', 'Experts\' Global', 'https://www.expertsglobal.com/free-gmat-practice-test/', 'Sign up today, not earlier. The free trial lasts 7 days. It has one full test and one test for each section. No card needed.'],
  ['6 Jan', 'Verbal', 'Experts\' Global', 'https://www.expertsglobal.com/free-gmat-practice-test/', 'The Verbal section test from the same trial.'],
  ['7 Jan', 'Your weakest, first set', 'e-GMAT SIGma-X', 'https://app.e-gmat.com/mocks/sigma-x/', 'Sign up today. You get 15 days, one full test and four section tests. It is built for scorers above 735, so it can feel harder than the exam. No card needed.'],
  ['7 Jan', 'Your weakest, second set', 'Magoosh', 'https://gmat.magoosh.com/practice_tests/free', 'Choose the section test for your weakest section.'],
  ['9 Jan', 'Quant or Verbal', 'Any test you have left', '', 'Look in e-GMAT first.'],
  ['10 Jan', 'All three sections', 'Experts\' Global full test', 'https://www.expertsglobal.com/free-gmat-practice-test/', 'Last use before the trial ends.']];
const OFFICIAL = ['Official GMAT practice', 'Made by the people who write the exam. Use it to judge your score.', [
  ['Official Starter Kit', 'https://www.mba.com/exam-prep/gmat-official-starter-kit', 'Free. Practice Exams 1 and 2, plus 70+ real questions. Use a computer.'],
  ['Official sample questions', 'https://www.mba.com/exams/gmat-exam/about/sample-questions', 'Free, with an answer key.'],
  ['Practice Exams 3 to 6', 'https://www.mba.com/exam-prep/gmat-practice-exams-3-6', '$107.99 plus tax. If you buy one thing, buy this. The plan uses 3 and 4.'],
  ['Official Guide 2026-2027', 'https://www.mba.com/exam-prep/gmat-official-guide-2026-2027-ebook-and-online-question-bank', '$49.99. The second thing to buy. Real questions with explanations, which the exams do not have.']]];
const FREE_SKIP = [
  '<b>Kaplan\'s free test.</b> It says the test is licensed from the exam maker. Save official questions for the mocks.',
  '<b>Manhattan Prep\'s free page.</b> It still describes the old exam with four sections.',
  '<b>Target Test Prep\'s free quiz and trial.</b> Good material, but it leads into a paid course you have no time for.',
  '<b>Anything with Sentence Correction or triangles.</b> It was made for the old exam.'];
// GMAT Ninja's free lessons. topic: [[lesson, YouTube id, minutes]]
const CR1 = ['How to approach Critical Reasoning', 'mR346Xb8JPs', 38];
const VIDEOS = {
  lin: [['Linear algebra', 'TqaVOzwUQGk', 76], ['Word problems', 'rskGgtKWeTA', 49]],
  pct: [['Percents', '3ikJ9r6j1uI', 58]],
  ratio: [['Ratios', 'Y7GOAuc9Kp8', 62]],
  rate: [['Conversions and rates 1', 'bGI8xQhpEsY', 59], ['Rates 2', 'erk_2Wng0fE', 70]],
  exp: [['Exponents', 'nvYgC_hDWhs', 58]],
  quad: [['Quadratics', 'cmpDVLHzT3w', 70]],
  num: [['Number properties 1', 'bEm8yjQEU0Q', 62], ['Number properties 2', 'sFIf2ow4mJw', 59]],
  ineq: [['Inequalities and absolute values', 'RWJC_cV4Mlw', 60]],
  stat: [['Statistics 1', 'zp4axuvNEcU', 45], ['Statistics 2, with weighted averages', 'RAVTJPmkGSA', 57]],
  arith: [['Arithmetic', 'DfoK59HOI2s', 49]],
  rem: [['Number properties 2, with remainders', 'sFIf2ow4mJw', 59]],
  sets: [['Overlapping sets', 'TRlVgm7RdmE', 46]],
  count: [['Probability', 'pLLhBZbS6eo', 55], ['Combinations and permutations', 'HgLtEfiKfm4', 46]],
  seq: [['Counting and sequences', '7x8fZ2wXZjI', 62]],
  ds: [['How to approach Data Sufficiency', 'YPb38wBdhJM', 36]],
  gi: [['Graphs 1', 'hM4nVtaNcc0', 42], ['Graphs 2, unusual ones', 'tE0_JvDsRqc', 48]],
  ta: [['Table analysis', '4T4fCHrWX6U', 27]],
  tpa: [['Two-part, verbal', 'cdynISFDfVo', 31], ['Two-part, math', 'OrVL8Zle3Jc', 45]],
  msr: [['Multi-source reasoning', '-Ayc-MpRkpk', 49]],
  assume: [CR1, ['Missing the heart of the passage', 'nJZVMFSqvvE', 50]],
  strength: [CR1], infer: [CR1], bold: [CR1],
  rc: [['Primary purpose', 'cLbq1hC-U7M', 60], ['Inference', 'WOQrH4eQyyA', 60], ['Function and role', 'ScheNGvItlI', 59]],
};
const watch = ([t, id, m]) => `<a href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">${t}</a>, ${m}&nbsp;min`;
const VIDEO_HOME = ['GMAT Ninja, all free lessons', 'https://www.gmatninja.com/free-gmat-course/', 'Free video course for all three sections.'];
const FREE_LINKS = ['Free tests and lessons', 'When to use each one: <a href="#free">Free resources</a>', [
  ["Experts' Global", FREE_DAYS[1][3], 'One full test, three section tests. 7-day trial.'],
  ['e-GMAT SIGma-X', FREE_DAYS[3][3], 'One full test, four section tests. 15 days.'],
  ['Magoosh', FREE_DAYS[4][3], 'A full test or one section.'],
  VIDEO_HOME]];
