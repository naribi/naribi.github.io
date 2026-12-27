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
    fiTitle: 'The last attendance sheet', fiText: 'It goes round the room one last time. Then a line slips off the page and takes its place, from the first name ticked to the final report. 45 seconds of music, real screens and fictional students.',
    fiCh1: 'Open the class', fiCh2: 'Take the roll', fiCh3: 'Scan the card', fiCh4: 'See absences coming', fiCh5: 'Read the rate', fiCh6: 'Export the report',
    atLang: 'French, English, Arabic', atAsk: 'Request the app',
    cpClaim: 'Teaching committees, from the invitation to the signed minutes.',
    cpText: "No more hunting for the right version of the minutes in your inbox. Invite, write and approve in one place, then export the Word document with the university letterhead.",
    cp1: 'Agenda, attendance, approval and signature', cp2: 'Teaching assignments and timetable, with conflict detection',
    demo: 'Ask for a presentation', cpSee: 'From a pile of drafts to the signed minutes, in 64 seconds. Sample data, video in French.', tuSee: 'Follow the amber dot: one student, her group, then the whole university, in 66 seconds. Sample data, video in French.',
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
    cpCh1: "Prepare the meeting", cpCh2: "Write the minutes", cpCh3: "Record absences", cpCh4: "Approve and sign", cpCh5: "Export to Word", cpCh6: "Follow each programme",
    tuCh1: "Start a session", tuCh2: "Follow on a phone", tuCh3: "Mark who came", tuCh4: "Read the statistics", tuCh5: "Approve a tutor", tuCh6: "Manage by faculty",
  };
  let lang = 'fr';
  const local = (src) => src.replace(/((?:rs|att|tel)-[a-z]+)(-en)?\.webp/, `$1${lang === 'en' ? '-en' : ''}.webp`);
  const texts = [...document.querySelectorAll('[data-t]')];
  const FR = Object.fromEntries(texts.map((e) => [e.dataset.t, e.textContent]));
  const buttons = [...document.querySelectorAll('[data-lang]')];

  // One request at a time sits in the letter ب.
  const PICKS = [
    ['rs-simplexe.webp', 640, 1386, 'Rational Simplex', '#rational-simplex'],
    ['att-registre.webp', 1179, 2556, 'Attendance', '#attendance'],
    ['tel-cpc.webp', 640, 1386, 'CPC Cloud', '#cpc'],
    ['tel-tutorat.webp', 640, 1386, 'Tutorat', '#tutorat'],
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
    fr: { start: 'Touchez un nom : l’application prend la place du papier.', here: (n, t) => `${n} : présence notée à ${t}.`, not: (n) => `${n} n’a pas signé : la case reste vide.`, left: (k) => ` Encore ${k}.`, flag: 'Touchez ici', next: 'Au suivant', end: 'L’appel est fait. La feuille peut rester au bureau.', all: 'Retirer toute la feuille', again: 'Reprendre la feuille' },
    en: { start: 'Touch a name: the app takes the place of the paper.', left: (k) => ` ${k} to go.`, flag: 'Touch here', next: 'Next one', here: (n, t) => `${n}: marked present at ${t}.`, not: (n) => `${n} did not sign: the box stays empty.`, end: 'Roll call done. The sheet can stay in the office.', all: 'Remove the whole sheet', again: 'Bring the sheet back' },
  };
  const strips = [...document.querySelectorAll('#rollcall .strip')];
  const rows = strips.filter((s) => s.matches('.row'));
  const rollall = document.getElementById('rollall');
  let last = null;
  const flag = document.getElementById('rollflag');
  const lit = document.getElementById('rolllit');
  const calm = matchMedia('(prefers-reduced-motion:reduce)');
  const done = () => rows.every((r) => r.classList.contains('gone'));
  const say = () => {
    const t = SAY[lang];
    document.getElementById('rollsay').textContent = done() ? t.end : !last ? t.start
      : (last.dataset.time ? t.here(last.dataset.name, last.dataset.time) : t.not(last.dataset.name)) + t.left(rows.filter((r) => !r.classList.contains('gone')).length);
    // The sticky flag marks the next name, like the "sign here" tabs on real paper.
    const next = rows.find((r) => !r.classList.contains('gone'));
    for (const r of rows) r.classList.toggle('next', r === next);
    flag.hidden = !next;
    flag.textContent = last ? t.next : t.flag;
    if (next) flag.style.top = getComputedStyle(next).top;
    rollall.textContent = done() ? t.again : t.all;
  };
  const reveal = (row) => {
    row.classList.add('gone');
    lit.style.top = `${27.9 + rows.indexOf(row) * 9.39}%`;
    lit.animate([{ opacity: 1 }, { opacity: 1, offset: .5 }, { opacity: 0 }], calm.matches ? 0 : 1300);
  };
  // A drawn hand shows the gesture: it lands on the name, presses and pulls the strip away.
  const hand = document.getElementById('rollhand');
  let shown = [];
  const stop = () => { for (const a of shown) a.cancel(); shown = []; };
  const mime = (row, then) => {
    stop();
    if (calm.matches) return then();
    hand.style.top = getComputedStyle(row).top;
    const ease = 'cubic-bezier(.3,.7,.3,1)';
    const pull = row.animate([{ transform: 'none' }, { transform: 'none', offset: .62, easing: 'ease-in' }, { transform: 'translateX(90px) rotate(2deg)' }], 1700);
    shown = [pull, hand.animate([
      { transform: 'translate(70px,90px)', opacity: 0, easing: ease },
      { transform: 'none', opacity: 1, offset: .36 },
      { transform: 'none', opacity: 1, offset: .43 },
      { transform: 'scale(.88)', opacity: 1, offset: .5 },
      { transform: 'scale(.88)', opacity: 1, offset: .527, easing: 'ease-in' },
      { transform: 'translate(90px,3px) scale(.88)', opacity: 1, offset: .85 },
      { transform: 'translate(135px,34px)', opacity: 0 },
    ], 2000)];
    pull.onfinish = () => {
      row.classList.add('held');
      row.style.transform = 'translateX(90px) rotate(2deg)';
      row.getBoundingClientRect();
      row.classList.remove('held');
      row.style.transform = '';
      row.style.setProperty('--way-out', 1);
      then();
    };
  };
  const take = (row) => {
    stop();
    last = row;
    reveal(row);
    if (done()) for (const s of strips) s.classList.add('gone');
    // Keep the keyboard on the list: the touched row is no longer there.
    (rows.find((r) => !r.classList.contains('gone')) ?? rollall).focus({ preventScroll: true });
    say();
  };
  // A name can be touched, or pulled off to either side.
  for (const row of rows) {
    let from = null, by = 0;
    row.addEventListener('pointerdown', (e) => { if (e.button === 0) { from = e.clientX; by = 0; } });
    row.addEventListener('pointermove', (e) => {
      if (from === null) return;
      by = e.clientX - from;
      if (Math.abs(by) < 7 && !row.classList.contains('held')) return;
      if (!row.classList.contains('held')) { row.classList.add('held'); row.setPointerCapture(e.pointerId); }
      row.style.transform = `translateX(${by}px) rotate(${by / 40}deg)`;
    });
    const drop = (e) => {
      if (from === null) return;
      from = null;
      if (!row.classList.contains('held')) return;
      row.classList.remove('held');
      row.style.transform = '';
      if (e.type === 'pointerup' && Math.abs(by) > 70) { row.style.setProperty('--way-out', Math.sign(by)); take(row); }
    };
    row.addEventListener('pointerup', drop);
    row.addEventListener('pointercancel', drop);
    row.addEventListener('click', (e) => {
      const pulled = e.detail && Math.abs(by) >= 7;
      by = 0;
      if (!pulled && !row.classList.contains('gone')) take(row);
    });
  }
  rollall.addEventListener('click', () => {
    stop();
    const away = !done();
    last = null;
    for (const s of strips) { s.classList.toggle('gone', away); s.style.removeProperty('--way-out'); }
    say();
  });
  for (const e of document.querySelectorAll('#rollcall [hidden]')) e.hidden = false;
  say();
  // The first row lifts by itself, so the real screen shows without a touch. Then, after each
  // 12 seconds without a touch, one more row lifts to invite the visitor. The last one stays.
  const lift = () => {
    const left = rows.filter((r) => !r.classList.contains('gone'));
    if (left.length < 2) return;
    mime(left[0], () => {
      const held = document.activeElement === left[0];
      reveal(left[0]);
      if (held) left[1].focus({ preventScroll: true });
      say();
    });
  };
  let seen = false, wait = 0;
  const rest = () => {
    clearTimeout(wait);
    if (seen && !document.hidden) wait = setTimeout(() => { if (!rows.some((r) => r.matches('.held'))) lift(); rest(); }, 12000);
  };
  document.getElementById('rollcall').addEventListener('pointerdown', () => { stop(); rest(); });
  document.getElementById('rollcall').addEventListener('click', rest);
  document.addEventListener('visibilitychange', rest);
  let first = true;
  new IntersectionObserver(([entry]) => {
    seen = entry.isIntersecting;
    rest();
    if (!seen || !first) return;
    first = false;
    setTimeout(() => { if (!last && rows.every((r) => !r.classList.contains('gone'))) lift(); }, 700);
  }, { threshold: .5 }).observe(document.querySelector('.desk'));

  // A large play button; the browser's own controls take over once it runs.
  for (const b of document.querySelectorAll('.play')) {
    const film = b.closest('figure').querySelector('video');
    b.hidden = false;
    film.controls = false;
    b.addEventListener('click', () => film.play());
    film.addEventListener('play', () => { film.controls = true; b.hidden = true; });
  }

  // Chapters: a touch jumps to that moment, and the dot follows the film.
  for (const list of document.querySelectorAll('.chapters')) {
    const film = list.parentElement.querySelector('video');
    const steps = [...list.querySelectorAll('button')];
    const at = steps.map((b) => Number(b.dataset.at));
    const mark = () => {
      const now = film.currentTime;
      steps.forEach((b, i) => {
        const end = at[i + 1] ?? film.duration;
        b.style.setProperty('--p', Math.min(1, Math.max(0, (now - at[i]) / (end - at[i]))) || 0);
        b.toggleAttribute('aria-current', now >= at[i] && (now < end || i === steps.length - 1));
      });
    };
    const follow = () => { mark(); if (!film.paused) requestAnimationFrame(follow); };
    film.addEventListener('play', follow);
    film.addEventListener('seeked', mark);
    steps.forEach((b, i) => b.addEventListener('click', () => {
      const go = () => { film.currentTime = at[i]; };
      if (film.readyState) go(); else film.addEventListener('loadedmetadata', go, { once: true });
      film.play();
      film.scrollIntoView({ block: 'nearest', behavior: calm.matches ? 'auto' : 'smooth' });
    }));
    list.hidden = false;
  }

  const show = (next) => {
    lang = next;
    for (const i of document.querySelectorAll('img[src*="/rs-"], img[src*="/att-"], img[src*="/tel-"]')) i.src = local(i.getAttribute('src'));
    document.documentElement.lang = lang;
    for (const e of texts) e.textContent = (lang === 'en' && EN[e.dataset.t]) || FR[e.dataset.t];
    for (const b of buttons) b.setAttribute('aria-pressed', b.dataset.lang === lang);
    say();
    for (const v of document.querySelectorAll('[data-video]')) {
      if (v.closest('[hidden]')) continue;
      const src = `${v.dataset.video}-${lang}.mp4`;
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
