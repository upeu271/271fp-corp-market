/* =========================================================
   SortLab · Lógica de la aplicación
   ========================================================= */
(() => {
  'use strict';

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const KEYS = Object.keys(ALGORITHMS);
  const fmt = (n) => n.toLocaleString('es');
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const TAGS = {
    cmp: 'Comparación', swap: 'Intercambio', write: 'Escritura',
    sorted: 'Posición final', info: 'Explicación', done: 'Terminado', start: 'Inicio'
  };

  /* ---------------------------------------------------------
     Utilidades generales
     --------------------------------------------------------- */
  function generateArray(n, type, max = 99) {
    const min = 5;
    const rnd = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
    const lin = (i) => Math.round(min + (i / Math.max(1, n - 1)) * (max - min));
    let arr;
    switch (type) {
      case 'sorted':
        arr = Array.from({ length: n }, (_, i) => lin(i));
        break;
      case 'nearly':
        arr = Array.from({ length: n }, (_, i) => lin(i));
        for (let k = 0; k < Math.max(1, Math.floor(n / 8)); k++) {
          const i = rnd(0, n - 1), j = Math.min(n - 1, i + rnd(1, 3));
          [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        break;
      case 'reversed':
        arr = Array.from({ length: n }, (_, i) => lin(n - 1 - i));
        break;
      case 'few': {
        const vals = [0.15, 0.35, 0.55, 0.75, 0.95].map(f => Math.round(f * max));
        arr = Array.from({ length: n }, () => vals[rnd(0, vals.length - 1)]);
        break;
      }
      default:
        arr = Array.from({ length: n }, () => rnd(min, max));
    }
    return arr;
  }

  function cxClass(s) {
    if (s.includes('n²')) return 'bad';
    if (s.includes('1.5')) return 'mid';
    return 'good';
  }

  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove('show'), 2200);
  }

  function copyText(text) {
    (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject())
      .then(() => toast('✅ Código copiado al portapapeles'))
      .catch(() => {
        const ta = document.createElement('textarea');
        ta.value = text; document.body.appendChild(ta); ta.select();
        document.execCommand('copy'); ta.remove();
        toast('✅ Código copiado al portapapeles');
      });
  }

  /* Resaltador de sintaxis Java */
  const JAVA_KW = new Set(['public', 'private', 'protected', 'static', 'void', 'int', 'boolean', 'for', 'while', 'if', 'else', 'return', 'break', 'new', 'true', 'false', 'class', 'import', 'final', 'String', 'null']);
  function highlightJava(line) {
    const re = /(\/\/.*$)|("(?:[^"\\]|\\.)*")|(\b[A-Za-z_]\w*\b)|(\b\d+\b)/g;
    let out = '', last = 0, m;
    while ((m = re.exec(line))) {
      out += esc(line.slice(last, m.index));
      if (m[1]) out += `<span class="co">${esc(m[1])}</span>`;
      else if (m[2]) out += `<span class="st">${esc(m[2])}</span>`;
      else if (m[3]) {
        const w = m[3];
        const after = line.slice(re.lastIndex);
        if (JAVA_KW.has(w)) out += `<span class="k">${w}</span>`;
        else if (/^[A-Z]/.test(w)) out += `<span class="ty">${w}</span>`;
        else if (/^\s*\(/.test(after)) out += `<span class="fn">${w}</span>`;
        else out += w;
      } else if (m[4]) out += `<span class="nu">${m[4]}</span>`;
      last = re.lastIndex;
    }
    return out + esc(line.slice(last));
  }
  function renderCodeBlock(el, code) {
    el.innerHTML = code.split('\n').map((l, i) =>
      `<div class="cl" data-line="${i + 1}"><span class="ln">${i + 1}</span><span class="src">${highlightJava(l) || ' '}</span></div>`
    ).join('');
  }

  /* Sonido */
  let audioCtx = null;
  function beep(value, max, type) {
    try {
      audioCtx ||= new (window.AudioContext || window.webkitAudioContext)();
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = type === 'swap' ? 'triangle' : 'sine';
      o.frequency.value = 180 + (value / max) * 900;
      const t = audioCtx.currentTime;
      g.gain.setValueAtTime(0.05, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
      o.connect(g).connect(audioCtx.destination);
      o.start(t); o.stop(t + 0.1);
    } catch (e) { /* audio no disponible */ }
  }

  /* ---------------------------------------------------------
     Runner: ejecuta un algoritmo paso a paso
     --------------------------------------------------------- */
  class Runner {
    constructor(key, arr) {
      this.key = key;
      this.arr = arr.slice();
      this.gen = ALGORITHMS[key].run(this.arr);
      this.stats = { cmp: 0, swap: 0, write: 0, steps: 0 };
      this.sorted = new Set();
      this.last = null;
      this.done = false;
    }
    get ops() { return this.stats.cmp + this.stats.swap + this.stats.write; }
    step(skipInfo = false) {
      while (true) {
        const r = this.gen.next();
        if (r.done) {
          this.done = true;
          for (let i = 0; i < this.arr.length; i++) this.sorted.add(i);
          this.last = { t: 'done', line: 'end', msg: '¡Arreglo completamente ordenado! 🎉' };
          return this.last;
        }
        const s = r.value;
        this.stats.steps++;
        if (s.t === 'cmp') this.stats.cmp++;
        else if (s.t === 'swap') this.stats.swap++;
        else if (s.t === 'write') this.stats.write++;
        else if (s.t === 'sorted') s.a.forEach(i => this.sorted.add(i));
        this.last = s;
        if (!skipInfo || s.t === 'cmp' || s.t === 'swap' || s.t === 'write') return s;
      }
    }
    snapshot() {
      return { arr: this.arr.slice(), sorted: new Set(this.sorted), stats: { ...this.stats }, last: this.last, done: this.done };
    }
  }

  /* Renderizado de barras (compartido) */
  function renderBars(el, snap, maxVal, showValues) {
    const { arr, sorted, last } = snap;
    const n = arr.length;
    if (el.children.length !== n) {
      el.innerHTML = '';
      const frag = document.createDocumentFragment();
      for (let i = 0; i < n; i++) {
        const b = document.createElement('div');
        b.className = 'bar';
        b.style.setProperty('--i', i);
        b.appendChild(document.createElement('span'));
        frag.appendChild(b);
      }
      el.appendChild(frag);
      el.style.setProperty('--gap', n > 80 ? '1px' : n > 40 ? '2px' : n > 20 ? '4px' : '6px');
    }
    el.classList.toggle('with-values', showValues);
    const act = new Set((last && last.a) || []);
    const t = last && last.t;
    const rng = last && last.range;
    for (let i = 0; i < n; i++) {
      const b = el.children[i];
      const h = Math.max(2, (arr[i] / maxVal) * 100) + '%';
      if (b.style.height !== h) b.style.height = h;
      let cls = 'bar';
      if (sorted.has(i)) cls += ' sorted';
      if (rng && (i < rng[0] || i >= rng[1])) cls += ' dim';
      if (last && last.p === i) cls += ' pivot';
      if (act.has(i)) cls += t === 'cmp' ? ' compare' : t === 'swap' ? ' swap' : t === 'write' ? ' write' : t === 'sorted' ? ' just-sorted' : ' focus';
      if (b.className !== cls) b.className = cls;
      if (showValues && b.firstChild.textContent !== String(arr[i])) b.firstChild.textContent = arr[i];
    }
  }

  /* =========================================================
     NAVEGACIÓN POR PESTAÑAS
     ========================================================= */
  function moveIndicator() {
    const active = $('.tab.active');
    const ind = $('#tab-indicator');
    ind.style.left = active.offsetLeft + 'px';
    ind.style.width = active.offsetWidth + 'px';
  }
  function showView(name) {
    $$('.tab').forEach(t => t.classList.toggle('active', t.dataset.view === name));
    $$('.view').forEach(v => v.classList.toggle('active', v.id === 'view-' + name));
    moveIndicator();
    if (name !== 'sim') simPause();
    if (name !== 'race') racePause();
    if (name === 'analysis' && analysis.results) requestAnimationFrame(drawChart);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  $$('.tab').forEach(t => t.addEventListener('click', () => showView(t.dataset.view)));
  window.addEventListener('resize', () => { moveIndicator(); if (analysis.results) drawChart(); });

  /* =========================================================
     SIMULADOR
     ========================================================= */
  const SPEEDS = [
    { d: 1500, b: 1, l: 'Muy lenta' }, { d: 1000, b: 1, l: 'Lenta' }, { d: 650, b: 1, l: 'Pausada' },
    { d: 400, b: 1, l: 'Normal' }, { d: 240, b: 1, l: 'Ágil' }, { d: 130, b: 1, l: 'Rápida' },
    { d: 60, b: 1, l: 'Muy rápida' }, { d: 25, b: 1, l: 'Veloz' }, { d: 12, b: 2, l: 'Turbo' }, { d: 5, b: 6, l: 'Máxima' }
  ];

  const sim = {
    algo: 'bubble', size: 16, speed: 4, dataType: 'random',
    base: [], runner: null, history: [], pos: 0,
    playing: false, timer: null, sound: false, maxVal: 99
  };

  function simBuildAlgoList() {
    $('#algo-list').innerHTML = KEYS.map(k => {
      const a = ALGORITHMS[k];
      return `<button class="algo-chip" id="algo-${k}" data-algo="${k}" style="--c:${a.color}"><span class="em">${a.icon}</span>${a.name}</button>`;
    }).join('');
    $$('#algo-list .algo-chip').forEach(b => b.addEventListener('click', () => simSelectAlgo(b.dataset.algo)));
  }

  function simSelectAlgo(key) {
    sim.algo = key;
    const a = ALGORITHMS[key];
    $$('#algo-list .algo-chip').forEach(b => b.classList.toggle('active', b.dataset.algo === key));
    $('#algo-title').textContent = a.name;
    $('#algo-sub').textContent = a.en;
    $('#algo-icon').textContent = a.icon;
    $('#algo-icon').style.setProperty('--ac', a.color);
    $('#algo-badges').innerHTML = `
      <span class="badge ${cxClass(a.best)}"><small>Mejor</small>${a.best}</span>
      <span class="badge ${cxClass(a.avg)}"><small>Prom.</small>${a.avg}</span>
      <span class="badge ${cxClass(a.worst)}"><small>Peor</small>${a.worst}</span>
      <span class="badge neutral"><small>Memoria</small>${a.space}</span>
      <span class="badge ${a.stable ? 'good' : 'bad'}">${a.stable ? 'Estable' : 'No estable'}</span>`;
    $('#code-file').textContent = a.file;
    renderCodeBlock($('#code'), a.cleanCode);
    simRenderInfo(a);
    simReset();
  }

  function simRenderInfo(a) {
    $('#info-panel').innerHTML = `
      <div>
        <h3>${a.icon} ¿Cómo funciona ${a.name}?</h3>
        <p>${a.desc}</p>
        <ol class="how">${a.how.map(h => `<li>${h}</li>`).join('')}</ol>
      </div>
      <div>
        <h3>📊 Complejidad</h3>
        <table class="cx-table">
          <tr><td>Mejor caso</td><td><span class="badge ${cxClass(a.best)}">${a.best}</span></td></tr>
          <tr><td>Caso promedio</td><td><span class="badge ${cxClass(a.avg)}">${a.avg}</span></td></tr>
          <tr><td>Peor caso</td><td><span class="badge ${cxClass(a.worst)}">${a.worst}</span></td></tr>
          <tr><td>Memoria extra</td><td><span class="badge neutral">${a.space}</span></td></tr>
          <tr><td>¿Estable?</td><td class="${a.stable ? 'yes' : 'no'}">${a.stable ? 'Sí' : 'No'}</td></tr>
          <tr><td>¿In-place?</td><td class="${a.inPlace ? 'yes' : 'no'}">${a.inPlace ? 'Sí' : 'No'}</td></tr>
        </table>
      </div>
      <div class="pc">
        <div class="pro"><h4>Ventajas</h4><ul>${a.pros.map(p => `<li>${p}</li>`).join('')}</ul></div>
        <div class="con"><h4>Desventajas</h4><ul>${a.cons.map(p => `<li>${p}</li>`).join('')}</ul></div>
        <div class="use">💡 <b>¿Cuándo usarlo?</b> ${a.use}</div>
      </div>`;
  }

  function simNewArray() {
    sim.base = generateArray(sim.size, sim.dataType);
    sim.maxVal = Math.max(...sim.base, 1);
    simReset();
  }

  function simReset() {
    simPause();
    sim.runner = new Runner(sim.algo, sim.base);
    sim.history = [sim.runner.snapshot()];
    sim.pos = 0;
    $('#viz-panel').classList.remove('done');
    simRenderIndices();
    simRender();
  }

  function simRenderIndices() {
    const n = sim.base.length;
    const el = $('#indices');
    el.style.setProperty('--gap', n > 80 ? '1px' : n > 40 ? '2px' : n > 20 ? '4px' : '6px');
    el.innerHTML = n <= 40 ? sim.base.map((_, i) => `<span>${i}</span>`).join('') : '';
  }

  function simForward() {
    if (sim.pos < sim.history.length - 1) {
      sim.pos++;
    } else if (!sim.runner.done) {
      sim.runner.step(false);
      sim.history.push(sim.runner.snapshot());
      sim.pos++;
    } else return false;
    simRender(true);
    return true;
  }

  function simBack() {
    simPause();
    if (sim.pos > 0) { sim.pos--; simRender(); }
  }

  function simPlay() {
    const snap = sim.history[sim.pos];
    if (snap.done && sim.pos === sim.history.length - 1) simReset();
    sim.playing = true;
    $('#btn-play').classList.add('playing');
    simLoop();
  }
  function simPause() {
    sim.playing = false;
    clearTimeout(sim.timer);
    $('#btn-play').classList.remove('playing');
    simStatus();
  }
  function simLoop() {
    if (!sim.playing) return;
    const sp = SPEEDS[sim.speed - 1];
    for (let k = 0; k < sp.b; k++) {
      if (!simForward()) { simPause(); return; }
    }
    if (sim.history[sim.pos].done) { simPause(); return; }
    sim.timer = setTimeout(simLoop, sp.d);
  }

  function simStatus() {
    const snap = sim.history[sim.pos];
    const pill = $('#status-pill');
    if (!snap) return;
    if (snap.done) { pill.textContent = '✔ Ordenado'; pill.className = 'pill ok'; }
    else if (sim.playing) { pill.textContent = 'Ejecutando…'; pill.className = 'pill run'; }
    else if (sim.pos === 0) { pill.textContent = 'Listo'; pill.className = 'pill'; }
    else { pill.textContent = 'En pausa'; pill.className = 'pill'; }
  }

  let prevStats = { cmp: 0, swap: 0, write: 0, steps: 0 };
  function simRender(forward = false) {
    const snap = sim.history[sim.pos];
    const a = ALGORITHMS[sim.algo];
    const n = snap.arr.length;
    renderBars($('#bars'), snap, sim.maxVal, n <= 40);

    // Línea de código activa
    $$('#code .cl.active').forEach(el => el.className = 'cl');
    const last = snap.last;
    if (last && last.line && a.lineMap[last.line]) {
      const lines = a.lineMap[last.line];
      let firstEl = null;
      lines.forEach(ln => {
        const el = $(`#code .cl[data-line="${ln}"]`);
        if (el) { el.className = `cl active t-${last.t}`; firstEl ||= el; }
      });
      if (firstEl) {
        const box = $('#code');
        const top = firstEl.offsetTop, bottom = top + firstEl.offsetHeight * lines.length;
        if (top < box.scrollTop + 20 || bottom > box.scrollTop + box.clientHeight - 20) {
          box.scrollTo({ top: top - box.clientHeight / 3, behavior: sim.speed > 7 ? 'auto' : 'smooth' });
        }
      }
    }

    // Explicación
    const msgEl = $('#explain-msg');
    if (!last) {
      msgEl.innerHTML = `<span class="tag start">${TAGS.start}</span><span class="txt">Arreglo de <b>${n}</b> elementos listo. Presiona <b>▶</b> para reproducir o <b>→</b> para avanzar paso a paso.</span>`;
    } else {
      msgEl.innerHTML = `<span class="tag ${last.t}">${TAGS[last.t] || ''}</span><span class="txt">${esc(last.msg)}</span>`;
    }

    // Bitácora (últimos pasos)
    const from = Math.max(1, sim.pos - 5);
    let log = '';
    for (let i = from; i < sim.pos; i++) {
      const s = sim.history[i].last;
      if (s) log += `<li><span class="n">#${i}</span>${esc(s.msg)}</li>`;
    }
    $('#log').innerHTML = log;

    // Estadísticas
    const st = snap.stats;
    [['cmp', '#stat-cmp'], ['swap', '#stat-swap'], ['write', '#stat-write'], ['steps', '#stat-steps']].forEach(([k, id]) => {
      const el = $(id);
      el.textContent = fmt(st[k]);
      if (forward && st[k] !== prevStats[k] && sim.speed < 8) {
        el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump');
      }
    });
    prevStats = st;
    $('#step-count').textContent = `Paso ${fmt(sim.pos)}`;

    // Sonido
    if (forward && sim.sound && last && last.a && last.a.length && (last.t === 'cmp' || last.t === 'swap' || last.t === 'write')) {
      beep(snap.arr[last.a[0]], sim.maxVal, last.t);
    }

    // Final
    const vp = $('#viz-panel');
    if (snap.done && !vp.classList.contains('done')) {
      vp.classList.add('done');
      if (forward) {
        const bars = $('#bars');
        bars.classList.add('celebrate');
        setTimeout(() => bars.classList.remove('celebrate'), 1200 + n * 18);
      }
    } else if (!snap.done) vp.classList.remove('done');
    simStatus();
  }

  function simBindEvents() {
    $('#size').addEventListener('input', e => { sim.size = +e.target.value; $('#size-val').textContent = sim.size; simNewArray(); });
    $('#speed').addEventListener('input', e => { sim.speed = +e.target.value; $('#speed-val').textContent = SPEEDS[sim.speed - 1].l; });
    $$('#data-type button').forEach(b => b.addEventListener('click', () => {
      $$('#data-type button').forEach(x => x.classList.toggle('active', x === b));
      sim.dataType = b.dataset.type;
      simNewArray();
    }));
    $('#btn-new').addEventListener('click', simNewArray);
    $('#btn-play').addEventListener('click', () => sim.playing ? simPause() : simPlay());
    $('#btn-fwd').addEventListener('click', () => { simPause(); simForward(); });
    $('#btn-back').addEventListener('click', simBack);
    $('#btn-reset').addEventListener('click', simReset);
    $('#btn-sound').addEventListener('click', e => {
      sim.sound = !sim.sound;
      e.currentTarget.textContent = sim.sound ? '🔊' : '🔇';
      toast(sim.sound ? '🔊 Sonido activado' : '🔇 Sonido desactivado');
    });
    $('#btn-copy').addEventListener('click', () => copyText(ALGORITHMS[sim.algo].cleanCode));

    const applyCustom = () => {
      const hint = $('#custom-hint');
      const vals = $('#custom-input').value.split(/[\s,;]+/).filter(Boolean).map(Number);
      if (vals.length < 2 || vals.length > 100 || vals.some(v => !Number.isInteger(v) || v < 1 || v > 999)) {
        hint.textContent = '⚠ Ingresa entre 2 y 100 enteros de 1 a 999';
        hint.classList.add('error');
        return;
      }
      hint.textContent = `✓ Arreglo de ${vals.length} elementos cargado`;
      hint.classList.remove('error');
      sim.base = vals;
      sim.size = vals.length;
      sim.maxVal = Math.max(...vals);
      $('#size').value = Math.max(5, vals.length);
      $('#size-val').textContent = vals.length;
      simReset();
    };
    $('#custom-apply').addEventListener('click', applyCustom);
    $('#custom-input').addEventListener('keydown', e => { if (e.key === 'Enter') applyCustom(); });

    document.addEventListener('keydown', e => {
      if (!$('#view-sim').classList.contains('active')) return;
      if (['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
      if (e.code === 'Space') { e.preventDefault(); sim.playing ? simPause() : simPlay(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); simPause(); simForward(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); simBack(); }
      else if (e.key.toLowerCase() === 'r') simReset();
    });
  }

  /* =========================================================
     CARRERA
     ========================================================= */
  const RACE_SPEEDS = { 1: 1, 2: 3, 3: 8, 4: 20, 5: 60 };
  const race = {
    size: 50, data: 'random', speed: 3, selected: new Set(KEYS),
    base: [], maxVal: 99, runners: [], raf: null, running: false, finished: []
  };

  function raceBuildChips() {
    $('#race-algos').innerHTML = KEYS.map(k => {
      const a = ALGORITHMS[k];
      return `<button class="algo-chip active" id="race-chip-${k}" data-algo="${k}" style="--c:${a.color}"><span class="em">${a.icon}</span>${a.name}</button>`;
    }).join('');
    $$('#race-algos .algo-chip').forEach(b => b.addEventListener('click', () => {
      const k = b.dataset.algo;
      if (race.selected.has(k)) {
        if (race.selected.size <= 2) { toast('Selecciona al menos 2 algoritmos para comparar'); return; }
        race.selected.delete(k);
      } else race.selected.add(k);
      b.classList.toggle('active', race.selected.has(k));
      raceReset();
    }));
  }

  function raceNewArray() {
    race.base = generateArray(race.size, race.data);
    race.maxVal = Math.max(...race.base, 1);
    raceReset();
  }

  function raceReset() {
    racePause();
    race.finished = [];
    race.runners = KEYS.filter(k => race.selected.has(k)).map(k => new Runner(k, race.base));
    $('#race-grid').innerHTML = race.runners.map(r => {
      const a = ALGORITHMS[r.key];
      return `<div class="race-card" id="rc-${r.key}" style="--c:${a.color}">
        <div class="rc-head">
          <span class="rc-name">${a.icon} ${a.name} <small>${a.avg}</small></span>
          <span class="rc-badge" id="rc-badge-${r.key}">En espera</span>
        </div>
        <div class="bars-wrap"><div class="bars mini" id="rc-bars-${r.key}"></div></div>
        <div class="rc-stats">
          <div><span>Comparac.</span><b id="rc-cmp-${r.key}">0</b></div>
          <div><span>Intercamb.</span><b id="rc-swap-${r.key}">0</b></div>
          <div><span>Escrituras</span><b id="rc-write-${r.key}">0</b></div>
          <div class="tot"><span>Total ops</span><b id="rc-ops-${r.key}">0</b></div>
        </div>
      </div>`;
    }).join('');
    race.runners.forEach(raceRenderRunner);
    $('#race-results').classList.add('hidden');
    $('#race-start').textContent = '▶ Iniciar carrera';
  }

  function raceRenderRunner(r) {
    renderBars($(`#rc-bars-${r.key}`), r, race.maxVal, false);
    $(`#rc-cmp-${r.key}`).textContent = fmt(r.stats.cmp);
    $(`#rc-swap-${r.key}`).textContent = fmt(r.stats.swap);
    $(`#rc-write-${r.key}`).textContent = fmt(r.stats.write);
    $(`#rc-ops-${r.key}`).textContent = fmt(r.ops);
  }

  function raceStart() {
    if (race.running) { racePause(); return; }
    if (race.runners.every(r => r.done)) raceReset();
    race.running = true;
    $('#race-start').textContent = '⏸ Pausar';
    race.runners.forEach(r => { if (!r.done) $(`#rc-badge-${r.key}`).textContent = 'Ordenando…'; });
    race.raf = requestAnimationFrame(raceTick);
  }

  function racePause() {
    race.running = false;
    cancelAnimationFrame(race.raf);
    if (race.runners.some(r => !r.done) && race.runners.some(r => r.ops > 0)) $('#race-start').textContent = '▶ Continuar';
  }

  function raceTick() {
    if (!race.running) return;
    const batch = RACE_SPEEDS[race.speed];
    const justFinished = [];
    race.runners.forEach(r => {
      if (r.done) return;
      for (let k = 0; k < batch && !r.done; k++) r.step(true);
      if (r.done) justFinished.push(r);
      raceRenderRunner(r);
    });
    justFinished.sort((a, b) => a.ops - b.ops).forEach(r => {
      race.finished.push(r.key);
      const place = race.finished.length;
      const medal = ['🥇', '🥈', '🥉'][place - 1] || `#${place}`;
      const badge = $(`#rc-badge-${r.key}`);
      badge.textContent = `${medal} ${place}° lugar`;
      badge.classList.add('place');
      const card = $(`#rc-${r.key}`);
      card.classList.add('finished');
      if (place === 1) card.classList.add('winner');
    });
    if (race.runners.every(r => r.done)) {
      race.running = false;
      $('#race-start').textContent = '🔁 Repetir carrera';
      raceShowResults();
      return;
    }
    race.raf = requestAnimationFrame(raceTick);
  }

  function raceShowResults() {
    const sorted = [...race.runners].sort((a, b) => a.ops - b.ops);
    const max = sorted[sorted.length - 1].ops || 1;
    const dataName = $('#race-data').selectedOptions[0].textContent.toLowerCase();
    const best = sorted[0], worst = sorted[sorted.length - 1];
    const ratio = best.ops ? (worst.ops / best.ops).toFixed(1) : '∞';
    const el = $('#race-results');
    el.innerHTML = `
      <h3>🏆 Resultados de la carrera</h3>
      <div class="results-list">
        ${sorted.map((r, i) => {
          const a = ALGORITHMS[r.key];
          return `<div class="res-row" style="--c:${a.color}">
            <div class="res-pos">${['🥇', '🥈', '🥉'][i] || (i + 1) + '°'}</div>
            <div class="res-name">${a.icon} ${a.name}<small>${a.en}</small></div>
            <div class="res-track"><div class="res-fill" data-w="${Math.max(2, r.ops / max * 100)}"></div></div>
            <div class="res-ops">${fmt(r.ops)}<small>${fmt(r.stats.cmp)} comp · ${fmt(r.stats.swap + r.stats.write)} mov</small></div>
          </div>`;
        }).join('')}
      </div>
      <div class="insight">💡 Con <b>n = ${race.size}</b> y datos <b>${dataName}</b>, el más eficiente fue
        <b style="color:${ALGORITHMS[best.key].color}">${ALGORITHMS[best.key].name}</b> con <b>${fmt(best.ops)}</b> operaciones,
        mientras que <b style="color:${ALGORITHMS[worst.key].color}">${ALGORITHMS[worst.key].name}</b> necesitó <b>${fmt(worst.ops)}</b>
        (<b>${ratio}×</b> más trabajo). ${raceTip()}</div>`;
    el.classList.remove('hidden');
    requestAnimationFrame(() => requestAnimationFrame(() => {
      $$('.res-fill', el).forEach(f => f.style.width = f.dataset.w + '%');
    }));
    setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 300);
  }

  function raceTip() {
    switch (race.data) {
      case 'sorted': return 'Observa: Burbuja e Inserción son O(n) con datos ya ordenados, ¡mientras Quick Sort (pivote = último) cae en su peor caso O(n²)!';
      case 'nearly': return 'Con datos casi ordenados, Inserción brilla: por eso Java lo usa dentro de TimSort.';
      case 'reversed': return 'Datos invertidos son el peor caso de Burbuja e Inserción, y también muy malo para Quick Sort con pivote fijo.';
      case 'few': return 'Con muchos valores repetidos, compara cómo se comportan los algoritmos estables vs. no estables.';
      default: return 'Prueba con más elementos: la diferencia entre O(n²) y O(n log n) crece muy rápido.';
    }
  }

  function raceBindEvents() {
    $('#race-size').addEventListener('input', e => { race.size = +e.target.value; $('#race-size-val').textContent = race.size; raceNewArray(); });
    $('#race-data').addEventListener('change', e => { race.data = e.target.value; raceNewArray(); });
    $('#race-speed').addEventListener('change', e => { race.speed = +e.target.value; });
    $('#race-new').addEventListener('click', raceNewArray);
    $('#race-start').addEventListener('click', raceStart);
  }

  /* =========================================================
     ANÁLISIS EMPÍRICO
     ========================================================= */
  const SIZES = [10, 50, 100, 250, 500, 1000];
  const analysis = { results: null, hidden: new Set(), running: false };

  function countOps(key, arr) {
    const a = arr.slice();
    let cmp = 0, swap = 0, write = 0;
    for (const s of ALGORITHMS[key].run(a)) {
      if (s.t === 'cmp') cmp++; else if (s.t === 'swap') swap++; else if (s.t === 'write') write++;
    }
    return { cmp, swap, write };
  }

  function metricVal(r) {
    const m = $('#an-metric').value;
    return m === 'cmp' ? r.cmp : m === 'mov' ? r.swap + r.write : r.cmp + r.swap + r.write;
  }

  function runAnalysis() {
    if (analysis.running) return;
    analysis.running = true;
    const type = $('#an-data').value;
    const res = {}; KEYS.forEach(k => res[k] = []);
    const tasks = [];
    SIZES.forEach((n, si) => {
      const arr = generateArray(n, type, 1000);
      KEYS.forEach(k => tasks.push({ k, si, arr }));
    });
    const prog = $('#an-progress');
    prog.classList.remove('hidden');
    $('#an-run').disabled = true;
    let i = 0;
    const next = () => {
      if (i >= tasks.length) {
        analysis.results = res;
        analysis.running = false;
        $('#an-run').disabled = false;
        $('#an-label').textContent = '✔ Análisis completado';
        setTimeout(() => prog.classList.add('hidden'), 1200);
        $('#chart-empty').classList.add('hidden');
        drawChart(); renderAnalysisTable(); renderChartLegend();
        return;
      }
      const t = tasks[i++];
      res[t.k][t.si] = countOps(t.k, t.arr);
      $('#an-bar').style.width = (i / tasks.length * 100) + '%';
      $('#an-label').textContent = `${ALGORITHMS[t.k].name} · n = ${SIZES[t.si]}  (${i}/${tasks.length})`;
      setTimeout(next, 0);
    };
    next();
  }

  function renderChartLegend() {
    $('#chart-legend').innerHTML = KEYS.map(k => {
      const a = ALGORITHMS[k];
      return `<button data-k="${k}" class="${analysis.hidden.has(k) ? 'off' : ''}"><i style="background:${a.color}"></i>${a.name}</button>`;
    }).join('');
    $$('#chart-legend button').forEach(b => b.addEventListener('click', () => {
      const k = b.dataset.k;
      analysis.hidden.has(k) ? analysis.hidden.delete(k) : analysis.hidden.add(k);
      b.classList.toggle('off');
      drawChart();
    }));
  }

  function shortNum(v) {
    if (v >= 1e6) return (v / 1e6).toFixed(v >= 1e7 ? 0 : 1) + 'M';
    if (v >= 1e3) return (v / 1e3).toFixed(v >= 1e4 ? 0 : 1) + 'k';
    return String(Math.round(v));
  }

  function drawChart() {
    const res = analysis.results;
    if (!res) return;
    const canvas = $('#chart');
    const box = canvas.parentElement;
    const W = box.clientWidth, H = box.clientHeight;
    if (!W) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = W * dpr; canvas.height = H * dpr;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    const pad = { l: 64, r: 24, t: 16, b: 44 };
    const cw = W - pad.l - pad.r, ch = H - pad.t - pad.b;
    const log = $('#an-log').checked;
    const visible = KEYS.filter(k => !analysis.hidden.has(k));
    let maxV = 1;
    visible.forEach(k => res[k].forEach(r => maxV = Math.max(maxV, metricVal(r))));
    const maxN = SIZES[SIZES.length - 1];
    const logMax = Math.ceil(Math.log10(maxV));
    const X = n => pad.l + (n / maxN) * cw;
    const Y = v => log
      ? pad.t + ch - (Math.log10(Math.max(1, v)) / logMax) * ch
      : pad.t + ch - (v / maxV) * ch;

    // Rejilla y ejes
    ctx.font = '11px JetBrains Mono, monospace';
    ctx.textBaseline = 'middle';
    ctx.strokeStyle = 'rgba(255,255,255,.06)';
    ctx.fillStyle = '#7b80a0';
    ctx.lineWidth = 1;
    const ticks = log ? Array.from({ length: logMax + 1 }, (_, i) => 10 ** i) : Array.from({ length: 6 }, (_, i) => maxV * i / 5);
    ctx.textAlign = 'right';
    ticks.forEach(v => {
      const y = Y(v);
      ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(W - pad.r, y); ctx.stroke();
      ctx.fillText(shortNum(v), pad.l - 10, y);
    });
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    SIZES.forEach(n => {
      const x = X(n);
      ctx.beginPath(); ctx.moveTo(x, pad.t); ctx.lineTo(x, pad.t + ch); ctx.stroke();
      ctx.fillText(n, x, pad.t + ch + 8);
    });
    ctx.fillStyle = '#9095b2';
    ctx.font = '12px Outfit, sans-serif';
    ctx.fillText('Tamaño del arreglo (n)', pad.l + cw / 2, H - 16);

    // Líneas
    visible.forEach(k => {
      const color = ALGORITHMS[k].color;
      const pts = res[k].map((r, i) => [X(SIZES[i]), Y(metricVal(r))]);
      const grad = ctx.createLinearGradient(0, pad.t, 0, pad.t + ch);
      grad.addColorStop(0, color + '30'); grad.addColorStop(1, color + '00');
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pad.t + ch);
      pts.forEach(p => ctx.lineTo(p[0], p[1]));
      ctx.lineTo(pts[pts.length - 1][0], pad.t + ch);
      ctx.fillStyle = grad; ctx.fill();

      ctx.beginPath();
      pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
      ctx.strokeStyle = color; ctx.lineWidth = 2.5;
      ctx.shadowColor = color; ctx.shadowBlur = 10;
      ctx.stroke();
      ctx.shadowBlur = 0;
      pts.forEach(p => {
        ctx.beginPath(); ctx.arc(p[0], p[1], 4, 0, Math.PI * 2);
        ctx.fillStyle = '#0b1020'; ctx.fill();
        ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.stroke();
      });
    });
  }

  function renderAnalysisTable() {
    const res = analysis.results;
    const mins = SIZES.map((_, i) => Math.min(...KEYS.map(k => metricVal(res[k][i]))));
    $('#an-table').innerHTML = `
      <thead><tr><th>Algoritmo</th><th>Complejidad prom.</th>${SIZES.map(n => `<th class="num">n = ${n}</th>`).join('')}</tr></thead>
      <tbody>${KEYS.map(k => {
        const a = ALGORITHMS[k];
        return `<tr><td><span class="nm"><i class="dot" style="background:${a.color}"></i>${a.name}</span></td>
          <td><span class="badge ${cxClass(a.avg)}">${a.avg}</span></td>
          ${res[k].map((r, i) => { const v = metricVal(r); return `<td class="num ${v === mins[i] ? 'best-cell' : ''}">${fmt(v)}</td>`; }).join('')}</tr>`;
      }).join('')}</tbody>`;
  }

  function analysisBindEvents() {
    $('#an-run').addEventListener('click', runAnalysis);
    ['#an-log', '#an-metric'].forEach(id => $(id).addEventListener('change', () => {
      if (analysis.results) { drawChart(); renderAnalysisTable(); }
    }));
    $('#an-data').addEventListener('change', () => { if (analysis.results) runAnalysis(); });
  }

  /* =========================================================
     TEORÍA
     ========================================================= */
  const JAVA_API = `import java.util.*;

int[] numeros = {29, 10, 14, 37, 13};
Arrays.sort(numeros);   // Dual-Pivot Quicksort
System.out.println(Arrays.toString(numeros));

Integer[] datos = {5, 2, 9, 1};
Arrays.sort(datos, Collections.reverseOrder()); // TimSort

List<String> nombres = new ArrayList<>(List.of("Luis", "Ana", "Bea"));
Collections.sort(nombres);                       // TimSort (estable)
nombres.sort(Comparator.comparing(String::length));`;

  const JAVA_TEMPLATE = `import java.util.Arrays;

public class Ordenamiento {

    // Pega aquí el método copiado desde SortLab
    // public static void bubbleSort(int[] arr) { ... }

    public static void main(String[] args) {
        int[] arr = {29, 10, 14, 37, 13, 5, 88, 41};
        System.out.println("Antes:   " + Arrays.toString(arr));

        long inicio = System.nanoTime();
        bubbleSort(arr);
        long fin = System.nanoTime();

        System.out.println("Después: " + Arrays.toString(arr));
        System.out.println("Tiempo:  " + (fin - inicio) + " ns");
    }
}`;

  function buildTheory() {
    $('#complexity-table').innerHTML = `
      <thead><tr><th>Algoritmo</th><th>Mejor</th><th>Promedio</th><th>Peor</th><th>Memoria</th><th>Estable</th><th>In-place</th><th>Tipo</th></tr></thead>
      <tbody>${KEYS.map(k => {
        const a = ALGORITHMS[k];
        return `<tr>
          <td><span class="nm"><i class="dot" style="background:${a.color}"></i>${a.icon} ${a.name} <small style="color:var(--muted);font-weight:400">(${a.en})</small></span></td>
          <td><span class="badge ${cxClass(a.best)}">${a.best}</span></td>
          <td><span class="badge ${cxClass(a.avg)}">${a.avg}</span></td>
          <td><span class="badge ${cxClass(a.worst)}">${a.worst}</span></td>
          <td><span class="badge neutral">${a.space}</span></td>
          <td class="${a.stable ? 'yes' : 'no'}">${a.stable ? '✓ Sí' : '✗ No'}</td>
          <td class="${a.inPlace ? 'yes' : 'no'}">${a.inPlace ? '✓ Sí' : '✗ No'}</td>
          <td>${a.category}</td></tr>`;
      }).join('')}</tbody>`;

    $('#algo-cards').innerHTML = KEYS.map(k => {
      const a = ALGORITHMS[k];
      return `<article class="algo-card" style="--c:${a.color}">
        <div class="ac-top"><span class="em">${a.icon}</span><span class="ac-cat">${a.category}</span></div>
        <h3>${a.name}<small>${a.en}</small></h3>
        <p>${a.desc}</p>
        <div class="badges"><span class="badge ${cxClass(a.avg)}">${a.avg}</span><span class="badge neutral">${a.space}</span><span class="badge ${a.stable ? 'good' : 'bad'}">${a.stable ? 'Estable' : 'No estable'}</span></div>
        <button class="btn small" id="sim-from-${k}" data-algo="${k}">🔬 Simular paso a paso →</button>
      </article>`;
    }).join('');
    $$('#algo-cards .btn').forEach(b => b.addEventListener('click', () => {
      simSelectAlgo(b.dataset.algo);
      showView('sim');
    }));

    renderCodeBlock($('#java-api-code'), JAVA_API);
    renderCodeBlock($('#java-template-code'), JAVA_TEMPLATE);
    $('#btn-copy-template').addEventListener('click', () => copyText(JAVA_TEMPLATE));
  }

  /* =========================================================
     INICIO
     ========================================================= */
  simBuildAlgoList();
  simBindEvents();
  sim.base = generateArray(sim.size, sim.dataType);
  sim.maxVal = Math.max(...sim.base);
  simSelectAlgo('bubble');

  raceBuildChips();
  raceBindEvents();
  raceNewArray();

  analysisBindEvents();
  renderChartLegend();
  buildTheory();

  requestAnimationFrame(moveIndicator);
  document.fonts && document.fonts.ready.then(moveIndicator);
})();
