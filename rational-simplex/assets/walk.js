// One exercise, solved for real: the tableau and the solid move together.
// max z = 3x₁ + 3x₂ + 4x₃ ; 2x₂ ≤ 10 ; 2x₁ + 2x₃ ≤ 9 ; x₁ + x₂ + 2x₃ ≤ 12
{
  const SUB = '₀₁₂₃₄₅₆';
  const C = [3, 3, 4, 0, 0, 0];
  // basis | body and right-hand side | cⱼ−zⱼ | z | entering column | leaving row | ratios
  const STEPS = [
    { at: [0, 0, 0], basis: [3, 4, 5], rows: ['0 2 0 1 0 0 10', '2 0 2 0 1 0 9', '1 1 2 0 0 1 12'], last: '3 3 4 0 0 0', z: '0', enter: 2, leave: 1, ratio: ['', '9/2', '6'] },
    { at: [0, 0, 4.5], basis: [3, 2, 5], rows: ['0 2 0 1 0 0 10', '1 0 1 0 1/2 0 9/2', '-1 1 0 0 -1 1 3'], last: '-1 3 0 0 -2 0', z: '18', enter: 1, leave: 2, ratio: ['5', '', '3'] },
    { at: [0, 3, 4.5], basis: [3, 2, 1], rows: ['2 0 0 1 2 -2 4', '1 0 1 0 1/2 0 9/2', '-1 1 0 0 -1 1 3'], last: '2 0 0 0 1 -3', z: '27', enter: 0, leave: 0, ratio: ['2', '9/2', ''] },
    { at: [2, 5, 2.5], basis: [0, 2, 1], rows: ['1 0 0 1/2 1 -1 2', '0 0 1 -1/2 -1/2 1 5/2', '0 1 0 1/2 0 0 5'], last: '0 0 0 -1 -1 -1', z: '31', enter: -1, leave: -1, ratio: ['', '', ''] },
  ];
  const SAY = {
    fr: [['On part de l’origine', 'x₃ a le plus grand cⱼ−zⱼ : elle entre. Le plus petit ratio, 9/2, fait sortir e₂.'],
      ['On monte jusqu’à C₂', 'z passe de 0 à 18. Maintenant x₂ entre, et le ratio 3 fait sortir e₃.'],
      ['On longe C₂ jusqu’à C₃', 'z passe à 27. x₁ peut encore l’améliorer ; e₁ sort avec le ratio 2.'],
      ['Optimum : z* = 31', 'Plus aucun cⱼ−zⱼ positif. x₁ = 2, x₂ = 5, x₃ = 5/2 : pas 2,5 « environ », cinq demis.']],
    en: [['We start at the origin', 'x₃ has the largest cⱼ−zⱼ: it enters. The smallest ratio, 9/2, makes s₂ leave.'],
      ['Up to C₂', 'z goes from 0 to 18. Now x₂ enters, and the ratio 3 makes s₃ leave.'],
      ['Along C₂ until C₃', 'z reaches 27. x₁ can still improve it; s₁ leaves with the ratio 2.'],
      ['Optimum: z* = 31', 'No positive cⱼ−zⱼ is left. x₁ = 2, x₂ = 5, x₃ = 5/2: not “about” 2.5, five halves.']],
    es: [['Partimos del origen', 'x₃ tiene el mayor cⱼ−zⱼ: entra. El menor cociente, 9/2, hace salir s₂.'],
      ['Subimos hasta C₂', 'z pasa de 0 a 18. Ahora entra x₂, y el cociente 3 hace salir s₃.'],
      ['Seguimos C₂ hasta C₃', 'z llega a 27. x₁ aún puede mejorarla; sale s₁ con el cociente 2.'],
      ['Óptimo: z* = 31', 'Ya no queda ningún cⱼ−zⱼ positivo. x₁ = 2, x₂ = 5, x₃ = 5/2: no «unos» 2,5, cinco medios.']],
  };
  const WORDS = {
    fr: { step: 'Tableau', back: 'Étape précédente', next: 'Étape suivante', solid: 'Polyèdre des solutions réalisables ; le chemin du simplexe suit ses arêtes. Glisser pour le tourner.' },
    en: { step: 'Tableau', back: 'Previous step', next: 'Next step', solid: 'Solid of the feasible solutions; the simplex path follows its edges. Drag to turn it.' },
    es: { step: 'Tabla', back: 'Paso anterior', next: 'Paso siguiente', solid: 'Poliedro de las soluciones factibles; el camino del símplex sigue sus aristas. Arrastre para girarlo.' },
  };
  const el = (id) => document.getElementById(id);
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let lang = 'fr', step = 0, angle = -0.62, ball = [0, 0, 0], timer = 0;
  const minus = (t) => t.replace('-', '−');
  const name = (j) => (j < 3 ? `x${SUB[j + 1]}` : `${lang === 'fr' ? 'e' : 's'}${SUB[j - 2]}`);

  // ── Tableau ──
  function tableau() {
    const s = STEPS[step], on = (j) => (j === s.enter ? ' class="in"' : '');
    const td = (t, j, i) => `<td${i === s.leave && j === s.enter ? ' class="pivot"' : on(j)}><span>${minus(t)}</span></td>`;
    el('tableau').innerHTML = `<thead>
      <tr class="dim"><td></td><th scope="row">cⱼ</th>${C.map((c, j) => `<td${on(j)}><span>${c}</span></td>`).join('')}<td></td><td></td></tr>
      <tr class="dim"><th>c<sub>B</sub></th><th>x<sub>B</sub></th>${C.map((_, j) => `<th scope="col"${on(j)}><span>${name(j)}${j === s.enter ? '<i> ↓</i>' : ''}</span></th>`).join('')}<th scope="col">b</th><th scope="col">${s.enter < 0 ? '' : 'θ'}</th></tr></thead>
      <tbody>${s.rows.map((r, i) => {
        const v = r.split(' ');
        return `<tr${i === s.leave ? ' class="out"' : ''}><td class="cb">${C[s.basis[i]]}</td><th scope="row">${name(s.basis[i])}${i === s.leave ? '<i> ←</i>' : ''}</th>${v.slice(0, 6).map((t, j) => td(t, j, i)).join('')}<td class="b">${v[6]}</td><td class="ratio">${s.ratio[i] || (s.enter < 0 ? '' : '–')}</td></tr>`;
      }).join('')}</tbody>
      <tfoot><tr><td></td><th scope="row">cⱼ−zⱼ</th>${s.last.split(' ').map((t, j) => td(t, j, -9)).join('')}<td colspan="2" class="z${s.enter < 0 ? ' best' : ''}"><span>z = ${s.z}</span></td></tr></tfoot>`;
  }

  // ── Solid ──
  const PLANES = [[0, 2, 0, 10], [2, 0, 2, 9], [1, 1, 2, 12], [-1, 0, 0, 0], [0, -1, 0, 0], [0, 0, -1, 0]];
  const FACE = ['#e0763f', '#7c5cd6', '#1f9d7a', '#8fb6cf', '#8fb6cf', '#8fb6cf'];
  const det = (a, b, c) => a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]);
  const close = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) < 1e-6;
  const VERTICES = [];
  for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) for (let k = j + 1; k < 6; k++) {
    const t = [PLANES[i], PLANES[j], PLANES[k]], d = det(...t);
    if (!d) continue;
    const p = [0, 1, 2].map((m) => det(...t.map((q) => q.map((v, n) => (n === m ? q[3] : v)))) / d);
    if (PLANES.every((q) => q[0] * p[0] + q[1] * p[1] + q[2] * p[2] <= q[3] + 1e-6) && !VERTICES.some((v) => close(v, p))) VERTICES.push(p);
  }
  /** Corners of each face, in order around its centre. */
  const FACES = PLANES.map((q, i) => {
    const own = VERTICES.filter((p) => Math.abs(q[0] * p[0] + q[1] * p[1] + q[2] * p[2] - q[3]) < 1e-6);
    const mid = [0, 1, 2].map((m) => own.reduce((s, p) => s + p[m], 0) / own.length);
    const u = own[0].map((v, m) => v - mid[m]), w = [q[1] * u[2] - q[2] * u[1], q[2] * u[0] - q[0] * u[2], q[0] * u[1] - q[1] * u[0]];
    const turn = (p) => Math.atan2([0, 1, 2].reduce((s, m) => s + (p[m] - mid[m]) * w[m], 0) / Math.hypot(...w), [0, 1, 2].reduce((s, m) => s + (p[m] - mid[m]) * u[m], 0) / Math.hypot(...u));
    return { i, q, mid, own: own.sort((a, b) => turn(a) - turn(b)) };
  });
  const TILT = 0.42, S = 47, CX = 300, CY = 232;
  function flat([x, y, z]) {
    const a = x - 2, b = y - 2.4, c = z - 2.2;
    const right = -a * Math.sin(angle + Math.PI / 2) + b * Math.cos(angle + Math.PI / 2), away = a * Math.cos(angle + Math.PI / 2) + b * Math.sin(angle + Math.PI / 2);
    return [CX + S * right, CY - S * (c * Math.cos(TILT) - away * Math.sin(TILT))];
  }
  const eye = () => [Math.cos(angle + Math.PI / 2) * Math.cos(TILT), Math.sin(angle + Math.PI / 2) * Math.cos(TILT), Math.sin(TILT)];
  const pts = (list) => list.map((p) => flat(p).map((v) => v.toFixed(1)).join(',')).join(' ');
  const LABEL = ['(0 ; 0 ; 0)', '(0 ; 0 ; 9/2)', '(0 ; 3 ; 9/2)', '(2 ; 5 ; 5/2)'];
  function solid() {
    const e = eye(), seen = (f) => f.q[0] * e[0] + f.q[1] * e[1] + f.q[2] * e[2] > 1e-9;
    const front = FACES.filter(seen), back = FACES.filter((f) => !seen(f));
    const axis = (p, t) => { const [x0, y0] = flat([0, 0, 0]), [x, y] = flat(p), n = Math.hypot(x - x0, y - y0) || 1; return `<path d="M${x0} ${y0}L${x} ${y}" marker-end="url(#tip)"/><text x="${x + (x - x0) / n * 20}" y="${y + (y - y0) / n * 20 + 6}" stroke="none" fill="#10273a">${t}</text>`; };
    const path = STEPS.slice(0, step).map((s) => s.at).concat([ball]);
    const tag = (p, t, best) => {
      const [x, y] = flat(p), w = t.length * 8.2 + 20, dx = x > CX ? 16 : -16 - w, X = Math.max(4, Math.min(596 - w, x + dx));
      return `<g transform="translate(${X} ${best ? y + 8 : y - 34})"><rect width="${w}" height="30" rx="10" fill="${best ? '#f58a1f' : '#fff'}" stroke="${best ? '#c2570c' : '#0b6fae'}" stroke-width="2"/><text x="${w / 2}" y="20.500" text-anchor="middle" font-size="15.500" fill="#10273a">${t}</text></g>`;
    };
    const here = STEPS[step], arrived = close(ball, here.at);
    el('solid').innerHTML = `<defs><marker id="tip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#10273a" stroke="none"/></marker>
      <radialGradient id="ball" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffdc9a"/><stop offset=".45" stop-color="#f58a1f"/><stop offset="1" stop-color="#b9510a"/></radialGradient></defs>
      <ellipse cx="${CX}" cy="418" rx="190" ry="20" fill="#0b2c46" opacity=".08"/>
      <g fill="none" stroke="#7da3bb" stroke-width="2" stroke-dasharray="5 6">${back.map((f) => `<polygon points="${pts(f.own)}"/>`).join('')}</g>
      <g stroke="#10273a" stroke-width="2" fill="none" font-weight="700" font-size="19" text-anchor="middle"><g>${axis([6.4, 0, 0], 'x₁')}${axis([0, 6.900, 0], 'x₂')}${axis([0, 0, 6.100], 'x₃')}</g></g>
      ${front.map((f) => `<polygon points="${pts(f.own)}" fill="${FACE[f.i]}" fill-opacity="${f.i < 3 ? .42 : .22}" stroke="#0b5688" stroke-width="3" stroke-linejoin="round"/>`).join('')}
      ${front.filter((f) => f.i < 3).map((f) => { const low = f.own.reduce((a, b) => (flat(a)[1] > flat(b)[1] ? a : b)), [x, y] = flat(f.i < 2 ? f.mid.map((v, m) => v * .62 + low[m] * .38) : f.mid); return `<text x="${x}" y="${y + 7}" text-anchor="middle" font-size="20" font-weight="800" fill="#10273a">C${SUB[f.i + 1]}</text>`; }).join('')}
      <polyline points="${pts(path)}" fill="none" stroke="#fff" stroke-width="12" stroke-linejoin="round" stroke-linecap="round" opacity=".85"/><polyline points="${pts(path)}" fill="none" stroke="#f58a1f" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>
      ${VERTICES.map((p) => { const [x, y] = flat(p); return `<circle cx="${x}" cy="${y}" r="5.500" fill="#0b6fae" stroke="#fff" stroke-width="2"/>`; }).join('')}
      <circle cx="${flat(ball)[0]}" cy="${flat(ball)[1]}" r="14" fill="url(#ball)" stroke="#fff" stroke-width="2.500"/>
      <g font-weight="700">${arrived ? tag(here.at, LABEL[step], step === 3) : ''}</g>`;
  }

  // ── Movement ──
  let frame = 0;
  function go(to, byHand) {
    if (byHand) clearInterval(timer);
    const from = ball, forward = to === step + 1 && !calm;
    step = to;
    cancelAnimationFrame(frame);
    words(); tableau();
    if (!forward) { ball = STEPS[to].at; solid(); return; }
    const start = performance.now(), end = STEPS[to].at;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / 900), k = t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2;
      ball = t === 1 ? end : from.map((v, m) => v + (end[m] - v) * k);
      solid();
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  }
  function words() {
    [el('say').textContent, el('why').textContent] = SAY[lang][step];
    [...el('stops').children].forEach((b, i) => { b.setAttribute('aria-pressed', String(i === step)); b.classList.toggle('past', i < step); b.setAttribute('aria-label', `${WORDS[lang].step} ${i + 1}, z = ${STEPS[i].z}`); });
    el('back').disabled = step === 0;
    el('next').disabled = step === 3;
  }
  STEPS.forEach((s, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = i ? s.z : 'z = 0';
    b.addEventListener('click', () => go(i, true));
    el('stops').append(b);
  });
  el('back').addEventListener('click', () => go(Math.max(0, step - 1), true));
  el('next').addEventListener('click', () => go(Math.min(3, step + 1), true));

  // The solid turns under the finger, as in the app.
  const svg = el('solid');
  let held = null;
  svg.addEventListener('pointerdown', (e) => { held = e.clientX; svg.setPointerCapture(e.pointerId); });
  svg.addEventListener('pointermove', (e) => { if (held === null) return; angle += (e.clientX - held) * .008; held = e.clientX; solid(); });
  for (const n of ['pointerup', 'pointercancel']) svg.addEventListener(n, () => { held = null; });
  svg.addEventListener('keydown', (e) => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); angle += d * .12; solid(); } });

  // Played once, then it stays on the optimum; any touch hands over the controls.
  if (calm) { step = 3; ball = STEPS[3].at; }
  else timer = setInterval(() => { if (document.hidden) return; if (step === 3) clearInterval(timer); else go(step + 1); }, 4200);

  window.setWalkLanguage = (next) => {
    lang = next;
    el('back').setAttribute('aria-label', WORDS[lang].back);
    el('next').setAttribute('aria-label', WORDS[lang].next);
    svg.setAttribute('aria-label', WORDS[lang].solid);
    words(); tableau(); solid();
  };
}
