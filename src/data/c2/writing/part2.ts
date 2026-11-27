import type { PartInfo, WritingTask } from '../../../types'

const W: [number, number] = [280, 320]
const t = (id: string, title: string, focus: string, prompt: string, plan: string[]): WritingTask => ({
  id,
  kind: 'writing',
  title,
  focus,
  prompt: `${prompt}\n\nWrite your answer in 280–320 words in an appropriate style.`,
  plan,
})

export const c2Article: PartInfo = {
  slug: 'article',
  name: 'Article',
  nameEs: 'Artículo, Part 2 (a elegir)',
  summary: 'Part 2, a elegir, 280–320 palabras',
  suggestedMinutes: 45,
  words: W,
  theory: [
    {
      title: 'Qué es',
      points: [
        'Un texto para una revista, un periódico o una web. Su objetivo es interesar y mantener la atención del lector, además de informar u opinar.',
        'En C2 se espera un estilo con personalidad: ironía, imágenes, preguntas retóricas y un tono adaptado al público.',
        'Entre 280 y 320 palabras.',
      ],
    },
    {
      title: 'Estructura',
      points: [
        'Título atractivo, que puede jugar con las palabras.',
        'Apertura que enganche: una anécdota, una pregunta, una afirmación sorprendente.',
        'Desarrollo en dos o tres párrafos, cada uno con una idea clara y ejemplos concretos.',
        'Cierre memorable: vuelve a la imagen del principio, lanza una reflexión o una pregunta.',
      ],
    },
    {
      title: 'Recursos de estilo',
      points: [
        'Preguntas retóricas: Who among us has not…?',
        'Inversión para enfatizar: Rarely has a trend divided opinion so sharply.',
        'Expresiones idiomáticas bien usadas: the elephant in the room, a double-edged sword.',
        'Variedad en la longitud de las frases: una frase corta tras varias largas da fuerza.',
      ],
    },
    {
      title: 'Errores típicos',
      points: [
        'Escribirlo como un essay académico, sin voz propia.',
        'Abusar de las expresiones idiomáticas hasta que suenan forzadas.',
        'No responder a todos los puntos que pide el enunciado.',
      ],
    },
  ],
  model: {
    prompt: `An international magazine has invited readers to submit articles with the title "The skill nobody teaches". Write an article describing a skill you believe is undervalued, explaining why it matters and suggesting how people might develop it.`,
    text: `The skill nobody teaches

We spend years at school learning to solve equations and analyse poems, yet nobody ever sits us down and teaches us how to disagree. This strikes me as a curious omission, since few skills shape our lives quite so profoundly.

Consider how most arguments actually unfold. One person states a view; the other, rather than engaging with it, waits impatiently for a chance to restate their own. Voices rise, positions harden, and both parties walk away more convinced than ever that they were right. Multiply this by millions of conversations, online and off, and it is hardly surprising that public debate so often resembles a shouting match.

Disagreeing well is not the same as being polite, still less as giving in. It means listening closely enough to describe your opponent's position in terms they would recognise, separating the idea from the person who holds it, and being genuinely open to the possibility that you are wrong. That last requirement is the hardest. Admitting error feels like defeat, when in fact it is the whole point of discussion: if neither side can ever be persuaded, why talk at all?

So how might we learn? Schools could introduce structured debates in which pupils are required to argue the side they disagree with, an exercise that is uncomfortable but remarkably illuminating. As adults, we might try a simple rule: before responding to someone, summarise what they have said and ask whether you have understood correctly. It slows conversations down, which is precisely the point.

None of this will end conflict, nor should it. Disagreement is the engine of progress. But an engine needs oil as well as fuel, and at the moment we seem to have plenty of the latter and very little of the former.`,
    comments: [
      'El título y la apertura plantean una paradoja que engancha: aprendemos de todo menos a discrepar.',
      'Cada párrafo tiene una función clara: describir el problema, definir la habilidad, proponer cómo aprenderla y cerrar.',
      'Responde a las tres partes del enunciado: qué habilidad, por qué importa y cómo desarrollarla.',
      'Recursos de C2: pregunta retórica, "still less as giving in", "precisely the point" y una metáfora final (engine, oil, fuel).',
      'Registro: personal y reflexivo, adecuado para una revista.',
    ],
  },
  checklist: [
    'Tiene un título atractivo y una apertura que engancha.',
    'He respondido a todos los puntos del enunciado.',
    'Cada párrafo desarrolla una idea con ejemplos.',
    'El tono es adecuado para el público de la publicación.',
    'He usado recursos de estilo variados sin forzarlos.',
    'He escrito entre 280 y 320 palabras.',
  ],
  exercises: [
    t('c2-wr-ar-1', 'A place that changed me', 'Experiencia personal', `A travel magazine is running a series called "A place that changed me". Write an article about a place that had a significant effect on you, describing the place and explaining how and why it changed your outlook.`, ['Título evocador.', 'Apertura con una imagen o un momento concreto del lugar.', 'Descripción viva del lugar (sentidos, detalles).', 'Cómo cambió tu forma de ver las cosas, con ejemplos.', 'Cierre que vuelva a la imagen inicial.']),
    t('c2-wr-ar-2', 'Is ambition overrated?', 'Opinión', `An online magazine for young professionals has asked readers to contribute articles answering the question "Is ambition overrated?". Write an article giving your views, with reference to your own experience or observations.`, ['Título con gancho, quizá una pregunta o un juego de palabras.', 'Plantea la pregunta con una anécdota.', 'Ventajas de la ambición.', 'Sus costes (salud, relaciones, satisfacción).', 'Tu postura matizada y un cierre memorable.']),
    t('c2-wr-ar-3', 'The objects we keep', 'Reflexión', `A cultural magazine is publishing a special issue on memory. Write an article about the objects people choose to keep, considering why we hold on to certain things and what they reveal about us.`, ['Apertura con un objeto concreto (tuyo o de alguien cercano).', 'Por qué guardamos cosas: recuerdos, identidad, miedo a olvidar.', 'Qué dicen de nosotros esos objetos.', 'Contraste con la cultura de "deshacerse de todo".', 'Reflexión final.']),
    t('c2-wr-ar-4', 'Slow living', 'Estilo de vida', `A lifestyle website has invited articles on the "slow living" movement, which encourages people to do fewer things more mindfully. Write an article assessing whether this movement offers a realistic alternative to modern life, or is simply a luxury for the privileged.`, ['Título irónico o sugerente.', 'Qué es el "slow living", con un ejemplo.', 'Sus beneficios reales.', 'La crítica: ¿un lujo para quien puede permitírselo?', 'Tu valoración y cierre.']),
  ],
}

export const c2Letter: PartInfo = {
  slug: 'letter',
  name: 'Letter',
  nameEs: 'Carta, Part 2 (a elegir)',
  summary: 'Part 2, a elegir, 280–320 palabras',
  suggestedMinutes: 45,
  words: W,
  theory: [
    {
      title: 'Qué es',
      points: [
        'En C2 suele ser una carta formal: a un periódico, a una institución, a un responsable político o a una empresa.',
        'El objetivo es persuadir, quejarse, proponer o responder a algo publicado. El registro debe ser formal pero natural, nunca rígido.',
        'Entre 280 y 320 palabras.',
      ],
    },
    {
      title: 'Estructura',
      points: [
        'Saludo: Dear Sir or Madam, / Dear Editor, / Dear Ms Taylor,',
        'Primer párrafo: por qué escribes (I am writing in response to… / with regard to…).',
        'Cuerpo: dos o tres párrafos con argumentos, ejemplos y, si procede, propuestas concretas.',
        'Cierre: lo que esperas que ocurra y una fórmula de despedida (Yours faithfully, si no sabes el nombre; Yours sincerely, si lo sabes).',
      ],
    },
    {
      title: 'Frases útiles',
      points: [
        'I am writing to express my concern regarding… · I read with interest your article on…',
        'While I appreciate that…, I cannot help feeling that… · It is difficult to overstate…',
        'I would urge you to reconsider… · I trust that you will give this matter your serious consideration.',
      ],
    },
    {
      title: 'Errores típicos',
      points: [
        'Un tono agresivo o, al contrario, demasiado servil.',
        'Mezclar registros (contracciones y coloquialismos en una carta formal).',
        'No dejar claro qué quieres que haga el destinatario.',
      ],
    },
  ],
  model: {
    prompt: `You have read an article in a local newspaper announcing that the council plans to close the town's public library and replace it with a "digital information point" in the shopping centre. Write a letter to the editor responding to the article, explaining why you disagree with the plan and suggesting alternatives.`,
    text: `Dear Editor,

I read with dismay your report of the council's plan to close the central library and replace it with a "digital information point" in the shopping centre. While I appreciate the financial pressures facing local authorities, I believe this decision rests on a fundamental misunderstanding of what a library is for.

The council's case appears to be that books are now available online and that the library is therefore an expensive anachronism. This argument ignores the many people for whom the library is far more than a collection of books. For older residents, it is often their only regular source of social contact. For students from crowded homes, it offers a quiet place to work. For those without a computer or reliable internet connection, it is the gateway to job applications and public services. A screen in a shopping centre, surrounded by noise and commercial pressure, can provide none of these things.

Nor is the financial argument as compelling as it first appears. Libraries reduce isolation, support literacy and help people into work, all of which save public money in the long run. Closing one may balance this year's budget, but the hidden costs will be paid for years to come.

I do not suggest that nothing should change. The library could share its building with other services, such as a health advice centre or a citizens' advice bureau, reducing costs while attracting new users. Volunteers could extend opening hours, and local businesses might be invited to sponsor specific programmes, such as homework clubs.

I would urge the council to consult residents properly before taking a step that, once taken, will be almost impossible to reverse.

Yours faithfully,
Daniel Ortega`,
    comments: [
      'El primer párrafo dice por qué escribe y adelanta su postura con cortesía ("While I appreciate…").',
      'Rebate el argumento del ayuntamiento con ejemplos concretos de quién usa la biblioteca.',
      'Ataca también el argumento económico ("Nor is the financial argument…"), con una inversión elegante.',
      'Propone alternativas realistas, como pide el enunciado, y cierra con una petición clara.',
      'Registro formal pero fluido, sin contracciones; "Yours faithfully" porque no conoce al editor por su nombre.',
    ],
  },
  checklist: [
    'Queda claro desde el principio por qué escribo.',
    'He dado argumentos con ejemplos y he respondido a todos los puntos.',
    'El registro es formal y coherente, sin contracciones.',
    'He hecho propuestas o peticiones concretas.',
    'Saludo y despedida adecuados (faithfully / sincerely).',
    'He escrito entre 280 y 320 palabras.',
  ],
  exercises: [
    t('c2-wr-le-1', 'A new airport runway', 'Carta a un periódico', `A national newspaper has published an editorial supporting the construction of a new runway at a major airport near where you live. Write a letter to the editor giving your views on the proposal, considering its economic and environmental implications.`, ['Dear Editor, + motivo de la carta.', 'Reconoce los argumentos económicos.', 'Tus objeciones (ruido, emisiones, calidad de vida).', 'Alternativas (tren, otros aeropuertos).', 'Cierre y Yours faithfully.']),
    t('c2-wr-le-2', 'A scholarship application', 'Carta a una fundación', `A charitable foundation offers scholarships for a year of study abroad to people who can show how the experience would benefit both themselves and their community. Write a letter of application to the foundation, explaining what you would study, why, and how your community would benefit.`, ['Dear Sir or Madam, + qué beca solicitas.', 'Qué estudiarías y dónde.', 'Por qué eres un buen candidato.', 'Cómo beneficiaría a tu comunidad a tu vuelta.', 'Cierre profesional.']),
    t('c2-wr-le-3', 'Complaint about a conference', 'Queja formal', `You recently attended an international conference which was poorly organised. Several advertised speakers did not appear, the venue was overcrowded and the promised materials were never provided. Write a letter to the organisers describing your experience and stating what action you expect them to take.`, ['Dear Ms… / Dear Sir or Madam, + motivo.', 'Los problemas, con detalles concretos.', 'Por qué es grave (coste, expectativas, viaje).', 'Qué esperas (reembolso parcial, materiales, explicación).', 'Cierre firme pero cortés.']),
    t('c2-wr-le-4', 'A proposal to the mayor', 'Carta a una autoridad', `Your city is considering how to spend a large sum of money it has received for "improving quality of life". Write a letter to the mayor proposing how the money should be spent and explaining why your proposal would benefit residents more than other options.`, ['Dear Mayor…, + motivo.', 'Tu propuesta concreta.', 'Beneficios para los vecinos, con ejemplos.', 'Por qué es mejor que otras opciones.', 'Cierre y petición.']),
  ],
}

export const c2Report: PartInfo = {
  slug: 'report',
  name: 'Report',
  nameEs: 'Informe, Part 2 (a elegir)',
  summary: 'Part 2, a elegir, 280–320 palabras',
  suggestedMinutes: 45,
  words: W,
  theory: [
    {
      title: 'Qué es',
      points: [
        'Un informe para un superior, una organización o un comité. Presenta hechos, los analiza y hace recomendaciones.',
        'Registro formal, impersonal y claro. Se valoran los encabezados y una organización fácil de seguir.',
        'Entre 280 y 320 palabras.',
      ],
    },
    {
      title: 'Estructura',
      points: [
        'Título y, si procede, a quién va dirigido (To:, From:, Subject:).',
        'Introducción: el propósito del informe y cómo se ha obtenido la información.',
        'Secciones con encabezados: hallazgos, problemas, ventajas e inconvenientes…',
        'Recomendaciones o conclusión: propuestas concretas y justificadas.',
      ],
    },
    {
      title: 'Frases útiles',
      points: [
        'The aim of this report is to… · This report is based on interviews with…',
        'It emerged that… · A significant proportion of respondents… · By far the most common complaint was…',
        'It is therefore recommended that… · Should these measures be implemented, …',
      ],
    },
    {
      title: 'Errores típicos',
      points: [
        'Escribir un essay de opinión en lugar de un informe con datos y recomendaciones.',
        'Usar un tono personal o emocional.',
        'Recomendaciones vagas sin relación con lo analizado.',
      ],
    },
  ],
  model: {
    prompt: `You work for a large company which recently allowed staff to work from home for up to three days a week. Your manager has asked you to write a report assessing the effects of this policy on staff and on the business, and making recommendations for the future.`,
    text: `Report on the hybrid working policy

Introduction
The aim of this report is to assess the impact of the hybrid working policy introduced six months ago and to recommend whether, and in what form, it should continue. It is based on an anonymous staff survey, completed by 312 employees, and on performance data supplied by department heads.

Effects on staff
The policy has been overwhelmingly popular. Over eighty per cent of respondents stated that it had improved their work-life balance, citing reduced commuting time and greater flexibility as the main benefits. A notable minority, however, reported feeling isolated, and this was particularly marked among employees who joined the company during the period under review. Several commented that they had found it difficult to learn informally from more experienced colleagues.

Effects on the business
Contrary to initial concerns, productivity has not declined. Most departments reported stable or slightly improved output, and sickness absence has fallen by around fifteen per cent. On the other hand, managers in two departments expressed concern that collaboration on complex projects had become slower, and that spontaneous exchanges of ideas had largely disappeared.

Recommendations
In view of these findings, it is recommended that the policy be retained, with three adjustments. Firstly, each team should agree on fixed "anchor days" when all members are present, to support collaboration. Secondly, new employees should be expected to work in the office for most of their first three months, with a designated mentor. Finally, the policy should be reviewed again in a year's time, with particular attention to its long-term effects on teamwork and staff development.

Should these measures be implemented, the company is likely to retain the considerable benefits of hybrid working while addressing its main drawbacks.`,
    comments: [
      'Encabezados claros y una introducción que explica el propósito y la fuente de los datos.',
      'Presenta hechos con cifras y matices ("A notable minority", "Contrary to initial concerns").',
      'Distingue efectos en el personal y en la empresa, como pide el enunciado.',
      'Las recomendaciones salen directamente de los problemas detectados.',
      'Registro formal e impersonal: pasivas, "it is recommended that the policy be retained" (subjuntivo), "Should these measures be implemented".',
    ],
  },
  checklist: [
    'Tiene título y encabezados claros.',
    'La introducción explica el propósito y la fuente de la información.',
    'He presentado hechos y los he analizado, sin opinar de forma personal.',
    'Las recomendaciones se basan en lo que he analizado.',
    'El registro es formal e impersonal.',
    'He escrito entre 280 y 320 palabras.',
  ],
  exercises: [
    t('c2-wr-re-1', 'A city festival', 'Informe para el ayuntamiento', `You were part of a team that helped organise a three-day international arts festival in your city. The city council has asked you to write a report evaluating the festival, covering its successes and problems, and recommending whether it should be held again.`, ['Título e introducción (propósito y fuentes).', 'Éxitos (público, economía, imagen).', 'Problemas (organización, quejas de vecinos).', 'Recomendaciones para la próxima edición.']),
    t('c2-wr-re-2', 'Staff training', 'Informe para la dirección', `Your company is considering how to improve the training it offers to staff. Your manager has asked you to write a report on the current training provision, identifying its strengths and weaknesses and recommending improvements.`, ['Introducción: propósito y método (encuesta, entrevistas).', 'Puntos fuertes de la formación actual.', 'Debilidades.', 'Recomendaciones concretas y justificadas.']),
    t('c2-wr-re-3', 'Student wellbeing', 'Informe para una universidad', `The university where you study is concerned about rising levels of stress among students. As a student representative, you have been asked to write a report for the university authorities outlining the main causes of stress and recommending measures to address them.`, ['Introducción y fuentes.', 'Causas principales (exámenes, dinero, soledad).', 'Servicios actuales y sus límites.', 'Recomendaciones.']),
    t('c2-wr-re-4', 'A tourist attraction', 'Informe para una organización', `A heritage organisation is concerned that visitor numbers at a historic site in your area have fallen sharply. You have been asked to write a report explaining the possible reasons for the decline and recommending ways to attract more visitors.`, ['Introducción.', 'Posibles causas del descenso.', 'Comparación con otros lugares que funcionan.', 'Recomendaciones.']),
  ],
}

export const c2Review: PartInfo = {
  slug: 'review',
  name: 'Review',
  nameEs: 'Reseña, Part 2 (a elegir)',
  summary: 'Part 2, a elegir, 280–320 palabras',
  suggestedMinutes: 45,
  words: W,
  theory: [
    {
      title: 'Qué es',
      points: [
        'Una reseña de un libro, una película, una exposición, un restaurante, una app… para una revista o web.',
        'Combina descripción, análisis y valoración, y suele terminar con una recomendación. En C2 a menudo se pide comparar dos cosas o valorar algo desde un ángulo concreto.',
        'Entre 280 y 320 palabras.',
      ],
    },
    {
      title: 'Estructura',
      points: [
        'Título que puede incluir el nombre de lo reseñado y una valoración implícita.',
        'Introducción: qué es y una primera impresión.',
        'Descripción breve, sin contar todo (en libros y películas, sin desvelar el final).',
        'Análisis: puntos fuertes y débiles, con ejemplos concretos.',
        'Conclusión: recomendación y a quién le gustará.',
      ],
    },
    {
      title: 'Vocabulario útil',
      points: [
        'Positivo: gripping, thought-provoking, deftly handled, a tour de force, beautifully understated.',
        'Negativo: laboured, heavy-handed, falls flat, overlong, fails to live up to the hype.',
        'Matizar: for all its flaws, … · What it lacks in…, it more than makes up for in…',
      ],
    },
    {
      title: 'Errores típicos',
      points: [
        'Contar el argumento entero en lugar de valorarlo.',
        'Valoraciones vagas (It was very good) sin ejemplos.',
        'Olvidar alguno de los aspectos que pide el enunciado.',
      ],
    },
  ],
  model: {
    prompt: `A literary magazine has asked readers to review a novel that has been adapted for the screen. Write a review of both the book and the adaptation, comparing them and saying which you would recommend and why.`,
    text: `The Remains of the Day: page and screen

Few novels seem less suited to the cinema than Kazuo Ishiguro's The Remains of the Day. Almost nothing happens in it. An ageing English butler, Stevens, takes a motoring trip across the country and reflects on his decades of service, gradually revealing, without ever quite admitting it, how much his devotion to duty has cost him. The drama lies entirely in what Stevens does not say.

On the page, this is achieved through an extraordinary feat of voice. Stevens narrates in a stiff, formal English that is often unintentionally comic, and the reader learns to read between his lines, sensing the regret beneath his careful sentences. It is a book that rewards patience, and its quiet final pages are among the most moving in modern fiction.

The film faced an obvious problem: how do you show a man's inner life when he refuses to reveal it? The answer, remarkably, was to trust the actors. Anthony Hopkins conveys Stevens's repressed emotion through the smallest of gestures, a hesitation here, a tightening of the jaw there, while Emma Thompson, as the housekeeper he cannot bring himself to love, provides the warmth he lacks. Their scenes together are almost unbearably tense.

What the film loses is the irony of the narration. Without Stevens's voice, the gentle humour of the novel largely disappears, and the political dimension, his blind loyalty to an employer who sympathised with fascism, is somewhat simplified.

Which to recommend? For all the film's virtues, the novel remains the richer experience, precisely because it forces the reader to do the work of interpretation. But the two complement each other beautifully. Read the book first; then watch the film and marvel at how much can be said without words.`,
    comments: [
      'El título indica que compara libro y película, como pide el enunciado.',
      'Describe el argumento sin desvelar el final y pasa enseguida a analizar.',
      'Compara con ejemplos concretos: la voz del narrador en el libro y la interpretación de los actores en la película.',
      'Valora lo que se pierde en la adaptación y termina con una recomendación clara y razonada.',
      'Vocabulario de C2: an extraordinary feat of voice, rewards patience, almost unbearably tense, for all the film\'s virtues.',
    ],
  },
  checklist: [
    'He descrito lo reseñado sin contarlo todo.',
    'He analizado puntos fuertes y débiles con ejemplos.',
    'He tratado todos los aspectos del enunciado (comparación, ángulo concreto…).',
    'Termino con una recomendación clara.',
    'He usado vocabulario evaluativo preciso.',
    'He escrito entre 280 y 320 palabras.',
  ],
  exercises: [
    t('c2-wr-rv-1', 'Two exhibitions', 'Comparación', `An arts website has asked readers to review two exhibitions or museums they have visited recently, comparing them and assessing how successfully each engages visitors.`, ['Título que mencione las dos.', 'Presenta brevemente cada una.', 'Compara cómo implican al visitante (diseño, información, interactividad).', 'Recomendación final.']),
    t('c2-wr-rv-2', 'A book that divided opinion', 'Libro', `A literary journal is publishing reviews of books that have divided critics. Write a review of a book that you think deserves either more or less praise than it has received, explaining your view.`, ['Título con tu valoración implícita.', 'Qué es el libro y por qué divide.', 'Tu análisis con ejemplos.', 'Conclusión: ¿sobrevalorado o infravalorado?']),
    t('c2-wr-rv-3', 'A series worth watching', 'Televisión', `An entertainment magazine has invited readers to review a television series that they believe has something important to say about society. Write a review of the series, explaining what it says and how effectively it says it.`, ['Título.', 'Presenta la serie sin destripar la trama.', 'Qué dice sobre la sociedad.', 'Cómo lo hace (guion, interpretación, ritmo) y sus fallos.', 'Recomendación.']),
    t('c2-wr-rv-4', 'A restaurant with a mission', 'Restaurante', `A food magazine is running a feature on restaurants that aim to do more than serve good food, for example by training disadvantaged people or using only local produce. Write a review of such a restaurant, assessing both the food and the success of its wider mission.`, ['Título.', 'El restaurante y su misión.', 'La comida y el servicio, con detalles.', 'Hasta qué punto cumple su misión.', 'Recomendación.']),
  ],
}
