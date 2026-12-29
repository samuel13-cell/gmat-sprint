// Day plan. Dates are worked out in app.js from START and the chosen exam date.
// Task: [id, minutes, text, kind, topics[], must]
// kind: learn | drill | official | mock | review | isb | admin
const START = '2026-12-29';

const DAYS = [
  { t: 'Book it, then find your baseline', goal: 'Leave today with a booked seat and three section scores.', k: [
    ['d1a', 30, 'Book a <b>test-centre</b> GMAT for 13 Jan on mba.com. Not the online exam: ISB does not accept it. In India the test centre accepts only a physical passport. Check that it is valid, and that your full name and date of birth match your mba.com profile letter for letter.', 'admin', [], 1],
    ['d1b', 20, 'Message your recommender today. ISB needs one recommendation, submitted online by 17 Jan.', 'isb', [], 1],
    ['d1c', 40, 'Get the free <a href="https://www.mba.com/exam-prep/gmat-official-starter-kit" target="_blank" rel="noopener">Official Starter Kit</a> on a computer. Read the Data Sufficiency note so the format is not a surprise.', 'learn', ['ds']],
    ['d1d', 150, 'Official Practice Exam 1, full length, phone in another room. Guess rather than leave blanks.', 'mock', [], 1],
    ['d1e', 45, 'Enter the three scores in <a href="#mocks">Mock scores</a>. Log every miss with one reason each.', 'review', []],
  ]},
  { t: 'Word problems, percents, argument basics', goal: 'Turn sentences into equations without rereading.', k: [
    ['d2a', 60, 'Learn and drill: linear equations and word problems.', 'learn', ['lin'], 1],
    ['d2b', 60, 'Learn and drill: percents, profit, interest.', 'learn', ['pct'], 1],
    ['d2c', 60, 'Learn and drill: how a CR argument works, and assumptions.', 'learn', ['assume'], 1],
    ['d2d', 60, 'Data Sufficiency: learn the order of attack, then 8 drill questions.', 'learn', ['ds']],
    ['d2e', 75, '20 Quant questions on today\'s topics, untimed. <a href="#free">Where to find them</a>.', 'official', ['lin', 'pct']],
    ['d2g', 30, 'Skim and drill: fractions, decimals, estimation. No calculator in Quant.', 'learn', ['arith']],
    ['d2f', 30, 'Redo anything due in the error log.', 'review', []],
  ]},
  { t: 'Ratios, rates, strengthen and weaken', goal: 'Rates and mixtures become routine.', k: [
    ['d3a', 60, 'Learn and drill: ratios, weighted averages, mixtures.', 'learn', ['ratio'], 1],
    ['d3b', 70, 'Learn and drill: speed and work.', 'learn', ['rate'], 1],
    ['d3c', 70, 'Learn and drill: strengthen, weaken, evaluate.', 'learn', ['strength'], 1],
    ['d3d', 45, 'Finish the Data Sufficiency drill set.', 'drill', ['ds']],
    ['d3e', 75, '12 Quant and 10 CR questions, untimed. <a href="#free">Where to find them</a>.', 'official', ['ratio', 'rate', 'strength']],
    ['d3f', 30, 'Redo anything due in the error log.', 'review', []],
    ['d3g', 30, 'ISB: open the application form and fill in the factual fields only.', 'isb', []],
  ]},
  { t: 'Algebra core, reading method, charts', goal: 'A reading method you use the same way every time.', k: [
    ['d4a', 55, 'Learn and drill: exponents and roots.', 'learn', ['exp'], 1],
    ['d4b', 55, 'Learn and drill: quadratics and identities.', 'learn', ['quad'], 1],
    ['d4c', 75, 'Learn the RC method. Do passage 1 and passage 2 in the drill.', 'learn', ['rc'], 1],
    ['d4d', 60, 'Learn and drill: graphics and table questions.', 'learn', ['gi', 'ta']],
    ['d4e', 70, '15 Quant questions and 2 RC passages, untimed. <a href="#free">Where to find them</a>.', 'official', ['exp', 'quad', 'rc']],
    ['d4f', 30, 'Redo anything due in the error log.', 'review', []],
  ]},
  { t: 'First timed section, number properties, inference', goal: 'Take the timed set first, while it is free.', k: [
    ['d6c', 45, 'Timed Quant: 21 questions in 45 minutes, with the pacing checkpoints. Do this first today. GMAT Club\'s paid tests should be free until 1:30 pm. <a href="#free">Details</a>.', 'official', [], 1],
    ['d6d', 45, 'Review that set straight away, before 1:30 pm. Log every miss and every question over 3 minutes.', 'review', [], 1],
    ['d5a', 70, 'Learn and drill: factors, multiples, primes, odd and even.', 'learn', ['num'], 1],
    ['d5b', 60, 'Learn and drill: CR inference and paradox.', 'learn', ['infer'], 1],
    ['d5d', 30, 'Learn and drill: remainders and units digits.', 'learn', ['rem']],
    ['d5e', 65, '12 Quant and 8 CR questions. <a href="#free">Where to find them</a>.', 'official', ['num', 'infer']],
    ['d5f', 30, 'Redo anything due in the error log.', 'review', []],
  ]},
  { t: 'Inequalities, statistics, two-part', goal: 'Finish the big topics before mock 2.', k: [
    ['d6a', 60, 'Learn and drill: inequalities and absolute value.', 'learn', ['ineq'], 1],
    ['d6b', 60, 'Learn and drill: mean, median, range, standard deviation.', 'learn', ['stat'], 1],
    ['d5c', 60, 'Learn and drill: two-part analysis.', 'learn', ['tpa'], 1],
    ['d6e', 50, 'Learn and drill: multi-source reasoning.', 'learn', ['msr']],
    ['d6f', 60, 'RC passage 3 in the drill, then 2 more passages, timed at 8 minutes each. <a href="#free">Where to find them</a>.', 'drill', ['rc']],
    ['d6g', 20, '6 Data Insights questions. <a href="#free">Where to find them</a>.', 'official', ['tpa', 'msr']],
    ['d5g', 30, 'ISB: ten bullet points for the Leadership essay. No sentences yet.', 'isb', []],
  ]},
  { t: 'Mock 2 and a proper review', goal: 'The review matters more than the score.', k: [
    ['d7a', 150, 'Official Practice Exam 2, at the hour of your real slot. Try a different section order from mock 1.', 'mock', [], 1],
    ['d7b', 120, 'Review every miss and every lucky guess. Redo each one first. Official exams give no explanations, so then search the question\'s first line on GMAT Club.', 'review', [], 1],
    ['d7c', 20, 'Enter scores in <a href="#mocks">Mock scores</a>. Write down your three weakest topics.', 'review', [], 1],
    ['d7d', 0, 'Stop here. Rest of the day off.', 'admin', []],
  ]},
  { t: 'Sets, boldface, repair weak topic 1', goal: 'Fix the topic that cost most in mock 2.', k: [
    ['d8a', 75, 'Weak topic 1: reread the note, then 15 questions on it. <a href="#free">Where to find them</a>.', 'official', [], 1],
    ['d8b', 45, 'Learn and drill: overlapping sets.', 'learn', ['sets'], 1],
    ['d8c', 45, 'Learn and drill: boldface, flaw, plan, complete the argument.', 'learn', ['bold']],
    ['d8d', 45, 'Timed Data Insights: 20 questions in 45 minutes. Start the Experts\' Global free trial today and take its section test. <a href="#free">Link</a>.', 'official', [], 1],
    ['d8e', 60, 'Review the DI set by question type. Which type ran over time?', 'review', []],
    ['d8f', 30, 'Redo anything due in the error log.', 'review', []],
    ['d8g', 40, 'ISB: rough draft of the Leadership essay, 400 words, no editing.', 'isb', []],
  ]},
  { t: 'Counting, probability, timed Verbal', goal: 'Collect the easy marks in the harder topics.', k: [
    ['d9a', 60, 'Learn and drill: counting and probability. Basics only, then move on.', 'learn', ['count'], 1],
    ['d9b', 40, 'Skim and drill: sequences and functions, coordinate geometry.', 'learn', ['seq', 'coord']],
    ['d9c', 45, 'Timed Verbal: 23 questions in 45 minutes. Take the Experts\' Global Verbal section test. <a href="#free">Link</a>.', 'official', [], 1],
    ['d9d', 60, 'Review. For each CR miss, write why the right answer is right in one line.', 'review', [], 1],
    ['d9e', 75, 'Weak topic 2: reread the note, then 15 questions. <a href="#free">Where to find them</a>.', 'official', []],
    ['d9f', 30, 'Redo anything due in the error log.', 'review', []],
  ]},
  { t: 'Weakest section, twice', goal: 'The biggest score gain left is here.', k: [
    ['d10a', 45, 'Timed section 1 in your weakest section. Sign up for e-GMAT\'s free tests today and use one. <a href="#free">Link</a>.', 'official', [], 1],
    ['d10b', 60, 'Review it fully before doing anything else.', 'review', [], 1],
    ['d10c', 60, 'Targeted practice on the two topics that failed.', 'official', []],
    ['d10d', 45, 'Timed section 2 in the same section. Use Magoosh\'s free section test. <a href="#free">Link</a>.', 'official', [], 1],
    ['d10e', 45, 'Review. Compare the two: accuracy and minutes per question.', 'review', []],
    ['d10f', 40, 'ISB: rough draft of the Learning Approach essay, 400 words.', 'isb', []],
  ]},
  { t: 'Mock 3', goal: 'Lock your section order today.', k: [
    ['d11a', 150, 'Official Practice Exam 3 (paid), at the hour of your real slot. Not buying it? Take the <a href="#gmat-club">free GMAT Club test</a>.', 'mock', [], 1],
    ['d11b', 120, 'Review every miss. Redo each one first, then look for an explanation.', 'review', [], 1],
    ['d11c', 20, 'Enter scores in <a href="#mocks">Mock scores</a>. Decide the section order and do not change it again.', 'review', [], 1],
  ]},
  { t: 'Repair day', goal: 'Three topics, one at a time.', k: [
    ['d12a', 75, 'Worst topic from mock 3: note, then 12 questions.', 'official', [], 1],
    ['d12b', 60, 'Second worst topic: note, then 10 questions.', 'official', [], 1],
    ['d12c', 60, 'Third worst topic: note, then 10 questions.', 'official', []],
    ['d12d', 45, 'Timed Quant or Verbal, whichever is weaker. Take any <a href="#free">free section test</a> you have not used.', 'official', [], 1],
    ['d12e', 45, 'Review and log.', 'review', []],
    ['d12f', 40, 'ISB: check the recommender has started. Edit both essays once.', 'isb', []],
  ]},
  { t: 'Full rehearsal in pieces', goal: 'Pacing, not new content.', k: [
    ['d13a', 45, 'Timed Quant, 21 questions. The free full test at Experts\' Global covers all three sections today. <a href="#free">Link</a>.', 'official', [], 1],
    ['d13b', 45, 'Timed Verbal, 23 questions.', 'official', [], 1],
    ['d13c', 45, 'Timed Data Insights, 20 questions.', 'official', [], 1],
    ['d13d', 75, 'Review all three. Log only repeat mistakes.', 'review', []],
    ['d13e', 45, 'Clear everything due in the error log.', 'review', []],
  ]},
  { t: 'Mock 4, last full test', goal: 'Copy exam day exactly: hour, food, break.', k: [
    ['d14a', 150, 'Official Practice Exam 4 (paid), at the hour of your real slot. Not buying it? Log your old misses, then reset Practice Exam 1 or 2 and take it again.', 'mock', [], 1],
    ['d14b', 90, 'Review the misses. Fix habits, not topics.', 'review', [], 1],
    ['d14c', 15, 'Enter scores in <a href="#mocks">Mock scores</a>.', 'review', [], 1],
  ]},
];

const BUFFER = [
  { t: 'Catch-up day', goal: 'Finish what slipped. Nothing new.', k: [
    ['b1a', 90, 'Do the oldest unfinished must-do tasks, oldest first.', 'review', [], 1],
    ['b1b', 60, 'Redo every question in the error log that you have missed twice.', 'review', [], 1],
    ['b1c', 45, 'One timed section in your weakest section.', 'official', [], 1],
    ['b1d', 60, 'ISB: final edit of both essays. Upload transcripts.', 'isb', []],
  ]},
  { t: 'Sharpen', goal: 'Short, timed, confident.', k: [
    ['b2a', 45, 'One timed section in your second-weakest section.', 'official', [], 1],
    ['b2b', 45, 'Review it and clear the error log.', 'review', [], 1],
    ['b2c', 60, '20 mixed questions across the three sections, medium difficulty. Redo official ones you missed.', 'official', [], 1],
    ['b2d', 45, 'ISB: complete every section except the test score.', 'isb', []],
  ]},
];

const LIGHT = { t: 'Light day', goal: 'Protect your sleep. No mock, no new topics.', k: [
  ['l1', 40, 'Read the formula sheet and the pacing checkpoints once.', 'learn', ['sheet'], 1],
  ['l2', 40, 'Ten easy questions you already know how to do.', 'drill', [], 1],
  ['l3', 15, 'Pack: physical passport, appointment email, light sweater. Check the route.', 'admin', [], 1],
  ['l4', 0, 'Stop by evening. Lights out at your normal time.', 'admin', []],
]};

const EXAM = { t: 'Exam day', goal: 'Answer every question. Leave none blank.', k: [
  ['x1', 15, 'Three easy questions at home as a warm-up. Then close the books.', 'drill', [], 1],
  ['x2', 0, 'Reach the centre at least 30 minutes early, physical passport in hand. No other ID works in India.', 'admin', [], 1],
  ['x3', 135, 'Three sections, 45 minutes each. Take the 10-minute break.', 'mock', [], 1],
  ['x4', 15, 'Memorise the four scores on screen. Writing or photographing them in the room is not allowed. Note them down once you are outside.', 'admin', [], 1],
]};

const AFTER = { t: 'Submit to ISB', goal: 'Submit a day early. The form closes on 17 Jan.', k: [
  ['a0', 60, 'Complete every remaining part of the form, transcripts included.', 'isb', [], 1],
  ['a1', 20, 'Upload the test confirmation email as a PDF and enter your approximate scores in the form.', 'isb', [], 1],
  ['a2', 60, 'Last read of both essays. Check the recommendation shows as received.', 'isb', [], 1],
  ['a3', 30, 'Submit by 16 Jan.', 'isb', [], 1],
  ['a4', 10, 'When the official score arrives, send it to ISB from mba.com. Code N2D-J5-01. Your first five reports are free for 48 hours, so send them to your <a href="#colleges">backup colleges</a> too.', 'isb', [], 1],
]};

// Clock times for a day, the same ones used in the calendar. Mocks 2 to 4 start at the exam hour, and the review 3 hours later. Returns [[label, start, end, tasks]] in minutes after midnight.
const spanOf = k => k.reduce((a, x) => a + x[1], 0) + 10 * Math.max(0, k.filter(x => x[1]).length - 1);
const blocksOf = (d, first, slot) => {
  const mock = d.k.filter(x => x[3] === 'mock'), must = d.k.filter(x => x[5] && x[3] !== 'mock' && x[1]), more = d.k.filter(x => !x[5] && x[1]);
  const at = (label, k, s) => [label, s, s + spanOf(k), k];
  if (first) return [at('Set up', [...must, more[0]], 600), at('Mock', mock, 930), at('Extra', more.slice(1), 1110)];
  if (mock.length) return [at('Mock', mock, slot), at('Must do', must, slot + 180)];
  return [at('Must do', must, 600), ...(more.length ? [at('Extra', more, 930)] : [])];
};
