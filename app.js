// Rutina full body intercalada: un ejercicio de arriba, uno de abajo (o core), y así.
// Mientras descansa un grupo trabaja el otro. 2 ejercicios por grupo muscular.
// Todo se guarda en el celular (localStorage): series marcadas, pesos e historial.
const ROUTINE = [
  { id: 'sentadilla', zone: 'down', muscle: 'Cuádriceps', name: 'Sentadilla con barra', sets: 4, reps: '6–8', rest: 150, cue: 'Pies al ancho de hombros, bajá hasta que la cadera quede a la altura de las rodillas, espalda neutra y rodillas en la línea de los pies.' },
  { id: 'banca', zone: 'up', muscle: 'Pecho', name: 'Press de banca con barra', sets: 4, reps: '6–8', rest: 150, cue: 'Escápulas juntas y hacia abajo, la barra baja a la altura del esternón, pies firmes en el piso.' },
  { id: 'rumano', zone: 'down', muscle: 'Femoral y glúteo', name: 'Peso muerto rumano', sets: 3, reps: '8–10', rest: 120, cue: 'Rodillas apenas flexionadas, llevá la cadera atrás con la barra pegada a las piernas hasta sentir el femoral.' },
  { id: 'jalon', zone: 'up', muscle: 'Espalda', name: 'Jalón al pecho', sets: 3, reps: '8–12', rest: 90, cue: 'Agarre un poco más ancho que los hombros. Llevá la barra al pecho tirando con los codos, sin balancearte.' },
  { id: 'prensa', zone: 'down', muscle: 'Cuádriceps', name: 'Prensa de piernas', sets: 3, reps: '10–12', rest: 90, cue: 'Bajá hasta 90° sin despegar la cola del respaldo. No trabes las rodillas arriba.' },
  { id: 'inclinado', zone: 'up', muscle: 'Pecho', name: 'Press inclinado con mancuernas', sets: 3, reps: '8–12', rest: 90, cue: 'Banco a 30°. Bajá hasta estirar el pecho y subí juntando las mancuernas sin chocarlas.' },
  { id: 'curl-femoral', zone: 'down', muscle: 'Femoral', name: 'Curl femoral en máquina', sets: 3, reps: '10–15', rest: 75, cue: 'Subí controlado, apretá 1 segundo arriba y bajá lento.' },
  { id: 'remo', zone: 'up', muscle: 'Espalda', name: 'Remo con barra', sets: 3, reps: '8–10', rest: 90, cue: 'Torso inclinado a 45°, espalda recta, llevá la barra al ombligo y juntá las escápulas.' },
  { id: 'talones-pie', zone: 'down', muscle: 'Pantorrillas', name: 'Elevación de talones de pie', sets: 3, reps: '12–15', rest: 45, cue: 'Bajá hasta estirar bien y subí a puntas de pie, pausa de 1 segundo arriba.' },
  { id: 'militar', zone: 'up', muscle: 'Hombros', name: 'Press militar con mancuernas', sets: 3, reps: '8–10', rest: 90, cue: 'Sentado con respaldo, subí las mancuernas sobre la cabeza sin arquear la zona lumbar.' },
  { id: 'talones-sentado', zone: 'down', muscle: 'Pantorrillas', name: 'Elevación de talones sentado', sets: 3, reps: '15–20', rest: 45, cue: 'Movimiento completo y lento, sin rebotar.' },
  { id: 'laterales', zone: 'up', muscle: 'Hombros', name: 'Elevaciones laterales', sets: 3, reps: '12–15', rest: 60, cue: 'Codos apenas flexionados, subí hasta la altura de los hombros. Peso liviano y controlado.' },
  { id: 'plancha', zone: 'core', muscle: 'Abdomen', name: 'Plancha', sets: 3, reps: '30–45 s', rest: 45, noWeight: true, cue: 'Antebrazos en el piso, cuerpo en línea recta, apretá abdomen y glúteos.' },
  { id: 'curl-barra', zone: 'up', muscle: 'Bíceps', name: 'Curl con barra', sets: 3, reps: '8–12', rest: 60, cue: 'Codos pegados al cuerpo, sin balancear el torso. Bajá lento.' },
  { id: 'piernas-colgado', zone: 'core', muscle: 'Abdomen', name: 'Elevación de piernas colgado', sets: 3, reps: '10–15', rest: 60, noWeight: true, cue: 'Colgado de la barra, subí las piernas sin balancearte. Si cuesta, hacelo con rodillas flexionadas.' },
  { id: 'polea', zone: 'up', muscle: 'Tríceps', name: 'Extensión en polea', sets: 3, reps: '10–12', rest: 60, cue: 'Codos fijos al costado del cuerpo, extendé del todo y apretá abajo.' },
  { id: 'martillo', zone: 'up', muscle: 'Bíceps', name: 'Curl martillo', sets: 3, reps: '10–12', rest: 60, cue: 'Palmas mirándose entre sí, alternando brazos.' },
  { id: 'frances', zone: 'up', muscle: 'Tríceps', name: 'Press francés', sets: 3, reps: '8–12', rest: 60, cue: 'Acostado, bajá la barra Z hacia la frente moviendo solo los codos.' },
];

const KEY = 'fullbody-v1';
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
const state = Object.assign({ done: {}, weights: {}, lastWeights: {}, history: [], startedAt: null, hideInstall: false }, load());
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* sin almacenamiento: sigue andando */ } };

const totalSets = ROUTINE.reduce((n, it) => n + it.sets, 0);
const $ = (id) => document.getElementById(id);
const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const doneCount = (it) => (state.done[it.id] || []).filter(Boolean).length;
const isDone = (it) => doneCount(it) === it.sets;
const ZONE = { up: 'Arriba', down: 'Abajo', core: 'Core' };

const todayTxt = new Date().toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' });
$('today').textContent = todayTxt.charAt(0).toUpperCase() + todayTxt.slice(1);
$('stat-ex').textContent = ROUTINE.length;

// Anillos SVG
const RING = 2 * Math.PI * 27;
const TRING = 2 * Math.PI * 28;
$('ring-fg').style.strokeDasharray = RING;
$('timer-fg').style.strokeDasharray = TRING;

function render() {
  const root = $('routine');
  root.innerHTML = '';
  ROUTINE.forEach((it, i) => root.append(card(it, i)));
  refresh();
}

function card(it, i) {
  const el = document.createElement('article');
  el.className = `ex ${it.zone}`;
  el.id = `ex-${it.id}`;
  const last = state.lastWeights[it.id];
  el.innerHTML = `
    <div class="ex-head">
      <div class="num"><span>${i + 1}</span></div>
      <div class="ex-title">
        <div class="muscle">${ZONE[it.zone]} · ${it.muscle}</div>
        <h3>${it.name}<span class="now" hidden>Ahora</span></h3>
        <div class="meta">${it.sets} series × ${it.reps} · descanso ${fmt(it.rest)}</div>
      </div>
      <button class="fig-btn" aria-label="Ver cómo se hace"></button>
    </div>
    <p class="cue" hidden>${it.cue}</p>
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

  const figBtn = el.querySelector('.fig-btn');
  const fig = typeof buildFigure === 'function' ? buildFigure(it.id) : null;
  if (fig) { figBtn.append(fig); watchFigure(fig); } else figBtn.textContent = '?';
  figBtn.onclick = () => { const c = el.querySelector('.cue'); c.hidden = !c.hidden; el.classList.toggle('open', !c.hidden); };
  // Tocar un ejercicio terminado lo vuelve a abrir (por si hay que corregir).
  el.querySelector('.ex-title').onclick = () => { if (el.classList.contains('done')) el.classList.remove('done'); };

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
        const v = Math.max(0, (parseFloat(input.value) || 0) + parseFloat(b.dataset.d));
        input.value = String(v);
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
  if (finished) {
    // Pequeña pausa para que se vea la última serie marcada antes de cerrar la tarjeta.
    setTimeout(() => { refresh(); scrollToCurrent(); }, 350);
  } else {
    refresh();
  }
  startTimer(it.rest, finished ? nextExercise() : null, finished ? null : `Sigue la serie ${doneCount(it) + 1} de ${it.sets}`);
}

function nextExercise() { return ROUTINE.find((it) => !isDone(it)); }

function refresh() {
  const n = ROUTINE.reduce((acc, it) => acc + doneCount(it), 0);
  const current = nextExercise();
  for (const it of ROUTINE) {
    const el = $(`ex-${it.id}`);
    el.classList.toggle('done', isDone(it));
    el.classList.toggle('current', it === current && n > 0);
    el.querySelector('.now').hidden = !(it === current && n > 0);
  }
  const pct = n / totalSets;
  $('ring-fg').style.strokeDashoffset = RING * (1 - pct);
  $('ring-text').textContent = `${Math.round(pct * 100)}%`;
  $('stat-sets').textContent = `${n}/${totalSets}`;
  updateMinutes();
}

function updateMinutes() {
  $('stat-time').textContent = state.startedAt ? `${Math.round((Date.now() - state.startedAt) / 60000)}'` : "0'";
}
setInterval(updateMinutes, 30000);

function scrollToCurrent() {
  const cur = nextExercise();
  if (cur) $(`ex-${cur.id}`).scrollIntoView({ behavior: 'smooth', block: 'center' });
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
  const left = Math.ceil(ms / 1000);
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
    $('timer-time').textContent = fmt(left);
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
// iOS necesita un toque del usuario para habilitar el sonido.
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
  state.history.unshift({ date: new Date().toISOString(), sets: n, total: totalSets, minutes });
  state.history = state.history.slice(0, 60);
  resetSession();
};

$('btn-reset').onclick = () => { if (confirm('¿Borrar las series de hoy sin guardar?')) resetSession(); };

$('btn-history').onclick = () => {
  $('history-list').innerHTML = state.history.length
    ? state.history.map((h) => {
      const day = new Date(h.date).toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'short' });
      return `<li><strong>${day}</strong>${h.sets} de ${h.total} series${h.minutes ? ` · ${h.minutes} min` : ''}</li>`;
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

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  showInstall();
});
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

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js'));
}

render();
