// French is written in the page; English replaces it here.
{
  const EN = {
    skip: 'Skip to the software', navSoftware: 'Software', navLicences: 'Licences', navQuestions: 'Questions', navContact: 'Contact',
    title: 'Software made by a teacher, for the university',
    lead: "I’m Noureddine Aribi. I teach at Université Oran 1 in Algeria, and I build tools for students, teachers and administrators.",
    seeAll: 'See the software', write: 'Write to me',
    dtOn: 'Device', dtLang: 'Languages', dtTry: 'Free trial',
    rsClaim: 'Operations research, one step at a time.',
    rsText: 'The app solves an exercise the way a teacher does at the board: every pivot is shown, justified and computed in exact fractions. Students move forward, go back, or choose the pivot themselves.',
    rs1: 'Simplex, duality, sensitivity analysis, graphical method in 2D and 3D',
    rs2: 'Branch & Bound, Gomory cuts, knapsack, assignment with the Hungarian method',
    rs3: 'A projection mode for the lecture hall, with a pointer and larger text',
    rsLang: 'French, English, Spanish', rsTry: '3 free solutions per method', rsAsk: 'Tell me when it is out',
    atClaim: "Take attendance from the list or with the student’s QR code.",
    atText: 'Teachers open a session, tick or scan, then review check-in times and statistics for each group. Students show their QR pass for free.',
    at1: 'Programs, subjects, groups and rooms organised on the phone',
    at2: 'Reports exported as CSV, PDF or Excel', at3: 'Optional Premium plan, for teachers only',
    atLang: 'French, English, Arabic', atAsk: 'Request the app',
    cpClaim: 'Teaching committees, from the invitation to the signed minutes.',
    cpText: 'Plan the meeting, invite the members, write the minutes and have them approved in one place. The Word document carries the letterhead of the university.',
    cp1: 'Agenda, attendance, approval and signature', cp2: 'Teaching assignments and timetable, with conflict detection',
    cp3: 'In the browser, in French, English and Arabic', cpOpen: 'Open CPC Cloud',
    tuClaim: 'A tutor beside every first-year student who asks for one.',
    tuText: 'Designed for Université Oran 1, the platform registers students and tutors, organises sessions around the six tutoring missions and prepares activity reports.',
    tu1: 'One space for students, one for tutors, one for administrators', tu2: 'Monthly, quarterly and yearly reports in PDF',
    tu3: 'In the browser, in French, Arabic and English', tuOpen: 'Open Tutorat',
    liTitle: 'Try first, pay later',
    li1t: 'Try', li1: 'Rational Simplex can be tried without an account or a card. CPC Cloud and Tutorat open in the browser.',
    li2t: 'Choose', li2: 'The price is shown in the app before any purchase. Nothing renews by itself in Rational Simplex.',
    li3t: 'Activate', li3: 'Access opens once the payment is confirmed. A class or a school can also receive activation codes and an invoice.',
    liNote: 'This page presents the software. No payment takes place here, and no card is ever requested.',
    quTitle: 'Common questions',
    q1: "I don’t have a bank card. How can I pay?", a1: 'Write to me with the name of the software and the plan you want. I will tell you which payment methods are possible, then send you an activation code.',
    q2: 'Can I equip a whole class?', a2: 'Yes, from 20 students for Rational Simplex. Each student receives a personal code, and the school a single invoice.',
    q3: 'What if I change phones?', a3: 'In Rational Simplex the licence follows your account. Remove the old phone from the app and sign in on the new one.',
    q4: 'Is there an iPhone version?', a4: 'Not yet. Rational Simplex and Attendance run on Android. CPC Cloud and Tutorat open in the browser.',
    coTitle: 'Something you need at your school?',
    coText: 'I answer questions about this software and consider custom work: mobile and web apps, artificial intelligence, security, remote sensing.',
  };
  const texts = [...document.querySelectorAll('[data-t]')];
  const FR = Object.fromEntries(texts.map((e) => [e.dataset.t, e.textContent]));
  const buttons = [...document.querySelectorAll('[data-lang]')];

  const show = (lang) => {
    document.documentElement.lang = lang;
    for (const e of texts) e.textContent = (lang === 'en' && EN[e.dataset.t]) || FR[e.dataset.t];
    for (const b of buttons) b.setAttribute('aria-pressed', b.dataset.lang === lang);
    for (const v of document.querySelectorAll('[data-video]')) {
      const src = `assets/video/${v.dataset.video}-${lang}.mp4`;
      const source = v.querySelector('source');
      if (source.getAttribute('src') !== src) { source.setAttribute('src', src); v.load(); }
    }
  };
  for (const b of buttons) b.addEventListener('click', () => {
    show(b.dataset.lang);
    try { localStorage.setItem('lang', b.dataset.lang); } catch { /* private window */ }
  });
  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch { /* private window */ }
  if ((saved ?? (/^(fr|ar)/.test(navigator.language) ? 'fr' : 'en')) === 'en') show('en');
}
