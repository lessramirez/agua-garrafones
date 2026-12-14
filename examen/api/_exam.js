// Contenido del examen y clave de respuestas.
// Los archivos que empiezan con "_" no se publican como rutas: la clave nunca llega al navegador.

const PERSONAJES = ['Miguel Hidalgo y Costilla', 'Benito Juárez', 'Cuauhtémoc', 'José María Morelos'];
const BANCO = ['Mesoamérica', 'Chinampas', 'Evangelización', 'Conservadores', 'Tratado de Guadalupe Hidalgo'];

const EXAM = {
  title: 'Examen Extraordinario: Historia de México I',
  description: 'Lee con atención cada sección y responde según se indica. Cuentas con 1 hora para concluir tu evaluación.',
  minutes: 60,
  sections: [
    {
      title: 'Sección I. Opción múltiple',
      note: '5 puntos, 1 punto cada una. Elige una opción.',
      questions: [
        { id: 'mc1', type: 'choice', points: 1,
          text: '¿Cuál es la explicación científica más aceptada sobre cómo se pobló el continente americano?',
          options: ['A través de migraciones desde Oceanía por mar', 'Mediante el cruce del Estrecho de Bering desde Asia', 'Surgimiento de civilizaciones autóctonas en el sur', 'Traslado en embarcaciones desde Europa'],
          answer: 'Mediante el cruce del Estrecho de Bering desde Asia' },
        { id: 'mc2', type: 'choice', points: 1,
          text: 'Es considerada la "Cultura Madre" de Mesoamérica por el desarrollo de la agricultura, basamentos piramidales y cabezas colosales durante el periodo Preclásico:',
          options: ['Mexica', 'Olmeca', 'Tolteca', 'Zapoteca'], answer: 'Olmeca' },
        { id: 'mc3', type: 'choice', points: 1,
          text: 'Escuela mexica donde los jóvenes del pueblo (macehualtin) recibían adiestramiento militar y disciplina de trabajo:',
          options: ['Calmécac', 'Telpochcalli', 'Colegio de San Ildefonso', 'Calmécac Imperial'], answer: 'Telpochcalli' },
        { id: 'mc4', type: 'choice', points: 1,
          text: 'Hecho histórico ocurrido el 13 de agosto de 1521 que marcó el fin del imperio mexica e inició el dominio español:',
          options: ['Caída de México-Tenochtitlan', 'Llegada de la expedición a Veracruz', 'Noche Triste', 'Grito de Dolores'],
          answer: 'Caída de México-Tenochtitlan' },
        { id: 'mc5', type: 'choice', points: 1,
          text: 'Grupo social virreinal formado por hijos de españoles nacidos en América, con acceso a educación y riqueza pero excluidos de los puestos políticos de mayor jerarquía:',
          options: ['Peninsulares', 'Indígenas', 'Criollos', 'Mestizos'], answer: 'Criollos' },
      ],
    },
    {
      title: 'Sección II. Relación de columnas',
      note: '4 puntos, 1 punto cada una. Selecciona el personaje histórico que protagonizó cada acontecimiento o documento clave.',
      questions: [
        { id: 'rc1', type: 'select', points: 1, options: PERSONAJES, answer: 'José María Morelos',
          text: 'Redactó los "Sentimientos de la Nación" (1813), declarando la independencia absoluta de España y la abolición de las castas.' },
        { id: 'rc2', type: 'select', points: 1, options: PERSONAJES, answer: 'Miguel Hidalgo y Costilla',
          text: 'Encabezó el levantamiento armado el 16 de septiembre de 1810 e impulsó la abolición de la esclavitud en Guadalajara.' },
        { id: 'rc3', type: 'select', points: 1, options: PERSONAJES, answer: 'Cuauhtémoc',
          text: 'Último tlatoani mexica que dirigió la defensa heroica de Tenochtitlan ante el sitio de las tropas españolas.' },
        { id: 'rc4', type: 'select', points: 1, options: PERSONAJES, answer: 'Benito Juárez',
          text: 'Líder liberal que encabezó la Guerra de Reforma, impulsó el Registro Civil y defendió la República Restaurada en 1867.' },
      ],
    },
    {
      title: 'Sección III. Completa las frases',
      note: '5 puntos, 1 punto cada una. Elige la palabra del banco que completa cada frase: ' + BANCO.join(' · '),
      questions: [
        { id: 'fc1', type: 'select', points: 1, options: BANCO, answer: 'Mesoamérica',
          text: 'Área cultural con clima templado/cálido donde florecieron los pueblos sedentarios, la milpa y el urbanismo:' },
        { id: 'fc2', type: 'select', points: 1, options: BANCO, answer: 'Chinampas',
          text: 'Sistema de cultivo flotante sobre el lago de Texcoco desarrollado por los mexicas para alta producción agrícola:' },
        { id: 'fc3', type: 'select', points: 1, options: BANCO, answer: 'Evangelización',
          text: 'Proceso conducido por las órdenes religiosas franciscanas, dominicas y agustinas para implantar el catolicismo en la Colonia:' },
        { id: 'fc4', type: 'select', points: 1, options: BANCO, answer: 'Conservadores',
          text: 'Bando político del siglo XIX que defendía la República Central o Monarquía, mantenimiento de fueros e Iglesia católica como única:' },
        { id: 'fc5', type: 'select', points: 1, options: BANCO, answer: 'Tratado de Guadalupe Hidalgo',
          text: 'Acuerdo firmado en 1848 tras la invasión de EE. UU. en el cual México fue forzado a ceder más de la mitad de su territorio:' },
      ],
    },
    {
      title: 'Sección IV. Lectura y análisis histórico',
      note: '2 puntos, 1 punto cada una. Lee detenidamente el siguiente texto y responde las dos preguntas.',
      reading: 'Tras consumarse la Independencia en 1821, México atravesó casi cincuenta años de inestabilidad política. La falta de consenso sobre el modelo de gobierno dividió al país entre dos proyectos opuestos: los Liberales, quienes buscaban constituir una República Federal con libertades civiles y separación de la Iglesia del Estado; y los Conservadores, partidarios del orden tradicional, centralista y con respaldo de las instituciones coloniales. Esta fragmentación interna mermó la defensa del país, facilitando las intervenciones de potencias extranjeras como la pérdida de Texas (1836), la guerra con EE. UU. (1846-1848) y la ocupación francesa (1862-1867).',
      questions: [
        { id: 'ab1', type: 'open', points: 1,
          text: 'Según el texto, ¿cuál fue la causa principal por la que México se volvió un país vulnerable ante las potencias extranjeras durante el siglo XIX?',
          criteria: 'Menciona la inestabilidad política, la división interna entre liberales y conservadores o la falta de consenso sobre el modelo de gobierno.' },
        { id: 'ab2', type: 'open', points: 1,
          text: 'Explica brevemente una diferencia central entre lo que buscaba el proyecto Liberal y lo que defendía el proyecto Conservador:',
          criteria: 'Contrasta ambos proyectos (ej. República Federal / separación Iglesia-Estado / libertades civiles en los liberales frente a gobierno centralista / mantener privilegios o tradiciones en los conservadores).' },
      ],
    },
  ],
};

const ALL_QUESTIONS = EXAM.sections.flatMap((s) => s.questions);
const MAX_POINTS = ALL_QUESTIONS.reduce((t, q) => t + q.points, 0);

// Versión sin respuestas ni criterios, para la alumna.
function publicExam() {
  return {
    title: EXAM.title, description: EXAM.description, minutes: EXAM.minutes,
    sections: EXAM.sections.map((s) => ({
      title: s.title, note: s.note, reading: s.reading,
      questions: s.questions.map(({ answer, criteria, ...q }) => q),
    })),
  };
}

// Calificación: automática para las cerradas, la de la maestra para las abiertas.
function grade(sub) {
  const answers = sub.answers || {};
  const manual = sub.manual || {};
  let auto = 0, manualPts = 0, pendientes = 0;
  const detail = ALL_QUESTIONS.map((q) => {
    const given = answers[q.id] ?? '';
    if (q.type === 'open') {
      const m = manual[q.id];
      if (typeof m === 'number') manualPts += m; else pendientes++;
      return { id: q.id, given, score: typeof m === 'number' ? m : null };
    }
    const ok = given === q.answer;
    if (ok) auto += q.points;
    return { id: q.id, given, correct: q.answer, ok };
  });
  const total = auto + manualPts;
  return { auto, manual: manualPts, total, max: MAX_POINTS, pendientes,
    calificacion: Math.round((total / MAX_POINTS) * 100) / 10, detail };
}

module.exports = { EXAM, ALL_QUESTIONS, MAX_POINTS, publicExam, grade };
