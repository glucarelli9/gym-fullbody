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

// Alternativas por ejercicio (mismo músculo). Heredan series, repeticiones y descanso salvo que digan otra cosa.
// `fig` es la figura que se dibuja y `eq` cambia el peso (db = mancuernas, bar = barra).
const ALTS = {
  sentadilla: [
    { id: 'smith', name: 'Sentadilla en máquina Smith', fig: 'sentadilla', cue: 'La barra va guiada: pies un poco adelante de la barra, bajá controlado hasta 90° o más.' },
    { id: 'goblet', name: 'Sentadilla goblet', fig: 'sentadilla', eq: 'db-v', reps: '10–12', rest: 90, cue: 'Mancuerna pegada al pecho, codos adentro de las rodillas, bajá con el torso erguido.' },
  ],
  prensa: [
    { id: 'extension', name: 'Extensión de cuádriceps', fig: 'extension', reps: '12–15', rest: 60, cue: 'Espalda pegada al respaldo, extendé las piernas del todo y bajá lento.' },
    { id: 'zancadas', name: 'Zancadas con mancuernas', fig: 'bulgara', eq: 'db-v', reps: '10 por pierna', rest: 75, cue: 'Paso largo adelante, bajá hasta que la rodilla de atrás casi toque el piso y volvé.' },
  ],
  banca: [
    { id: 'banca-mancuernas', name: 'Press plano con mancuernas', fig: 'banca', eq: 'db', reps: '8–10', cue: 'Bajá las mancuernas a los costados del pecho con los codos a 45° y subí juntándolas.' },
    { id: 'press-maquina', name: 'Press de pecho en máquina', fig: 'banca', reps: '8–12', rest: 90, cue: 'Asiento con las manijas a la altura del pecho. Empujá sin despegar la espalda.' },
    { id: 'flexiones', name: 'Flexiones de brazos', fig: 'flexiones', reps: 'al fallo', rest: 75, noWeight: true, cue: 'Manos un poco más anchas que los hombros, cuerpo recto, bajá hasta casi tocar el piso con el pecho.' },
  ],
  inclinado: [
    { id: 'inclinado-barra', name: 'Press inclinado con barra', fig: 'inclinado', eq: 'bar', cue: 'Banco a 30°, la barra baja a la parte alta del pecho.' },
    { id: 'inclinado-maquina', name: 'Press inclinado en máquina', fig: 'inclinado', eq: null, cue: 'Empujá hacia arriba y adelante sin despegar la espalda.' },
  ],
  rumano: [
    { id: 'rumano-mancuernas', name: 'Peso muerto rumano con mancuernas', fig: 'rumano', eq: 'db-v', cue: 'Igual que con barra: cadera atrás, mancuernas pegadas a las piernas, espalda recta.' },
    { id: 'curl-femoral-sentado', name: 'Curl femoral sentado', fig: 'curl-sentado', reps: '10–15', rest: 75, cue: 'Muslos trabados con la almohadilla, llevá los talones hacia abajo y atrás.' },
    { id: 'puente', name: 'Puente de glúteo en el piso', fig: 'puente', reps: '12–15', rest: 60, cue: 'Acostado boca arriba, pies apoyados, subí la cadera apretando glúteos y femorales.' },
  ],
  'curl-femoral': [
    { id: 'curl-femoral-sentado2', name: 'Curl femoral sentado', fig: 'curl-sentado', cue: 'Muslos trabados con la almohadilla, llevá los talones hacia abajo y atrás.' },
    { id: 'rumano-liviano', name: 'Rumano con mancuernas liviano', fig: 'rumano', eq: 'db-v', reps: '12–15', cue: 'Peso liviano y lento, buscando estirar el femoral.' },
  ],
  jalon: [
    { id: 'dominadas', name: 'Dominadas', fig: 'dominadas', reps: 'al fallo', rest: 120, noWeight: true, cue: 'Colgado con agarre ancho, subí hasta pasar el mentón por la barra. Si no salen, usá la máquina asistida.' },
    { id: 'jalon-cerrado', name: 'Jalón con agarre cerrado', fig: 'jalon', cue: 'Manija en V, llevala al pecho con los codos pegados al cuerpo.' },
  ],
  remo: [
    { id: 'remo-mancuerna', name: 'Remo con mancuerna a una mano', fig: 'remo', eq: 'db-v', reps: '10 por brazo', cue: 'Rodilla y mano apoyadas en el banco, llevá la mancuerna a la cadera.' },
    { id: 'remo-polea', name: 'Remo sentado en polea', fig: 'remo-polea', reps: '10–12', cue: 'Espalda recta, llevá la manija al ombligo juntando las escápulas.' },
  ],
  militar: [
    { id: 'militar-barra', name: 'Press militar con barra', fig: 'militar', eq: 'bar', cue: 'La barra sale desde la clavícula y sube por delante de la cara.' },
    { id: 'militar-maquina', name: 'Press de hombros en máquina', fig: 'militar', eq: null, cue: 'Empujá hacia arriba sin trabar los codos.' },
  ],
  laterales: [
    { id: 'laterales-polea', name: 'Elevación lateral en polea', fig: 'laterales', cue: 'De costado a la polea, subí el brazo hasta la altura del hombro.' },
    { id: 'laterales-maquina', name: 'Elevación lateral en máquina', fig: 'laterales', eq: null, cue: 'Codos contra las almohadillas, subí hasta la altura de los hombros.' },
  ],
  'curl-barra': [
    { id: 'curl-mancuernas', name: 'Curl con mancuernas', fig: 'curl-barra', eq: 'db', cue: 'Girá la palma hacia arriba al subir. Codos quietos.' },
    { id: 'curl-polea', name: 'Curl en polea', fig: 'curl-barra', eq: null, cue: 'Tensión constante: subí y bajá lento sin mover los codos.' },
  ],
  martillo: [
    { id: 'concentrado', name: 'Curl concentrado', fig: 'martillo', cue: 'Sentado, codo apoyado en la cara interna del muslo, subí lento.' },
    { id: 'martillo-cuerda', name: 'Curl martillo en polea con cuerda', fig: 'martillo', eq: null, cue: 'Cuerda abajo, palmas mirándose, subí sin mover los codos.' },
  ],
  polea: [
    { id: 'polea-cuerda', name: 'Extensión en polea con cuerda', fig: 'polea', cue: 'Abajo separá las puntas de la cuerda para apretar más el tríceps.' },
    { id: 'fondos', name: 'Fondos en paralelas', fig: 'fondos', reps: 'al fallo', rest: 90, noWeight: true, cue: 'Torso erguido, bajá hasta 90° en los codos y subí sin trabar.' },
  ],
  frances: [
    { id: 'tras-nuca', name: 'Extensión tras nuca con mancuerna', fig: 'frances', eq: 'db-v', cue: 'Sentado, mancuerna detrás de la cabeza, extendé los brazos hacia arriba con los codos quietos.' },
    { id: 'fondos-banco', name: 'Fondos en banco', fig: 'fondos', reps: '10–15', noWeight: true, cue: 'Manos en el borde del banco, bajá doblando los codos hacia atrás.' },
  ],
  'talones-pie': [
    { id: 'talones-prensa', name: 'Talones en prensa', fig: 'prensa', cue: 'Solo las puntas de los pies en la plataforma, empujá con los tobillos.' },
  ],
  'talones-sentado': [
    { id: 'talones-una-pierna', name: 'Talones a una pierna con mancuerna', fig: 'talones-pie', reps: '12 por pierna', cue: 'Parado en un escalón, una pierna por vez, subí y bajá completo.' },
  ],
  plancha: [
    { id: 'crunch', name: 'Abdominales en el piso', fig: 'crunch', reps: '15–20', cue: 'Rodillas flexionadas, subí los hombros del piso apretando el abdomen. Sin tirar del cuello.' },
    { id: 'plancha-lateral', name: 'Plancha lateral', fig: 'plancha', reps: '30 s por lado', cue: 'Apoyado en un antebrazo, cuerpo recto de costado, cadera arriba.' },
  ],
  'piernas-colgado': [
    { id: 'crunch-inverso', name: 'Crunch inverso en el piso', fig: 'crunch', reps: '12–15', cue: 'Acostado, llevá las rodillas al pecho despegando la cadera del piso.' },
    { id: 'rodillas-paralelas', name: 'Elevación de rodillas en paralelas', fig: 'piernas-colgado', cue: 'Antebrazos apoyados, subí las rodillas al pecho sin balancearte.' },
  ],
  'hip-thrust': [
    { id: 'hip-thrust-maquina', name: 'Hip thrust en máquina', fig: 'hip-thrust', cue: 'Mismo movimiento con la máquina: subí la cadera y apretá arriba.' },
    { id: 'puente-gluteo', name: 'Puente de glúteo con barra en el piso', fig: 'puente', eq: 'bar', reps: '12–15', cue: 'Espalda en el piso, barra sobre la cadera, subí apretando glúteos.' },
  ],
  bulgara: [
    { id: 'zancadas-gluteo', name: 'Zancadas hacia atrás', fig: 'bulgara', cue: 'Paso largo hacia atrás, torso un poco inclinado adelante para cargar el glúteo.' },
    { id: 'step-up', name: 'Subidas al banco (step-up)', fig: 'bulgara', reps: '10 por pierna', cue: 'Subí al banco empujando con el talón de la pierna de adelante.' },
  ],
};

// Más ejercicios por grupo muscular: todo lo que aparece al tocar "Cambiar" (junto con los de arriba).
// fig: null = sin animación propia (se muestra un cartel en su lugar).
const MORE = {
  pecho: [
    { id: 'aperturas', name: 'Aperturas con mancuernas', fig: 'banca', eq: 'db', reps: '10–12', rest: 75, cue: 'Codos apenas flexionados, abrí los brazos en arco hasta sentir el pecho y cerrá arriba.' },
    { id: 'peck-deck', name: 'Peck deck (mariposa)', fig: 'banca', eq: null, reps: '12–15', rest: 60, cue: 'Antebrazos o manos en las manijas, juntá los brazos adelante y volvé lento.' },
    { id: 'cruce-poleas', name: 'Cruce de poleas', fig: 'polea', reps: '12–15', rest: 60, cue: 'Un paso adelante, llevá las manijas desde arriba hacia el centro, a la altura del ombligo.' },
    { id: 'declinado', name: 'Press declinado', fig: 'banca', reps: '8–12', cue: 'Banco declinado, la barra baja a la parte baja del pecho.' },
    { id: 'fondos-pecho', name: 'Fondos para pecho', fig: 'fondos', reps: 'al fallo', rest: 90, noWeight: true, cue: 'Inclinate hacia adelante y abrí un poco los codos para cargar el pecho.' },
    { id: 'pullover', name: 'Pullover con mancuerna', fig: 'frances', eq: 'db-v', reps: '10–12', rest: 60, cue: 'Acostado, llevá la mancuerna por detrás de la cabeza con los brazos casi rectos y volvé.' },
  ],
  espalda: [
    { id: 'face-pull', name: 'Face pull', fig: 'face-pull', reps: '12–15', rest: 60, cue: 'Polea alta con cuerda: tirá hacia la cara separando las manos y con los codos altos.' },
    { id: 'dominadas-supinas', name: 'Dominadas supinas (chin-up)', fig: 'dominadas', reps: 'al fallo', rest: 120, noWeight: true, cue: 'Palmas hacia vos, agarre al ancho de hombros, subí hasta pasar el mentón.' },
    { id: 'remo-t', name: 'Remo en T', fig: 'remo', reps: '8–10', cue: 'Pecho apoyado o torso a 45°, llevá la manija al pecho apretando la espalda.' },
    { id: 'remo-maquina', name: 'Remo en máquina', fig: 'remo-polea', reps: '10–12', cue: 'Pecho contra el respaldo, tirá con los codos hacia atrás.' },
    { id: 'pullover-polea', name: 'Pullover en polea alta', fig: 'polea', reps: '12–15', rest: 60, cue: 'Brazos casi rectos, bajá la barra en arco hasta los muslos sintiendo los dorsales.' },
    { id: 'jalon-unilateral', name: 'Jalón a una mano', fig: 'jalon', reps: '10–12 por brazo', cue: 'Una manija, llevá el codo hacia la cadera.' },
    { id: 'hiperextensiones', name: 'Hiperextensiones (lumbares)', fig: 'rumano', eq: null, reps: '12–15', rest: 60, noWeight: true, cue: 'En el banco romano, bajá con la espalda recta y subí hasta alinear el cuerpo.' },
    { id: 'encogimientos', name: 'Encogimientos (trapecio)', fig: 'encogimientos', reps: '12–15', rest: 60, cue: 'Mancuernas a los costados, subí los hombros hacia las orejas y bajá lento.' },
  ],
  hombros: [
    { id: 'arnold', name: 'Press Arnold', fig: 'militar', reps: '8–12', cue: 'Arrancá con las palmas hacia vos y girá las muñecas mientras subís.' },
    { id: 'frontales', name: 'Elevaciones frontales', fig: 'frontales', reps: '10–12', rest: 60, cue: 'Subí la mancuerna adelante hasta la altura de los ojos, sin balancearte.' },
    { id: 'pajaros', name: 'Pájaros (deltoide posterior)', fig: 'laterales', reps: '12–15', rest: 60, cue: 'Inclinado hacia adelante, abrí los brazos hacia los costados apretando la parte de atrás del hombro.' },
    { id: 'face-pull-hombro', name: 'Face pull', fig: 'face-pull', reps: '12–15', rest: 60, cue: 'Polea alta con cuerda: tirá hacia la cara con los codos altos. Trabaja el hombro de atrás.' },
    { id: 'remo-menton', name: 'Remo al mentón', fig: 'remo-menton', reps: '10–12', rest: 60, cue: 'Agarre al ancho de hombros, subí la barra pegada al cuerpo hasta el pecho, codos arriba.' },
    { id: 'posterior-maquina', name: 'Deltoide posterior en máquina', fig: 'laterales', eq: null, reps: '12–15', rest: 60, cue: 'Mirando al respaldo de la mariposa, abrí los brazos hacia atrás.' },
  ],
  biceps: [
    { id: 'predicador', name: 'Curl en banco Scott (predicador)', fig: 'curl-barra', eq: 'ez', reps: '8–12', cue: 'Brazos apoyados en el atril, bajá hasta casi estirar y subí sin despegar.' },
    { id: 'curl-inclinado', name: 'Curl en banco inclinado', fig: 'curl-barra', eq: 'db', reps: '10–12', cue: 'Recostado a 45°, brazos colgando atrás del cuerpo: estira mucho el bíceps.' },
    { id: 'curl-21', name: 'Curl 21', fig: 'curl-barra', reps: '21 (7+7+7)', cue: '7 de abajo a la mitad, 7 de la mitad arriba y 7 completas.' },
    { id: 'curl-araña', name: 'Curl araña', fig: 'curl-barra', eq: 'db', reps: '10–12', cue: 'Boca abajo en un banco inclinado, brazos colgando, subí sin mover los codos.' },
    { id: 'curl-invertido', name: 'Curl invertido (antebrazo)', fig: 'curl-barra', reps: '10–12', cue: 'Palmas hacia abajo, subí la barra con los codos quietos.' },
  ],
  triceps: [
    { id: 'press-cerrado', name: 'Press de banca agarre cerrado', fig: 'banca', reps: '8–10', rest: 90, cue: 'Manos al ancho de hombros, codos pegados al cuerpo al bajar.' },
    { id: 'patada', name: 'Patada de tríceps', fig: 'remo', eq: 'db-v', reps: '12–15', rest: 60, cue: 'Inclinado, codo pegado al cuerpo, extendé el brazo hacia atrás.' },
    { id: 'polea-una-mano', name: 'Extensión en polea a una mano', fig: 'polea', reps: '12 por brazo', rest: 45, cue: 'Agarre invertido o neutro, extendé del todo sin mover el codo.' },
    { id: 'tras-nuca-polea', name: 'Extensión tras nuca en polea', fig: 'frances', eq: null, reps: '10–12', rest: 60, cue: 'De espaldas a la polea, extendé los brazos hacia adelante y arriba.' },
    { id: 'diamante', name: 'Flexiones diamante', fig: 'flexiones', reps: 'al fallo', rest: 60, noWeight: true, cue: 'Manos juntas formando un diamante debajo del pecho.' },
  ],
  quads: [
    { id: 'hack', name: 'Sentadilla hack', fig: 'sentadilla', eq: null, reps: '8–12', cue: 'Espalda apoyada en la máquina, bajá profundo con los pies a la altura de los hombros.' },
    { id: 'frontal', name: 'Sentadilla frontal', fig: 'sentadilla', reps: '6–8', cue: 'Barra sobre los hombros adelante, codos altos y torso bien erguido.' },
    { id: 'prensa-una', name: 'Prensa a una pierna', fig: 'prensa', reps: '10 por pierna', cue: 'Un pie en el centro de la plataforma, bajá controlado.' },
    { id: 'sissy', name: 'Sentadilla sissy', fig: 'sentadilla', eq: null, reps: '10–15', rest: 60, noWeight: true, cue: 'Talones arriba, llevá las rodillas adelante y el torso atrás. Agarrate de algo.' },
    { id: 'step-up-quads', name: 'Subidas al banco (step-up)', fig: 'bulgara', reps: '10 por pierna', cue: 'Subí al banco empujando con la pierna de adelante, sin impulsarte con la de atrás.' },
  ],
  femoral: [
    { id: 'convencional', name: 'Peso muerto convencional', fig: 'rumano', reps: '5–6', rest: 180, cue: 'Barra pegada a las canillas, espalda recta, empujá el piso con las piernas.' },
    { id: 'buenos-dias', name: 'Buenos días', fig: 'rumano', eq: null, reps: '10–12', cue: 'Barra en la espalda, inclinate llevando la cadera atrás con las rodillas apenas flexionadas.' },
    { id: 'nordico', name: 'Curl nórdico', fig: 'curl-femoral', eq: null, reps: '5–8', rest: 90, noWeight: true, cue: 'De rodillas con los talones trabados, bajá el cuerpo lo más lento que puedas.' },
    { id: 'curl-pie', name: 'Curl femoral de pie', fig: 'curl-femoral', reps: '12 por pierna', rest: 60, cue: 'Una pierna por vez, llevá el talón a la cola.' },
    { id: 'peso-muerto-piernas-rigidas', name: 'Peso muerto piernas rígidas', fig: 'rumano', reps: '8–10', cue: 'Como el rumano pero con las piernas más rectas: estirá bien el femoral.' },
  ],
  gluteo: [
    { id: 'patada-gluteo', name: 'Patada de glúteo en polea', fig: null, reps: '12–15 por pierna', rest: 45, cue: 'Tobillera en la polea baja, llevá la pierna hacia atrás apretando el glúteo.' },
    { id: 'abduccion', name: 'Abducción en máquina', fig: null, reps: '15–20', rest: 45, cue: 'Sentado, abrí las piernas contra las almohadillas y volvé lento.' },
    { id: 'sumo', name: 'Peso muerto sumo', fig: 'rumano', reps: '6–8', rest: 150, cue: 'Piernas bien abiertas, puntas afuera, agarre entre las piernas.' },
    { id: 'hip-thrust-una', name: 'Hip thrust a una pierna', fig: 'hip-thrust', eq: null, reps: '10 por pierna', rest: 60, cue: 'Igual que el hip thrust con una sola pierna apoyada.' },
    { id: 'frog-pump', name: 'Frog pumps', fig: 'puente', reps: '20–30', rest: 45, noWeight: true, cue: 'Plantas de los pies juntas y rodillas abiertas, subí la cadera rápido.' },
  ],
  pantorrillas: [
    { id: 'talones-smith', name: 'Talones en Smith', fig: 'talones-pie', eq: 'bar', cue: 'Barra en la espalda, puntas en un escalón, subí y bajá completo.' },
    { id: 'burrito', name: 'Talones tipo burro (donkey)', fig: 'talones-pie', eq: null, reps: '15–20', cue: 'Inclinado hacia adelante con la cadera flexionada, subí a puntas de pie.' },
    { id: 'tibial', name: 'Elevación de puntas (tibial)', fig: 'talones-sentado', eq: null, reps: '15–20', rest: 45, noWeight: true, cue: 'Apoyado en la pared, levantá las puntas de los pies hacia las canillas.' },
  ],
  abdomen: [
    { id: 'rueda', name: 'Rueda abdominal', fig: 'plancha', reps: '8–12', rest: 60, noWeight: true, cue: 'De rodillas, rodá hacia adelante con el abdomen apretado y volvé sin arquear la espalda.' },
    { id: 'crunch-polea', name: 'Crunch en polea', fig: 'crunch', reps: '12–15', rest: 60, cue: 'De rodillas frente a la polea alta, llevá los codos a las rodillas enrollando la espalda.' },
    { id: 'russian', name: 'Russian twist', fig: 'crunch', reps: '20 (10 por lado)', rest: 45, cue: 'Sentado con los pies arriba, girá el torso de lado a lado.' },
    { id: 'bicicleta', name: 'Bicicleta', fig: 'crunch', reps: '20 por lado', rest: 45, noWeight: true, cue: 'Codo hacia la rodilla contraria, alternando como pedaleando.' },
    { id: 'toes-to-bar', name: 'Pies a la barra (toes to bar)', fig: 'piernas-colgado', reps: '8–12', rest: 75, noWeight: true, cue: 'Colgado, subí los pies hasta tocar la barra.' },
    { id: 'escaladores', name: 'Escaladores (mountain climbers)', fig: 'flexiones', reps: '30–40 s', rest: 45, noWeight: true, cue: 'En posición de flexión, llevá las rodillas al pecho alternando rápido.' },
    { id: 'dead-bug', name: 'Dead bug', fig: null, reps: '10 por lado', rest: 45, noWeight: true, cue: 'Boca arriba, estirá brazo y pierna contrarios sin despegar la zona lumbar del piso.' },
    { id: 'hollow', name: 'Hollow hold', fig: 'plancha', reps: '20–40 s', rest: 45, noWeight: true, cue: 'Boca arriba, hombros y piernas despegados del piso, lumbar pegada.' },
  ],
};

// Todos los ejercicios posibles para un grupo (originales, alternativas y extras), sin repetir.
function poolFor(group) {
  const base = EXERCISES.filter((e) => e.group === group);
  const list = [...base, ...base.flatMap((b) => ALTS[b.id] || []), ...(MORE[group] || [])];
  const seen = new Set();
  return list.filter((x) => (seen.has(x.name) ? false : seen.add(x.name)));
}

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
  { id: 'push', name: 'Pecho + hombros + tríceps', desc: 'Día de empuje', groups: ['pecho', 'hombros', 'triceps'] },
  { id: 'pull', name: 'Espalda + bíceps', desc: 'Día de tirón, con abdomen', groups: ['espalda', 'biceps', 'abdomen'] },
  { id: 'legs', name: 'Piernas + glúteos', desc: 'Cuádriceps, femoral, glúteos y pantorrillas', groups: ['quads', 'femoral', 'gluteo', 'pantorrillas'] },
  { id: 'upper', name: 'Tren superior', desc: 'Pecho, espalda, hombros y brazos', groups: ['pecho', 'espalda', 'hombros', 'biceps', 'triceps'] },
  { id: 'chestarms', name: 'Pecho + brazos', desc: 'Pecho, bíceps y tríceps', groups: ['pecho', 'biceps', 'triceps'] },
  { id: 'arms', name: 'Hombros + brazos', desc: 'Hombros, bíceps y tríceps', groups: ['hombros', 'biceps', 'triceps'] },
];

// Qué conviene después de cada entrenamiento (rotación empuje → tirón → piernas → full body).
const NEXT = { full: 'push', push: 'pull', pull: 'legs', legs: 'full', upper: 'legs', chestarms: 'pull', arms: 'legs', custom: 'full' };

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
  return order.map((g) => ({ group: g, items: EXERCISES.filter((e) => e.group === g).map(effective) }));
}

// Ejercicio que se hace en ese lugar: el original o la alternativa elegida (se recuerda).
function effective(base) {
  const pick = state.swaps[base.id];
  const alt = pick && pick !== base.id ? poolFor(base.group).find((a) => a.id === pick) : null;
  return alt ? { ...base, fig: undefined, eq: undefined, noWeight: undefined, ...alt, slot: base.id, fig: alt.fig === undefined ? alt.id : alt.fig } : { ...base, slot: base.id };
}

// ---------- Estado ----------
const KEY = 'fullbody-v1';
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
const state = Object.assign({
  done: {}, weights: {}, lastWeights: {}, history: [], startedAt: null, hideInstall: false,
  preset: 'full', groups: PRESETS[0].groups, restMode: 'rec', swaps: {}, active: null,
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

// ---------- Pantalla de inicio ----------
const presetById = (id) => PRESETS.find((p) => p.id === id);
const estimate = (groups) => buildBlocks(groups).flatMap((b) => b.items).reduce((t, it) => t + it.sets * (40 + restOf(it)), 0);
const countEx = (groups) => buildBlocks(groups).reduce((n, b) => n + b.items.length, 0);
let customSel = [];

function daysAgo(iso) {
  const d = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
  return d <= 0 ? 'hoy' : d === 1 ? 'ayer' : `hace ${d} días`;
}

function groupDots(groups) {
  return groups.map((g) => `<span class="dot ${GROUPS[g].zone}">${GROUPS[g].name}</span>`).join('');
}

function recommendation() {
  const last = state.history[0];
  if (!last) return { preset: presetById('full'), why: 'Para arrancar, todo el cuerpo.' };
  const lastPreset = PRESETS.find((p) => p.name === last.routine || p.id === last.preset);
  const id = NEXT[lastPreset ? lastPreset.id : 'custom'];
  return { preset: presetById(id), why: `La última vez hiciste ${last.routine} (${daysAgo(last.date)}).` };
}

function renderHome() {
  // Entrenamiento en curso
  const n = ROUTINE.reduce((acc, it) => acc + doneCount(it), 0);
  $('resume').innerHTML = anyProgress()
    ? `<button class="resume"><span>Entrenamiento en curso</span><strong>${routineName()}</strong><em>${n} de ${totalSets} series · Seguir →</em></button>`
    : '';
  const resumeBtn = $('resume').querySelector('button');
  if (resumeBtn) resumeBtn.onclick = () => show('workout');

  // Recomendado
  const r = recommendation();
  $('reco').innerHTML = `
    <button class="reco ${r.preset.id}">
      <span class="reco-tag">⭐ Recomendado hoy</span>
      <strong>${r.preset.name}</strong>
      <span class="reco-why">${r.why}</span>
      <span class="reco-groups">${groupDots(r.preset.groups)}</span>
      <span class="reco-go">${countEx(r.preset.groups)} ejercicios · ~${Math.round(estimate(r.preset.groups) / 60)} min <b>Empezar →</b></span>
    </button>`;
  $('reco').querySelector('button').onclick = () => startRoutine(r.preset.groups, r.preset.id);

  // Opciones
  const box = $('options');
  box.innerHTML = '';
  for (const p of PRESETS) {
    const b = document.createElement('button');
    b.className = 'option-card';
    b.innerHTML = `
      <strong>${p.name}</strong>
      <span class="oc-desc">${p.desc}</span>
      <span class="oc-groups">${groupDots(p.groups)}</span>
      <span class="oc-meta">${countEx(p.groups)} ejercicios · ~${Math.round(estimate(p.groups) / 60)} min</span>`;
    b.onclick = () => startRoutine(p.groups, p.id);
    box.append(b);
  }

  // Armar la mía
  const cg = $('custom-groups');
  cg.innerHTML = '';
  for (const [id, g] of Object.entries(GROUPS)) {
    const b = document.createElement('button');
    b.className = `gchip ${g.zone}` + (customSel.includes(id) ? ' on' : '');
    b.textContent = g.name;
    b.onclick = () => {
      customSel = customSel.includes(id) ? customSel.filter((x) => x !== id) : [...customSel, id];
      renderHome();
    };
    cg.append(b);
  }
  const cs = $('custom-start');
  cs.disabled = customSel.length === 0;
  cs.textContent = customSel.length
    ? `Empezar · ${countEx(customSel)} ejercicios · ~${Math.round(estimate(customSel) / 60)} min`
    : 'Elegí al menos un grupo';
}

$('custom-start').onclick = () => {
  if (!customSel.length) return;
  const match = PRESETS.find((p) => p.groups.length === customSel.length && p.groups.every((x) => customSel.includes(x)));
  startRoutine(customSel, match ? match.id : 'custom');
};

function startRoutine(groups, presetId) {
  const same = presetId === state.preset && groups.length === state.groups.length && groups.every((g) => state.groups.includes(g));
  if (anyProgress() && !same) {
    if (!confirm(`Tenés ${routineName()} a medias. ¿Empezar ${presetId === 'custom' ? 'otra rutina' : presetById(presetId).name} y borrar lo de hoy?`)) return;
  }
  if (!same) {
    state.groups = [...groups];
    state.preset = presetId;
    state.done = {};
    state.startedAt = null;
    state.active = null;
    stopTimer();
  }
  save();
  render();
  show('workout');
}

function show(screen) {
  $('home').hidden = screen !== 'home';
  $('workout').hidden = screen !== 'workout';
  if (screen === 'home') { renderHome(); $('nowbar').hidden = true; }
  else { const p = presetById(state.preset); $('title').textContent = routineName(); $('routine-desc').textContent = p ? p.desc : GROUPS_TXT(); refresh(); }
  window.scrollTo(0, 0);
}
const GROUPS_TXT = () => state.groups.map((g) => GROUPS[g].name).join(', ');

$('btn-home').onclick = () => show('home');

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
  el.id = `ex-${it.slot}`;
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
          <button class="chip swap">⇄ Cambiar</button>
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

  const figId = it.fig === undefined ? it.slot : it.fig;
  const fig = figId && typeof buildFigure === 'function' ? buildFigure(figId, it.eq) : null;
  if (fig) { el.querySelector('.fig-box').append(fig); watchFigure(fig); } else el.querySelector('.fig-box').classList.add('nofig');
  const swapBtn = el.querySelector('.swap');
  if (swapBtn) swapBtn.onclick = (e) => { e.stopPropagation(); openSwap(it); };
  // Tocar la tarjeta la marca como "el que estoy haciendo" (y si estaba terminada, la vuelve a abrir).
  el.onclick = (e) => {
    if (e.target.closest('button, input')) return;
    el.classList.remove('done');
    setActive(it.slot);
  };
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
  state.active = it.slot;
  btn.classList.toggle('on', arr[s]);
  save();
  if (!arr[s]) { refresh(); return; }
  if (navigator.vibrate) navigator.vibrate(30);
  if (!isDone(it)) {
    refresh();
    startTimer(restOf(it), null, `Sigue la serie ${doneCount(it) + 1} de ${it.sets} · ${it.name}`);
    return;
  }
  // Terminó el ejercicio: pasa al siguiente que falte (después de este en la lista).
  const idx = ROUTINE.indexOf(it);
  const next = ROUTINE.slice(idx + 1).find((x) => !isDone(x)) || ROUTINE.find((x) => !isDone(x));
  state.active = next ? next.slot : null;
  save();
  startTimer(restOf(it), next, null);
  setTimeout(() => {
    refresh();
    if (next) $(`ex-${next.slot}`).scrollIntoView({ behavior: 'smooth', block: 'start' });
    else $('btn-finish').scrollIntoView({ behavior: 'smooth' });
  }, 350);
}

function nextExercise() { return ROUTINE.find((it) => !isDone(it)); }

// El ejercicio que estoy haciendo: el que toqué (si no está terminado) o el primero que falte.
function getCurrent() {
  return ROUTINE.find((it) => it.slot === state.active && !isDone(it)) || nextExercise();
}

function setActive(slot) {
  state.active = slot;
  save();
  refresh();
}

function refresh() {
  const n = ROUTINE.reduce((acc, it) => acc + doneCount(it), 0);
  const current = getCurrent();
  const started = n > 0 || !!state.active;
  for (const it of ROUTINE) {
    const el = $(`ex-${it.slot}`);
    if (isDone(it) && it.slot !== state.active) el.classList.add('done');
    if (!isDone(it)) el.classList.remove('done');
    el.classList.toggle('current', it === current);
    el.querySelector('.now').hidden = !(it === current && started);
  }
  updateNowbar(current, started);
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
  const cur = getCurrent();
  if (cur) $(`ex-${cur.slot}`).scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ---------- Barra fija "Haciendo ahora" ----------
// Aparece arriba cuando la tarjeta del ejercicio actual no se ve en pantalla.
let nowItem = null;
let nowCardVisible = true;
const nowObserver = typeof IntersectionObserver === 'function'
  ? new IntersectionObserver((entries) => {
    for (const e of entries) if (e.target.id === `ex-${nowItem && nowItem.slot}`) nowCardVisible = e.isIntersecting && e.intersectionRatio > 0.25;
    showNowbar();
  }, { threshold: [0, 0.25, 0.5] })
  : null;
let nowStarted = false;

function updateNowbar(current, started) {
  nowStarted = started;
  if (nowItem !== current) {
    if (nowObserver) nowObserver.disconnect();
    nowItem = current;
    nowCardVisible = true;
    if (current && nowObserver) nowObserver.observe($(`ex-${current.slot}`));
  }
  if (current) {
    $('nowbar').className = `nowbar ${zoneOf(current)}`;
    $('nowbar-name').textContent = current.name;
    $('nowbar-sets').textContent = `${doneCount(current)}/${current.sets}`;
  }
  showNowbar();
}

function showNowbar() {
  $('nowbar').hidden = !(nowItem && nowStarted && !nowCardVisible) || $('workout').hidden;
}

$('nowbar-go').onclick = () => scrollToCurrent();
$('nowbar-check').onclick = () => {
  if (!nowItem) return;
  const arr = state.done[nowItem.id] || [];
  const s = Array.from({ length: nowItem.sets }, (_, k) => k).find((k) => !arr[k]);
  if (s === undefined) return;
  toggleSet(nowItem, s, $(`ex-${nowItem.slot}`).querySelectorAll('.set')[s]);
};


// ---------- Cambiar ejercicio ----------
function openSwap(current) {
  const base = EXERCISES.find((e) => e.id === current.slot);
  const others = ROUTINE.filter((x) => x.group === base.group && x.slot !== current.slot).map((x) => x.id);
  const options = poolFor(base.group).map((a) => (a.id === base.id
    ? { ...base, slot: base.id }
    : { ...base, fig: undefined, eq: undefined, noWeight: undefined, ...a, slot: base.id, fig: a.fig === undefined ? a.id : a.fig }));
  $('swap-sub').textContent = `${GROUPS[base.group].name} · ${options.length} ejercicios para elegir`;
  const list = $('swap-list');
  list.innerHTML = '';
  for (const op of options) {
    const b = document.createElement('button');
    const taken = others.includes(op.id);
    b.className = 'option' + (op.id === current.id ? ' on' : '') + (taken ? ' taken' : '');
    b.disabled = taken;
    const tag = op.id === current.id ? ' · elegido' : taken ? ' · ya está en tu rutina' : op.id === base.id ? ' · original' : '';
    b.innerHTML = `<div class="option-fig"></div><div><strong>${op.name}</strong><span>${op.sets} × ${op.reps}${op.noWeight ? ' · sin peso' : ''}${tag}</span></div>`;
    const fig = op.fig && typeof buildFigure === 'function' ? buildFigure(op.fig, op.eq) : null;
    if (fig) { b.querySelector('.option-fig').append(fig); watchFigure(fig); } else b.querySelector('.option-fig').classList.add('nofig');
    b.onclick = () => {
      if (op.id !== current.id) {
        if (doneCount(current) > 0 && !confirm('Ya marcaste series de este ejercicio. ¿Cambiarlo igual?')) return;
        delete state.done[current.id];
        if (op.id === base.id) delete state.swaps[base.id]; else state.swaps[base.id] = op.id;
        save();
        render();
      }
      $('swap').close();
    };
    list.append(b);
  }
  $('swap').showModal();
  list.scrollTop = 0;
}
$('swap-close').onclick = () => $('swap').close();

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
$('timer-skip').onclick = () => stopTimer();
document.addEventListener('touchstart', () => {
  try { audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)(); audioCtx.resume(); } catch {}
}, { once: true });

// ---------- Terminar / historial ----------
function resetSession() {
  state.done = {};
  state.weights = {};
  state.startedAt = null;
  state.active = null;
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
  state.history.unshift({ date: new Date().toISOString(), routine: routineName(), preset: state.preset, sets: n, total: totalSets, minutes });
  state.history = state.history.slice(0, 60);
  resetSession();
  show('home');
};

$('btn-reset').onclick = () => { if (confirm('¿Borrar las series de hoy sin guardar?')) resetSession(); };

const openHistory = () => {
  $('history-list').innerHTML = state.history.length
    ? state.history.map((h) => {
      const day = new Date(h.date).toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'short' });
      return `<li><strong>${day}</strong>${h.routine || 'Full Body'} · ${h.sets} de ${h.total} series${h.minutes ? ` · ${h.minutes} min` : ''}</li>`;
    }).join('')
    : '<li>Todavía no terminaste ningún entrenamiento.</li>';
  $('history').showModal();
};
$('btn-history').onclick = openHistory;
$('btn-history-home').onclick = openHistory;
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

render();
show(anyProgress() ? 'workout' : 'home');
