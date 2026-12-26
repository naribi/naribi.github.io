// French is written in the page; English replaces it here.
{
  const EN = {
    skip: 'Skip to the software', navSoftware: 'Software', navQuestions: 'Questions', navContact: "Write to me",
    title: "Tell me what is wasting your time",
    lead: "In Arabic, “barmajly” means “write a program for me”. I teach at a university in Oran, Algeria, and I build artificial intelligence systems. Here are four requests that became software.",
    write: "Tell me about it",
    dtOn: 'Device', dtLang: 'Languages', dtTry: 'Free trial',
    rsClaim: "Operations research, the way you do it at the board.",
    rsText: "Many tools give the answer. This one shows the way: every step is written out, justified and computed in exact fractions. You find what you wrote on paper, or the exact spot where it went wrong.",
    rs1: 'Simplex, duality, sensitivity analysis, graphical method in 2D and 3D',
    rs2: 'Branch & Bound, Gomory cuts, knapsack, assignment with the Hungarian method',
    rs3: 'A projection mode for the lecture hall, with a pointer and larger text',
    rsLang: 'French, English, Spanish', rsTry: '3 free solutions per method', rsAsk: 'Discover Rational Simplex',
    atClaim: "Roll call, without passing a sheet around.",
    atText: "Open the session, then tick the list or scan the student’s QR card. End of the semester: who was absent, how often, in which group? The answer is already there.",
    at1: 'Programs, subjects, groups and rooms organised on the phone',
    at2: 'Reports exported as CSV, PDF or Excel', at3: 'Optional Premium plan, for teachers only',
    shTop: 'University, computer science department', shTitle: 'Attendance sheet', shSubject: 'Algorithms, tutorial, group G1', shName: 'Full name', shSign: 'Signature',
    shFoot: 'Pass it on, thanks. No signing for a friend!',
    mo1t: 'At the classroom door', mo1: 'Today’s session is already at the top, with its room and group.',
    mo2t: 'During roll call', mo2: 'A student is close to the absence limit: it says so under the name, in time to talk about it.',
    mo3t: 'Before the exam board', mo3: 'The group’s rate is already worked out, with total attendance and absences.',
    fiTitle: 'A whole session, on video', fiText: 'From opening the register to the end-of-semester report, with fictional students.',
    atLang: 'French, English, Arabic', atAsk: 'Request the app',
    cpClaim: 'Teaching committees, from the invitation to the signed minutes.',
    cpText: "No more hunting for the right version of the minutes in your inbox. Invite, write and approve in one place, then export the Word document with the university letterhead.",
    cp1: 'Agenda, attendance, approval and signature', cp2: 'Teaching assignments and timetable, with conflict detection',
    demo: 'Ask for a presentation', cpSee: 'A whole meeting in 58 seconds, no account needed. Sample data, video in French.', tuSee: 'The tutor, the student, then the administration, in 58 seconds. Sample data, video in French.',
    cp3: 'In the browser, in French, English and Arabic', cpOpen: 'Open CPC Cloud',
    tuClaim: "Nobody should have to discover university alone.",
    tuText: "The platform connects a first-year student with a tutor, organises their sessions and prepares the activity reports. It adapts to any university, faculty by faculty.",
    tu1: 'One space for students, one for tutors, one for administrators', tu2: 'Statistics and activity reports worked out from the sessions, ready to save as PDF',
    tu4: 'Live session: a timer for the tutor and the student, then attendance and a short summary',
    tu3: 'In the browser, on computer and phone, in French, Arabic and English', tuOpen: 'Open Tutorat',
   
   
   
   
   
    quTitle: 'Common questions',
    q1: "I don’t have a bank card. How can I pay?", a1: 'Write to me with the name of the software and the plan you want. I will tell you which payment methods are possible, then send you an activation code.',
    q2: 'Can I equip a whole class?', a2: 'Yes, from 20 students for Rational Simplex. Each student receives a personal code, and the school a single invoice.',
    q3: 'What if I change phones?', a3: 'In Rational Simplex the licence follows your account. Remove the old phone from the app and sign in on the new one.',
    q4: 'Is there an iPhone version?', a4: 'Not yet. Rational Simplex and Attendance run on Android. CPC Cloud and Tutorat open in the browser.',
    navTogether: "Your need",
    askLabel: "Write me a program for…",
    pick0: "a simplex that explains itself",
    pick1: "a roll call without loose sheets",
    pick2: "minutes without endless e-mails",
    pick3: "a tutor for newcomers",
    toTitle: "What if your request is not on the list?",
    to1t: "Tell it in your own words.",
    to1: "A photo of the sheet you fill in every week, or your Excel file, is enough to start.",
    to2t: "I tell you the truth.",
    to2: "Possible or not, how long, how much. And if an existing tool already does the job, I will say so.",
    to3t: "You talk to the person who writes the code.",
    to3: "I read your messages, and I fix things when something goes wrong.",
    job: "Artificial intelligence systems developer",
    coTitle: "Does your sentence start with “barmajly…”?",
    coText: "Write me the rest. Mobile and web apps, artificial intelligence, security, remote sensing: let us see together what would really help.",
  };
  let lang = 'fr';
  const local = (src) => src.replace(/((?:rs|att)-[a-z]+)(-en)?\.webp/, `$1${lang === 'en' ? '-en' : ''}.webp`);
  const texts = [...document.querySelectorAll('[data-t]')];
  const FR = Object.fromEntries(texts.map((e) => [e.dataset.t, e.textContent]));
  const buttons = [...document.querySelectorAll('[data-lang]')];

  // One request at a time sits in the letter ب.
  const PICKS = [
    ['rs-simplexe.webp', 640, 1386, 'Rational Simplex', '#rational-simplex'],
    ['att-registre.webp', 1179, 2556, 'Attendance', '#attendance'],
    ['cpc-ordre-du-jour.webp', 1280, 720, 'CPC Cloud', '#cpc'],
    ['tutorat-seance.webp', 1280, 720, 'Tutorat', '#tutorat'],
  ];
  const picks = [...document.querySelectorAll('[data-pick]')];
  const screen = document.getElementById('screen');
  for (const b of picks) b.addEventListener('click', () => {
    const [file, width, height, name, link] = PICKS[b.dataset.pick];
    for (const p of picks) p.setAttribute('aria-pressed', String(p === b));
    Object.assign(screen, { width, height, src: local(`assets/img/${file}`) });
    screen.classList.toggle('wide', width > height);
    screen.animate?.([{ translate: '0 -40px', opacity: 0 }, { translate: '0 0', opacity: 1 }],
      { duration: matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : 320, easing: 'cubic-bezier(.2,.8,.3,1)' });
    Object.assign(document.getElementById('answer'), { textContent: name, href: link });
  });

  // Roll call: a touched name leaves the paper sheet and shows its row on the real screen.
  const SAY = {
    fr: { start: 'Faites l’appel : touchez un nom.', here: (n, t) => `${n} : présence notée à ${t}.`, not: (n) => `${n} n’a pas signé : la case reste vide.`, end: 'L’appel est fait. La feuille peut rester au bureau.', all: 'Retirer toute la feuille', again: 'Reprendre la feuille' },
    en: { start: 'Take the roll: touch a name.', here: (n, t) => `${n}: marked present at ${t}.`, not: (n) => `${n} did not sign: the box stays empty.`, end: 'Roll call done. The sheet can stay in the office.', all: 'Remove the whole sheet', again: 'Bring the sheet back' },
  };
  const strips = [...document.querySelectorAll('#rollcall .strip')];
  const rows = strips.filter((s) => s.matches('.row'));
  const rollall = document.getElementById('rollall');
  let last = null;
  const done = () => rows.every((r) => r.classList.contains('gone'));
  const say = () => {
    const t = SAY[lang];
    document.getElementById('rollsay').textContent = done() ? t.end : !last ? t.start
      : last.dataset.time ? t.here(last.dataset.name, last.dataset.time) : t.not(last.dataset.name);
    rollall.textContent = done() ? t.again : t.all;
  };
  for (const row of rows) row.addEventListener('click', () => {
    last = row;
    row.classList.add('gone');
    if (done()) for (const s of strips) s.classList.add('gone');
    // Keep the keyboard on the list: the touched row is no longer there.
    (rows.find((r) => !r.classList.contains('gone')) ?? rollall).focus({ preventScroll: true });
    say();
  });
  rollall.addEventListener('click', () => {
    const away = !done();
    last = null;
    for (const s of strips) s.classList.toggle('gone', away);
    say();
  });
  for (const e of document.querySelectorAll('#rollcall [hidden]')) e.hidden = false;
  say();
  // The first two rows lift by themselves, so the real screen shows without a touch.
  new IntersectionObserver(([entry], watch) => {
    if (!entry.isIntersecting) return;
    watch.disconnect();
    rows.slice(0, 2).forEach((r, i) => setTimeout(() => { if (!last && !done()) r.classList.add('gone'); }, 500 + i * 450));
  }, { threshold: .5 }).observe(document.querySelector('.desk'));

  // A large play button; the browser's own controls take over once it runs.
  for (const b of document.querySelectorAll('.play')) {
    const film = b.closest('figure').querySelector('video');
    b.hidden = false;
    film.controls = false;
    b.addEventListener('click', () => film.play());
    film.addEventListener('play', () => { film.controls = true; b.hidden = true; });
  }

  const show = (next) => {
    lang = next;
    for (const i of document.querySelectorAll('img[src*="/rs-"], img[src*="/att-"]')) i.src = local(i.getAttribute('src'));
    document.documentElement.lang = lang;
    for (const e of texts) e.textContent = (lang === 'en' && EN[e.dataset.t]) || FR[e.dataset.t];
    for (const b of buttons) b.setAttribute('aria-pressed', b.dataset.lang === lang);
    say();
    for (const v of document.querySelectorAll('[data-video]')) {
      if (v.closest('[hidden]')) continue;
      const src = `assets/video/${v.dataset.video}-${lang}.mp4`;
      const source = v.querySelector('source');
      v.poster = local(v.getAttribute('poster'));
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
