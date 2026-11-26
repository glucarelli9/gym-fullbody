// Figuras animadas de cada ejercicio (dibujadas en SVG, sin imágenes: andan sin internet).
// Cada ejercicio tiene dos posiciones (a = inicio, b = final) y la figura va y viene entre ellas.
// Puntos (vista de costado, en un lienzo de 100×100): H cabeza, S hombro, E codo, W mano, P cadera,
// K rodilla, A tobillo, T punta del pie, X el peso (barra, mancuerna, plataforma, almohadilla).
const FLOOR = '<line x1="4" y1="93" x2="96" y2="93" class="f-floor"/>';
const BENCH = '<rect x="14" y="60" width="62" height="5" rx="2" class="f-prop"/><line x1="22" y1="65" x2="22" y2="93" class="f-prop-l"/><line x1="68" y1="65" x2="68" y2="93" class="f-prop-l"/>';
const SEAT = (x, y, w = 26) => `<rect x="${x}" y="${y}" width="${w}" height="5" rx="2" class="f-prop"/><line x1="${x + w / 2}" y1="${y + 5}" x2="${x + w / 2}" y2="93" class="f-prop-l"/>`;

const FIGS = {
  sentadilla: {
    props: FLOOR + '<rect x="70" y="6" width="4" height="87" class="f-rack"/>', eq: 'bar',
    a: { H: [48, 14], S: [48, 24], E: [39, 29], W: [43, 22], P: [48, 53], K: [50, 72], A: [48, 91], T: [56, 92], X: [43, 23] },
    b: { H: [50, 32], S: [45, 41], E: [36, 46], W: [41, 39], P: [33, 65], K: [55, 69], A: [48, 91], T: [56, 92], X: [40, 40] },
  },
  banca: {
    props: FLOOR + BENCH, eq: 'bar',
    a: { H: [20, 54], S: [29, 57], E: [30, 44], W: [30, 31], P: [57, 58], K: [73, 56], A: [74, 91], T: [81, 92], X: [30, 31] },
    b: { H: [20, 54], S: [29, 57], E: [40, 56], W: [33, 48], P: [57, 58], K: [73, 56], A: [74, 91], T: [81, 92], X: [33, 48] },
  },
  rumano: {
    props: FLOOR, eq: 'bar',
    a: { H: [50, 14], S: [50, 24], E: [51, 39], W: [52, 54], P: [49, 53], K: [51, 72], A: [49, 91], T: [57, 92], X: [52, 56] },
    b: { H: [72, 37], S: [64, 41], E: [63, 55], W: [62, 69], P: [38, 53], K: [46, 72], A: [49, 91], T: [57, 92], X: [62, 71] },
  },
  jalon: {
    props: FLOOR + SEAT(36, 63) + '<line x1="52" y1="2" x2="52" y2="8" class="f-cable"/><rect x="60" y="50" width="8" height="6" rx="2" class="f-prop"/>', eq: 'cable', anchor: [52, 2],
    a: { H: [47, 30], S: [48, 40], E: [50, 25], W: [52, 11], P: [49, 63], K: [65, 62], A: [65, 90], T: [72, 91], X: [52, 11] },
    b: { H: [46, 30], S: [47, 40], E: [42, 52], W: [52, 37], P: [49, 63], K: [65, 62], A: [65, 90], T: [72, 91], X: [52, 37] },
  },
  prensa: {
    props: FLOOR + '<line x1="14" y1="48" x2="44" y2="76" class="f-prop-w"/><rect x="28" y="74" width="22" height="5" rx="2" class="f-prop"/><line x1="40" y1="79" x2="40" y2="93" class="f-prop-l"/>', eq: 'plate',
    a: { H: [19, 44], S: [25, 52], E: [36, 64], W: [44, 70], P: [42, 72], K: [62, 58], A: [78, 42], T: [80, 36], X: [80, 40] },
    b: { H: [19, 44], S: [25, 52], E: [36, 64], W: [44, 70], P: [42, 72], K: [50, 48], A: [64, 56], T: [66, 50], X: [66, 54] },
  },
  inclinado: {
    props: FLOOR + '<line x1="24" y1="44" x2="60" y2="68" class="f-prop-w"/><rect x="54" y="66" width="22" height="5" rx="2" class="f-prop"/><line x1="62" y1="71" x2="62" y2="93" class="f-prop-l"/>', eq: 'db',
    a: { H: [28, 42], S: [35, 50], E: [37, 37], W: [38, 24], P: [58, 66], K: [74, 64], A: [75, 91], T: [82, 92], X: [38, 24] },
    b: { H: [28, 42], S: [35, 50], E: [46, 58], W: [40, 46], P: [58, 66], K: [74, 64], A: [75, 91], T: [82, 92], X: [40, 46] },
  },
  'curl-femoral': {
    props: FLOOR + BENCH, eq: 'pad',
    a: { H: [16, 52], S: [24, 56], E: [22, 66], W: [16, 66], P: [52, 56], K: [70, 57], A: [88, 58], T: [92, 64], X: [87, 54] },
    b: { H: [16, 52], S: [24, 56], E: [22, 66], W: [16, 66], P: [52, 56], K: [70, 57], A: [76, 40], T: [82, 36], X: [73, 37] },
  },
  remo: {
    props: FLOOR, eq: 'bar',
    a: { H: [68, 28], S: [61, 33], E: [61, 47], W: [61, 61], P: [40, 50], K: [47, 70], A: [46, 91], T: [54, 92], X: [61, 63] },
    b: { H: [68, 28], S: [61, 33], E: [47, 39], W: [53, 52], P: [40, 50], K: [47, 70], A: [46, 91], T: [54, 92], X: [53, 54] },
  },
  'talones-pie': {
    props: FLOOR + '<rect x="50" y="87" width="18" height="6" rx="1.5" class="f-prop"/>', eq: 'db',
    a: { H: [48, 15], S: [48, 25], E: [48, 40], W: [49, 54], P: [48, 54], K: [48, 73], A: [46, 91], T: [56, 87], X: [49, 56] },
    b: { H: [48, 8], S: [48, 18], E: [48, 33], W: [49, 47], P: [48, 47], K: [48, 66], A: [48, 83], T: [57, 87], X: [49, 49] },
  },
  militar: {
    props: FLOOR + SEAT(38, 66) + '<rect x="40" y="34" width="5" height="32" rx="2" class="f-prop"/>', eq: 'db',
    a: { H: [50, 30], S: [50, 40], E: [45, 50], W: [47, 37], P: [50, 66], K: [65, 66], A: [65, 91], T: [72, 92], X: [47, 36] },
    b: { H: [50, 30], S: [50, 40], E: [49, 26], W: [50, 13], P: [50, 66], K: [65, 66], A: [65, 91], T: [72, 92], X: [50, 12] },
  },
  'talones-sentado': {
    props: FLOOR + SEAT(30, 64) + '<rect x="56" y="88" width="16" height="5" rx="1.5" class="f-prop"/>', eq: 'pad',
    a: { H: [40, 30], S: [41, 40], E: [48, 52], W: [56, 56], P: [40, 63], K: [60, 61], A: [59, 88], T: [69, 88], X: [60, 56] },
    b: { H: [40, 30], S: [41, 40], E: [48, 49], W: [56, 52], P: [40, 63], K: [60, 56], A: [58, 82], T: [69, 88], X: [60, 51] },
  },
  laterales: {
    // De frente: dibuja los dos brazos y las dos piernas.
    front: true, props: FLOOR, eq: 'db',
    a: { H: [50, 14], S: [50, 24], E: [40, 38], W: [39, 51], P: [50, 53], K: [45, 72], A: [44, 91], T: [40, 92], X: [39, 52] },
    b: { H: [50, 14], S: [50, 24], E: [34, 27], W: [22, 28], P: [50, 53], K: [45, 72], A: [44, 91], T: [40, 92], X: [21, 28] },
  },
  plancha: {
    props: '<line x1="4" y1="80" x2="96" y2="80" class="f-floor"/>', eq: null, slow: true,
    a: { H: [18, 60], S: [26, 64], E: [26, 79], W: [37, 79], P: [54, 67], K: [71, 72], A: [87, 76], T: [89, 80], X: [0, 0] },
    b: { H: [18, 59], S: [26, 64], E: [26, 79], W: [37, 79], P: [54, 65], K: [71, 71], A: [87, 76], T: [89, 80], X: [0, 0] },
  },
  'curl-barra': {
    props: FLOOR, eq: 'bar',
    a: { H: [50, 14], S: [50, 24], E: [50, 39], W: [53, 54], P: [50, 53], K: [51, 72], A: [49, 91], T: [57, 92], X: [54, 55] },
    b: { H: [50, 14], S: [50, 24], E: [50, 39], W: [60, 28], P: [50, 53], K: [51, 72], A: [49, 91], T: [57, 92], X: [61, 27] },
  },
  'piernas-colgado': {
    props: '<line x1="20" y1="6" x2="80" y2="6" class="f-prop-w"/>', eq: null,
    a: { H: [54, 18], S: [50, 24], E: [50, 15], W: [50, 7], P: [50, 53], K: [50, 72], A: [50, 90], T: [55, 92], X: [0, 0] },
    b: { H: [54, 18], S: [50, 24], E: [50, 15], W: [50, 7], P: [47, 52], K: [65, 47], A: [83, 44], T: [86, 39], X: [0, 0] },
  },
  polea: {
    props: FLOOR + '<rect x="70" y="2" width="6" height="91" class="f-rack"/>', eq: 'cable', anchor: [70, 6],
    a: { H: [52, 14], S: [51, 24], E: [52, 39], W: [62, 30], P: [49, 53], K: [51, 72], A: [49, 91], T: [57, 92], X: [62, 30] },
    b: { H: [52, 14], S: [51, 24], E: [52, 39], W: [56, 55], P: [49, 53], K: [51, 72], A: [49, 91], T: [57, 92], X: [56, 55] },
  },
  martillo: {
    props: FLOOR, eq: 'db-v',
    a: { H: [50, 14], S: [50, 24], E: [50, 39], W: [52, 54], P: [50, 53], K: [51, 72], A: [49, 91], T: [57, 92], X: [52, 55] },
    b: { H: [50, 14], S: [50, 24], E: [50, 39], W: [59, 27], P: [50, 53], K: [51, 72], A: [49, 91], T: [57, 92], X: [59, 27] },
  },
  frances: {
    props: FLOOR + BENCH, eq: 'ez',
    a: { H: [20, 54], S: [29, 57], E: [27, 39], W: [27, 25], P: [57, 58], K: [73, 56], A: [74, 91], T: [81, 92], X: [27, 25] },
    b: { H: [20, 54], S: [29, 57], E: [27, 39], W: [16, 45], P: [57, 58], K: [73, 56], A: [74, 91], T: [81, 92], X: [16, 46] },
  },
  'hip-thrust': {
    props: FLOOR + '<rect x="8" y="56" width="24" height="5" rx="2" class="f-prop"/><line x1="20" y1="61" x2="20" y2="93" class="f-prop-l"/>', eq: 'bar',
    a: { H: [23, 50], S: [30, 57], E: [37, 68], W: [44, 72], P: [44, 79], K: [63, 67], A: [66, 91], T: [73, 92], X: [44, 73] },
    b: { H: [23, 50], S: [30, 57], E: [37, 52], W: [46, 54], P: [46, 58], K: [66, 58], A: [66, 91], T: [73, 92], X: [46, 53] },
  },
  bulgara: {
    props: FLOOR + '<rect x="6" y="58" width="26" height="5" rx="2" class="f-prop"/><line x1="19" y1="63" x2="19" y2="93" class="f-prop-l"/>', eq: 'db-v',
    a: { H: [50, 14], S: [50, 24], E: [50, 39], W: [51, 53], P: [49, 53], K: [58, 71], A: [58, 91], T: [65, 92], K2: [39, 67], A2: [27, 58], T2: [21, 56], X: [51, 54] },
    b: { H: [48, 30], S: [47, 40], E: [47, 55], W: [48, 69], P: [45, 68], K: [62, 73], A: [58, 91], T: [65, 92], K2: [37, 84], A2: [27, 59], T2: [21, 56], X: [48, 70] },
  },
  extension: {
    props: FLOOR + SEAT(28, 60, 24) + '<rect x="27" y="30" width="5" height="30" rx="2" class="f-prop"/>', eq: 'pad',
    a: { H: [37, 25], S: [37, 35], E: [41, 48], W: [47, 60], P: [40, 60], K: [57, 60], A: [58, 83], T: [65, 86], X: [61, 80] },
    b: { H: [37, 25], S: [37, 35], E: [41, 48], W: [47, 60], P: [40, 60], K: [57, 60], A: [80, 57], T: [83, 51], X: [79, 61] },
  },
  dominadas: {
    props: '<line x1="20" y1="14" x2="80" y2="14" class="f-prop-w"/>', eq: null,
    a: { H: [52, 26], S: [50, 34], E: [50, 24], W: [50, 15], P: [50, 62], K: [48, 79], A: [42, 92], T: [46, 96], X: [0, 0] },
    b: { H: [53, 13], S: [50, 23], E: [42, 30], W: [50, 15], P: [50, 51], K: [48, 68], A: [42, 81], T: [46, 85], X: [0, 0] },
  },
  fondos: {
    props: FLOOR + '<line x1="40" y1="48" x2="80" y2="48" class="f-prop-w"/><line x1="76" y1="48" x2="76" y2="93" class="f-prop-l"/>', eq: null,
    a: { H: [51, 17], S: [50, 27], E: [51, 38], W: [52, 48], P: [48, 56], K: [45, 72], A: [36, 79], T: [33, 83], X: [0, 0] },
    b: { H: [59, 31], S: [55, 40], E: [43, 41], W: [52, 48], P: [45, 64], K: [41, 79], A: [32, 85], T: [29, 89], X: [0, 0] },
  },
  crunch: {
    props: FLOOR, eq: null,
    a: { H: [21, 85], S: [30, 87], E: [36, 81], W: [41, 84], P: [52, 89], K: [65, 73], A: [75, 89], T: [81, 91], X: [0, 0] },
    b: { H: [30, 70], S: [36, 77], E: [42, 72], W: [46, 77], P: [52, 89], K: [65, 73], A: [75, 89], T: [81, 91], X: [0, 0] },
  },
  'remo-polea': {
    props: FLOOR + SEAT(18, 77, 30) + '<rect x="78" y="60" width="5" height="20" rx="2" class="f-prop"/><rect x="88" y="40" width="6" height="53" class="f-rack"/>', eq: 'cable', anchor: [88, 64],
    a: { H: [44, 43], S: [41, 53], E: [53, 59], W: [65, 63], P: [34, 77], K: [56, 66], A: [74, 73], T: [78, 67], X: [65, 63] },
    b: { H: [39, 42], S: [37, 52], E: [25, 60], W: [40, 63], P: [34, 77], K: [56, 66], A: [74, 73], T: [78, 67], X: [40, 63] },
  },
  'curl-sentado': {
    props: FLOOR + SEAT(28, 60, 24) + '<rect x="27" y="30" width="5" height="30" rx="2" class="f-prop"/><rect x="50" y="53" width="12" height="4" rx="2" class="f-prop"/>', eq: 'pad',
    a: { H: [37, 25], S: [37, 35], E: [41, 48], W: [47, 60], P: [40, 60], K: [57, 60], A: [80, 57], T: [83, 51], X: [79, 61] },
    b: { H: [37, 25], S: [37, 35], E: [41, 48], W: [47, 60], P: [40, 60], K: [57, 60], A: [55, 83], T: [61, 87], X: [59, 80] },
  },
  puente: {
    props: FLOOR, eq: null,
    a: { H: [15, 87], S: [24, 89], E: [32, 90], W: [40, 90], P: [46, 89], K: [62, 74], A: [68, 90], T: [75, 91], X: [46, 85] },
    b: { H: [15, 87], S: [24, 88], E: [32, 90], W: [40, 90], P: [45, 73], K: [62, 70], A: [68, 90], T: [75, 91], X: [45, 69] },
  },
  flexiones: {
    props: '<line x1="4" y1="81" x2="96" y2="81" class="f-floor"/>', eq: null,
    a: { H: [18, 54], S: [26, 58], E: [27, 69], W: [27, 80], P: [54, 64], K: [71, 70], A: [87, 75], T: [89, 80], X: [0, 0] },
    b: { H: [18, 70], S: [26, 73], E: [37, 71], W: [27, 80], P: [54, 75], K: [71, 77], A: [87, 78], T: [89, 80], X: [0, 0] },
  },
  'face-pull': {
    props: FLOOR + '<rect x="86" y="2" width="6" height="91" class="f-rack"/>', eq: 'cable', anchor: [86, 20],
    a: { H: [46, 14], S: [46, 24], E: [58, 23], W: [70, 21], P: [45, 53], K: [48, 72], A: [46, 91], T: [54, 92], X: [70, 21] },
    b: { H: [46, 14], S: [46, 24], E: [38, 17], W: [52, 14], P: [45, 53], K: [48, 72], A: [46, 91], T: [54, 92], X: [52, 14] },
  },
  encogimientos: {
    props: FLOOR, eq: 'db-v',
    a: { H: [50, 15], S: [50, 26], E: [50, 40], W: [50, 54], P: [50, 54], K: [51, 72], A: [49, 91], T: [57, 92], X: [50, 56] },
    b: { H: [50, 12], S: [50, 21], E: [50, 35], W: [50, 49], P: [50, 54], K: [51, 72], A: [49, 91], T: [57, 92], X: [50, 51] },
  },
  frontales: {
    props: FLOOR, eq: 'db',
    a: { H: [48, 14], S: [48, 24], E: [49, 39], W: [50, 54], P: [48, 53], K: [50, 72], A: [48, 91], T: [56, 92], X: [50, 55] },
    b: { H: [48, 14], S: [48, 24], E: [62, 24], W: [76, 24], P: [48, 53], K: [50, 72], A: [48, 91], T: [56, 92], X: [77, 24] },
  },
  'remo-menton': {
    props: FLOOR, eq: 'bar',
    a: { H: [49, 14], S: [49, 24], E: [50, 39], W: [52, 54], P: [49, 53], K: [51, 72], A: [49, 91], T: [57, 92], X: [53, 55] },
    b: { H: [49, 14], S: [49, 24], E: [40, 21], W: [54, 28], P: [49, 53], K: [51, 72], A: [49, 91], T: [57, 92], X: [55, 28] },
  },
};

const SVGNS = 'http://www.w3.org/2000/svg';
const mk = (tag, cls, parent) => { const e = document.createElementNS(SVGNS, tag); if (cls) e.setAttribute('class', cls); parent.append(e); return e; };
const setLine = (l, p, q) => { l.setAttribute('x1', p[0]); l.setAttribute('y1', p[1]); l.setAttribute('x2', q[0]); l.setAttribute('y2', q[1]); };
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const mirror = (p, cx) => [2 * cx - p[0], p[1]];

function buildFigure(id, eqOverride) {
  if (!FIGS[id]) return null;
  const def = eqOverride === undefined ? FIGS[id] : { ...FIGS[id], eq: eqOverride };
  const svg = document.createElementNS(SVGNS, 'svg');
  svg.setAttribute('viewBox', '0 0 100 100');
  svg.setAttribute('class', 'fig');
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = def.props;
  const cable = def.eq === 'cable' ? mk('line', 'f-cable', svg) : null;
  const eqLayer = mk('g', null, svg); // el peso va detrás del cuerpo
  const body = mk('g', 'f-body', svg);
  const back = body; // de frente los dos lados se ven igual
  const L = {};
  for (const k of ['neck', 'torso', 'arm', 'fore', 'thigh', 'shin', 'foot']) L[k] = mk('line', null, body);
  if (def.a.K2) {
    // Segunda pierna (atrás), por ejemplo la que va apoyada en el banco en la búlgara.
    const far = mk('g', 'f-back', svg);
    svg.insertBefore(far, body);
    for (const k of ['thigh2', 'shin2', 'foot2']) L[k] = mk('line', null, far);
  }
  if (def.front) {
    for (const k of ['arm2', 'fore2', 'thigh2', 'shin2', 'foot2']) L[k] = mk('line', null, back);
    L.shoulders = mk('line', null, body);
    L.hips = mk('line', null, body);
  }
  const head = mk('circle', 'f-head', svg);
  head.setAttribute('r', 5.5);
  let eq = null;
  if (def.eq === 'bar') { eq = mk('circle', 'f-eq', eqLayer); eq.setAttribute('r', 7); }
  if (def.eq === 'ez') { eq = mk('circle', 'f-eq', eqLayer); eq.setAttribute('r', 5); }
  if (def.eq === 'pad') { eq = mk('circle', 'f-pad', svg); eq.setAttribute('r', 4); }
  if (def.eq === 'cable') { eq = mk('rect', 'f-eq', svg); eq.setAttribute('width', 7); eq.setAttribute('height', 3); eq.setAttribute('rx', 1.5); }
  if (def.eq === 'db' || def.eq === 'db-v') { eq = mk('rect', 'f-eq', eqLayer); eq.setAttribute('rx', 1.5); }
  if (def.eq === 'plate') { eq = mk('line', 'f-plate', svg); }
  const eq2 = def.front && def.eq === 'db' ? mk('rect', 'f-eq', svg) : null;
  if (eq2) eq2.setAttribute('rx', 1.5);

  const placeDb = (el, p, vertical) => {
    const w = vertical ? 4 : 9;
    const h = vertical ? 9 : 4;
    el.setAttribute('width', w); el.setAttribute('height', h);
    el.setAttribute('x', p[0] - w / 2); el.setAttribute('y', p[1] - h / 2);
  };

  function pose(t) {
    const p = {};
    for (const k of Object.keys(def.a)) p[k] = lerp(def.a[k], def.b[k], t);
    let S = p.S;
    let P = p.P;
    if (def.front) {
      const cx = p.S[0];
      const SL = [cx - 8, S[1] + 2];
      const SR = [cx + 8, S[1] + 2];
      const PL = [cx - 5, P[1]];
      const PR = [cx + 5, P[1]];
      setLine(L.shoulders, SL, SR);
      setLine(L.hips, PL, PR);
      setLine(L.arm2, SR, mirror(p.E, cx)); setLine(L.fore2, mirror(p.E, cx), mirror(p.W, cx));
      setLine(L.thigh2, PR, mirror(p.K, cx)); setLine(L.shin2, mirror(p.K, cx), mirror(p.A, cx)); setLine(L.foot2, mirror(p.A, cx), mirror(p.T, cx));
      if (eq2) placeDb(eq2, mirror(p.X, cx));
      S = SL; P = PL;
    }
    if (p.K2) { setLine(L.thigh2, p.P, p.K2); setLine(L.shin2, p.K2, p.A2); setLine(L.foot2, p.A2, p.T2); }
    setLine(L.neck, p.S, p.H);
    setLine(L.torso, p.S, p.P);
    setLine(L.arm, S, p.E); setLine(L.fore, p.E, p.W);
    setLine(L.thigh, P, p.K); setLine(L.shin, p.K, p.A); setLine(L.foot, p.A, p.T);
    head.setAttribute('cx', p.H[0]); head.setAttribute('cy', p.H[1]);
    if (cable) setLine(cable, def.anchor, p.W);
    if (!eq) return;
    if (def.eq === 'bar' || def.eq === 'ez' || def.eq === 'pad') { eq.setAttribute('cx', p.X[0]); eq.setAttribute('cy', p.X[1]); }
    if (def.eq === 'cable') { eq.setAttribute('x', p.W[0] - 3.5); eq.setAttribute('y', p.W[1] - 1.5); }
    if (def.eq === 'db') placeDb(eq, p.X);
    if (def.eq === 'db-v') placeDb(eq, p.X, true);
    if (def.eq === 'plate') {
      // Plataforma de la prensa: perpendicular a la pierna, apoyada en los pies.
      const dx = p.A[0] - p.K[0]; const dy = p.A[1] - p.K[1]; const n = Math.hypot(dx, dy) || 1;
      const ux = -dy / n * 11; const uy = dx / n * 11;
      setLine(eq, [p.X[0] - ux, p.X[1] - uy], [p.X[0] + ux, p.X[1] + uy]);
    }
  }

  pose(0);
  svg._pose = pose;
  svg._period = def.slow ? 4000 : 2600;
  return svg;
}

// Animación: va del inicio al final y vuelve, con pausas en los extremos.
// Solo se animan las figuras que están en pantalla.
const visibleFigs = new Set();
const io = typeof IntersectionObserver === 'function'
  ? new IntersectionObserver((entries) => entries.forEach((e) => (e.isIntersecting ? visibleFigs.add(e.target) : visibleFigs.delete(e.target))))
  : null;
const ease = (x) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2);
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function watchFigure(svg) {
  if (reduceMotion) { svg._pose(1); return; }
  if (io) io.observe(svg); else visibleFigs.add(svg);
}

function frame(now) {
  for (const svg of visibleFigs) {
    const ph = (now % svg._period) / svg._period; // 0..1
    // 0–0.15 quieto abajo, 0.15–0.5 sube, 0.5–0.65 quieto arriba, 0.65–1 baja
    let t;
    if (ph < 0.15) t = 0;
    else if (ph < 0.5) t = ease((ph - 0.15) / 0.35);
    else if (ph < 0.65) t = 1;
    else t = 1 - ease((ph - 0.65) / 0.35);
    svg._pose(t);
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
