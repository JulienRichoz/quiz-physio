/* ===========================================================================
   QUIZ PHYSIO — Moteur de quiz (Vanilla JS, zéro dépendance)
   ---------------------------------------------------------------------------
   Lit window.QUESTIONS et affiche la bonne vue selon "type" :
     - flashcard  : auto-évaluation
     - qcm        : choix multiple
     - dragdrop   : schéma à trous (glisser-déposer + clic)

   Écran d'accueil à 2 modes :
     • Révision globale : choix du nombre de questions + tirage ALÉATOIRE
     • Par thème        : toutes les questions du module, en ordre ALÉATOIRE
   =========================================================================== */
(function () {
  'use strict';

  /* ------- Réglages ------- */
  const SHUFFLE_OPTIONS = true;  // mélange les propositions des QCM

  const QUESTIONS = Array.isArray(window.QUESTIONS) ? window.QUESTIONS : [];
  const TYPE_LABEL = { flashcard: 'Flashcard', qcm: 'QCM', dragdrop: 'Schéma' };
  const ZONE_COLORS = ['#fde68a', '#bfdbfe', '#fbcfe8', '#bbf7d0', '#ddd6fe'];
  const THEME_ICON = {
    'Cardiovasculaire': '❤️', 'Neurophysiologie': '🧠', 'Digestif': '🍽️',
    'Sang & gaz': '🩸', 'Respiration': '🫁', 'Rénal': '🫘', 'Endocrinologie': '⚗️'
  };

  /* ------- État global ------- */
  const state = {
    order: [],        // indices des questions du tour en cours (mélangés)
    pos: 0,
    score: 0,
    results: [],
    given: {},        // réponse donnée par l'élève (pour le récap)
    selection: null,  // { mode:'all', count:N } ou { mode:'theme', theme:'…' }
  };

  const app = document.getElementById('app');

  /* ====================== Helpers ====================== */
  function h(html) {
    const t = document.createElement('template');
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, c => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
    ));
  }
  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  const total = () => state.order.length;
  const currentQuestion = () => QUESTIONS[state.order[state.pos]];
  const zoneColor = i => ZONE_COLORS[i % ZONE_COLORS.length];

  function themesMap() {
    const map = {};
    QUESTIONS.forEach((q, i) => { (map[q.theme] = map[q.theme] || []).push(i); });
    return map;
  }

  /* ====================== Écran d'accueil ====================== */
  function renderStart() {
    app.innerHTML = '';
    const byTheme = themesMap();
    const themeList = Object.keys(byTheme);
    const totalQ = QUESTIONS.length;
    const presets = [10, 25, 50, 100].filter(n => n < totalQ);

    const chipsHtml = presets.map(n => `<button class="chip-count" data-count="${n}">${n}</button>`).join('')
      + `<button class="chip-count active" data-count="all">Tout (${totalQ})</button>`;
    const themeHtml = themeList.map(t =>
      `<button class="theme-btn" data-theme="${esc(t)}">
         <span class="theme-ico">${THEME_ICON[t] || '📘'}</span>
         <span class="theme-name">${esc(t)}</span>
         <span class="theme-n">${byTheme[t].length}</span>
       </button>`).join('');

    const phone = h(`
      <div class="phone">
        <div class="menu">
          <div class="menu-head">
            <div class="start-emoji">🧠</div>
            <h1>Quiz Physio</h1>
            <p class="sub">${totalQ} questions · ${themeList.length} modules</p>
          </div>

          <div class="menu-section">
            <div class="menu-title">🎲 Révision globale</div>
            <p class="menu-hint">Nombre de questions (tirage aléatoire) :</p>
            <div class="count-chips">${chipsHtml}</div>
            <div class="custom-row">
              <label for="customNum">ou un nombre :</label>
              <input id="customNum" class="num-input" type="number" min="1" max="${totalQ}" placeholder="ex. 30" />
            </div>
            <button id="startAll" class="btn-primary w-full">Commencer →</button>
          </div>

          <div class="menu-or"><span>ou</span></div>

          <div class="menu-section">
            <div class="menu-title">📚 Réviser un thème</div>
            <p class="menu-hint">Toutes les questions du module, en ordre aléatoire.</p>
            <div class="theme-grid">${themeHtml}</div>
          </div>
        </div>
      </div>`);
    app.appendChild(phone);

    let chosen = 'all';
    const chips = phone.querySelectorAll('.chip-count');
    const customInput = phone.querySelector('#customNum');
    chips.forEach(c => c.addEventListener('click', () => {
      chips.forEach(x => x.classList.remove('active'));
      c.classList.add('active');
      chosen = c.dataset.count;
      customInput.value = '';
    }));
    customInput.addEventListener('input', () => {
      chips.forEach(x => x.classList.remove('active'));
      chosen = 'custom';
    });
    phone.querySelector('#startAll').addEventListener('click', () => {
      let count = null;
      if (chosen === 'custom') {
        count = parseInt(customInput.value, 10);
        if (!count || count < 1) { customInput.focus(); return; }
        count = Math.min(count, totalQ);
      } else if (chosen !== 'all') {
        count = parseInt(chosen, 10);
      }
      startQuiz({ mode: 'all', count });
    });
    phone.querySelectorAll('.theme-btn').forEach(b => {
      b.addEventListener('click', () => startQuiz({ mode: 'theme', theme: b.dataset.theme }));
    });
  }

  /* ====================== Construction du tour ====================== */
  function buildOrder(sel) {
    let idx;
    if (sel.mode === 'theme') {
      idx = QUESTIONS.map((q, i) => i).filter(i => QUESTIONS[i].theme === sel.theme);
    } else {
      idx = QUESTIONS.map((_, i) => i);
    }
    shuffle(idx);
    if (sel.mode === 'all' && sel.count) idx = idx.slice(0, Math.min(sel.count, idx.length));
    state.order = idx;
  }

  function startQuiz(sel) {
    state.selection = sel;
    state.pos = 0;
    state.score = 0;
    state.results = [];
    state.given = {};
    buildOrder(sel);
    if (!state.order.length) { renderStart(); return; }

    app.innerHTML = '';
    const phone = h(`
      <div class="phone">
        <header class="quiz-header">
          <div class="hdr-row">
            <button id="quitBtn" class="icon-btn" title="Retour au menu">✕</button>
            <div class="progress"><div id="bar" class="progress-fill"></div></div>
            <div class="score-pill" id="scorePill">⭐ <span id="score">0</span></div>
          </div>
          <div id="counter" class="counter"></div>
        </header>
        <main id="stage" class="stage"></main>
      </div>`);
    app.appendChild(phone);
    document.getElementById('quitBtn').addEventListener('click', renderStart);
    renderQuestion(true);
  }

  /* ====================== En-tête / progression / score ====================== */
  function updateHeader() {
    const c = document.getElementById('counter');
    if (c) c.textContent = `Question ${state.pos + 1} / ${total()}`;
    const s = document.getElementById('score');
    if (s) s.textContent = state.score;
    setProgress(state.pos / total());
  }
  function setProgress(frac) {
    const bar = document.getElementById('bar');
    if (bar) bar.style.width = Math.round(frac * 100) + '%';
  }
  function markAnswered() { setProgress((state.pos + 1) / total()); }

  function award(correct) {
    if (state.results[state.pos] !== undefined) return;
    state.results[state.pos] = !!correct;
    if (correct) {
      state.score++;
      const s = document.getElementById('score');
      if (s) s.textContent = state.score;
      const pill = document.getElementById('scorePill');
      if (pill) {
        pill.classList.remove('bump'); void pill.offsetWidth; pill.classList.add('bump');
        const plus = h(`<span class="float-plus">+1</span>`);
        pill.appendChild(plus);
        setTimeout(() => plus.remove(), 900);
      }
    }
  }

  /* ====================== Affichage d'une question ====================== */
  function renderQuestion(first) {
    updateHeader();
    swapStage(() => buildCard(currentQuestion()), first);
  }
  function buildCard(q) {
    if (q.type === 'qcm')       return viewQCM(q);
    if (q.type === 'flashcard') return viewFlashcard(q);
    if (q.type === 'dragdrop')  return viewDragDrop(q);
    return h(`<div class="card"><p class="q-text">Type inconnu : ${esc(q.type)}</p></div>`);
  }
  function swapStage(builder, immediate) {
    const stage = document.getElementById('stage');
    if (!stage) return;
    const old = stage.firstElementChild;
    const mount = () => {
      stage.innerHTML = '';
      const card = builder();
      card.classList.add('stage-enter');
      stage.appendChild(card);
      stage.scrollTop = 0;
    };
    if (old && !immediate) {
      old.classList.add('stage-exit');
      old.addEventListener('animationend', mount, { once: true });
      setTimeout(() => { if (stage.contains(old)) mount(); }, 280);
    } else {
      mount();
    }
  }

  function cardHeader(q) {
    return `<div class="card-top">
      <span class="badge badge-theme">${esc(q.theme || 'Physio')}</span>
      <span class="badge badge-type">${esc(TYPE_LABEL[q.type] || '')}</span>
    </div>`;
  }
  function nextButton() {
    const b = h(`<button class="btn-next w-full">Suivant →</button>`);
    b.addEventListener('click', goNext);
    return b;
  }
  function lastButton() {
    const b = h(`<button class="btn-next w-full">Voir mon bilan 🎉</button>`);
    b.addEventListener('click', goNext);
    return b;
  }
  function continueButton() {
    return (state.pos >= total() - 1) ? lastButton() : nextButton();
  }
  function goNext() {
    if (state.pos >= total() - 1) { renderResult(); return; }
    state.pos++;
    renderQuestion(false);
  }

  /* ====================== Vue QCM ====================== */
  function viewQCM(q) {
    const card = h(`
      <div class="card">
        ${cardHeader(q)}
        <h2 class="q-text">${esc(q.question)}</h2>
        <div class="options mt-2"></div>
        <div class="feedback"></div>
        <div class="footer mt-auto pt-4"></div>
      </div>`);
    const optWrap = card.querySelector('.options');
    const feedback = card.querySelector('.feedback');
    const footer = card.querySelector('.footer');

    const opts = q.options.map((text, i) => ({ text, correct: i === q.correct }));
    if (SHUFFLE_OPTIONS) shuffle(opts);

    let locked = false;
    opts.forEach(o => {
      const b = h(`<button class="opt-btn">${esc(o.text)}</button>`);
      b.addEventListener('click', () => {
        if (locked) return;
        locked = true;
        Array.from(optWrap.children).forEach((c, i) => {
          c.classList.add('disabled');
          if (opts[i].correct) c.classList.add('correct');
        });
        if (!o.correct) b.classList.add('wrong');
        award(o.correct);
        state.given[state.pos] = o.text;
        if (q.explanation) feedback.appendChild(h(`<div class="expl-box">${esc(q.explanation)}</div>`));
        footer.appendChild(continueButton());
        markAnswered();
      });
      optWrap.appendChild(b);
    });
    return card;
  }

  /* ====================== Vue Flashcard ====================== */
  function viewFlashcard(q) {
    const card = h(`
      <div class="card">
        ${cardHeader(q)}
        <h2 class="q-text">${esc(q.question)}</h2>
        <div class="answer hidden"></div>
        <div class="footer mt-auto pt-4"></div>
      </div>`);
    const answer = card.querySelector('.answer');
    const footer = card.querySelector('.footer');

    const reveal = h(`<button class="btn-primary w-full">Révéler la réponse 👀</button>`);
    reveal.addEventListener('click', () => {
      answer.innerHTML = `<div class="answer-box reveal-in">${esc(q.answer)}${
        q.explanation ? `<p class="expl">${esc(q.explanation)}</p>` : ''
      }</div>`;
      answer.classList.remove('hidden');
      footer.innerHTML = '';
      const row = h(`<div class="grid grid-cols-2 gap-3"></div>`);
      const wrong = h(`<button class="btn-eval wrong-eval">J'avais faux ❌</button>`);
      const right = h(`<button class="btn-eval right-eval">J'avais juste ✅</button>`);
      wrong.addEventListener('click', () => { award(false); finishFlash(footer, false); });
      right.addEventListener('click', () => { award(true);  finishFlash(footer, true);  });
      row.append(wrong, right);
      footer.appendChild(row);
      markAnswered();
    });
    footer.appendChild(reveal);
    return card;
  }
  function finishFlash(footer, ok) {
    state.given[state.pos] = ok ? 'Je savais ✅' : 'Je ne savais pas ❌';
    footer.innerHTML = '';
    footer.appendChild(h(`<div class="self-eval-result ${ok ? 'ok' : 'no'}">${
      ok ? 'Super, +1 point ✅' : 'Pas grave, ça rentrera 💪'
    }</div>`));
    footer.appendChild(continueButton());
  }

  /* ====================== Vue Drag & Drop ====================== */
  function viewDragDrop(q) {
    const card = h(`
      <div class="card">
        ${cardHeader(q)}
        <h2 class="q-text">${esc(q.question)}</h2>
        <div class="schema"></div>
        <div class="tray-label">Étiquettes à glisser :</div>
        <div class="tray"></div>
        <div class="feedback"></div>
        <div class="footer mt-auto pt-4"></div>
      </div>`);
    const schema = card.querySelector('.schema');
    const tray = card.querySelector('.tray');
    const feedback = card.querySelector('.feedback');
    const footer = card.querySelector('.footer');

    const placed = {};
    let selected = null;
    let validated = false;
    const labelText = id => (q.labels.find(l => l.id === id) || {}).text || '';

    function paint() {
      schema.innerHTML = '';
      q.zones.forEach((z, i) => {
        const lid = placed[z.id];
        const ok  = validated && lid === z.accepts;
        const bad = validated && lid && lid !== z.accepts;
        const wrap = h(`
          <div class="zone-wrap">
            <div class="zone-deco" style="--c:${zoneColor(i)}">${esc(z.icon || '🔬')}</div>
            <div class="zone ${lid ? 'filled' : ''} ${ok ? 'z-correct' : ''} ${bad ? 'z-wrong' : ''}" data-zone="${z.id}">
              ${lid
                ? `<span class="chip placed" draggable="${!validated}" data-label="${lid}">${esc(labelText(lid))}</span>`
                : `<span class="zone-ph">${esc(z.placeholder || 'Dépose ici')}</span>`}
            </div>
            ${validated ? `<div class="zone-mark">${ok ? '✅' : (bad ? '❌' : '')}</div>` : ''}
            ${validated && bad ? `<div class="zone-answer">Réponse : ${esc(labelText(z.accepts))}</div>` : ''}
          </div>`);
        schema.appendChild(wrap);
        if (i < q.zones.length - 1) schema.appendChild(h(`<div class="arrow">→</div>`));
      });

      tray.innerHTML = '';
      const used = Object.values(placed);
      const remaining = q.labels.filter(l => !used.includes(l.id));
      if (remaining.length === 0) {
        tray.appendChild(h(`<span class="tray-empty">${validated ? 'Correction ci-dessus.' : 'Tout est placé — valide ta réponse 👍'}</span>`));
      }
      remaining.forEach(l => {
        tray.appendChild(h(`<span class="chip ${selected === l.id ? 'selected' : ''}" draggable="true" data-label="${l.id}">${esc(l.text)}</span>`));
      });

      wire();

      footer.innerHTML = '';
      if (!validated) {
        const ready = Object.keys(placed).length === q.zones.length;
        const row = h(`<div class="dd-controls"></div>`);
        if (Object.keys(placed).length > 0) {
          const reset = h(`<button class="btn-ghost dd-reset" title="Tout remettre dans le bac">↺ Réinitialiser</button>`);
          reset.addEventListener('click', resetPlacements);
          row.appendChild(reset);
        }
        const btn = h(`<button class="btn-primary dd-grow ${ready ? '' : 'opacity-40 cursor-not-allowed'}">Valider</button>`);
        if (ready) btn.addEventListener('click', validate);
        row.appendChild(btn);
        footer.appendChild(row);
      } else if (q.zones.every(z => placed[z.id] === z.accepts)) {
        footer.appendChild(continueButton());
      } else {
        const row = h(`<div class="dd-controls"></div>`);
        const retry = h(`<button class="btn-ghost dd-reset">↺ Réessayer</button>`);
        retry.addEventListener('click', retryDD);
        const next = continueButton();
        next.classList.add('dd-grow');
        row.append(retry, next);
        footer.appendChild(row);
      }
    }

    function wire() {
      if (validated) return;
      card.querySelectorAll('.chip').forEach(chip => {
        const id = chip.dataset.label;
        chip.addEventListener('dragstart', e => {
          e.dataTransfer.setData('text/plain', id);
          e.dataTransfer.effectAllowed = 'move';
          selected = null;
        });
        chip.addEventListener('click', () => {
          const inZone = Object.keys(placed).find(z => placed[z] === id);
          if (inZone) { delete placed[inZone]; selected = null; paint(); return; }
          selected = (selected === id) ? null : id;
          paint();
        });
      });
      card.querySelectorAll('.zone').forEach(zone => {
        const zid = zone.dataset.zone;
        zone.addEventListener('dragover', e => { e.preventDefault(); zone.classList.add('over'); });
        zone.addEventListener('dragleave', () => zone.classList.remove('over'));
        zone.addEventListener('drop', e => {
          e.preventDefault(); zone.classList.remove('over');
          const id = e.dataTransfer.getData('text/plain');
          if (id) place(id, zid);
        });
        zone.addEventListener('click', () => { if (selected) place(selected, zid); });
      });
    }

    function place(labelId, zoneId) {
      Object.keys(placed).forEach(z => { if (placed[z] === labelId) delete placed[z]; });
      placed[zoneId] = labelId;
      selected = null;
      paint();
    }

    function resetPlacements() {
      Object.keys(placed).forEach(k => delete placed[k]);
      selected = null;
      paint();
    }
    function retryDD() {
      validated = false;
      Object.keys(placed).forEach(k => delete placed[k]);
      selected = null;
      feedback.innerHTML = '';
      paint();
    }
    function validate() {
      const firstTime = state.results[state.pos] === undefined;
      validated = true;
      const allCorrect = q.zones.every(z => placed[z.id] === z.accepts);
      award(allCorrect);
      feedback.innerHTML = '';
      let msg;
      if (allCorrect) msg = firstTime ? 'Schéma parfait ! +1 point ✅' : 'Correct cette fois ✅ (point déjà compté)';
      else msg = 'Presque ! La bonne réponse s’affiche en vert sous chaque case fausse.';
      feedback.appendChild(h(`<div class="self-eval-result ${allCorrect ? 'ok' : 'no'}">${msg}</div>`));
      if (q.explanation) feedback.appendChild(h(`<div class="expl-box">${esc(q.explanation)}</div>`));
      if (firstTime) markAnswered();
      paint();
    }

    paint();
    return card;
  }

  /* ====================== Écran bilan ====================== */
  function selectionLabel() {
    const sel = state.selection;
    if (!sel) return '';
    if (sel.mode === 'theme') return 'Thème : ' + sel.theme;
    return 'Révision globale · ' + total() + ' question' + (total() > 1 ? 's' : '');
  }

  function renderResult() {
    setProgress(1);
    const pct = total() ? Math.round((state.score / total()) * 100) : 0;
    let title, sub;
    if (pct >= 80)      { title = 'Excellent ! 🏆'; sub = 'Tu maîtrises ta physio, bravo !'; }
    else if (pct >= 50) { title = 'Bien joué ! 👏'; sub = 'Solide base — encore un petit effort sur quelques notions.'; }
    else                { title = 'Continue ! 💪';  sub = 'Tu progresses : refais un tour pour ancrer les réponses.'; }

    swapStage(() => {
      const card = h(`
        <div class="card result-card">
          <div class="trophy">${pct >= 80 ? '🏆' : (pct >= 50 ? '🎉' : '🌱')}</div>
          <h2>${title}</h2>
          <div class="result-mode">${esc(selectionLabel())}</div>
          <div class="score-big">${state.score} / ${total()}</div>
          <div class="pct">${pct}% de bonnes réponses</div>
          <div class="result-stats">
            <div class="stat"><span class="big">${state.score}</span>justes</div>
            <div class="stat"><span class="big">${total() - state.score}</span>à revoir</div>
          </div>
          <p class="result-sub">${sub}</p>
          <button id="replayBtn" class="btn-primary w-full">Rejouer 🔁</button>
          <button id="reviewBtn" class="btn-ghost w-full">Revoir mes réponses 📖</button>
          <button id="menuBtn" class="btn-ghost w-full">Choisir un autre mode</button>
        </div>`);
      card.querySelector('#replayBtn').addEventListener('click', () => startQuiz(state.selection));
      card.querySelector('#reviewBtn').addEventListener('click', renderReview);
      card.querySelector('#menuBtn').addEventListener('click', renderStart);
      return card;
    }, false);

    if (pct >= 50) launchConfetti();
  }

  function launchConfetti() {
    const phone = document.querySelector('.phone');
    if (!phone) return;
    const colors = ['#6366f1', '#22c55e', '#f59e0b', '#ec4899', '#8b5cf6'];
    for (let i = 0; i < 36; i++) {
      const c = document.createElement('div');
      c.className = 'confetti';
      c.style.left = Math.random() * 100 + '%';
      c.style.background = colors[i % colors.length];
      c.style.animationDuration = (1.6 + Math.random() * 1.4) + 's';
      c.style.animationDelay = (Math.random() * 0.4) + 's';
      phone.appendChild(c);
      setTimeout(() => c.remove(), 3200);
    }
  }

  /* ====================== Écran « Revoir mes réponses » ====================== */
  function reviewAnswerHtml(q, pos) {
    if (q.type === 'qcm') {
      const given = state.given[pos];
      const wrong = state.results[pos] === false && given && given !== q.options[q.correct];
      return `<div class="ri-correct">✓ ${esc(q.options[q.correct])}</div>` +
             (wrong ? `<div class="ri-given">Ta réponse : ${esc(given)}</div>` : '');
    }
    if (q.type === 'flashcard') {
      return `<div class="ri-correct">${esc(q.answer)}</div>`;
    }
    if (q.type === 'dragdrop') {
      const map = q.zones.map(z => esc((q.labels.find(l => l.id === z.accepts) || {}).text || '')).join(' · ');
      return `<div class="ri-correct">✓ ${map}</div>`;
    }
    return '';
  }

  function renderReview() {
    swapStage(() => {
      const card = h(`
        <div class="card">
          <div class="card-top"><span class="badge badge-theme">Correction</span><span class="badge badge-type">${state.score}/${total()}</span></div>
          <h2 class="q-text">Revois tes réponses</h2>
          <div class="review-list"></div>
          <div class="footer mt-auto pt-4"></div>
        </div>`);
      const list = card.querySelector('.review-list');
      state.order.forEach((qi, pos) => {
        const q = QUESTIONS[qi];
        const ok = state.results[pos];
        const item = h(`
          <div class="review-item ${ok ? 'ri-ok' : 'ri-no'}">
            <div class="ri-head">
              <span class="ri-num">${pos + 1}</span>
              <span class="ri-theme">${esc(q.theme)}</span>
              <span class="ri-mark">${ok ? '✅' : '❌'}</span>
            </div>
            <div class="ri-q">${esc(q.question)}</div>
            <div class="ri-ans">${reviewAnswerHtml(q, pos)}</div>
          </div>`);
        list.appendChild(item);
      });
      const footer = card.querySelector('.footer');
      const row = h(`<div class="dd-controls"></div>`);
      const back = h(`<button class="btn-ghost dd-grow">← Bilan</button>`);
      back.addEventListener('click', renderResult);
      const replay = h(`<button class="btn-next dd-grow">Rejouer 🔁</button>`);
      replay.addEventListener('click', () => startQuiz(state.selection));
      row.append(back, replay);
      footer.appendChild(row);
      return card;
    }, false);
  }

  /* ====================== Init ====================== */
  if (!QUESTIONS.length) {
    app.innerHTML = '<div class="phone"><div class="start"><h1>⚠️</h1><p class="sub">Aucune question chargée (vérifie js/questions.js).</p></div></div>';
  } else {
    renderStart();
  }
})();
