// French is written in the page; the other languages replace it here.
{
  const T = {
    en: {
      skip: 'Skip to content', navMethods: 'Methods', navFilm: 'Video', navQuestions: 'Questions',
      title: 'Operations research, in exact fractions',
      lead: 'Simplex, graphical method, Branch & Bound, assignment, knapsack: the app writes out the calculation step by step. One third stays one third, just as on your sheet.',
      ask: 'Request the app', watch: 'Watch the video', soon: 'Three free solutions per method. Android, coming soon to Google Play.',
      meTitle: 'Every method of the course, in one app',
      meText: 'Each screen shows the calculation, then says why it is done. Move forward, go back, or choose the pivot yourself.',
      exTitle: 'Rounding costs marks',
      exText: 'From one tableau to the next, small gaps add up and your own calculation no longer matches. Here everything stays in fractions, from the first tableau to the last. One tap shows the decimals.',
      fiTitle: 'The app in 78 seconds', fiText: 'Filmed in the real app, without sound, with on-screen text.',
      clTitle: 'In the lecture hall, for everyone to see',
      clText: 'Projection mode enlarges tables and figures, keeps the screen on and adds a pointer. The volume keys move forward and back.',
      quTitle: 'Common questions',
      q1: 'How do I get the app?', a1: 'It is coming soon to Google Play. Until then, write to me and I will tell you how to proceed.',
      q2: 'Do I need the Internet?', a2: 'Yes, to start a free trial and to activate Pro. The calculations themselves run on your phone.',
      q3: 'What if I change phones?', a3: 'The licence follows your account. Remove the old phone from the app, then sign in on the new one.',
      q4: 'Which languages?', a4: 'French, English and Spanish. You can change the language in the app at any time.',
      q5: 'Is there an iPhone version?', a5: 'Not yet. The app runs on Android phones and tablets.',
      coTitle: 'Shall we do the next exercise together?', privacy: 'Privacy', erase: 'Delete my account', others: 'My other software', desk: 'One exercise, three views', d1: 'The final simplex tableau', d2: 'The figure', d3: 'The integer optimum', also: 'And also: duality, sensitivity analysis, Gomory cuts, knapsack, guided exercises and projection mode.',
      clText2: 'To equip a group, write to me: each student gets their own access.', q6: 'Is it free?', a6: 'You have three free solutions per method, without an account or a card. The examples stay open. To go further, the price is shown in the app before any purchase, and nothing renews by itself.',
    },
    es: {
      skip: 'Ir al contenido', navMethods: 'Métodos', navFilm: 'Vídeo', navQuestions: 'Preguntas',
      title: 'La investigación operativa, en fracciones exactas',
      lead: 'Símplex, método gráfico, Branch & Bound, asignación, mochila: la aplicación desarrolla el cálculo paso a paso. Un tercio sigue siendo un tercio, como en su hoja.',
      ask: 'Pedir la aplicación', watch: 'Ver el vídeo', soon: 'Tres resoluciones gratuitas por método. Android, próximamente en Google Play.',
      meTitle: 'Todos los métodos del curso, en una sola aplicación',
      meText: 'Cada pantalla muestra el cálculo y luego dice por qué se hace. Se avanza, se retrocede o se elige uno mismo el pivote.',
      exTitle: 'El redondeo hace perder puntos',
      exText: 'De una tabla a otra, las pequeñas diferencias se suman y ya no se reconoce el propio cálculo. Aquí todo queda en fracciones, de la primera tabla a la última. Un toque muestra los decimales.',
      fiTitle: 'La aplicación en 78 segundos', fiText: 'Filmada en la aplicación real, sin sonido, con textos en pantalla.',
      clTitle: 'En el aula, a la vista de todos',
      clText: 'El modo proyección amplía tablas y figuras, mantiene la pantalla encendida y añade un puntero. Las teclas de volumen hacen avanzar y retroceder.',
      quTitle: 'Preguntas frecuentes',
      q1: '¿Cómo recibo la aplicación?', a1: 'Llegará pronto a Google Play. Mientras tanto, escríbame y le indicaré cómo proceder.',
      q2: '¿Hace falta Internet?', a2: 'Sí, para empezar una prueba gratuita y para activar Pro. Los cálculos se hacen en su teléfono.',
      q3: '¿Y si cambio de teléfono?', a3: 'La licencia sigue a su cuenta. Retire el teléfono antiguo desde la aplicación y conéctese en el nuevo.',
      q4: '¿Qué idiomas?', a4: 'Español, francés e inglés. El idioma se cambia en cualquier momento en la aplicación.',
      q5: '¿Existe una versión para iPhone?', a5: 'Todavía no. La aplicación funciona en teléfonos y tabletas Android.',
      coTitle: '¿Hacemos juntos el próximo ejercicio?', privacy: 'Privacidad', erase: 'Eliminar mi cuenta', others: 'Mis otros programas', desk: 'Un ejercicio, tres miradas', d1: 'La última tabla del símplex', d2: 'La figura', d3: 'El óptimo entero', also: 'Y también: dualidad, análisis de sensibilidad, cortes de Gomory, mochila, ejercicios guiados y modo proyección.',
      clText2: 'Para equipar a un grupo, escríbame: cada estudiante tiene su propio acceso.', q6: '¿Es gratis?', a6: 'Dispone de tres resoluciones gratuitas por método, sin cuenta ni tarjeta. Los ejemplos siguen abiertos. Para continuar, el precio se muestra en la aplicación antes de cualquier compra, y nada se renueva solo.',
    },
  };
  // Screens of the real app, filmed in each language.
  const SCREENS = [
    ['graphique_2d', { fr: ['Méthode graphique', 'Les contraintes découpent le plan, puis la droite de l’objectif glisse jusqu’au dernier sommet.'], en: ['Graphical method', 'Constraints cut the plane, then the objective line slides to the last vertex.'], es: ['Método gráfico', 'Las restricciones recortan el plano y la recta objetivo se desliza hasta el último vértice.'] }],
    ['simplexe', { fr: ['Simplexe', 'Variable entrante, test du ratio, pivot : chaque choix est expliqué.'], en: ['Simplex', 'Entering variable, ratio test, pivot: every choice is explained.'], es: ['Símplex', 'Variable entrante, prueba del cociente, pivote: cada elección se explica.'] }],
    ['synchronise', { fr: ['Le simplexe sur la figure', 'Le tableau et la figure avancent ensemble : un pivot, une arête.'], en: ['The simplex on the graph', 'Tableau and figure move together: one pivot, one edge.'], es: ['El símplex en la figura', 'La tabla y la figura avanzan juntas: un pivote, una arista.'] }],
    ['graphique_3d', { fr: ['En trois dimensions', 'Le polyèdre tourne sous le doigt, chaque sommet reste lisible.'], en: ['In three dimensions', 'Turn the polyhedron with a finger, every vertex stays readable.'], es: ['En tres dimensiones', 'El poliedro gira con el dedo y cada vértice sigue siendo legible.'] }],
    ['branch_and_bound', { fr: ['Branch & Bound', 'L’arbre grandit nœud par nœud, jusqu’à la preuve de l’optimum.'], en: ['Branch & Bound', 'The tree grows node by node, until the optimum is proved.'], es: ['Branch & Bound', 'El árbol crece nodo a nodo, hasta probar el óptimo.'] }],
    ['affectation', { fr: ['Méthode hongroise', 'Zéros encadrés, marques et traits, numérotés dans l’ordre du raisonnement.'], en: ['Hungarian method', 'Framed zeros, marks and lines, numbered in the order of the reasoning.'], es: ['Método húngaro', 'Ceros enmarcados, marcas y líneas, numerados en el orden del razonamiento.'] }],
  ];
  const MAIL = {
    fr: { ask: 'Demande de l’application', body: 'Bonjour,\n\nJe souhaite recevoir Rational Simplex.\n\nNom :\nTéléphone ou tablette :\n' },
    en: { ask: 'Request for the app', body: 'Hello,\n\nI would like to receive Rational Simplex.\n\nName:\nPhone or tablet:\n' },
    es: { ask: 'Solicitud de la aplicación', body: 'Hola:\n\nDeseo recibir Rational Simplex.\n\nNombre:\nTeléfono o tableta:\n' },
  };

  const texts = [...document.querySelectorAll('[data-t]')];
  const FR = Object.fromEntries(texts.map((e) => [e.dataset.t, e.textContent]));
  const buttons = [...document.querySelectorAll('[data-lang]')];

  function board(lang) {
    const e = lang === 'fr' ? 'e' : 's';
    const rows = [['', 'cⱼ', '5', '4', '0', '0', ''], ['', '', 'x₁', 'x₂', `${e}₁`, `${e}₂`, 'b'], ['0', `${e}₁`, '6', '4', '1', '0', '24'], ['0', `${e}₂`, '1', '2', '0', '1', '6'], ['', 'cⱼ−zⱼ', '5', '4', '0', '0', 'z = 0']];
    const X = [66, 124, 200, 266, 332, 398, 474], Y = [62, 104, 150, 196, 246];
    document.getElementById('board').innerHTML = `
      <rect x="24" y="12" width="512" height="268" rx="16" fill="#fff"/><rect x="24" y="12" width="512" height="268" rx="16" fill="none" stroke="#0b6fae" stroke-width="7"/>
      <rect x="44" y="126" width="472" height="44" rx="10" fill="#fdeacb"/><rect x="172" y="36" width="56" height="230" rx="10" fill="#cde9e0" opacity=".8"/>
      <rect x="172" y="126" width="56" height="44" rx="10" fill="#ffb300"/><path d="M44 218H516" stroke="#b9cbd8" stroke-width="2"/>
      <g font-family="Schibsted Grotesk, Segoe UI, sans-serif" font-size="24" font-weight="700" fill="#10273a" text-anchor="middle">${rows.map((r, i) => r.map((t, j) => `<text x="${X[j]}" y="${Y[i] + 6}">${t}</text>`).join('')).join('')}</g>
      <circle cx="200" cy="148" r="33" fill="none" stroke="#f58a1f" stroke-width="6"/>
      <g fill="#07466f">${[70, 156, 242, 328, 414, 500].map((x, i) => `<circle cx="${x}" cy="${318 + (i % 2) * 8}" r="19"/><path d="M${x - 38} 372a38 34 0 0 1 76 0Z"/>`).join('')}</g>`;
  }

  // One method at a time, next to its screen.
  let method = 0;
  const tabs = document.getElementById('tabs'), shot = document.getElementById('shot');
  function pick(i, lang, focus) {
    method = i;
    [...tabs.children].forEach((b, k) => { b.setAttribute('aria-selected', String(k === i)); b.tabIndex = k === i ? 0 : -1; });
    if (focus) tabs.children[i].focus();
    shot.src = `assets/img/${SCREENS[i][0]}-${lang}.webp`;
    shot.alt = SCREENS[i][1][lang][0];
  }
  function methods(lang) {
    tabs.replaceChildren(...SCREENS.map(([, t], i) => {
      const b = document.createElement('button'), title = document.createElement('b'), text = document.createElement('span');
      b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', 'phone');
      [title.textContent, text.textContent] = t[lang];
      b.append(title, text);
      b.addEventListener('click', () => pick(i, lang));
      b.addEventListener('keydown', (e) => {
        const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (step) { e.preventDefault(); pick((i + step + SCREENS.length) % SCREENS.length, lang, true); }
      });
      return b;
    }));
    pick(method, lang);
  }

  function show(lang) {
    document.documentElement.lang = lang;
    for (const e of texts) e.textContent = T[lang]?.[e.dataset.t] ?? FR[e.dataset.t];
    for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    methods(lang);
    for (const t of document.querySelectorAll('[data-slack]')) t.textContent = (lang === 'fr' ? 'e' : 's') + (t.dataset.slack === '1' ? '₁' : '₂');
    const movie = document.getElementById('movie');
    movie.poster = `assets/img/film-${lang}.webp`;
    movie.src = `assets/video/rational-simplex-${lang}.mp4`;
    for (const a of document.querySelectorAll('[data-mail]')) {
      const m = MAIL[lang];
      a.href = `mailto:devhelper.support@gmail.com?subject=${encodeURIComponent(`Rational Simplex : ${m[a.dataset.mail]}`)}&body=${encodeURIComponent(m.body)}`;
    }
    document.getElementById('privacy').href = `legal/privacy_${lang}.html`;
    board(lang);
  }

  for (const b of buttons) b.addEventListener('click', () => {
    show(b.dataset.lang);
    try { localStorage.setItem('lang', b.dataset.lang); } catch { /* private window */ }
  });
  let lang = null;
  try { lang = localStorage.getItem('lang'); } catch { /* private window */ }
  lang ??= navigator.language.slice(0, 2);
  show(['fr', 'en', 'es'].includes(lang) ? lang : lang === 'ar' ? 'fr' : 'en');
}
