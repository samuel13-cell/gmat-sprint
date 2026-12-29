// Section guides, exam day, ISB, links and glossary. Facts were checked on 27 December 2026.
const GUIDES = {
Q: { id: 'quant', t: 'Quant', q: 21, per: '2 min 8 s',
  lead: 'Problem solving only, with no calculator. It tests arithmetic and algebra you have met before, under time pressure.',
  facts: ['Every question is five-option problem solving. Data Sufficiency now sits in Data Insights.', 'No on-screen calculator. You get a noteboard and pen.', 'Geometry is off the exam, apart from lines and coordinates.'],
  time: [['Easy and medium, solved at sight', 14, 24], ['Hard but solvable', 5, 15], ['Guess, bookmark, move on', 2, 2], ['Review and change up to 3 answers', 0, 4]],
  how: ['Read the last line first. Write down exactly what is asked.', 'Look at the options. Far apart means estimate.', 'Choose a route: algebra, easy numbers, or testing options from the middle.', 'Check the answer against the question, not against your working.'],
  leaks: ['Solving for the wrong quantity.', 'Multiplying large numbers before cancelling.', 'Forgetting zero, negatives and fractions.', 'Four minutes on one question, then rushing three easy ones.'],
  goal: 'Learn the nine "do first" topics by 3 January. Together they carry most of the section.' },
D: { id: 'data-insights', t: 'Data Insights', q: 20, per: '2 min 15 s',
  lead: 'Five question types that mix numbers, tables and reasoning. Most people have practised it least, so it can move fastest.',
  facts: ['An on-screen calculator is allowed here, and only here.', 'Questions with two or three parts need every part right. There is no part credit.', 'The type mix varies from test to test. Data Sufficiency is usually the largest share. The split below is typical, not official.'],
  time: [['Data Sufficiency', 6, 12], ['Graphics interpretation', 4, 8], ['Two-part analysis', 4, 10], ['Table analysis', 3, 7.5], ['Multi-source reasoning', 3, 7.5]],
  how: ['Name the type in the first five seconds. Each type has its own method.', 'Read titles, units and column names before the question.', 'Estimate first. Use the calculator only for close calls.', 'In Data Sufficiency, stop once you know whether the answer is fixed.'],
  leaks: ['Choosing C in Data Sufficiency when one statement was enough.', 'Reading every word of a multi-source set before the question.', 'Losing a three-part table question on one careless count.', 'Typing sums into the calculator that a rough estimate would settle.'],
  goal: 'Master Data Sufficiency first. It is usually the largest share of the section.' },
V: { id: 'verbal', t: 'Verbal', q: 23, per: '1 min 57 s',
  lead: 'Reading Comprehension and Critical Reasoning. There is no grammar section, so logic and careful reading decide the score.',
  facts: ['Sentence Correction is no longer on the exam.', 'Expect three or four passages, with a few questions each.', 'About 13 reading and 10 reasoning questions is typical. The split varies from test to test.'],
  time: [['Reading the passages', 0, 11], ['Reading Comprehension questions', 13, 14], ['Critical Reasoning', 10, 20]],
  how: ['Critical Reasoning: read the question, then find the conclusion, the evidence and the gap.', 'Predict the answer before you look at the options.', 'Reading: after each paragraph, say its job in five words.', 'Between two options, hunt for the one wrong word.'],
  leaks: ['Choosing an option that is true but does not answer the question.', 'Bringing in outside knowledge.', 'Rereading a passage because the first read had no purpose.', 'Accepting extreme words such as "always", "only" and "never".'],
  goal: 'Learn assumptions first. Strengthen, weaken and evaluate all build on them.' },
};

// Score targets: total, example section scores, share of test takers at or below
const TARGETS = [[675, 'Q 85, V 83, DI 82', '94%'], [655, 'Q 84, V 82, DI 81', '90%'], [615, 'Q 82, V 80, DI 79', '75%']];
const PACE = [['34', 5, 6, 5], ['22 to 23', 10, 12, 10], ['11', 16, 17, 15], ['2', 21, 23, 20]];

// Minutes from the appointment time. Waking up is never later than 8 am. 'travel' is added from the reader's own setting.
const DAYLINE = [
  [-180, 'Wake up', 'Same time as on the last three mornings.'],
  [-150, 'Warm up', 'Three easy questions you already know how to do. Then close the books.'],
  [-120, 'Eat', 'What you ate before mocks. Nothing new.'],
  ['go', 'Leave home', 'Physical passport, confirmation email, light sweater, water and a snack for the locker.'],
  [-30, 'Arrive', 'Check in, store your things, use the restroom. If you are more than 15 minutes late, you can be refused and lose the fee.'],
  [0, 'Section 1', '45 minutes. Once the clock starts, copy the pacing numbers onto the noteboard. Writing before that is not allowed.'],
  [45, 'Section 2', '45 minutes. You may take the break before this one instead.'],
  [90, 'Break', '10 minutes. Walk, drink, eat. Stay in the building. No phone, watch or notes, even at the locker. Be back at minute 8.'],
  [100, 'Section 3', '45 minutes. Answer everything. A guess beats a blank.'],
  [145, 'Scores on screen', 'Three section scores and a total, all unofficial. You may not write, save or photograph them in the room. Read them until you know them, then note them down outside.'],
];
const RULES = ['Take the sections in any order. Lock yours after mock 3.', 'At 2 minutes 30 on one question: guess, bookmark, move.', 'You can change up to three answers per section, but only if time is left when you finish.', 'Never leave a blank. Unanswered questions carry a penalty.', 'One optional 10-minute break, after section 1 or section 2. Come back late and the time comes off the next section, or your exam can be cancelled.', 'One bad question means little. Give the next one your full attention.'];
const BRING = ['<b>Your physical passport</b>, unexpired. In India it is the only ID a test centre accepts. Aadhaar, PAN and a driving licence are refused. Your full name, the order of the names and your date of birth must match your mba.com profile exactly.', 'The Pearson VUE confirmation email.', 'A light sweater or light indoor jacket. Coats stay outside the room.', 'Water and a snack, for the locker. No food, drink, watch or phone in the room. The centre gives you five erasable noteboards, and you can ask for more.'];

const ISB_LIST = [['i1', 'Test booked at a <b>centre</b>, not online'], ['i2', 'Passport valid. Full name and date of birth match mba.com exactly'], ['i3', 'Recommender has said yes'], ['i4', 'Leadership essay, 400 words'], ['i5', 'Learning Approach essay, 400 words'], ['i6', 'Optional essay, 250 words, only if it adds something new'], ['i7', 'Transcripts uploaded'], ['i8', 'Recommendation shows as received'], ['i9', 'Test confirmation email uploaded as a PDF, approximate scores entered'], ['i10', 'Submitted by 16 Jan'], ['i11', 'Official score sent to ISB, code N2D-J5-01']];
const ISB_NEED = [['Work experience', 'At least 24 months, full time'], ['Degree', "A bachelor's degree. Unofficial transcripts are fine when you apply."], ['Test score', 'GMAT or GRE taken at a test centre, from 18 Jan 2022 to 17 Jan 2027. The online GMAT is not accepted.'], ['Minimum score', 'None set by ISB'], ['English test', 'TOEFL or IELTS, only if your bachelor\'s degree was not taught in English'], ['Essays', 'Two of 400 words, one optional of 250 words'], ['Recommendation', 'One, submitted online by the round deadline'], ['Applications', 'One per year. Reapplicants are neither favoured nor penalised.']];
const ISB_DATES = [['17 Jan 2027', 'Round 3 closes. It is the last round for the Class of 2028.'], ['February 2027', 'Interviews (tentative). About 30 minutes, on Zoom or in person in a large city, with two short essays written on the spot. You hear 3 to 7 days ahead.'], ['6 Mar 2027', 'Decisions (indicative).']];
const ESSAYS = [
  { t: 'Leadership essay', w: 400, p: 'What unique experiences have shaped who you are? What have these experiences taught you about leadership and the kind of leader you aspire to be?',
    b: [[120, 'One specific moment. Place, people, what was at stake.'], [110, 'What you decided and did. Use "I", not "we".'], [70, 'What changed, with a number if you have one.'], [100, 'What it taught you, and the leader you want to become.']],
    tip: 'Choose a moment where the outcome was uncertain. A plain story told honestly beats an impressive title.' },
  { t: 'Learning Approach essay', w: 400, p: 'What intellectual experiences have influenced your approach to learning and have led you to pursue an MBA? Please describe using anecdotes from your own experiences.',
    b: [[130, 'One experience that changed how you learn. A project, a failure, a teacher, a book.'], [110, 'A second one that shows you using that new way of learning.'], [70, 'The gap you see in yourself now.'], [90, 'Why an MBA closes that gap, and why now.']],
    tip: 'Both parts of the question need an answer: how you learn, and why that leads to an MBA.' },
  { t: 'Optional essay', w: 250, p: 'Share with us any intellectual pursuits, unique perspectives, or experiences that you pursued that have shaped your worldview. How could they potentially contribute to our learning community?',
    b: [[150, 'One pursuit outside work and what it showed you.'], [100, 'What you would bring to classmates because of it.']],
    tip: 'Skip it if it repeats the other two. ISB asks for new information, not a summary.' },
];
const ASK_NOTE = `Hi ____,

I am applying to the ISB PGP, Round 3. Would you be willing to write my recommendation? ISB needs one, submitted online, and the form closes on 17 January.

You saw my work on ____, so your view would carry weight. It asks you to rate a few skills and give specific examples, including where I can improve.

To make it easy, I can send my CV and three short examples today. Could you aim for 10 January?

Thank you,
____`;

const LINKS = [
  ['GMAT rules', 'The source for every exam fact on this site.', [
    ['Exam structure', 'https://www.mba.com/exams/gmat-exam/about/exam-structure', 'Sections, timing, order, review and edit'],
    ['Scores and percentiles', 'https://www.mba.com/exams/gmat-exam/scores/understanding-your-score', 'What each total means'],
    ['Exam policies', 'https://www.mba.com/exams/gmat-exam/register/exam-policies', '16-day retake wait, five attempts in 12 months'],
    ['ID requirements', 'https://www.mba.com/exams/gmat-exam/register/id-requirements', 'Choose India in the country list']]],
  ['ISB', 'The source for every ISB fact on this site.', [
    ['Application deadlines', 'https://www.isb.edu/programmes/post-graduate-programmes/pgp-in-management/application-deadlines', 'Round dates'],
    ['Eligibility and requirements', 'https://www.isb.edu/programmes/post-graduate-programmes/pgp-in-management/eligibility-and-requirements', 'Scores, essays, recommendation, interview'],
    ['Class profile', 'https://www.isb.edu/programmes/post-graduate-programmes/pgp-in-management/class-profile', 'GMAT range, average and median']]],
];
// Used by the ISB and Mock scores pages, so they do not depend on the order above.
const ISB_SOURCES = LINKS.find(g => g[0] === 'ISB')[2];
const GLOSSARY = [['CR', 'Critical Reasoning. Short arguments, one question each.'], ['RC', 'Reading Comprehension. Passages with several questions.'], ['DI', 'Data Insights, the third section.'], ['DS', 'Data Sufficiency. Decide whether the facts are enough.'], ['GI', 'Graphics interpretation. A chart with drop-down blanks.'], ['TA', 'Table analysis. A sortable table with three statements.'], ['TPA', 'Two-part analysis. One list, two columns to tick.'], ['MSR', 'Multi-source reasoning. Tabs of text and tables.'], ['SD', 'Standard deviation, a measure of spread.'], ['GCD, LCM', 'Greatest common divisor, least common multiple.'], ['nCr', 'The number of ways to choose r things from n.'], ['Percentile', 'The share of test takers who scored at or below you.'], ['Error log', 'Your list of missed questions, each with a reason and a redo date.'], ['Mock', 'A full official practice exam, timed.']];
