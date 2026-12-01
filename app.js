(function () {
  const app = document.getElementById('app');
  const banner = document.getElementById('banner');
  const hiBtn = document.getElementById('hiToggle');

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (n) => Math.floor(Math.random() * n);
  const COLORS = { pronouns: '#1c7ed6', greetings: '#f59f00', family: '#e64980', school: '#2f9e44', work: '#7048e8', food: '#e8590c', numbers: '#0c8599', actions: '#c2255c',
    everyday: '#d6336c', phrases: '#1098ad', questions: '#f76707', time: '#5c7cfa', feelings: '#e03131', directions: '#37b24d', describing: '#ae3ec9', colors: '#f08c00', shopping: '#0b7285' };
  const ALL = UNITS.reduce((a, u) => a.concat(u.words), []);

  // Telugu script (w[0]) is kept only so the voice can speak. It is never shown.
  // Telugu shows in English letters (w[1]); Hindi shows in Devanagari and English letters.
  const hiOf = (w) => HINDI[w[1]] || ['', 0, ''];

  // ---------- saved progress and settings ----------
  const KEY = 'teluguApp.v2';
  function load() {
    try {
      const p = JSON.parse(localStorage.getItem(KEY) || '{}');
      const set = p.set || {};
      return { stars: p.stars || {}, known: p.known || {}, last: p.last || null, set: { hindi: set.hindi !== false, auto: !!set.auto } };
    } catch (e) { return { stars: {}, known: {}, last: null, set: { hindi: true, auto: false } }; }
  }
  const P = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) { /* storage off: ignore */ } }
  const starText = (n) => '★'.repeat(n) + '☆'.repeat(3 - n);

  const hiBlock = (w) => (P.set.hindi ? `<span class="hline"><span class="hd">${esc(hiOf(w)[0])}</span><span class="hr">${esc(hiOf(w)[2])}</span></span>` : '');
  const tag = (w) => (P.set.hindi && hiOf(w)[1] ? '<span class="tag">sounds like Hindi</span>' : '');
  // Example sentence for a word (if it has one). Telugu script is only used for the voice.
  const exHTML = (w) => {
    const x = EXAMPLES[w[1]];
    if (!x) return '';
    return `<div class="ex">
      <div class="exl">Example <button class="speak mini" data-act="say" data-say="${esc(x.te)}" aria-label="Hear the example">🔊</button></div>
      <div class="exte">${esc(x.tr)}</div>
      ${P.set.hindi ? `<div class="exhi">${esc(x.hd)}<span class="hr">${esc(x.hr)}</span></div>` : ''}
      <div class="exen">${esc(x.en)}</div>
    </div>`;
  };
  function syncHindiBtn() {
    hiBtn.textContent = P.set.hindi ? 'Hindi: on' : 'Hindi: off';
    hiBtn.setAttribute('aria-pressed', String(P.set.hindi));
  }

  // ---------- audio ----------
  let voice = null;
  function pickVoice() {
    if (!('speechSynthesis' in window)) { voice = null; showBanner('This browser cannot play sound. Try Chrome, Safari or Edge.'); return; }
    const all = speechSynthesis.getVoices();
    voice = all.find((v) => v.lang.replace('_', '-').toLowerCase().startsWith('te')) || null;
    if (!voice && all.length) {
      showBanner('No Telugu voice found on this device, so sound may be silent or wrong. Mac: System Settings > Accessibility > Spoken Content > System Voice > Manage Voices > add Telugu. Windows: Settings > Time & Language > Speech > add Telugu.');
    } else { banner.hidden = true; }
  }
  function showBanner(t) { banner.textContent = t; banner.hidden = false; }
  function say(text, rate) {
    if (!('speechSynthesis' in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'te-IN';
    if (voice) u.voice = voice;
    u.rate = rate || 0.8;
    speechSynthesis.speak(u);
  }
  if ('speechSynthesis' in window) {
    pickVoice();
    speechSynthesis.addEventListener('voiceschanged', pickVoice);
  } else { pickVoice(); }

  const spk = (t) => `<button class="speak" data-act="say" data-say="${esc(t)}" aria-label="Hear it">🔊</button>`;
  const spkSlow = (t) => `<button class="speak slow" data-act="say" data-rate="0.5" data-say="${esc(t)}" aria-label="Hear it slowly">🐢</button>`;

  // ---------- state ----------
  const S = {
    view: 'home', unit: null, cards: null, quiz: null, match: null, bridgeFilter: 'all',
    sent: { verb: 0, tense: 'pres', person: 0, obj: 0 }
  };
  const unitOf = (id) => UNITS.find((u) => u.id === id);
  const unitKnown = (u) => Math.min((P.known[u.id] || []).length, u.words.length);

  // ---------- views ----------
  function home() {
    const total = ALL.length;
    const known = UNITS.reduce((n, u) => n + unitKnown(u), 0);
    const pct = Math.round((known / total) * 100);
    const wod = ALL[Math.floor(Date.now() / 86400000) % total];
    const last = P.last && unitOf(P.last);
    app.innerHTML = `
      <div class="hero">
        <div class="ring" style="--p:${pct}"><b>${pct}%</b></div>
        <div class="grow">
          <h2 style="margin:0">Welcome!</h2>
          <div class="hint">${known} of ${total} words learned</div>
          ${last ? `<div class="row" style="margin:8px 0 0"><button class="btn primary" data-act="unit" data-arg="${last.id}">▶ Continue: ${esc(last.title)}</button></div>` : ''}
          <div class="wod">
            <div class="grow"><div class="hint">Word of the day</div><b style="font-size:22px">${esc(wod[1])}</b> · ${esc(wod[2])} ${tag(wod)}${hiBlock(wod)}</div>
            ${spk(wod[0])}
          </div>
        </div>
      </div>
      <h3 style="margin-top:0">Pick a topic</h3>
      <div class="grid">
        ${UNITS.map((u) => {
          const k = unitKnown(u), w = Math.round((k / u.words.length) * 100);
          return `
          <button class="unit" style="--c:${COLORS[u.id] || 'var(--accent)'}" data-act="unit" data-arg="${u.id}">
            <span class="ico">${u.icon}</span>
            <span class="uname">${esc(u.title)}</span>
            <span class="stars">${starText(P.stars[u.id] || 0)}</span>
            <span class="small">${k} of ${u.words.length} words</span>
            <span class="bar"><i style="width:${w}%"></i></span>
          </button>`;
        }).join('')}
      </div>`;
  }

  function unitMenu() {
    const u = unitOf(S.unit);
    app.innerHTML = `
      <button class="back" data-act="home">← All topics</button>
      <h2>${u.icon} ${esc(u.title)}</h2>
      <p class="sub">${u.words.length} words · ${unitKnown(u)} learned · tap any row to hear it</p>
      <div class="row">
        <button class="btn primary" data-act="cards">🃏 Flashcards</button>
        <button class="btn primary" data-act="quiz">✅ Quiz</button>
        <button class="btn primary" data-act="match">🎯 Match game</button>
      </div>
      <table>
        <tr><td class="hint">Telugu</td>${P.set.hindi ? '<td class="hint">Hindi</td>' : ''}<td class="hint">English</td><td></td></tr>
        ${u.words.map((w) => `
        <tr class="tap" data-act="say" data-say="${esc(w[0])}">
          <td class="t-ta">${esc(w[1])}</td>
          ${P.set.hindi ? `<td>${hiBlock(w)}${tag(w)}</td>` : ''}
          <td>${esc(w[2])}</td><td>🔊</td></tr>
        ${EXAMPLES[w[1]] ? `<tr class="exrow"><td colspan="4">${exHTML(w)}</td></tr>` : ''}`).join('')}
      </table>`;
  }

  // flashcards
  function startCards() {
    const u = unitOf(S.unit);
    S.cards = { queue: shuffle(u.words.map((_, i) => i)), flipped: false, total: u.words.length, done: 0, streak: 0 };
    S.view = 'cards';
  }
  function cards() {
    const u = unitOf(S.unit), c = S.cards;
    if (!c.queue.length) {
      app.innerHTML = `
        <button class="back" data-act="unit" data-arg="${u.id}">← ${esc(u.title)}</button>
        <div class="done"><div class="big">🎉</div><h2>All done!</h2><p class="sub">You went through every card.</p>
        <div class="row" style="justify-content:center"><button class="btn primary" data-act="cards">Go again</button><button class="btn" data-act="quiz">Take the quiz</button><button class="btn" data-act="match">Play match</button></div></div>`;
      return;
    }
    const w = u.words[c.queue[0]];
    const pct = Math.round((c.done / c.total) * 100);
    app.innerHTML = `
      <button class="back" data-act="unit" data-arg="${u.id}">← ${esc(u.title)}</button>
      <div class="progress"><i style="width:${pct}%"></i></div>
      <div class="chips">
        <span class="hint">${c.queue.length} cards left</span>
        <span class="streak">${c.streak > 1 ? '🔥 ' + c.streak + ' in a row' : ''}</span>
        <span style="flex:1"></span>
        <button class="btn toggle" style="padding:6px 12px;font-size:15px" data-act="auto" aria-pressed="${P.set.auto}">🔈 Auto-play</button>
      </div>
      <div class="flip ${c.flipped ? 'is-flipped' : ''}" data-act="flip" role="button" tabindex="0" aria-label="Flip card">
        <div class="flip-inner">
          <div class="face front"><div class="big">${esc(w[1])}</div><div class="hint">Tap the card to see the meaning</div></div>
          <div class="face back">
            <div class="en">${esc(w[2])}</div>
            ${P.set.hindi ? `<div class="hline"><span class="big" style="font-size:38px">${esc(hiOf(w)[0])}</span><span class="hr" style="font-size:18px">${esc(hiOf(w)[2])}</span></div>` : ''}
            ${tag(w)}
            <div class="lat">${esc(w[1])}</div>
            ${exHTML(w)}
          </div>
        </div>
      </div>
      <div class="row" style="justify-content:center">${spk(w[0])}${spkSlow(w[0])}</div>
      <div class="card-actions ${c.flipped ? 'show' : ''}" id="cardActions">
        <button class="btn bad" data-act="again">↩ Again</button>
        <button class="btn good" data-act="got">Got it ✓</button>
      </div>
      <div class="swipe-hint">Swipe right = got it · swipe left = again · or press ← →</div>`;
    if (P.set.auto) setTimeout(() => { if (S.view === 'cards') say(w[0]); }, 250);
  }

  // quiz
  function startQuiz() {
    const u = unitOf(S.unit);
    const n = Math.min(8, u.words.length);
    const picks = shuffle(u.words.map((_, i) => i)).slice(0, n);
    const qs = picks.map((i) => {
      const right = u.words[i][2];
      const wrong = shuffle(u.words.filter((_, j) => j !== i).map((w) => w[2])).slice(0, 3);
      return { w: u.words[i], opts: shuffle([right, ...wrong]), right };
    });
    S.quiz = { qs, i: 0, score: 0, picked: null, hint: false, streak: 0 };
    S.view = 'quiz';
  }
  function quiz() {
    const u = unitOf(S.unit), q = S.quiz;
    if (q.i >= q.qs.length) {
      const frac = q.score / q.qs.length;
      const stars = frac >= 0.9 ? 3 : frac >= 0.6 ? 2 : 1;
      P.stars[u.id] = Math.max(P.stars[u.id] || 0, stars);
      save();
      app.innerHTML = `
        <button class="back" data-act="unit" data-arg="${u.id}">← ${esc(u.title)}</button>
        <div class="done"><div class="big stars">${starText(stars)}</div><h2>${q.score} of ${q.qs.length} right</h2>
        <div class="row" style="justify-content:center"><button class="btn primary" data-act="quiz">Try again</button><button class="btn" data-act="cards">Practice flashcards</button></div></div>`;
      return;
    }
    const cur = q.qs[q.i];
    app.innerHTML = `
      <button class="back" data-act="unit" data-arg="${u.id}">← ${esc(u.title)}</button>
      <div class="progress"><i style="width:${Math.round((q.i / q.qs.length) * 100)}%"></i></div>
      <div class="chips"><span class="hint">Question ${q.i + 1} of ${q.qs.length}</span><span class="streak">${q.streak > 1 ? '🔥 ' + q.streak : ''}</span></div>
      <div class="qcard">
        <div class="big">${esc(cur.w[1])}</div>
        <div class="hint">What does it mean?</div>
        <div class="row" style="margin:0">${spk(cur.w[0])}${P.set.hindi ? `<button class="btn" data-act="hint">💡 Hindi hint</button>` : ''}</div>
        ${q.hint && P.set.hindi ? hiBlock(cur.w) : ''}
      </div>
      <div class="opts">${cur.opts.map((o, k) => {
        let cls = 'opt';
        if (q.picked !== null) { if (o === cur.right) cls += ' right'; else if (k === q.picked) cls += ' wrong'; }
        return `<button class="${cls}" data-act="answer" data-arg="${k}" ${q.picked !== null ? 'disabled' : ''}><span class="k">${k + 1}</span>${esc(o)}</button>`;
      }).join('')}</div>
      ${q.picked !== null ? `<div class="tip">${esc(cur.w[1])} = ${esc(cur.right)}${P.set.hindi ? ` = ${esc(hiOf(cur.w)[0])} (${esc(hiOf(cur.w)[2])})` : ''}</div>${exHTML(cur.w)}<div class="row"><button class="btn primary" data-act="next">Next →</button></div>` : '<div class="swipe-hint">Press 1 to 4 to answer</div>'}`;
  }

  // match game
  function startMatch() {
    const u = unitOf(S.unit);
    const ids = shuffle(u.words.map((_, i) => i)).slice(0, Math.min(6, u.words.length));
    S.match = { ids, left: shuffle(ids), right: shuffle(ids), selL: null, done: [], moves: 0, bad: null };
    S.view = 'match';
  }
  function match() {
    const u = unitOf(S.unit), m = S.match;
    if (m.done.length === m.ids.length) {
      app.innerHTML = `
        <button class="back" data-act="unit" data-arg="${u.id}">← ${esc(u.title)}</button>
        <div class="done"><div class="big">🎉</div><h2>Matched all ${m.ids.length}!</h2><p class="sub">${m.moves} tries (best is ${m.ids.length}).</p>
        <div class="row" style="justify-content:center"><button class="btn primary" data-act="match">Play again</button><button class="btn" data-act="cards">Flashcards</button></div></div>`;
      return;
    }
    app.innerHTML = `
      <button class="back" data-act="unit" data-arg="${u.id}">← ${esc(u.title)}</button>
      <h2>🎯 Match game</h2>
      <p class="sub">Tap a Telugu word, then tap its meaning. ${m.done.length} of ${m.ids.length} matched · ${m.moves} tries</p>
      <div class="match">
        <div style="display:grid;gap:10px">${m.left.map((i) => {
          const cls = m.done.includes(i) ? 'ok' : m.selL === i ? 'pick' : (m.bad && m.bad.l === i) ? 'no' : '';
          return `<button class="tile ${cls}" data-act="mL" data-arg="${i}">${esc(u.words[i][1])}</button>`;
        }).join('')}</div>
        <div style="display:grid;gap:10px">${m.right.map((i) => {
          const cls = m.done.includes(i) ? 'ok' : (m.bad && m.bad.r === i) ? 'no' : '';
          return `<button class="tile ${cls}" data-act="mR" data-arg="${i}">${esc(u.words[i][2])}${P.set.hindi ? `<span class="hr">${esc(hiOf(u.words[i])[2])}</span>` : ''}</button>`;
        }).join('')}</div>
      </div>`;
  }

  // sentences
  const blk = (kind, label, main, sub) => `<div class="blk ${kind}"><small>${label}</small><b>${esc(main)}</b>${sub ? `<i>${esc(sub)}</i>` : ''}</div>`;
  function sentences() {
    const s = S.sent, v = VERBS[s.verb];
    if (s.obj >= v.objs.length) s.obj = 0;
    const o = v.objs[s.obj], p = PERSONS[s.person];
    const f = conjugate(v, s.tense, s.person);
    const teAudio = `${p.ta} ${o[0]} ${f.ta}`;
    const hp = hindiParts(s.verb, s.tense, s.person, s.obj);
    const en = `${p.en} ${englishVerb(v, s.tense, s.person)} ${o[2]}.`;
    app.innerHTML = `
      <h2>🧩 Build sentences</h2>
      <div class="tip">Telugu and Hindi both put the action last: <b>Who + What + Action</b>. Telugu glues "who" onto the end of the action word. Hindi adds a small helper word.</div>
      <div class="row"><button class="btn" data-act="random">🎲 Surprise me</button></div>
      <div class="label">1. When?</div>
      <div class="row">${TENSES.map((t) => `<button class="btn ${t.id === s.tense ? 'on' : ''}" data-act="set" data-key="tense" data-arg="${t.id}">${t.label}<div class="hint">${t.hint}</div></button>`).join('')}</div>
      <div class="label">2. Action</div>
      <select data-sel="verb" aria-label="Action">${VERBS.map((x, i) => `<option value="${i}" ${i === s.verb ? 'selected' : ''}>${esc(x.lat)} (${esc(HINDI[x.lat][2])}): ${esc(x.en)}</option>`).join('')}</select>
      <div class="label">3. Who?</div>
      <div class="person-grid">${PERSONS.map((x, i) => `<button class="btn ${i === s.person ? 'on' : ''}" data-act="set" data-key="person" data-arg="${i}">${esc(x.lat)}<div class="hint">${esc(HP[i].rn)} · ${esc(x.en)}</div></button>`).join('')}</div>
      <div class="label">4. What or where?</div>
      <select data-sel="obj" aria-label="Object">${v.objs.map((x, i) => `<option value="${i}" ${i === s.obj ? 'selected' : ''}>${esc(x[1])} (${esc(HV[s.verb].objs[i][2])}): ${esc(x[2])}</option>`).join('')}</select>
      <div class="sentence">
        <div class="top"><div class="lang">Telugu</div><div class="row" style="margin:0">${spk(teAudio)}${spkSlow(teAudio)}</div></div>
        <div class="blocks">
          ${blk('who', 'WHO', p.lat)}${blk('what', 'WHAT', o[1])}${blk('act', 'ACTION', f.lat)}
        </div>
        ${P.set.hindi ? `<div class="lang">Hindi</div>
        <div class="blocks">
          ${blk('who', 'WHO', hp[0].d, hp[0].r)}${blk('what', 'WHAT', hp[1].d, hp[1].r)}${blk('act', 'ACTION', hp[2].d, hp[2].r)}
        </div>` : ''}
        <div class="en">${esc(en)}</div>
      </div>
      <h3>"${esc(v.lat)}" for everyone <span class="hint">(tap a row)</span></h3>
      <table>
        <tr><td class="hint">Who</td><td class="hint">Telugu</td>${P.set.hindi ? '<td class="hint">Hindi</td>' : ''}</tr>
        ${PERSONS.map((x, i) => {
          const c = conjugate(v, s.tense, i), hs = hindiSentence(s.verb, s.tense, i, s.obj);
          return `<tr class="tap ${i === s.person ? 'sel' : ''}" data-act="set" data-key="person" data-arg="${i}">
            <td>${esc(x.lat)}<div class="hint">${esc(HP[i].rn)} · ${esc(x.en)}</div></td>
            <td class="t-ta">${esc(c.lat)}</td>
            ${P.set.hindi ? `<td>${esc(hs.d)}<span class="hr">${esc(hs.r)}</span></td>` : ''}</tr>`;
        }).join('')}
      </table>
      <p class="hint">Hindi past tense with a thing done uses "ne" and matches the thing (khaaya or khaai). Telugu does not. Hindi forms here use male forms for I, you and we.</p>`;
  }

  // Telugu <-> Hindi bridge (always shows Hindi)
  function bridge() {
    const f = S.bridgeFilter;
    const close = [];
    UNITS.forEach((u) => { if (f === 'all' || f === u.id) u.words.forEach((w) => { if (hiOf(w)[1]) close.push(w); }); });
    const exAudio = `${PERSONS[0].ta} ${VERBS[0].objs[0][0]} ${conjugate(VERBS[0], 'pres', 0).ta}`;
    const withClose = UNITS.filter((u) => u.words.some((w) => hiOf(w)[1]));
    app.innerHTML = `
      <h2>🔗 Telugu ↔ Hindi bridge</h2>
      <p class="sub">Use what you know in Hindi to learn Telugu faster.</p>

      <h3 style="margin-top:6px">1. Same word order</h3>
      <p>Both put the action last. Line them up:</p>
      <div class="blocks">${blk('who', 'WHO', 'nenu')}${blk('what', 'WHAT', 'annam')}${blk('act', 'ACTION', 'tintunnaanu')}</div>
      <div class="blocks">${blk('who', 'WHO', 'मैं', 'main')}${blk('what', 'WHAT', 'चावल', 'chaaval')}${blk('act', 'ACTION', 'खा रहा हूँ', 'khaa rahaa hoon')}</div>
      <div class="row" style="align-items:center">${spk(exAudio)}${spkSlow(exAudio)}<span class="hint">English: I am eating rice. Telugu packs "eating" and "I am" into one word.</span></div>

      <h3>2. Telugu ending ↔ Hindi helper word</h3>
      <p>The end of the Telugu action word tells you who. Hindi uses a helper word after the verb. Tap a row to build that sentence.</p>
      <table>
        <tr><td class="hint">Who</td><td class="hint">Telugu ending</td><td class="hint">Hindi helper</td></tr>
        ${PERSONS.map((x, i) => `<tr class="tap" data-act="tryperson" data-arg="${i}"><td>${esc(x.lat)}<div class="hint">${esc(HP[i].n)} (${esc(HP[i].rn)}) · ${esc(x.en)}</div></td><td class="t-ta">${esc(TE_END_SHOW[i])}</td><td class="t-ta">${esc(HI_AUX[i])}<span class="hr">${esc(HI_AUX_R[i])}</span></td></tr>`).join('')}
      </table>
      <div class="tip">He and she: Hindi changes the verb (raha / rahi). Telugu changes the ending (-aadu / -adi).</div>

      <h3>3. Words that sound alike</h3>
      <p>Many come from Sanskrit, so you may already know them.</p>
      <div class="row">
        <button class="btn ${f === 'all' ? 'on' : ''}" data-act="bfilter" data-arg="all">All</button>
        ${withClose.map((u) => `<button class="btn ${f === u.id ? 'on' : ''}" data-act="bfilter" data-arg="${u.id}">${u.icon} ${esc(u.title)}</button>`).join('')}
      </div>
      <table>
        <tr><td class="hint">Telugu</td><td class="hint">Hindi</td><td class="hint">English</td></tr>
        ${close.map((w) => `<tr class="tap" data-act="say" data-say="${esc(w[0])}"><td class="t-ta">${esc(w[1])}</td><td>${hiBlock(w)}</td><td>${esc(w[2])}</td></tr>`).join('')}
      </table>
      <div class="row"><button class="btn primary" data-act="sentences">Try the sentence builder</button></div>`;
  }

  // ---------- render + events ----------
  function render() {
    ({ home, unit: unitMenu, cards, quiz, match, sentences, bridge }[S.view] || home)();
    const nav = { home: 'home', unit: 'home', cards: 'home', quiz: 'home', match: 'home', bridge: 'bridge', sentences: 'sentences' }[S.view];
    document.querySelectorAll('nav.bottom button').forEach((b) => b.classList.toggle('on', b.dataset.nav === nav));
  }
  function go(view) { S.view = view; render(); window.scrollTo(0, 0); }

  const actions = {
    home: () => go('home'),
    unit: (a) => { if (a) { S.unit = a; P.last = a; save(); } go('unit'); },
    cards: () => { startCards(); go('cards'); },
    quiz: () => { startQuiz(); go('quiz'); },
    match: () => { startMatch(); go('match'); },
    sentences: () => go('sentences'),
    bridge: () => go('bridge'),
    bfilter: (a) => { S.bridgeFilter = a; render(); },
    toggleHindi: () => { P.set.hindi = !P.set.hindi; save(); syncHindiBtn(); render(); },
    auto: () => { P.set.auto = !P.set.auto; save(); render(); },
    flip: () => {
      const c = S.cards; if (!c) return;
      c.flipped = !c.flipped;
      const el = document.querySelector('.flip'), ca = document.getElementById('cardActions');
      if (el) el.classList.toggle('is-flipped', c.flipped);
      if (ca) ca.classList.toggle('show', c.flipped);
    },
    got: () => {
      const c = S.cards, u = unitOf(S.unit), idx = c.queue.shift();
      const k = P.known[u.id] || (P.known[u.id] = []);
      if (!k.includes(idx)) k.push(idx);
      save(); c.done++; c.streak++; c.flipped = false; render();
    },
    again: () => { const c = S.cards; c.queue.push(c.queue.shift()); c.streak = 0; c.flipped = false; render(); },
    hint: () => { S.quiz.hint = !S.quiz.hint; render(); },
    answer: (a) => {
      const q = S.quiz; if (!q || q.picked !== null) return;
      const cur = q.qs[q.i], k = Number(a);
      if (k >= cur.opts.length) return;
      q.picked = k;
      if (cur.opts[k] === cur.right) { q.score++; q.streak++; } else { q.streak = 0; }
      render();
      if (P.set.auto) say(cur.w[0]);
    },
    next: () => { S.quiz.i++; S.quiz.picked = null; S.quiz.hint = false; render(); },
    mL: (a) => {
      const m = S.match, i = Number(a), u = unitOf(S.unit);
      if (m.done.includes(i)) return;
      m.selL = i; m.bad = null; render(); say(u.words[i][0]);
    },
    mR: (a) => {
      const m = S.match, i = Number(a), u = unitOf(S.unit);
      if (m.selL === null || m.done.includes(i)) return;
      m.moves++;
      if (m.selL === i) { m.done.push(i); m.selL = null; m.bad = null; render(); say(u.words[i][0]); return; }
      m.bad = { l: m.selL, r: i }; m.selL = null; render();
      setTimeout(() => { if (S.view === 'match' && S.match === m) { m.bad = null; render(); } }, 500);
    },
    set: (a, el) => { const key = el.dataset.key; S.sent[key] = key === 'tense' ? a : Number(a); render(); },
    random: () => {
      const verb = pick(VERBS.length);
      S.sent = { verb, tense: TENSES[pick(3)].id, person: pick(PERSONS.length), obj: pick(VERBS[verb].objs.length) };
      render();
    },
    tryperson: (a) => { S.sent = { verb: 0, tense: 'pres', person: Number(a), obj: 0 }; go('sentences'); },
    say: (_, el) => {
      say(el.dataset.say, el.dataset.rate ? Number(el.dataset.rate) : 0.8);
      if (el.classList.contains('speak')) { el.classList.remove('playing'); void el.offsetWidth; el.classList.add('playing'); }
    }
  };

  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-act]');
    if (!el) return;
    const fn = actions[el.dataset.act];
    if (fn) fn(el.dataset.arg, el);
  });

  document.addEventListener('keydown', (e) => {
    if (e.target.matches('select, input, textarea')) return;
    if (S.view === 'cards' && S.cards && S.cards.queue.length) {
      const onBtn = !!e.target.closest('button');
      if ((e.key === ' ' || e.key === 'Enter') && !onBtn) { e.preventDefault(); actions.flip(); }
      else if (e.key === 'ArrowRight' && S.cards.flipped) actions.got();
      else if (e.key === 'ArrowLeft' && S.cards.flipped) actions.again();
    } else if (S.view === 'quiz' && S.quiz && S.quiz.i < S.quiz.qs.length) {
      const q = S.quiz;
      if (q.picked === null && /^[1-4]$/.test(e.key)) actions.answer(String(Number(e.key) - 1));
      else if (q.picked !== null && (e.key === 'ArrowRight' || (e.key === 'Enter' && !e.target.closest('button')))) { e.preventDefault(); actions.next(); }
    }
  });

  document.addEventListener('change', (e) => {
    const k = e.target.dataset && e.target.dataset.sel;
    if (!k) return;
    S.sent[k] = Number(e.target.value);
    if (k === 'verb') S.sent.obj = 0;
    render();
  });

  // swipe on the flashcard
  let tx = null;
  document.addEventListener('touchstart', (e) => { tx = e.target.closest('.flip') ? e.touches[0].clientX : null; }, { passive: true });
  document.addEventListener('touchend', (e) => {
    if (tx === null || S.view !== 'cards' || !S.cards || !S.cards.flipped) { tx = null; return; }
    const dx = e.changedTouches[0].clientX - tx; tx = null;
    if (dx > 70) actions.got(); else if (dx < -70) actions.again();
  }, { passive: true });

  syncHindiBtn();
  render();
})();
