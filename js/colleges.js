// Colleges besides ISB. Taken from each college's own pages on 27 December 2026 unless the text says otherwise.
// Rupee figures use the 24 December 2026 rates: 1 euro = Rs 99.35, 1 pound = Rs 118.90.
const COL_STEPS = [
  '<b>Until the exam, nothing.</b> Come back to this page after you walk out.',
  '<b>By 16 January, ISB.</b> It stays first. Its essays give you most of the text for the others.',
  '<b>By 20 January, IIM Lucknow and IIM Shillong.</b> Lucknow wants the score report with the form. Reports usually take 3 to 5 days, so an exam on 12 January is safer than one on the 14th.',
  '<b>By 31 January, IIM Udaipur, MDI Gurgaon and ESMT.</b>',
  '<b>In February, the rest abroad.</b> Apply early, because scholarship money runs out.'];
const COL_ISB = [
  ['Full fee', '₹40.47 lakh with tax and a shared room. Add about ₹2.25 lakh for meals, a laptop and other costs.'],
  ['Need-based waiver', '<b>Family income up to ₹8 lakh a year: 100% of tuition.</b> From ₹8 to 20 lakh: 75%. Your own income before ISB counts. It takes an essay and proof of income.'],
  ['Merit waiver', '25% to 100% of tuition. Everyone who applies is considered.'],
  ['Your odds', 'About 25% of students get some support. You can hold one waiver, not two.'],
  ['Loans', 'Partner banks on the ISB page list rates from about 6.9%.']];
const COL_ISB_URL = 'https://www.isb.edu/programmes/post-graduate-programmes/pgp-in-management/fees-and-scholarships';
// [name, note under the name, lowest, full] in lakh rupees
const COL_COST = {
  in: [['MDI Gurgaon', '18 months', 18.5, 18.5], ['Great Lakes', 'lower with an award', 19.2, 24.2], ['IIM Shillong', 'last batch', 22.8, 22.8], ['IIM Udaipur', '', 24.1, 24.1], ['IIM Lucknow', '', 26, 26], ['ISB, to compare', 'before any waiver', 40.5, 40.5]],
  out: [['Lancaster', '50% award', 20.2, 40.4], ['Vlerick', '50% award', 21.9, 43.7], ['EDHEC', '40% award', 31.3, 52.2], ['Frankfurt School', 'by 28 February', 38.3, 42.3], ['ESMT Berlin', 'by 31 January, GMAT 645', 41.7, 50.7]] };
const COLLEGES = { in: [
  { n: 'IIM Lucknow, IPMX', k: '₹26 lakh. Apply by 20 January', w: 'Noida campus. One year, from April 2027.', u: 'https://www.iiml.ac.in/programme/mba-executives/ipmx',
    cost: '₹26 lakh with a single room, food and books. Flights and food on the overseas part are extra.', off: 'No scholarship listed. The lower fee is the saving.',
    by: '<b>20 January 2027</b> (tentative). Interviews in February, one of the cities is Hyderabad. Results in March.', need: '4 years of work by 31 March 2027, GMAT at a test centre, ₹5,000 to apply.',
    good: 'The class averages about 8 years of work. Median pay for the Class of 2026 was ₹27 lakh.', watch: 'The score report goes in with the form. GMAT code J39-VT-55.' },
  { n: 'IIM Shillong, PGPEx', k: 'About ₹23 lakh. Apply by 20 January', w: 'One year, from 12 April 2027.', u: 'https://www.iimshillong.ac.in/pgp-ex/admission-process/',
    cost: '₹22.77 lakh for the last batch, food included. The month abroad adds about ₹5 to 7 lakh.', off: 'No scholarship listed.',
    by: '<b>20 January 2027.</b> Interviews on 6 and 7 February, results on 12 February.', need: '5 years of work by 31 March 2027, GMAT of 500 or more at a test centre, ₹3,000 to apply.',
    good: 'You hear back in three weeks. Median pay for the Class of 2025 was ₹25 lakh.', watch: 'The new fee is not out yet. The brochure says 24 January, so trust the earlier date.' },
  { n: 'IIM Udaipur, one-year MBA', k: '₹24 lakh. Apply by 31 January', w: 'From 7 April 2027. Two courses: Global Supply Chain, or Digital Enterprise.', u: 'https://gscm.iimu.ac.in/',
    cost: '₹24.11 lakh with a room. Food is extra.', off: 'None. The college says so itself.',
    by: '<b>31 January 2027.</b> The window opens on 12 January.', need: '3 years of work by 28 February 2027, GMAT at a test centre, ₹2,000 to apply.',
    good: 'You can apply while your score is pending. Business owners can apply with GST, tax and registration papers.', watch: 'A young class. In the Digital course, 84% have 5 years of work or less, and the audited median package was up to ₹20.8 lakh.' },
  { n: 'MDI Gurgaon, PGDM-BM', k: 'About ₹18.5 lakh. Apply by 31 January', w: '18 months, from August 2027.', u: 'https://mdi.ac.in/pg/pgdm-bm',
    cost: 'About ₹18.5 lakh with a shared room and meals. This figure comes from admissions sites, so confirm it with MDI.', off: '₹1 lakh each for the first 12 to join, from the same sites.',
    by: '<b>31 January</b>, 15 April or 15 June 2027. MDI says each round has the same chance.', need: '4 years of work by 31 March 2027, 50% in class 10, class 12 and your degree, ₹3,000 to apply.',
    good: 'The lowest fee here. It is still open if the April courses say no.', watch: 'Six months longer. Median pay for the 2024 to 2026 batch was ₹20 lakh.' },
  { n: 'Great Lakes, PGPM', k: '₹19 to 24 lakh. Date to be announced', w: 'Chennai. One year.', u: 'https://www.greatlakes.edu.in/chennai/pgpm/admissions',
    cost: '₹20.07 lakh with vegetarian meals. A single room adds ₹4.08 lakh.', off: '<b>40 awards of ₹5 lakh each,</b> plus a merit award that covers all tuition. No extra form.',
    by: 'The 2 January date is too early for you. Two more rounds are <b>still to be announced</b>. Check the page on 18 January.', need: '2 years of work, GMAT taken since January 2024, ₹2,200 to apply.',
    good: 'The only one of these five with a large scholarship fund.', watch: 'The college says 2 to 3 years of work fits best. Average pay in 2026 was about ₹18 lakh.' }],
out: [
  { n: 'Lancaster MBA', k: '₹20 to 40 lakh. Up to 50% off', w: 'Lancaster, UK. 12 months, from autumn 2027.', u: 'https://www.lancaster.ac.uk/study/fees-and-funding/scholarships-and-bursaries/management-school-mba-scholarships/',
    cost: '£34,000, about ₹40.4 lakh.', off: '<b>10 awards of 50% and 15 of up to 40%.</b> 5 more of 50% are for women. Decided from your interview, no extra form.',
    by: '28 July 2027 at the latest.', need: '3 years of work with real management duties, two references, a 500-word statement, an English test.',
    good: 'The lowest fee here after an award, about ₹20.2 lakh.', watch: 'It does not ask for a GMAT. Your career history decides the award.' },
  { n: 'Vlerick MBA', k: '₹22 to 44 lakh. Up to 50% off', w: 'Brussels, Belgium. 10 months, from 1 September 2027.', u: 'https://www.vlerick.com/en/full-time-mba-scholarships/',
    cost: '€44,000, about ₹43.7 lakh. The trip abroad adds €2,000 to 3,000.', off: '<b>10% to 50%.</b> One award is only for residents of India with a GMAT above 600. One is for scores above 630. Others cover retail, founders and people going home to work.',
    by: '31 May 2027 if you need a visa. Awards go to early applicants first.', need: '3 years of work, GMAT or the school\'s own test, an English test.',
    good: 'A score of 635 or more lets you apply for both GMAT awards.', watch: 'The scholarship essay must go in with the application. You cannot add it later.' },
  { n: 'EDHEC Global MBA', k: '₹31 to 52 lakh. Up to 40% off', w: 'Nice, France. 10 months.', u: 'https://www.edhec.edu/en/news/global-mba-scholarship-approach',
    cost: '€52,500, about ₹52.2 lakh. Flights for the business trips are extra.', off: '<b>Up to 40% for a GMAT of 635 or more.</b> Up to 30% for founders.',
    by: '30 June 2027. Files are judged every month.', need: '3 years of work, €150 to apply, an English test unless your degree was taught in English.',
    good: 'The school tells you your likely award before you send the full application.', watch: 'With the full 40% off it still costs about ₹31.3 lakh. GMAT code 3QQ-WQ-30.' },
  { n: 'Frankfurt School MBA', k: '₹38 to 42 lakh. Early discount by 28 February', w: 'Frankfurt, Germany. 12 months, from 1 September 2027.', u: 'https://www.frankfurt-school.de/en/study/mba-emba/full-time-mba',
    cost: '€42,000 plus €600 to enrol, about ₹42.3 lakh.', off: '<b>€4,000 off by 28 February,</b> €2,500 off by 31 May. Part scholarships for founders and strong careers, amounts not published.',
    by: '31 May 2027 from outside the EU.', need: '3 years of work, GMAT preferred, an English test.',
    good: 'The lowest full fee in euros on this page, and the early discount is fixed.', watch: 'Indian degrees need an APS certificate for Germany. It can take up to 6 months, so order it in January.' },
  { n: 'ESMT Berlin MBA', k: '₹42 to 51 lakh. Early discount by 31 January', w: 'Berlin, Germany. 15 months, from January 2028.', u: 'https://esmt.berlin/mba-programs/full-time-mba/tuition-financing/scholarships',
    cost: '€51,000, about ₹50.7 lakh.', off: '<b>€6,000 off by 31 January, and €3,000 off for a GMAT of 645 or more.</b> Both are automatic and add up. One scholarship can come on top.',
    by: '<b>31 January 2027</b> for the full discount. It drops to €3,000 on 1 February and €2,000 on 1 April.', need: '3 years of work, €100 to apply, an APS certificate.',
    good: 'The surest money for your score. You do not compete for it.', watch: 'It starts the latest, and it is the longest of the five abroad.' }] };
const COL_MORE = [
  ['IIM Trichy, PGPBM', 'https://www.iimtrichy.ac.in/en/pgpbm-admission-criteria', '₹14.5 lakh. 21 months of weekend classes in Chennai, so you keep working. Apply by 31 January 2027.'],
  ['SPJIMR Mumbai, PGPM', 'https://www.spjimr.org/', '₹24.5 lakh, 18 months. Closed now. The last forms opened on 1 April, so look again then.'],
  ['IIM Kozhikode, PGP-BL', 'https://iimk.ac.in/', '₹22.5 lakh, one year. Closed now. The last forms opened in June.'],
  ['HHL Leipzig', 'https://www.hhl.de/programs/full-time-mba-program/', '€43,500, 15 months. €4,500 off by 31 January.'],
  ['WHU Düsseldorf', 'https://www.whu.edu/en/programs/mba-program/full-time-mba/fees-financing/', '€49,500. €4,000 off by 31 January.']];
const COL_SHUT = 'IIM Ahmedabad PGPX, IIM Bangalore EPGP and IIM Calcutta MBAEx have closed for 2027. XLRI needs a GMAT taken by 31 December. IIM Indore closes on 11 January and needs a GMAT taken by then. A GMAT score lasts five years, so you can try most of them next year without a new exam.';
