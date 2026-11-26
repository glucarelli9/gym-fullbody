// Rutina full body: 2 ejercicios por grupo muscular, de los compuestos a los de aislamiento.
// Todo se guarda en el celular (localStorage): series marcadas, pesos e historial.
const ROUTINE = [
  { group: 'Piernas · cuádriceps', items: [
    { id: 'sentadilla', name: 'Sentadilla con barra', sets: 4, reps: '6–8', rest: 150, cue: 'Pies al ancho de hombros, bajá hasta que la cadera quede a la altura de las rodillas, espalda neutra y rodillas en la línea de los pies.' },
    { id: 'prensa', name: 'Prensa de piernas', sets: 3, reps: '10–12', rest: 90, cue: 'Bajá hasta 90° sin despegar la cola del respaldo. No trabes las rodillas arriba.' },
  ]},
  { group: 'Piernas · femoral y glúteo', items: [
    { id: 'rumano', name: 'Peso muerto rumano', sets: 3, reps: '8–10', rest: 120, cue: 'Rodillas apenas flexionadas, llevá la cadera atrás con la barra pegada a las piernas hasta sentir el femoral.' },
    { id: 'curl-femoral', name: 'Curl femoral en máquina', sets: 3, reps: '10–15', rest: 75, cue: 'Subí controlado, apretá 1 segundo arriba y bajá lento.' },
  ]},
  { group: 'Pecho', items: [
    { id: 'banca', name: 'Press de banca con barra', sets: 4, reps: '6–8', rest: 150, cue: 'Escápulas juntas y hacia abajo, la barra baja a la altura del esternón, pies firmes en el piso.' },
    { id: 'inclinado', name: 'Press inclinado con mancuernas', sets: 3, reps: '8–12', rest: 90, cue: 'Banco a 30°. Bajá hasta estirar el pecho y subí juntando las mancuernas sin chocarlas.' },
  ]},
  { group: 'Espalda', items: [
    { id: 'jalon', name: 'Jalón al pecho', sets: 3, reps: '8–12', rest: 90, cue: 'Agarre un poco más ancho que los hombros. Llevá la barra al pecho tirando con los codos, sin balancearte.' },
    { id: 'remo', name: 'Remo con barra', sets: 3, reps: '8–10', rest: 90, cue: 'Torso inclinado a 45°, espalda recta, llevá la barra al ombligo y juntá las escápulas.' },
  ]},
  { group: 'Hombros', items: [
    { id: 'militar', name: 'Press militar con mancuernas', sets: 3, reps: '8–10', rest: 90, cue: 'Sentado con respaldo, subí las mancuernas sobre la cabeza sin arquear la zona lumbar.' },
    { id: 'laterales', name: 'Elevaciones laterales', sets: 3, reps: '12–15', rest: 60, cue: 'Codos apenas flexionados, subí hasta la altura de los hombros. Peso liviano y controlado.' },
  ]},
  { group: 'Bíceps', items: [
    { id: 'curl-barra', name: 'Curl con barra', sets: 3, reps: '8–12', rest: 60, cue: 'Codos pegados al cuerpo, sin balancear el torso. Bajá lento.' },
    { id: 'martillo', name: 'Curl martillo', sets: 3, reps: '10–12', rest: 60, cue: 'Palmas mirándose entre sí, alternando brazos.' },
  ]},
  { group: 'Tríceps', items: [
    { id: 'polea', name: 'Extensión en polea', sets: 3, reps: '10–12', rest: 60, cue: 'Codos fijos al costado del cuerpo, extendé del todo y apretá abajo.' },
    { id: 'frances', name: 'Press francés', sets: 3, reps: '8–12', rest: 60, cue: 'Acostado, bajá la barra Z hacia la frente moviendo solo los codos.' },
  ]},
  { group: 'Pantorrillas', items: [
    { id: 'talones-pie', name: 'Elevación de talones de pie', sets: 3, reps: '12–15', rest: 45, cue: 'Bajá hasta estirar bien y subí a puntas de pie, pausa de 1 segundo arriba.' },
    { id: 'talones-sentado', name: 'Elevación de talones sentado', sets: 3, reps: '15–20', rest: 45, cue: 'Movimiento completo y lento, sin rebotar.' },
  ]},
  { group: 'Abdomen', items: [
    { id: 'plancha', name: 'Plancha', sets: 3, reps: '30–45 s', rest: 45, noWeight: true, cue: 'Antebrazos en el piso, cuerpo en línea recta, apretá abdomen y glúteos.' },
    { id: 'piernas-colgado', name: 'Elevación de piernas colgado', sets: 3, reps: '10–15', rest: 60, noWeight: true, cue: 'Colgado de la barra, subí las piernas sin balancearte. Si cuesta, hacelo con rodillas flexionadas.' },
  ]},
];

const KEY = 'fullbody-v1';
const load = () => {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
};
const state = Object.assign({ done: {}, weights: {}, lastWeights: {}, history: [], startedAt: null }, load());
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* sin almacenamiento: sigue andando */ } };

const allItems = ROUTINE.flatMap((g) => g.items);
const totalSets = allItems.reduce((n, it) => n + it.sets, 0);
const $ = (id) => document.getElementById(id);
const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

function render() {
  const root = $('routine');
  root.innerHTML = '';
  for (const g of ROUTINE) {
    const head = document.createElement('div');
    head.className = 'group';
    head.innerHTML = `<h2>${g.group}</h2>`;
    root.append(head);
    for (const it of g.items) root.append(card(it));
  }
  updateProgress();
}

function card(it) {
  const done = state.done[it.id] || [];
  const el = document.createElement('article');
  el.className = 'ex';
  el.id = `ex-${it.id}`;
  el.innerHTML = `
    <div class="ex-head">
      <div>
        <h3>${it.name}</h3>
        <div class="meta">${it.sets} series × ${it.reps} · descanso ${fmt(it.rest)}</div>
      </div>
      <button class="info" aria-label="Cómo se hace">?</button>
    </div>
    <p class="cue" hidden>${it.cue}</p>
    <div class="row">
      <div class="sets"></div>
      ${it.noWeight ? '' : `<div class="weight"><input type="number" inputmode="decimal" step="0.5" min="0" placeholder="kg" aria-label="Peso en kg"><label>kg</label></div>`}
    </div>
    ${!it.noWeight && state.lastWeights[it.id] ? `<div class="last">Última vez: ${state.lastWeights[it.id]} kg</div>` : ''}`;

  el.querySelector('.info').onclick = () => { const c = el.querySelector('.cue'); c.hidden = !c.hidden; };

  const sets = el.querySelector('.sets');
  for (let i = 0; i < it.sets; i++) {
    const b = document.createElement('button');
    b.className = 'set' + (done[i] ? ' on' : '');
    b.textContent = i + 1;
    b.setAttribute('aria-label', `Serie ${i + 1}`);
    b.onclick = () => toggleSet(it, i, b, el);
    sets.append(b);
  }

  const input = el.querySelector('input');
  if (input) {
    input.value = state.weights[it.id] ?? state.lastWeights[it.id] ?? '';
    input.onchange = () => { state.weights[it.id] = input.value; save(); };
  }
  el.classList.toggle('done', done.filter(Boolean).length === it.sets);
  return el;
}

function toggleSet(it, i, btn, el) {
  const arr = state.done[it.id] || (state.done[it.id] = []);
  arr[i] = !arr[i];
  if (!state.startedAt) state.startedAt = Date.now();
  btn.classList.toggle('on', arr[i]);
  el.classList.toggle('done', arr.filter(Boolean).length === it.sets);
  save();
  updateProgress();
  if (arr[i]) { startTimer(it.rest); if (navigator.vibrate) navigator.vibrate(30); }
}

function countDone() {
  return allItems.reduce((n, it) => n + (state.done[it.id] || []).filter(Boolean).length, 0);
}

function updateProgress() {
  const n = countDone();
  $('progress-bar').style.width = `${(n / totalSets) * 100}%`;
  $('progress-text').textContent = n === 0
    ? `${allItems.length} ejercicios · ${totalSets} series · ~75–90 min`
    : `${n} de ${totalSets} series hechas`;
}

// ---- Descanso ----
let timerEnd = 0;
let timerId = null;
let beeped = false;

function startTimer(seconds) {
  timerEnd = Date.now() + seconds * 1000;
  beeped = false;
  $('timer').hidden = false;
  clearInterval(timerId);
  tick();
  timerId = setInterval(tick, 250);
}

function tick() {
  const left = Math.round((timerEnd - Date.now()) / 1000);
  const t = $('timer');
  if (left <= 0) {
    t.classList.add('over');
    $('timer-time').textContent = `+${fmt(-left)}`;
    if (!beeped) { beeped = true; beep(); if (navigator.vibrate) navigator.vibrate([200, 100, 200]); }
    if (left < -120) stopTimer();
  } else {
    t.classList.remove('over');
    $('timer-time').textContent = fmt(left);
  }
}

function stopTimer() { clearInterval(timerId); $('timer').hidden = true; }

let audioCtx;
function beep() {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    [0, 0.25].forEach((delay) => {
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.frequency.value = 880;
      g.gain.setValueAtTime(0.2, audioCtx.currentTime + delay);
      g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + delay + 0.2);
      o.connect(g).connect(audioCtx.destination);
      o.start(audioCtx.currentTime + delay);
      o.stop(audioCtx.currentTime + delay + 0.2);
    });
  } catch { /* sin audio */ }
}

$('timer-plus').onclick = () => { timerEnd += 15000; tick(); };
$('timer-minus').onclick = () => { timerEnd -= 15000; tick(); };
$('timer-skip').onclick = stopTimer;
// iOS necesita un toque del usuario para habilitar el sonido.
document.addEventListener('touchstart', () => { try { audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)(); audioCtx.resume(); } catch {} }, { once: true });

// ---- Terminar / historial ----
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
  const n = countDone();
  if (n === 0) { alert('Todavía no marcaste ninguna serie.'); return; }
  if (!confirm(`¿Terminar? Hiciste ${n} de ${totalSets} series.`)) return;
  for (const it of allItems) {
    if (state.weights[it.id]) state.lastWeights[it.id] = state.weights[it.id];
  }
  const minutes = state.startedAt ? Math.round((Date.now() - state.startedAt) / 60000) : null;
  state.history.unshift({ date: new Date().toISOString(), sets: n, total: totalSets, minutes });
  state.history = state.history.slice(0, 60);
  resetSession();
};

$('btn-reset').onclick = () => { if (confirm('¿Borrar las series de hoy sin guardar?')) resetSession(); };

$('btn-history').onclick = () => {
  const list = $('history-list');
  list.innerHTML = state.history.length
    ? state.history.map((h) => {
      const d = new Date(h.date);
      const day = d.toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'short' });
      return `<li><strong>${day}</strong>${h.sets} de ${h.total} series${h.minutes ? ` · ${h.minutes} min` : ''}</li>`;
    }).join('')
    : '<li class="empty">Todavía no terminaste ningún entrenamiento.</li>';
  $('history').showModal();
};
$('history-close').onclick = () => $('history').close();

// Pantalla siempre encendida mientras está abierta (si el navegador lo permite).
async function keepAwake() {
  try { if ('wakeLock' in navigator && document.visibilityState === 'visible') await navigator.wakeLock.request('screen'); } catch {}
}
document.addEventListener('visibilitychange', keepAwake);
keepAwake();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js'));
}

render();
