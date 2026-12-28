// Colleges besides ISB. Taken from each college's own pages on 27 and 28 December 2026 unless the text says otherwise.
// Rupee figures use the 24 December 2026 rates: 1 euro = Rs 99.35, 1 pound = Rs 118.90.
const COL_STEPS = [
  '<b>Today, one email to IIM Indore.</b> Ask if the score shown on screen at the test centre is enough for the form due on 11 January. If yes, an exam on 11 January keeps it open, but costs you the last two study days. If no, leave Indore out and keep 13 January.',
  '<b>By 16 January, ISB.</b> It stays first. Its essays give you most of the text for the others.',
  '<b>By 20 January, IIM Lucknow, then IIM Shillong.</b> Lucknow wants the score report with the form. Reports usually take 3 to 5 days, so after an exam on 13 January it should arrive between the 16th and the 18th.',
  '<b>By 31 January, IIM Udaipur and MDI Gurgaon.</b> Udaipur opens on 12 January. MDI has two later dates as well, so it is your fallback if the April courses say no.',
  '<b>In February, two or three abroad, not ten.</b> emlyon and ESCP lead the order. To work in English only, pick Durham or Manchester. For Germany, register for the dMAT test by 1 March.'];
const COL_ISB = [
  ['Full fee', '₹40.47 lakh with tax and a shared room. Add about ₹2.25 lakh for meals, a laptop and other costs.'],
  ['Need-based waiver', '<b>Family income up to ₹8 lakh a year: 100% of tuition.</b> From ₹8 to 20 lakh: 75%. Your own income before ISB counts. It takes an essay and proof of income.'],
  ['Merit waiver', '25% to 100% of tuition. Everyone who applies is considered.'],
  ['Your odds', 'About 25% of students get some support. You can hold one waiver, not two.'],
  ['Loans', 'Partner banks on the ISB page list rates from about 6.9%.']];
const COL_ISB_URL = 'https://www.isb.edu/programmes/post-graduate-programmes/pgp-in-management/fees-and-scholarships';
// What a college had to pass to be on the list abroad
const COL_RULE = [
  ['The visa lets you stay', 'An Indian graduate can stay at least 18 months to look for work, and this exact degree counts for it. <b>Two schools must confirm that in writing before you pay: emlyon and EADA.</b>'],
  ['The job figures describe foreign graduates', 'At least 80% of the class comes from other countries. So the job figures are mostly foreign graduates, not locals.'],
  ['The job comes fast', 'At least 80% had a job within three months, in the Financial Times 2026 table.'],
  ['The cost can come down', 'There is an award or a discount you can still get.']];
const COL_VISA = [
  ['France', '<b>Up to 24 months.</b> The permit lasts 12 months, and Indians can renew it once. A job in your field that pays about €2,846 a month before tax gets you a work permit. The employer does not have to prove that no local person could do it. The degree must carry the state master\'s grade. All four French MBAs here do.', [['Campus France India', 'https://www.inde.campusfrance.org/getting-an-alumni-visa'], ['French government', 'https://www.service-public.gouv.fr/particuliers/vosdroits/F17319?lang=en'], ['State list, July 2026', 'https://www.cefdg.fr/wp-content/uploads/2026/09/bulletin-officiel-n-28-du-9-juillet-2026-40807.pdf']]],
  ['United Kingdom', '<b>18 months, in almost any job.</b> No sponsor needed. To stay longer you need an employer with a sponsor licence and pay of at least £33,400 as a recent graduate. English is enough.', [['Graduate visa', 'https://www.gov.uk/graduate-visa'], ['Lower pay limit', 'https://www.gov.uk/skilled-worker-visa/when-you-can-be-paid-less']]],
  ['Germany', '<b>18 months, in any job while you look.</b> A recent graduate then needs about €48,109 a year for the EU Blue Card in 2027. Before you go, an Indian degree needs an APS certificate. A B.Tech, commerce or business degree also needs the dMAT test: next on 13 March, register by 1 March, results on 12 April. Skip the one on 16 January, it is too close to your GMAT.', [['EU Blue Card', 'https://www.make-it-in-germany.com/en/visa-recognition/visa-types/eu-blue-card'], ['APS and dMAT', 'https://aps-india.de/dmat/'], ['dMAT dates', 'https://www.d-mat.de/en/dmat-in-india/']]],
  ['Spain', '<b>Up to 24 months to look, but you cannot work until you switch to a work permit.</b> A recent graduate needs about €33,085 a year for the EU Blue Card. Only an official master\'s counts, not a school\'s own diploma.', [['Spanish government', 'https://www.inclusion.gob.es/en/web/migraciones/w/20.-autorizacion-de-residencia-para-busqueda-de-empleo-o-inicio-de-proyecto-empresarial']]]];
// s: short name. lo and hi: lowest and full cost in lakh rupees. t: note in the chart. k: line under the name.
const COL_ISB_BAR = { n: 'ISB, to compare', lo: 40.5, hi: 40.5, t: '98% had a job' };
// [name, full cost in lakh with known extras, yearly package in lakh] for the payback table
const COL_PAY = [['IIM Lucknow', 26, 27], ['IIM Indore', 26.8, 27], ['MDI Gurgaon', 18.5, 20], ['ISB', 42.7, 37.12], ['IIM Udaipur, Supply Chain', 24.1, 23.1], ['IIM Shillong', 29.8, 25.5], ['IIM Udaipur, Digital', 24.1, 20.8]];
// New tax regime, tax year 2026-27, in rupees: standard deduction Rs 75,000 and 4% cess
const COL_TAX = g => { const t = Math.max(0, g - 75000); return 1.04 * [[4, 8, .05], [8, 12, .1], [12, 16, .15], [16, 20, .2], [20, 24, .25], [24, 1e6, .3]].reduce((a, [lo, hi, k]) => a + Math.max(0, Math.min(t, hi * 1e5) - lo * 1e5) * k, 0); };
const COLLEGES = { in: [
  { n: 'IIM Udaipur, one-year MBA', s: 'IIM Udaipur', lo: 24.1, hi: 24.1, t: '97% had a job', k: '97% had a job. ₹24 lakh. Apply by 31 January', w: 'From 7 April 2027 to spring 2028. Two courses: Global Supply Chain, or Digital Enterprise.', u: 'https://gscm.iimu.ac.in/',
    jobs: '<b>56 of 58 were placed</b> in the audited Digital course report. Median package: up to ₹20.8 lakh there, up to ₹23.1 lakh in Supply Chain. With a 10% loan, tax and ₹60,000 a month to live on, clearing it takes <b>2.5 to 2.9 years at best.</b>',
    cost: '₹24.11 lakh with a room. Food is extra.', off: 'None. The college says so itself.',
    by: '<b>31 January 2027.</b> The window opens on 12 January.', need: '3 years of work by 28 February 2027, GMAT at a test centre, ₹2,000 to apply.',
    good: 'You can apply while your score is pending. Business owners can apply with GST, tax and registration papers.', watch: 'A young class. In the Digital course, 84% have 5 years of work or less.' },
  { n: 'IIM Lucknow, IPMX', s: 'IIM Lucknow', lo: 26, hi: 26, t: '93% had a job', k: '93% had a job. ₹26 lakh. Apply by 20 January', w: 'Noida campus. One year, from April 2027 to spring 2028.', u: 'https://www.iiml.ac.in/programme/mba-executives/ipmx',
    jobs: '<b>100 of the 108 who wanted a job had one</b> by 15 April 2026. Median pay was ₹27 lakh. With a 10% loan, tax and ₹60,000 a month to live on, clearing it takes <b>2.1 years at best.</b>',
    cost: '₹26 lakh with a single room, food and books. Flights and food on the overseas part are extra.', off: 'No scholarship listed. The lower fee is the saving.',
    by: '<b>20 January 2027</b> (tentative). Interviews in February, one of the cities is Hyderabad. Results in March.', need: '4 years of work by 31 March 2027, GMAT at a test centre, ₹5,000 to apply.',
    good: 'The class averages about 8 years of work.', watch: 'The score report goes in with the form. GMAT code J39-VT-55.' },
  { n: 'MDI Gurgaon, PGDM-BM', s: 'MDI Gurgaon', lo: 18.5, hi: 18.5, t: '81% had a job', k: '81% had a job. ₹18.5 lakh. Apply by 31 January', w: '18 months, from August 2027 to early 2029.', u: 'https://mdi.ac.in/pg/pgdm-bm',
    jobs: '<b>81% were placed</b> when the report came out. For the other 19% it says the information is awaited. Median pay was ₹20 lakh. With a 10% loan, tax and ₹60,000 a month to live on, clearing it takes <b>2.3 years at best.</b>',
    cost: 'About ₹18.5 lakh with a shared room and meals. This figure comes from admissions sites, so confirm it with MDI.', off: '₹1 lakh each for the first 12 to join, from the same sites.',
    by: '<b>31 January</b>, 15 April or 15 June 2027. MDI says each round has the same chance.', need: '4 years of work by 31 March 2027, 50% in class 10, class 12 and your degree, ₹3,000 to apply.',
    good: 'The lowest cost on this page. It is still open if the April courses say no.', watch: 'You start work about nine months later than from the April courses.' },
  { n: 'IIM Shillong, PGPEx', s: 'IIM Shillong', lo: 22.8, hi: 22.8, t: 'share not published', k: 'Job share not published. ₹23 lakh. Apply by 20 January', w: 'One year, from 12 April 2027 to spring 2028.', u: 'https://www.iimshillong.ac.in/pgp-ex/admission-process/',
    jobs: 'Median pay for the Class of 2026 was <b>₹25.5 lakh</b>, up from ₹25 lakh. With a 10% loan, tax and ₹60,000 a month to live on, clearing it, month abroad included, takes <b>2.7 years at best.</b> The college does not say how many of the 55 students were placed, so <b>ask for it at the interview.</b>',
    cost: '₹22.77 lakh for the last batch, food included. The month abroad adds about ₹5 to 7 lakh.', off: 'No scholarship listed.',
    by: '<b>20 January 2027.</b> Interviews on 6 and 7 February, results on 12 February.', need: '5 years of work by 31 March 2027, GMAT of 500 or more at a test centre, ₹3,000 to apply.',
    good: 'You hear back in three weeks.', watch: 'The new fee is not out yet. The brochure says 24 January, so trust the earlier date.' }],
in2: [
  { n: 'IIM Indore, EPGP', s: 'IIM Indore', lo: 26.8, hi: 26.8, t: 'share not published', k: 'Job share not published. ₹27 lakh. Apply by 11 January', w: 'One year, from 15 April 2027 to spring 2028. One of the five terms is for study abroad. The last class went to Milan.', u: 'https://iimidr.ac.in/programmes/academic-programmes/executive-post-graduate-programme-in-management-epgp/admissions/',
    jobs: '65 students took part in campus hiring in 2026, and <b>56 roles were offered there.</b> One more student was placed elsewhere and one went back to their old employer. Average pay was ₹27 lakh. With a 10% loan, tax and ₹60,000 a month to live on, clearing it takes <b>2.2 years at best.</b>',
    cost: '₹26.77 lakh with a room and food. Travel and living costs for the term abroad are extra.', off: 'No scholarship listed. The lower fee is the saving.',
    by: '<b>11 January 2027,</b> and the GMAT must be taken by that day. Interviews on 23 and 24 January, results on 8 February.', need: '5 years of work by 11 January 2027, 50% in your degree, and a score when you apply. ₹5,900 to apply.',
    good: 'The class averages 7.5 years of work. The course is 62nd in the world in the Financial Times 2026 table.', watch: 'You cannot apply first and send the score later. An official score usually takes 3 to 5 days, so ask before you move your exam. GMAT code 2ZX-H9-35.' }],
out: [
  { n: 'emlyon International MBA', s: 'emlyon', lo: 36.2, hi: 51.7, t: '93% had a job', k: '93% had a job. ₹36 to 52 lakh', w: 'Lyon, France. 11 months, from September 2027 to August 2028.', u: 'https://em-lyon.com/en/executive/international-mba',
    jobs: '<b>93% within three months,</b> and 97% of the class is from abroad. Third in the world for value for money and second for working outside your own country.', visa: 'France, up to 24 months. The state master\'s grade runs to <b>31 August 2027</b>, just before your class starts. Ask for the renewal in writing before you pay.',
    cost: '€52,000, about ₹51.7 lakh.', off: '<b>30% for a GMAT of 615 or more,</b> which brings it to about ₹36.2 lakh. The school calls it guaranteed. A few people get up to 50%.',
    by: 'No round dates found. Apply in February, because awards run out.', need: '3 years of work, GMAT, an English test, €120 to apply.',
    good: 'The clearest reward for your score on this page.', watch: 'Many jobs in France need French. Start at A1 now if you choose France. GMAT code MBW-FX-70.' },
  { n: 'ESCP MBA', s: 'ESCP', lo: 40.5, hi: 60.4, t: '100% had a job', k: '100% had a job. ₹41 to 60 lakh. Apply by 28 January', w: 'Two of its European campuses. 10 months, from September 2027 to summer 2028.', u: 'https://escp.eu/programmes/MBA',
    jobs: '<b>100% within three months,</b> and the whole class is from abroad. Fifth in the world for value for money.', visa: 'France, up to 24 months. On the state list to 2029. The UK or Germany rules can differ if you spend part of the course there, so ask which visa your campuses need.',
    cost: '€60,800 with fees, about ₹60.4 lakh.', off: '<b>Up to €20,000,</b> which brings it to about ₹40.5 lakh.',
    by: '<b>28 January or 25 February 2027.</b> More rounds follow.', need: '3 years of work, GMAT or the school\'s own test, IELTS 7 unless you studied or worked in English for 3 years, €180 to apply.',
    good: 'The best job figure of the ten.', watch: 'City choice changes the cost. The school puts living costs at €3,200 a month in Paris and €1,900 in Turin.' },
  { n: 'EADA International MBA', s: 'EADA', lo: 28.3, hi: 47.2, t: '95% had a job', k: '95% had a job. ₹28 to 47 lakh. Apply by 12 February', w: 'Barcelona, Spain. 11 months, from 27 September 2027 to summer 2028.', u: 'https://www.eada.edu/en/programmes/management/international-mba/fees-and-funding',
    jobs: '<b>95% within three months,</b> and 97% of the class is from abroad.', visa: 'Spain, up to 24 months to look for a job. <b>Ask in writing for the official 60-credit master\'s.</b> The school gives it to "eligible candidates", and the permit needs it.',
    cost: '€47,500, about ₹47.2 lakh.', off: '<b>25% to 40% for students from Asia.</b> 10% to 25% for people from a family business, for founders and for consultants. Or 10% off for applying early.',
    by: '<b>12 February 2027</b> for the early 10%. Scholarship files close on the 20th of each month. The last date is 18 June.', need: '3 years of work, GMAT, an English test, €100 to apply.',
    good: 'The average GMAT is 595, so a higher score helps you ask for more.', watch: 'It ranks 62nd for value for money. Many jobs in Spain need Spanish.' },
  { n: 'Cranfield MBA', s: 'Cranfield', lo: 30.4, hi: 60.9, t: '90% had a job', k: '90% had a job. ₹30 to 61 lakh. Ask for the date', w: 'Bedfordshire, UK. 12 months, from September 2027.', u: 'https://www.cranfield.ac.uk/som/cranfield-mba-programmes/mba-full-time',
    jobs: '<b>90% within three months,</b> and 95% of the class is from abroad. Sixth in the world for value for money.', visa: 'UK, 18 months in almost any job. This degree counts.',
    cost: '£51,200, about ₹60.9 lakh.', off: 'Part scholarships, some kept for Asia. Up to 50%, but only <b>in exceptional cases.</b> Early applicants have a better chance.',
    by: '<b>No confirmed date.</b> An admissions site says 21 June 2027 for Indian applicants. Apply by March to be safe.', need: '3 years of work, GMAT or the school\'s own test, an English test.',
    good: 'You can study and work in English. No new language.', watch: 'Its website was down on 27 December. The fee comes from <a href="https://www.ucas.com/explore/courses/1f9ceb69-d428-45b8-8c00-83b4af00ebae/mba?studyYear=2027" target="_blank" rel="noopener">UCAS</a>, the UK admissions service, and the award from a copy of its site saved in September. Ask for your likely award first.' },
  { n: 'ESSEC Global MBA', s: 'ESSEC', lo: 54.6, hi: 59.6, t: '91% had a job', k: '91% had a job. ₹55 to 60 lakh. Apply by 1 February', w: 'Paris, France. 12 months, from September 2027 to September 2028.', u: 'https://www.essec.edu/en/program/global-mba/',
    jobs: '<b>91% within three months,</b> and 97% of the class is from abroad. Ninth in the world for value for money.', visa: 'France, up to 24 months. On the state list to 2030.',
    cost: '€60,000, about ₹59.6 lakh.', off: '<b>€5,000 off by 1 February.</b> Merit awards on top, amounts not published.',
    by: '<b>1 February 2027</b> for the discount. The last round is in June.', need: '3 years of work, GMAT of about 585 or more, an English test, €130 to apply.',
    good: 'You can apply first and send the GMAT score later. The class average is 615.', watch: 'Paris costs about €3,200 a month to live in, on ESCP\'s estimate. With living costs, this is the most expensive option.' }],
out2: [
  { n: 'Mannheim MBA', s: 'Mannheim', lo: 42.2, hi: 49.2, t: '85% had a job', k: '85% had a job. ₹42 to 49 lakh. Apply by 30 April', w: 'Mannheim, Germany. 12 to 15 months, from September 2027.', u: 'https://www.mannheim-business-school.com/en/mba-master-and-courses/mba-programs/mannheim-full-time-mba/admissions/',
    jobs: '<b>85% within three months,</b> and the whole class is from abroad. The school says 84% start their career in Germany. Fifth in the world for working outside your own country.', visa: 'Germany, 18 months in any job. The degree comes from a public university. You need the APS certificate and maybe the dMAT.',
    cost: '€49,500, about ₹49.2 lakh.', off: '€1,000 off by 30 April, plus <b>one award of up to €6,000,</b> or up to €9,500 if you need the money. €2,000 more for B1 German.',
    by: '<b>30 April 2027</b> with an Indian degree. 31 January is the first cut for the need-based award.', need: '3 years of work, GMAT of 565 or more, IELTS 7, €150 to apply.',
    good: 'Living costs are low for Europe. The school suggests €1,300 a month.', watch: 'The school says fluent German matters most when you look for work there.' },
  { n: 'EDHEC Global MBA', s: 'EDHEC', lo: 31.3, hi: 52.2, t: '86% had an offer', k: '86% had an offer. ₹31 to 52 lakh. Apply by 30 June', w: 'Nice, France. 10 months, from September 2027 to summer 2028.', u: 'https://www.edhec.edu/en/news/global-mba-scholarship-approach',
    jobs: '<b>86% had an offer within three months,</b> on the school\'s newest count. The Financial Times says 97% for an earlier class. 95% are from abroad, and nearly a quarter from South Asia.', visa: 'France, up to 24 months. On the state list to 2030.',
    cost: '€52,500, about ₹52.2 lakh. Flights for the business trips are extra.', off: '<b>Up to 40% for a GMAT of 635 or more.</b> Up to 30% for founders.',
    by: '30 June 2027. Files are judged every month.', need: '3 years of work, €150 to apply, an English test unless your degree was taught in English.',
    good: 'The school tells you your likely award before you send the full application.', watch: 'The newest job figure is lower than the older one, so ask why. Many jobs need French. GMAT code 3QQ-WQ-30.' },
  { n: 'Durham MBA', s: 'Durham', lo: 24.4, hi: 48.7, t: '84% had a job', k: '84% had a job. ₹24 to 49 lakh. Apply by July', w: 'Durham, UK. 12 months, from September or October 2027.', u: 'https://www.durham.ac.uk/business/programmes/mba/scholarships/the-durham-mba-full-time-scholarships-2027/',
    jobs: '<b>84% within three months,</b> and 98% of the class is from abroad.', visa: 'UK, 18 months in almost any job. This degree counts.',
    cost: '£41,000, about ₹48.7 lakh, plus about £800 for trips and career events.', off: '<b>Up to 40 awards. Several are worth 50%.</b> No extra form. They are for people who pay their own fees.',
    by: 'End of July 2027 if you need a visa. Apply early, before the awards run out.', need: '3 years of work with real management duties, IELTS 6.5.',
    good: 'The lowest cost abroad if you win the 50% award.', watch: 'It does not ask for a GMAT. Your career history decides the award.' },
  { n: 'Manchester MBA', s: 'Manchester', lo: 30.6, hi: 61.2, t: '87% had a job', k: '87% had a job. ₹31 to 61 lakh. Apply by 1 February', w: 'Manchester, UK. 15 or 18 months, from September 2027.', u: 'https://www.alliancembs.manchester.ac.uk/study/mba/full-time-mba/fees-funding/',
    jobs: '<b>87% within three months,</b> and 93% of the class is from abroad. 57% of the Class of 2024 took jobs in the UK. Its career service ranks 8th in the world.', visa: 'UK, 18 months in almost any job. This degree counts.',
    cost: '£51,500, about ₹61.2 lakh.', off: '<b>10% to 50%,</b> open in every round. You send 3 or 4 slides about yourself with the application.',
    by: '1 February or 1 March 2027. The last round with a visa is 9 May.', need: '3 years of work, GMAT, IELTS 6.5. Applying is free.',
    good: 'The 18-month route has room for an internship of 10 to 12 weeks.', watch: 'The longest course of the ten, and 61st for value for money. GMAT code N1C-XL-39.' },
  { n: 'Frankfurt School MBA', s: 'Frankfurt School', lo: 38.3, hi: 42.3, t: '81% had a job', k: '81% had a job. ₹38 to 42 lakh. Apply by 28 February', w: 'Frankfurt, Germany. 12 months, from 1 September 2027.', u: 'https://www.frankfurt-school.de/en/study/mba-emba/full-time-mba',
    jobs: '<b>81% within three months</b> in the Financial Times table, from data on only 56% of the class. The school says 93% for the Class of 2025. 58% of students are from Asia.', visa: 'Germany, 18 months in any job. You need the APS certificate and maybe the dMAT.',
    cost: '€42,000 plus €600 to enrol, about ₹42.3 lakh.', off: '<b>€4,000 off by 28 February,</b> €2,500 off by 31 May. Part scholarships for founders and strong careers, amounts not published.',
    by: '<b>28 February 2027</b> for the discount. The school advises applicants from India to apply by the end of April.', need: '3 years of work, GMAT preferred, an English test. Germany does not accept Duolingo for the visa.',
    good: 'The lowest full fee abroad on this page, and the discount is fixed.', watch: 'It only just passes the job check. German helps a lot.' }] };
// Checked abroad and left out: [name, url, reason]
const COL_DROP = [
  ['Audencia', 'https://lozenavocats.fr/carte-de-sejour-rece-ne-confondez-plus-niveau-7-rncp-et-grade-de-master/', '100% had a job, but its page lists a professional title, not the state master\'s grade. A French immigration lawyer reports that visa offices have started to refuse such degrees.'],
  ['ESMT Berlin', 'https://esmt.berlin/mba-programs/full-time-mba', '78% had a job, just under the line. The next class starts only in January 2028.'],
  ['Lancaster', 'https://www.lancaster.ac.uk/lums/study/masters/programmes/mba/', 'It publishes no job share, and the Financial Times does not rank it. So it cannot be checked.'],
  ['Vlerick', 'https://www.vlerick.com/en/programmes/mba-programmes/full-time-mba-programme/', '85% after six months. It gives no three-month figure, and the Financial Times does not rank it.'],
  ['WHU and UCD Smurfit', 'https://iima.ac.in/sites/default/files/2026-02/FT%20Global%20MBA%20Ranking%202026.pdf', '67% and 46% had a job within three months.']];
const COL_FT = 'https://iima.ac.in/sites/default/files/2026-02/FT%20Global%20MBA%20Ranking%202026.pdf';
const COL_SHUT = 'IIM Ahmedabad PGPX, IIM Bangalore EPGP and IIM Calcutta MBAEx have closed for 2027. So have IIM Mumbai PGPEx, IIM Kozhikode PGP-BL and SPJIMR PGPM. XLRI needs a GMAT taken by 31 December. IIT Delhi takes the CAT, not the GMAT. A GMAT score lasts five years, so you can try most of them next year without a new exam.</p><p><b>New, and not on the list yet:</b> <a href="https://iimranchi.ac.in/1-year/" target="_blank" rel="noopener">IIM Ranchi</a> starts a one-year MBA in Hyderabad in April 2027 for ₹19.2 lakh. Round 1 closes on 15 January. It is the first class, so there is no job record to judge.';
