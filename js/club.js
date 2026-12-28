// GMAT Club: free question sets for each topic, and how to use the site without losing hours to it.
// The numbers are GMAT Club's own filter ids, taken from its question bank page.
const CLUB_AT = 'https://gmatclub.com/forum/';
const CLUB_LEVELS = ['555 to 605', '605 to 655', '655 to 705'];
const CLUB_FORUM = {
  ps: ['problem-solving-ps-140', [216, 1526, 187]],
  ds: ['data-sufficiency-ds-141', [222, 1527, 180]],
  gt: ['graphs-and-tables-g-t-457', [1557, 1628, 1556]],
  tpa: ['two-part-analysis-tpa-455', [1570, 1636, 1569]],
  msr: ['multi-source-reasoning-msr-456', [1593, 1632, 1594]],
  cr: ['critical-reasoning-cr-139', [226, 1525, 168]],
  rc: ['reading-comprehension-rc-137', [228, 1624, 162]],
};
// topic: [[name, forum, filter id]]
const CLUB_SETS = {
  lin: [['Word problems', 'ps', 56]],
  pct: [['Percents and interest', 'ps', 191]],
  ratio: [['Fractions and ratios', 'ps', 57], ['Mixtures', 'ps', 114]],
  rate: [['Distance and speed', 'ps', 64], ['Work and rate', 'ps', 66]],
  exp: [['Exponents', 'ps', 60], ['Roots', 'ps', 113]],
  quad: [['Algebra', 'ps', 50]],
  num: [['Multiples and factors', 'ps', 185], ['Number properties', 'ps', 59]],
  ineq: [['Inequalities', 'ps', 189], ['Absolute value', 'ps', 58]],
  stat: [['Statistics', 'ps', 55]],
  arith: [['Arithmetic', 'ps', 51]],
  rem: [['Remainders', 'ps', 199]],
  sets: [['Overlapping sets', 'ps', 65]],
  count: [['Counting', 'ps', 52], ['Probability', 'ps', 54]],
  seq: [['Sequences', 'ps', 112], ['Functions', 'ps', 61]],
  coord: [['Coordinate plane', 'ps', 62]],
  ds: [['Data Sufficiency, with math', 'ds', 1617], ['Data Sufficiency, no math', 'ds', 1616]],
  gi: [['Graphs', 'gt', 1551]],
  ta: [['Tables', 'gt', 1552]],
  tpa: [['Two-part, with math', 'tpa', 1573], ['Two-part, no math', 'tpa', 1574]],
  msr: [['Multi-source', 'msr']],
  assume: [['Assumption', 'cr', 115]],
  strength: [['Strengthen', 'cr', 118], ['Weaken', 'cr', 117], ['Evaluate', 'cr', 207]],
  infer: [['Inference', 'cr', 120], ['Resolve the paradox', 'cr', 123]],
  bold: [['Boldface', 'cr', 119], ['Logical flaw', 'cr', 201], ['Complete the passage', 'cr', 203]],
  rc: [['Short passages', 'rc', 130], ['Long passages', 'rc', 129]],
};
const clubUrl = (forum, tag, level) => { const [path, ids] = CLUB_FORUM[forum]; return CLUB_AT + path + '/?' + [tag, ids[level]].filter(Boolean).map((v, i) => `selected_tags%5B${i}%5D=${v}`).join('&'); };

const CLUB_HOW = [
  'Finish the topic note and its questions on this site first.',
  'Still under 7 in 10? Open the set for that topic below. Start at 555 to 605.',
  'Do 10 questions. Answer before you scroll, because solutions sit right under each question.',
  '8 or more right: move up one level. Fewer: reread the note, then try 10 more.',
  'Add each miss to your <a href="#log">error log</a> here, then close the tab.'];
const CLUB_FREE = [
  ['Question bank', CLUB_AT + 'search.php?view=search_tags', 'Sorted by topic and level. You can read it without an account.'],
  ['Every test, on 1 January', 'https://gmatclub.com/gmat-focus-tests/tests', 'Free from 1:30 pm on 1 January to 1:30 pm on 2 January, India time. Needs a free account, so make one before then.'],
  ['One full test', 'https://gmatclub.com/gmat-focus-tests/', '64 questions, 2 h 15 min, adaptive like the real exam. Needs a free account.'],
  ['Mini tests', 'https://gmatclub.com/quiz/gmat-mini-quiz/', 'One for each section: 12 questions in 25 minutes. Needs a free account.'],
  ['Math Book, PDF', CLUB_AT + 'gmat-math-book-in-downloadable-pdf-format-130609.html', 'Updated for the current exam. Look up one topic at a time. Do not read it through. Needs a free account.'],
  ['Two CR questions a day', CLUB_AT + 'critical-reasoning-butler-2-questions-every-day-280913.html', 'Ready-made pairs for weekdays. Good for a spare 10 minutes.']];
const CLUB_FIT = [
  ['Repair days', 'On 5, 6 and 9 January you repair weak topics. The free official questions are gone by then, so use the sets below.'],
  ['Mock 3', 'Not buying the official exams? Take the free GMAT Club test. Its score is an estimate, so read it as a range.'],
  ['Mock 4', 'Reset official Practice Exam 1 or 2 and take it again. A second try is mostly new questions, but a repeat or two can push the score up. Resetting deletes your old answers, so log those misses first.'],
  ['After an official exam', 'It shows the right answers but no explanations. Redo each miss, then search its first line here to find a worked solution.'],
  ['A short day', 'Take one 25-minute mini test in your weakest section. Then log the misses.']];
const CLUB_SKIP = [
  '<b>Sentence Correction.</b> It is no longer on the exam.',
  '<b>Triangles, circles, polygons and solids.</b> Also gone. Lines and coordinates stay.',
  '<b>Old scores.</b> "Q51" or a total that ends in 0, like 700, comes from the old exam. Today\'s totals end in 5.',
  '<b>"Hardest question" lists.</b> At your target, clean medium questions earn more points.',
  '<b>Paid plans.</b> Tests start at $99.95 and quizzes at $19.99 a month. If you spend money, buy official exams first.'];
const CLUB_ISB = ['ISB Class of 2028 applicants', CLUB_AT + 'calling-all-isb-pgp-applicants-2027-intake-class-of-457861.html', 'Applicants comparing notes, updated daily. Unofficial. Open it after the exam.'];
const CLUB_LINKS = ['GMAT Club', 'Free extra practice. <a href="#gmat-club">How to use it</a>', [...CLUB_FREE.slice(0, 5), CLUB_ISB]];
