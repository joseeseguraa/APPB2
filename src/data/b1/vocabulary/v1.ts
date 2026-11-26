import type { PartInfo } from '../../../types'
import { ch, er, g } from '../../helpers'

// B1 Vocabulary: palabras que van juntas y palabras que se confunden.

export const b1Phrasal: PartInfo = {
  slug: 'phrasal-verbs',
  name: 'Phrasal verbs',
  nameEs: 'Phrasal verbs esenciales',
  summary: 'get up, look for, give up, find out…',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Qué son',
      points: [
        'Verbo + partícula (up, out, on, off…) con un significado que a veces no se adivina: give up = dejar de hacer algo, rendirse.',
        'Algunos se pueden separar: Turn off the TV / Turn the TV off / Turn it off (con pronombre, siempre en medio).',
        'Otros no se separan: look after the baby / look after her.',
      ],
    },
    {
      title: 'Los más frecuentes en B1',
      points: [
        'Rutina: get up (levantarse), wake up (despertarse), go out (salir), get on / get off (subir / bajar de un bus o tren), put on / take off (ponerse / quitarse ropa).',
        'Buscar y descubrir: look for (buscar), look up (buscar en un diccionario o en internet), find out (averiguar), look forward to (tener ganas de).',
        'Relaciones: get on with (llevarse bien con), look after (cuidar), grow up (crecer), fall out with (enfadarse con).',
        'Otros: give up (dejar, rendirse), turn on / turn off (encender / apagar), turn up / turn down (subir / bajar el volumen), fill in (rellenar un formulario), run out of (quedarse sin), set off (salir de viaje).',
      ],
      examples: [{ en: 'I\'m looking for my keys.' }, { en: 'Can you turn it off?' }, { en: 'Can you turn off it?', wrong: true, es: 'Con pronombre, en medio: turn it off.' }],
    },
  ],
  exercises: [
    {
      id: 'b1-vo-ph-1',
      kind: 'choice',
      title: 'Elige el phrasal verb',
      focus: 'Significado',
      items: [
        ch('I can\'t find my glasses. Can you help me ___ them?', 'look for', ['look after', 'look up'], 'Buscar algo perdido: look for.'),
        ch('We\'ve ___ milk. Can you buy some?', 'run out of', ['given up', 'set off'], 'Quedarse sin: run out of.'),
        ch('My dad ___ smoking last year.', 'gave up', ['took off', 'turned down'], 'Dejar un hábito: give up.'),
        ch('Do you ___ well with your brother?', 'get on', ['get up', 'get off'], 'Llevarse bien: get on (well) with.'),
        ch('Please ___ this form and give it to the receptionist.', 'fill in', ['find out', 'put on'], 'Rellenar un formulario: fill in.'),
        ch('We need to ___ early to avoid the traffic.', 'set off', ['go off', 'take off'], 'Salir de viaje: set off.'),
      ],
    },
    {
      id: 'b1-vo-ph-2',
      kind: 'gap',
      title: 'Completa la partícula',
      focus: 'up, out, on, off, after',
      items: [
        g('I usually get ___ at seven o\'clock.', ['up'], 'Get up: levantarse.'),
        g('Could you look ___ my cat while I\'m on holiday?', ['after'], 'Look after: cuidar.'),
        g('It\'s cold. Put ___ your coat.', ['on'], 'Put on: ponerse ropa.'),
        g('I want to find ___ more about the course.', ['out'], 'Find out: averiguar, informarse.'),
        g('Please turn the music ___ . I\'m trying to sleep.', ['down', 'off'], 'Turn down: bajar el volumen (o turn off: apagar).'),
        g('She grew ___ in a small village.', ['up'], 'Grow up: crecer, criarse.'),
      ],
    },
    {
      id: 'b1-vo-ph-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('Please turn [off it]. It\'s too loud.', 'it off', 'Con pronombre, en medio: turn it off.'),
        er('I\'m looking forward to [see] you.', 'seeing', 'Look forward to + -ing.'),
        er('We got [out] the bus at the last stop.', 'off', 'Bajar de un bus: get off.'),
        er('She looks after her little sister after school.', null, 'La frase es correcta.'),
        er('Take [out] your shoes before you come in.', 'off', 'Quitarse ropa o zapatos: take off.'),
      ],
    },
  ],
}

export const b1Collocations: PartInfo = {
  slug: 'make-do-have-take',
  name: 'make, do, have, take',
  nameEs: 'Make, do, have, take y otras combinaciones',
  summary: 'make a mistake, do homework, have a shower, take a photo',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Make y do',
      points: [
        'make: crear o producir algo. make a cake, make a mistake, make a noise, make friends, make a decision, make a phone call, make plans, make money.',
        'do: tareas, trabajo y actividades en general. do homework, do the shopping, do the washing-up, do exercise, do a course, do your best, do someone a favour.',
      ],
      examples: [{ en: 'I made a lot of mistakes.' }, { en: 'I did a lot of mistakes.', wrong: true, es: 'Mistake va con make.' }],
    },
    {
      title: 'Have y take',
      points: [
        'have: comidas y experiencias. have breakfast, have a shower, have a party, have fun, have a good time, have a rest, have a problem.',
        'take: take a photo, take an exam, take a bus/train, take time, take care, take part in, take a seat.',
        'Otras: go shopping, go for a walk, pay attention, tell the truth, tell a joke, say goodbye.',
      ],
    },
  ],
  exercises: [
    {
      id: 'b1-vo-co-1',
      kind: 'choice',
      title: 'Elige el verbo',
      focus: 'Colocaciones',
      items: [
        ch('Can you ___ me a favour?', 'do', ['make', 'have'], 'Do someone a favour.'),
        ch('Let\'s ___ a photo of the view.', 'take', ['make', 'do'], 'Take a photo (en español "hacer una foto").'),
        ch('Did you ___ a good time at the party?', 'have', ['take', 'make'], 'Have a good time.'),
        ch('I need to ___ a decision soon.', 'make', ['do', 'take'], 'Make a decision.'),
        ch('She ___ exercise every morning.', 'does', ['makes', 'takes'], 'Do exercise.'),
        ch('Please ___ attention to the instructions.', 'pay', ['make', 'put'], 'Pay attention.'),
      ],
    },
    {
      id: 'b1-vo-co-2',
      kind: 'gap',
      title: 'Completa con make, do, have o take',
      focus: 'Colocaciones',
      items: [
        g('I always ___ a shower before breakfast.', ['have', 'take'], 'Have a shower (o take a shower, más americano).'),
        g('It\'s easy to ___ friends at university.', ['make'], 'Make friends.'),
        g('Have you ___ your homework yet?', ['done'], 'Do homework → done.'),
        g('How long does it ___ to get to the airport?', ['take'], 'Take time: tardar.'),
        g('Stop ___ so much noise!', ['making'], 'Make a noise.'),
        g('Would you like to ___ part in the competition?', ['take'], 'Take part in: participar.'),
      ],
    },
    {
      id: 'b1-vo-co-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('I [did] a mistake in the exam.', 'made', 'Make a mistake.'),
        er('Can I [make] a question?', 'ask', 'Ask a question (en español "hacer una pregunta").'),
        er('We [made] a party for my birthday.', 'had', 'Have a party.'),
        er('She does the shopping on Saturdays.', null, 'La frase es correcta.'),
        er('I want to [make] a photo of you.', 'take', 'Take a photo.'),
      ],
    },
  ],
}

export const b1Prepositions: PartInfo = {
  slug: 'prepositions',
  name: 'Prepositions',
  nameEs: 'Preposiciones',
  summary: 'at/on/in, interested in, good at, afraid of',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Tiempo: at, on, in',
      points: [
        'at + hora y momentos: at 6 o\'clock, at night, at the weekend, at Christmas.',
        'on + días y fechas: on Monday, on 3rd May, on my birthday.',
        'in + meses, años, estaciones y partes del día: in July, in 2010, in summer, in the morning.',
      ],
    },
    {
      title: 'Adjetivo + preposición',
      points: [
        'interested in · good at · bad at · afraid of · proud of · tired of · fond of · keen on · married to · different from · similar to · worried about · excited about · angry with (alguien) / about (algo) · famous for · responsible for',
        'Después de preposición, verbo en -ing: I\'m good at drawing.',
      ],
      examples: [{ en: 'She\'s interested in history.' }, { en: 'She\'s interested on history.', wrong: true, es: 'Interested IN.' }],
    },
    {
      title: 'Verbo + preposición',
      points: [
        'listen to · wait for · ask for · pay for · think about / of · depend on · belong to · agree with · arrive at (un edificio) / in (una ciudad) · look at',
        'Sin preposición: discuss something, enter a room, marry someone, phone someone.',
      ],
    },
  ],
  exercises: [
    {
      id: 'b1-vo-pr-1',
      kind: 'choice',
      title: 'Elige la preposición',
      focus: 'Tiempo y adjetivos',
      items: [
        ch('My birthday is ___ June.', 'in', ['on', 'at'], 'Meses: in.'),
        ch('The shop closes ___ 8 pm.', 'at', ['in', 'on'], 'Horas: at.'),
        ch('I\'m really bad ___ maths.', 'at', ['in', 'on'], 'Malo en algo: bad at.'),
        ch('Are you afraid ___ spiders?', 'of', ['from', 'with'], 'Afraid of.'),
        ch('We arrived ___ London at midnight.', 'in', ['at', 'to'], 'Arrive in + ciudad.'),
        ch('This bag belongs ___ my sister.', 'to', ['of', 'at'], 'Belong to.'),
      ],
    },
    {
      id: 'b1-vo-pr-2',
      kind: 'gap',
      title: 'Completa la preposición',
      focus: 'Verbos y adjetivos',
      items: [
        g('I\'m waiting ___ the bus.', ['for'], 'Wait for.'),
        g('She\'s very proud ___ her son.', ['of'], 'Proud of.'),
        g('What are you listening ___ ?', ['to'], 'Listen to.'),
        g('We usually go skiing ___ winter.', ['in'], 'Estaciones: in.'),
        g('Is your city famous ___ anything?', ['for'], 'Famous for.'),
        g('I\'ll see you ___ Monday.', ['on'], 'Días: on.'),
      ],
    },
    {
      id: 'b1-vo-pr-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('I\'m interested [on] photography.', 'in', 'Interested in.'),
        er('We\'re going to discuss [about] the problem.', 'discuss', '"Discuss" no lleva preposición.'),
        er('She married [with] a doctor.', 'married', '"Marry" no lleva preposición: she married a doctor.'),
        er('He\'s worried about his exams.', null, 'La frase es correcta.'),
        er('See you [in] the weekend!', 'at', 'At the weekend (en inglés británico).'),
      ],
    },
  ],
}

export const b1WordFormation: PartInfo = {
  slug: 'word-formation',
  name: 'Word formation',
  nameEs: 'Formación de palabras',
  summary: '-er, -tion, -ful, -less, un-, -ly',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Sufijos para sustantivos',
      points: [
        'Personas: -er / -or / -ist / -ian: teacher, actor, artist, musician.',
        'Cosas o ideas: -tion / -sion (education, decision), -ment (development), -ness (happiness), -ity (activity).',
      ],
    },
    {
      title: 'Sufijos para adjetivos',
      points: [
        '-ful (con): useful, careful, beautiful. -less (sin): useless, careless, homeless.',
        '-y: sunny, windy, healthy. -al: natural, musical. -ous: famous, dangerous. -able: comfortable, enjoyable.',
        '-ed / -ing: bored (aburrido, cómo te sientes) / boring (aburrido, cómo es algo). También interested/interesting, tired/tiring, excited/exciting.',
      ],
      examples: [{ en: 'The film was boring, so I was bored.' }, { en: 'I was boring in class.', wrong: true, es: 'Cómo te sientes: bored.' }],
    },
    {
      title: 'Prefijos negativos y adverbios',
      points: [
        'un- (unhappy, unusual), in- / im- (incorrect, impossible), dis- (dislike, disagree).',
        'Adverbios de modo: adjetivo + -ly: quick → quickly, careful → carefully, easy → easily. good → well.',
      ],
    },
  ],
  exercises: [
    {
      id: 'b1-vo-wf-1',
      kind: 'choice',
      title: 'Elige la palabra',
      focus: 'Sufijos y prefijos',
      items: [
        ch('The lesson was so ___ that I fell asleep.', 'boring', ['bored', 'bore'], 'Cómo es la clase: boring.'),
        ch('Be ___ ! The floor is wet.', 'careful', ['careless', 'carefully'], 'Imperativo con "be" + adjetivo: careful (con cuidado).'),
        ch('She sings really ___ .', 'well', ['good', 'goodly'], 'El adverbio de "good" es "well".'),
        ch('It\'s ___ to swim here. There are sharks.', 'dangerous', ['danger', 'dangerously'], 'Después de "It\'s", adjetivo: dangerous.'),
        ch('My brother is a professional ___ . He plays the piano.', 'musician', ['musical', 'musicist'], 'Persona que hace música: musician.'),
        ch('I\'m ___ with my results. I expected better marks.', 'unhappy', ['inhappy', 'dishappy'], 'Negativo de "happy": unhappy.'),
      ],
    },
    {
      id: 'b1-vo-wf-2',
      kind: 'gap',
      title: 'Forma la palabra',
      focus: 'Palabra entre paréntesis',
      items: [
        g('Thanks for your help. That was really ___ . (use)', ['useful', 'helpful'], 'Adjetivo con -ful: useful.'),
        g('She drives very ___ . (careful)', ['carefully'], 'Adverbio: carefully.'),
        g('My dad is a ___ at the local school. (teach)', ['teacher'], 'Persona: teacher.'),
        g('I don\'t understand the ___ . Can you explain it again? (explain)', ['explanation'], 'Sustantivo de "explain": explanation.'),
        g('It\'s ___ to finish this in one day. (possible)', ['impossible'], 'Negativo de "possible": impossible.'),
        g('We had a very ___ holiday. (enjoy)', ['enjoyable'], 'Adjetivo con -able: enjoyable.'),
      ],
    },
    {
      id: 'b1-vo-wf-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('I was very [interesting] in the documentary.', 'interested', 'Cómo te sientes: interested.'),
        er('He speaks English very [good].', 'well', 'Adverbio de "good": well.'),
        er('It was an [inusual] situation.', 'unusual', 'Prefijo negativo de "usual": un-.'),
        er('The weather was sunny and warm.', null, 'La frase es correcta.'),
        er('Smoking is bad for your [healthy].', 'health', 'Después de "your", sustantivo: health.'),
      ],
    },
  ],
}

export const b1Confusing: PartInfo = {
  slug: 'confusing-words',
  name: 'Confusing words',
  nameEs: 'Palabras que se confunden',
  summary: 'say/tell, borrow/lend, look/see/watch, bring/take',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Parejas típicas',
      points: [
        'say (algo) / tell (a alguien algo): She said hello. She told me a story.',
        'borrow (tomar prestado) / lend (prestar): Can I borrow your pen? Can you lend me your pen?',
        'look at (mirar) / see (ver, percibir) / watch (mirar algo que se mueve, ver la tele): Look at this! I can\'t see anything. We watched a film.',
        'bring (traer, hacia aquí) / take (llevar, hacia allí): Bring your book to class. Take an umbrella with you.',
        'listen to (escuchar) / hear (oír): I listen to music. Did you hear that noise?',
      ],
    },
    {
      title: 'Más confusiones',
      points: [
        'travel (viajar, en general) / trip (un viaje corto) / journey (trayecto): I love travelling. We went on a trip to Rome. The journey took two hours.',
        'win (un partido, un premio) / earn (dinero trabajando): win a match, earn money.',
        'lose (perder algo) / miss (perder un tren; echar de menos): I lost my keys. I missed the bus. I miss you.',
        'remember (recordar) / remind (recordar a alguien que haga algo): Remind me to call Ana.',
      ],
      examples: [{ en: 'Can you lend me some money?' }, { en: 'Can you borrow me some money?', wrong: true, es: 'Prestar a alguien: lend.' }],
    },
  ],
  exercises: [
    {
      id: 'b1-vo-cf-1',
      kind: 'choice',
      title: 'Elige la palabra',
      focus: 'Parejas que se confunden',
      items: [
        ch('Can I ___ your bike this afternoon?', 'borrow', ['lend', 'rent'], 'Tomar prestado: borrow.'),
        ch('She ___ me a funny story.', 'told', ['said', 'spoke'], 'Tell + persona + algo.'),
        ch('We ___ a great film on TV last night.', 'watched', ['looked', 'saw at'], 'Ver una película en la tele: watch.'),
        ch('Hurry up or we\'ll ___ the train!', 'miss', ['lose', 'lack'], 'Perder un transporte: miss.'),
        ch('Don\'t forget to ___ your passport when you go to the airport.', 'take', ['bring', 'carry on'], 'Llevar algo a otro sitio: take.'),
        ch('How much do you ___ in your new job?', 'earn', ['win', 'gain'], 'Ganar dinero trabajando: earn.'),
      ],
    },
    {
      id: 'b1-vo-cf-2',
      kind: 'gap',
      title: 'Completa',
      focus: 'Palabras que se confunden',
      items: [
        g('Could you ___ me some money until Friday? (prestar)', ['lend'], 'Prestar a alguien: lend.'),
        g('I ___ my family when I\'m away. (echar de menos)', ['miss'], 'Echar de menos: miss.'),
        g('Please ___ me to buy some bread. (recordar a alguien)', ['remind'], 'Remind someone to do something.'),
        g('Did you ___ what the teacher said? (oír)', ['hear'], 'Oír: hear.'),
        g('The ___ from Madrid to Valencia takes about four hours by car. (trayecto)', ['journey', 'trip', 'drive'], 'El trayecto: journey (o drive / trip).'),
        g('Our team ___ the match 3–1. (ganar)', ['won'], 'Ganar un partido: win → won.'),
      ],
    },
    {
      id: 'b1-vo-cf-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('He [said] me that he was tired.', 'told', 'Con persona: told me.'),
        er('I [lost] the bus this morning.', 'missed', 'Perder un transporte: miss.'),
        er('Can you [borrow] me your phone?', 'lend', 'Prestar a alguien: lend.'),
        er('I listen to the radio every morning.', null, 'La frase es correcta.'),
        er('We went on a [travel] to Paris.', 'trip', '"Travel" no es contable en este sentido: a trip.'),
      ],
    },
  ],
}

export const b1FalseFriends: PartInfo = {
  slug: 'false-friends',
  name: 'False friends',
  nameEs: 'Falsos amigos',
  summary: 'actually, library, sensible, embarrassed…',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Parecen lo que no son',
      points: [
        'actually = en realidad (no "actualmente", que es nowadays o currently).',
        'library = biblioteca (librería es bookshop).',
        'sensible = sensato (sensible es sensitive).',
        'embarrassed = avergonzado (embarazada es pregnant).',
        'carpet = alfombra (carpeta es folder).',
        'exit = salida (éxito es success).',
        'constipated = estreñido (constipado es have a cold).',
        'realise = darse cuenta (realizar es carry out o do).',
        'assist = ayudar (asistir es attend).',
        'career = carrera profesional (carrera universitaria es degree).',
        'large = grande (largo es long).',
      ],
      examples: [{ en: 'I was so embarrassed when I fell over.' }, { en: 'Actually, I\'m not Spanish. I\'m Mexican.' }],
    },
  ],
  exercises: [
    {
      id: 'b1-vo-ff-1',
      kind: 'choice',
      title: 'Elige la palabra',
      focus: 'Falsos amigos',
      items: [
        ch('I borrowed three books from the ___ .', 'library', ['bookshop', 'bookstore'], 'Biblioteca: library. Bookshop es librería, donde se compran.'),
        ch('She\'s very ___ . She cries at every sad film.', 'sensitive', ['sensible', 'sensational'], 'Sensible (emocionalmente): sensitive. "Sensible" es sensato.'),
        ch('___ , most people work from home in my company.', 'Nowadays', ['Actually', 'Eventually'], 'Actualmente: nowadays. "Actually" es en realidad.'),
        ch('I\'m doing a ___ in law at university.', 'degree', ['career', 'race'], 'Carrera universitaria: degree.'),
        ch('I didn\'t ___ that it was so late.', 'realise', ['realice', 'make'], 'Darse cuenta: realise.'),
        ch('I can\'t come to class. I\'ve got a ___ .', 'cold', ['constipation', 'cool'], 'Estar constipado: have a cold.'),
      ],
    },
    {
      id: 'b1-vo-ff-2',
      kind: 'gap',
      title: 'Traduce la palabra',
      focus: 'Falsos amigos',
      items: [
        g('My sister is ___ . The baby is due in May. (embarazada)', ['pregnant'], 'Embarazada: pregnant. "Embarrassed" es avergonzado.'),
        g('Put the papers in the blue ___ . (carpeta)', ['folder', 'file'], 'Carpeta: folder.'),
        g('Her new album was a great ___ . (éxito)', ['success', 'hit'], 'Éxito: success. "Exit" es salida.'),
        g('Did you ___ the meeting yesterday? (asistir)', ['attend', 'go to'], 'Asistir: attend. "Assist" es ayudar.'),
        g('It was a very ___ journey: twelve hours! (largo)', ['long'], 'Largo: long. "Large" es grande.'),
        g('___ , I don\'t like coffee very much. (en realidad)', ['Actually', 'In fact'], 'En realidad: actually.'),
      ],
    },
    {
      id: 'b1-vo-ff-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('I need to buy a new book, so I\'m going to the [library].', 'bookshop', 'Para comprar libros: bookshop.'),
        er('He felt very [embarrassed] about his new job. He loved it!', 'excited', '"Embarrassed" es avergonzado; si le encantaba, estaba "excited".'),
        er('She\'s a very sensible person. She never does anything silly.', null, 'La frase es correcta: sensible = sensato.'),
        er('We [realised] a project about recycling.', 'did', 'Realizar un proyecto: do o carry out.'),
        er('They have a very [large] list of rules: three pages!', 'long', 'Una lista larga: long.'),
      ],
    },
  ],
}
