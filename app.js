// Gym GL: elegís una rutina (o armás la tuya por grupo muscular). Los 2 ejercicios de cada grupo van
// juntos y los grupos se intercalan arriba / abajo. Marca series, cuenta el descanso y guarda los pesos.
// Todo queda en el celular (localStorage).

// ---------- Ejercicios ----------
// El orden de esta lista es la prioridad: primero los compuestos pesados, al final los de aislamiento.
const EXERCISES = [
  { id: 'sentadilla', group: 'quads', name: 'Sentadilla con barra', sets: 4, reps: '6–8', rest: 150, cue: 'Pies al ancho de hombros, bajá hasta que la cadera quede a la altura de las rodillas, espalda neutra y rodillas en la línea de los pies.' },
  { id: 'banca', group: 'pecho', name: 'Press de banca con barra', sets: 4, reps: '6–8', rest: 150, cue: 'Escápulas juntas y hacia abajo, la barra baja a la altura del esternón, pies firmes en el piso.' },
  { id: 'rumano', group: 'femoral', name: 'Peso muerto rumano', sets: 3, reps: '8–10', rest: 120, cue: 'Rodillas apenas flexionadas, llevá la cadera atrás con la barra pegada a las piernas hasta sentir el femoral.' },
  { id: 'jalon', group: 'espalda', name: 'Jalón al pecho', sets: 3, reps: '8–12', rest: 90, cue: 'Agarre un poco más ancho que los hombros. Llevá la barra al pecho tirando con los codos, sin balancearte.' },
  { id: 'prensa', group: 'quads', name: 'Prensa de piernas', sets: 3, reps: '10–12', rest: 90, cue: 'Bajá hasta 90° sin despegar la cola del respaldo. No trabes las rodillas arriba.' },
  { id: 'inclinado', group: 'pecho', name: 'Press inclinado con mancuernas', sets: 3, reps: '8–12', rest: 90, cue: 'Banco a 30°. Bajá hasta estirar el pecho y subí juntando las mancuernas sin chocarlas.' },
  { id: 'curl-femoral', group: 'femoral', name: 'Curl femoral en máquina', sets: 3, reps: '10–15', rest: 75, cue: 'Subí controlado, apretá 1 segundo arriba y bajá lento.' },
  { id: 'remo', group: 'espalda', name: 'Remo con barra', sets: 3, reps: '8–10', rest: 90, cue: 'Torso inclinado a 45°, espalda recta, llevá la barra al ombligo y juntá las escápulas.' },
  { id: 'hip-thrust', group: 'gluteo', name: 'Hip thrust con barra', sets: 3, reps: '8–12', rest: 90, cue: 'Espalda apoyada en el banco, barra sobre la cadera. Subí la cadera hasta alinear rodillas y hombros y apretá los glúteos.' },
  { id: 'militar', group: 'hombros', name: 'Press militar con mancuernas', sets: 3, reps: '8–10', rest: 90, cue: 'Sentado con respaldo, subí las mancuernas sobre la cabeza sin arquear la zona lumbar.' },
  { id: 'bulgara', group: 'gluteo', name: 'Sentadilla búlgara', sets: 3, reps: '8–10 por pierna', rest: 75, cue: 'Pie de atrás apoyado en el banco. Bajá recto hasta que la rodilla de atrás casi toque el piso.' },
  { id: 'laterales', group: 'hombros', name: 'Elevaciones laterales', sets: 3, reps: '12–15', rest: 60, cue: 'Codos apenas flexionados, subí hasta la altura de los hombros. Peso liviano y controlado.' },
  { id: 'talones-pie', group: 'pantorrillas', name: 'Elevación de talones de pie', sets: 3, reps: '12–15', rest: 45, cue: 'Bajá hasta estirar bien y subí a puntas de pie, pausa de 1 segundo arriba.' },
  { id: 'curl-barra', group: 'biceps', name: 'Curl con barra', sets: 3, reps: '8–12', rest: 60, cue: 'Codos pegados al cuerpo, sin balancear el torso. Bajá lento.' },
  { id: 'talones-sentado', group: 'pantorrillas', name: 'Elevación de talones sentado', sets: 3, reps: '15–20', rest: 45, cue: 'Movimiento completo y lento, sin rebotar.' },
  { id: 'polea', group: 'triceps', name: 'Extensión en polea', sets: 3, reps: '10–12', rest: 60, cue: 'Codos fijos al costado del cuerpo, extendé del todo y apretá abajo.' },
  { id: 'plancha', group: 'abdomen', name: 'Plancha', sets: 3, reps: '30–45 s', rest: 45, noWeight: true, cue: 'Antebrazos en el piso, cuerpo en línea recta, apretá abdomen y glúteos.' },
  { id: 'martillo', group: 'biceps', name: 'Curl martillo', sets: 3, reps: '10–12', rest: 60, cue: 'Palmas mirándose entre sí, alternando brazos.' },
  { id: 'piernas-colgado', group: 'abdomen', name: 'Elevación de piernas colgado', sets: 3, reps: '10–15', rest: 60, noWeight: true, cue: 'Colgado de la barra, subí las piernas sin balancearte. Si cuesta, hacelo con rodillas flexionadas.' },
  { id: 'frances', group: 'triceps', name: 'Press francés', sets: 3, reps: '8–12', rest: 60, cue: 'Acostado, bajá la barra Z hacia la frente moviendo solo los codos.' },
];

const GROUPS = {
  pecho: { name: 'Pecho', zone: 'up' },
  espalda: { name: 'Espalda', zone: 'up' },
  hombros: { name: 'Hombros', zone: 'up' },
  biceps: { name: 'Bíceps', zone: 'up' },
  triceps: { name: 'Tríceps', zone: 'up' },
  quads: { name: 'Cuádriceps', zone: 'down' },
  femoral: { name: 'Femoral', zone: 'down' },
  gluteo: { name: 'Glúteos', zone: 'down' },
  pantorrillas: { name: 'Pantorrillas', zone: 'down' },
  abdomen: { name: 'Abdomen', zone: 'core' },
};

const PRESETS = [
  { id: 'full', name: 'Full Body', desc: 'Todo el cuerpo, intercalado arriba y abajo', groups: ['quads', 'femoral', 'pecho', 'espalda', 'hombros', 'biceps', 'triceps', 'pantorrillas', 'abdomen'] },
  { id: 'upper', name: 'Tren superior', desc: 'Pecho, espalda, hombros y brazos', groups: ['pecho', 'espalda', 'hombros', 'biceps', 'triceps'] },
  { id: 'legs', name: 'Piernas', desc: 'Cuádriceps, femoral, glúteos y pantorrillas', groups: ['quads', 'femoral', 'gluteo', 'pantorrillas'] },
  { id: 'push', name: 'Empuje', desc: 'Pecho, hombros y tríceps', groups: ['pecho', 'hombros', 'triceps'] },
  { id: 'pull', name: 'Tirón', desc: 'Espalda, bíceps y abdomen', groups: ['espalda', 'biceps', 'abdomen'] },
  { id: 'arms', name: 'Brazos', desc: 'Bíceps, tríceps y hombros', groups: ['biceps', 'triceps', 'hombros'] },
];

const ZONE = { up: 'Arriba', down: 'Abajo', core: 'Core' };
const zoneOf = (it) => GROUPS[it.group].zone;

// Arma la rutina por grupos: los 2 ejercicios de cada músculo van juntos, y los grupos se intercalan
// abajo / arriba (cuando se acaban los de abajo, el core ocupa su lugar).
// El orden de los grupos sale del primer ejercicio de cada uno en EXERCISES (los pesados primero).
function buildBlocks(groups) {
  const firstIdx = (g) => EXERCISES.findIndex((e) => e.group === g);
  const sorted = [...groups].filter((g) => GROUPS[g]).sort((a, b) => firstIdx(a) - firstIdx(b));
  const up = sorted.filter((g) => GROUPS[g].zone === 'up');
  const other = [...sorted.filter((g) => GROUPS[g].zone === 'down'), ...sorted.filter((g) => GROUPS[g].zone === 'core')];
  const order = [];
  while (up.length || other.length) {
    if (other.length) order.push(other.shift());
    if (up.length) order.push(up.shift());
  }
  return order.map((g) => ({ group: g, items: EXERCISES.filter((e) => e.group === g) }));
}

// ---------- Estado ----------
const KEY = 'fullbody-v1';
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
const state = Object.assign({
  done: {}, weights: {}, lastWeights: {}, history: [], startedAt: null, hideInstall: false,
  preset: 'full', groups: PRESETS[0].groups, restMode: 'rec',
}, load());
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* sin almacenamiento */ } };

let ROUTINE = [];
let totalSets = 0;
const $ = (id) => document.getElementById(id);
const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const doneCount = (it) => (state.done[it.id] || []).filter(Boolean).length;
const isDone = (it) => doneCount(it) === it.sets;
const restOf = (it) => (state.restMode === 'rec' ? it.rest : Number(state.restMode));
const routineName = () => (PRESETS.find((p) => p.id === state.preset) || { name: 'A medida' }).name;
const anyProgress = () => Object.values(state.done).some((a) => a && a.some(Boolean));

const todayTxt = new Date().toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' });
$('today').textContent = todayTxt.charAt(0).toUpperCase() + todayTxt.slice(1);

const RING = 2 * Math.PI * 27;
const TRING = 2 * Math.PI * 28;
$('ring-fg').style.strokeDasharray = RING;
$('timer-fg').style.strokeDasharray = TRING;

// ---------- Selector de rutina ----------
function renderPicker() {
  const nav = $('presets');
  nav.innerHTML = '';
  for (const p of [...PRESETS, { id: 'custom', name: 'A medida' }]) {
    const b = document.createElement('button');
    b.className = 'preset' + (state.preset === p.id ? ' on' : '');
    b.textContent = p.name;
    b.onclick = () => {
      if (p.id === 'custom') { state.preset = 'custom'; save(); renderPicker(); return; }
      setGroups(p.groups, p.id);
    };
    nav.append(b);
  }
  const box = $('groups');
  box.innerHTML = '';
  for (const [id, g] of Object.entries(GROUPS)) {
    const b = document.createElement('button');
    b.className = `gchip ${g.zone}` + (state.groups.includes(id) ? ' on' : '');
    b.textContent = g.name;
    b.onclick = () => {
      const next = state.groups.includes(id) ? state.groups.filter((x) => x !== id) : [...state.groups, id];
      if (!next.length) return;
      const match = PRESETS.find((p) => p.groups.length === next.length && p.groups.every((x) => next.includes(x)));
      setGroups(next, match ? match.id : 'custom');
    };
    box.append(b);
  }
  const p = PRESETS.find((x) => x.id === state.preset);
  $('routine-desc').textContent = p ? p.desc : 'Tocá los grupos que querés entrenar hoy';
  $('title').textContent = routineName();
}

function setGroups(groups, presetId) {
  if (anyProgress() && !confirm('¿Cambiar de rutina? Se borran las series que marcaste hoy.')) return;
  state.groups = groups;
  state.preset = presetId;
  state.done = {};
  state.startedAt = null;
  save();
  stopTimer();
  renderPicker();
  render();
}

$('rest-mode').value = state.restMode;
$('rest-mode').onchange = (e) => { state.restMode = e.target.value; save(); render(); };

// ---------- Tarjetas ----------
function render() {
  const blocks = buildBlocks(state.groups);
  ROUTINE = blocks.flatMap((b) => b.items);
  totalSets = ROUTINE.reduce((n, it) => n + it.sets, 0);
  $('stat-ex').textContent = ROUTINE.length;
  const root = $('routine');
  root.innerHTML = '';
  let i = 0;
  blocks.forEach((b, bi) => {
    const g = GROUPS[b.group];
    const sec = document.createElement('section');
    sec.className = `block ${g.zone}`;
    sec.id = `block-${b.group}`;
    const sets = b.items.reduce((n, it) => n + it.sets, 0);
    sec.innerHTML = `
      <header class="block-head">
        <span class="block-step">${bi + 1}</span>
        <div>
          <h2>${g.name}</h2>
          <p>${ZONE[g.zone]} · ${b.items.length} ejercicios · ${sets} series</p>
        </div>
        <span class="block-check" aria-hidden="true">✓</span>
      </header>`;
    for (const it of b.items) sec.append(card(it, i++));
    root.append(sec);
  });
  refresh();
}

function card(it, i) {
  const zone = zoneOf(it);
  const el = document.createElement('article');
  el.className = `ex ${zone}`;
  el.id = `ex-${it.id}`;
  const last = state.lastWeights[it.id];
  el.innerHTML = `
    <div class="ex-head">
      <div class="num"><span>${i + 1}</span></div>
      <div class="ex-title">
        <div class="muscle">${GROUPS[it.group].name} · ejercicio ${ROUTINE.filter((x) => x.group === it.group).indexOf(it) + 1} de 2</div>
        <h3>${it.name}<span class="now" hidden>Ahora</span></h3>
        <div class="chips">
          <span class="chip">${it.sets} × ${it.reps}</span>
          <button class="chip rest" aria-label="Arrancar descanso">⏱ ${fmt(restOf(it))} descanso</button>
        </div>
      </div>
    </div>
    <div class="how">
      <div class="fig-box"></div>
      <p class="cue">${it.cue}</p>
    </div>
    <div class="body">
      <div class="sets"></div>
      ${it.noWeight ? '' : `
      <div class="weight">
        <button class="step" data-d="-2.5" aria-label="Menos 2,5 kg">−</button>
        <input type="number" inputmode="decimal" step="0.5" min="0" placeholder="0" aria-label="Peso en kg">
        <button class="step" data-d="2.5" aria-label="Más 2,5 kg">+</button>
        <span class="unit">kg</span>
      </div>
      ${last ? `<div class="last">Última vez: <strong>${last} kg</strong></div>` : ''}`}
    </div>`;

  const fig = typeof buildFigure === 'function' ? buildFigure(it.id) : null;
  if (fig) { el.querySelector('.fig-box').append(fig); watchFigure(fig); }
  // Tocar un ejercicio terminado lo vuelve a abrir (por si hay que corregir).
  el.querySelector('.ex-head').onclick = () => { if (el.classList.contains('done')) el.classList.remove('done'); };
  el.querySelector('.rest').onclick = (e) => { e.stopPropagation(); startTimer(restOf(it), null, it.name); };

  const sets = el.querySelector('.sets');
  const arr = state.done[it.id] || [];
  for (let s = 0; s < it.sets; s++) {
    const b = document.createElement('button');
    b.className = 'set' + (arr[s] ? ' on' : '');
    b.textContent = s + 1;
    b.setAttribute('aria-label', `Serie ${s + 1}`);
    b.onclick = () => toggleSet(it, s, b);
    sets.append(b);
  }

  const input = el.querySelector('input');
  if (input) {
    input.value = state.weights[it.id] ?? last ?? '';
    const store = () => { state.weights[it.id] = input.value; save(); };
    input.onchange = store;
    el.querySelectorAll('.step').forEach((b) => {
      b.onclick = () => {
        input.value = String(Math.max(0, (parseFloat(input.value) || 0) + parseFloat(b.dataset.d)));
        store();
      };
    });
  }
  return el;
}

function toggleSet(it, s, btn) {
  const arr = state.done[it.id] || (state.done[it.id] = []);
  arr[s] = !arr[s];
  if (!state.startedAt) state.startedAt = Date.now();
  btn.classList.toggle('on', arr[s]);
  save();
  if (!arr[s]) { refresh(); return; }
  if (navigator.vibrate) navigator.vibrate(30);
  const finished = isDone(it);
  if (finished) setTimeout(() => { refresh(); scrollToCurrent(); }, 350);
  else refresh();
  const next = nextExercise();
  startTimer(restOf(it), finished ? next : null, finished ? null : `Sigue la serie ${doneCount(it) + 1} de ${it.sets}`);
  if (finished && !next) setTimeout(() => $('btn-finish').scrollIntoView({ behavior: 'smooth' }), 400);
}

function nextExercise() { return ROUTINE.find((it) => !isDone(it)); }

function refresh() {
  const n = ROUTINE.reduce((acc, it) => acc + doneCount(it), 0);
  const current = nextExercise();
  for (const it of ROUTINE) {
    const el = $(`ex-${it.id}`);
    el.classList.toggle('done', isDone(it));
    el.classList.toggle('current', it === current);
    el.querySelector('.now').hidden = !(it === current && n > 0);
  }
  document.querySelectorAll('.block').forEach((sec) => {
    const items = ROUTINE.filter((it) => it.group === sec.id.slice(6));
    sec.classList.toggle('done', items.every(isDone));
  });
  const pct = totalSets ? n / totalSets : 0;
  $('ring-fg').style.strokeDashoffset = RING * (1 - pct);
  $('ring-text').textContent = `${Math.round(pct * 100)}%`;
  $('stat-sets').textContent = `${n}/${totalSets}`;
  updateMinutes();
}

// Antes de arrancar muestra el tiempo estimado (series de ~40 s + descansos); después, el real.
function updateMinutes() {
  if (state.startedAt) {
    $('stat-time').textContent = `${Math.round((Date.now() - state.startedAt) / 60000)}'`;
    $('stat-time-label').textContent = 'minutos';
  } else {
    const secs = ROUTINE.reduce((t, it) => t + it.sets * (40 + restOf(it)), 0);
    $('stat-time').textContent = `~${Math.round(secs / 60)}'`;
    $('stat-time-label').textContent = 'estimado';
  }
}
setInterval(updateMinutes, 30000);

function scrollToCurrent() {
  const cur = nextExercise();
  if (cur) $(`ex-${cur.id}`).scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ---------- Descanso ----------
let timerEnd = 0;
let timerTotal = 0;
let timerId = null;
let beeped = false;

function startTimer(seconds, next, label) {
  timerTotal = seconds * 1000;
  timerEnd = Date.now() + timerTotal;
  beeped = false;
  $('timer-next').textContent = label || (next ? `Sigue: ${next.name}` : '¡Terminaste todo! 💪');
  $('timer').hidden = false;
  clearInterval(timerId);
  tick();
  timerId = setInterval(tick, 200);
}

function tick() {
  const ms = timerEnd - Date.now();
  const t = $('timer');
  if (ms <= 0) {
    t.classList.add('over');
    $('timer-label').textContent = '¡A darle!';
    $('timer-time').textContent = `+${fmt(Math.floor(-ms / 1000))}`;
    $('timer-fg').style.strokeDashoffset = 0;
    if (!beeped) { beeped = true; beep(); if (navigator.vibrate) navigator.vibrate([200, 100, 200]); }
    if (ms < -90000) stopTimer();
  } else {
    t.classList.remove('over');
    $('timer-label').textContent = 'Descanso';
    $('timer-time').textContent = fmt(Math.ceil(ms / 1000));
    $('timer-fg').style.strokeDashoffset = TRING * (1 - ms / timerTotal);
  }
}

function stopTimer() { clearInterval(timerId); $('timer').hidden = true; }

let audioCtx;
function beep() {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    [0, 0.22, 0.44].forEach((delay, k) => {
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.frequency.value = k === 2 ? 1175 : 880;
      const t0 = audioCtx.currentTime + delay;
      g.gain.setValueAtTime(0.22, t0);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.18);
      o.connect(g).connect(audioCtx.destination);
      o.start(t0);
      o.stop(t0 + 0.2);
    });
  } catch { /* sin audio */ }
}

$('timer-plus').onclick = () => { timerEnd += 15000; timerTotal += 15000; tick(); };
$('timer-minus').onclick = () => { timerEnd -= 15000; tick(); };
$('timer-skip').onclick = () => { stopTimer(); scrollToCurrent(); };
document.addEventListener('touchstart', () => {
  try { audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)(); audioCtx.resume(); } catch {}
}, { once: true });

// ---------- Terminar / historial ----------
function resetSession() {
  state.done = {};
  state.weights = {};
  state.startedAt = null;
  save();
  stopTimer();
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

$('btn-finish').onclick = () => {
  const n = ROUTINE.reduce((acc, it) => acc + doneCount(it), 0);
  if (n === 0) { alert('Todavía no marcaste ninguna serie.'); return; }
  if (!confirm(`¿Terminar? Hiciste ${n} de ${totalSets} series.`)) return;
  for (const it of ROUTINE) if (state.weights[it.id]) state.lastWeights[it.id] = state.weights[it.id];
  const minutes = state.startedAt ? Math.round((Date.now() - state.startedAt) / 60000) : null;
  state.history.unshift({ date: new Date().toISOString(), routine: routineName(), sets: n, total: totalSets, minutes });
  state.history = state.history.slice(0, 60);
  resetSession();
};

$('btn-reset').onclick = () => { if (confirm('¿Borrar las series de hoy sin guardar?')) resetSession(); };

$('btn-history').onclick = () => {
  $('history-list').innerHTML = state.history.length
    ? state.history.map((h) => {
      const day = new Date(h.date).toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'short' });
      return `<li><strong>${day}</strong>${h.routine || 'Full Body'} · ${h.sets} de ${h.total} series${h.minutes ? ` · ${h.minutes} min` : ''}</li>`;
    }).join('')
    : '<li>Todavía no terminaste ningún entrenamiento.</li>';
  $('history').showModal();
};
$('history-close').onclick = () => $('history').close();

// ---------- Instalar (PWA) ----------
const standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
let deferredPrompt = null;

function showInstall() {
  if (standalone || state.hideInstall) return;
  $('install').hidden = false;
  if (isIOS) {
    $('install-how').innerHTML = 'En Safari tocá <b>Compartir</b> <span aria-hidden="true">⬆︎</span> y después <b>Agregar a pantalla de inicio</b>.';
  } else if (deferredPrompt) {
    $('install-btn').hidden = false;
  } else {
    $('install-how').textContent = 'Desde el menú ⋮ del navegador, elegí "Instalar app" o "Agregar a pantalla de inicio".';
  }
}

window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredPrompt = e; showInstall(); });
$('install-btn').onclick = async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  $('install').hidden = true;
};
$('install-close').onclick = () => { $('install').hidden = true; state.hideInstall = true; save(); };
window.addEventListener('appinstalled', () => { $('install').hidden = true; });
showInstall();

// Pantalla siempre encendida mientras está abierta (si el navegador lo permite).
async function keepAwake() {
  try { if ('wakeLock' in navigator && document.visibilityState === 'visible') await navigator.wakeLock.request('screen'); } catch {}
}
document.addEventListener('visibilitychange', keepAwake);
keepAwake();

// Service worker: cuando se activa una versión nueva, recarga una vez para mostrarla.
if ('serviceWorker' in navigator) {
  const hadController = !!navigator.serviceWorker.controller;
  let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (reloaded || !hadController) return;
    reloaded = true;
    location.reload();
  });
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').then((r) => r.update()).catch(() => {}));
}

renderPicker();
render();
