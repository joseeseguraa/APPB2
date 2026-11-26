import type { PartInfo } from '../../../types'
import { ch, er, g } from '../../helpers'

// B1 Grammar: modales, condicionales y preguntas.

export const b1Modals: PartInfo = {
  slug: 'modals',
  name: 'Modals: ability, obligation, advice',
  nameEs: 'Modales: poder, deber, aconsejar',
  summary: 'can, could, must, have to, should',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Capacidad y permiso',
      points: [
        'can / can\'t: capacidad o permiso en presente: I can swim. Can I open the window?',
        'could / couldn\'t: capacidad en el pasado: I could read when I was four. También para pedir algo con más educación: Could you help me?',
        'be able to: cuando "can" no sirve (futuro, present perfect): I\'ll be able to come tomorrow.',
      ],
    },
    {
      title: 'Obligación',
      points: [
        'must: obligación que siente quien habla o normas escritas: I must call my mum. You must wear a seatbelt.',
        'have to: obligación que viene de fuera: I have to wear a uniform at work. Pasado: had to.',
        'mustn\'t: prohibición (no debes). don\'t have to: no es necesario (no hace falta).',
      ],
      examples: [
        { en: 'You mustn\'t park here.', es: 'Está prohibido.' },
        { en: 'You don\'t have to come.', es: 'No es necesario, pero puedes.' },
      ],
    },
    {
      title: 'Consejo',
      points: [
        'should / shouldn\'t: consejo u opinión: You should see a doctor. You shouldn\'t eat so much sugar.',
        'Después de un modal, infinitivo sin "to": She can speak (no "can to speak"). Excepción: have to, be able to.',
      ],
    },
  ],
  exercises: [
    {
      id: 'b1-gr-mo-1',
      kind: 'choice',
      title: 'Elige el modal',
      focus: 'Obligación, prohibición, consejo',
      items: [
        ch('You ___ smoke in the hospital. It\'s not allowed.', 'mustn\'t', ['don\'t have to', 'shouldn\'t to'], 'Prohibición: mustn\'t.'),
        ch('It\'s Saturday tomorrow, so I ___ get up early.', 'don\'t have to', ['mustn\'t', 'can\'t'], 'No es necesario: don\'t have to.'),
        ch('You look tired. You ___ go to bed earlier.', 'should', ['must to', 'can'], 'Consejo: should.'),
        ch('When I was five, I ___ ride a bike.', 'could', ['can', 'must'], 'Capacidad en el pasado: could.'),
        ch('Yesterday I ___ wait an hour for the bus.', 'had to', ['must', 'have to'], 'Obligación en pasado: had to. "Must" no tiene pasado.'),
        ch('I hope I\'ll ___ come to your party.', 'be able to', ['can', 'could'], 'Después de "will", be able to.'),
      ],
    },
    {
      id: 'b1-gr-mo-2',
      kind: 'gap',
      title: 'Completa',
      focus: 'Modales',
      items: [
        g('___ you help me carry this box, please? (petición educada)', ['Could', 'Can'], 'Petición: Could you…? (más educado) o Can you…?'),
        g('Students ___ to wear a uniform at my school. (have)', ['have'], 'Obligación externa: have to.'),
        g('You ___ tell anyone. It\'s a secret! (prohibición)', ["mustn't", 'must not'], 'Prohibición: mustn\'t.'),
        g('Do you think I ___ buy the red dress or the blue one? (consejo)', ['should'], 'Pedir consejo: should.'),
        g('My grandfather ___ speak three languages when he was young. (capacidad, pasado)', ['could'], 'Capacidad en el pasado: could.'),
        g('Did you ___ to work late yesterday? (have)', ['have'], 'Pregunta en pasado: Did you have to…?'),
      ],
    },
    {
      id: 'b1-gr-mo-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('You [must to] be quiet in the library.', 'must', 'Después de "must", infinitivo sin "to".'),
        er('She [cans] play the piano very well.', 'can', 'Los modales no llevan -s.'),
        er('I [musted] leave early yesterday.', 'had to', '"Must" no tiene pasado: had to.'),
        er('You don\'t have to bring food. There will be plenty.', null, 'La frase es correcta: no es necesario.'),
        er('You [should to] drink more water.', 'should', 'Después de "should", infinitivo sin "to".'),
      ],
    },
  ],
}

export const b1ModalsPossibility: PartInfo = {
  slug: 'modals-possibility',
  name: 'Modals: possibility & certainty',
  nameEs: 'Modales: posibilidad y deducción',
  summary: 'may, might, could, must, can\'t',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Posibilidad',
      points: [
        'may / might / could: algo es posible, pero no seguro: It might rain later. She may be at home. We could go to the cinema (sugerencia o posibilidad).',
        'Negativa: may not / might not (puede que no): I might not come tomorrow.',
      ],
    },
    {
      title: 'Deducción',
      points: [
        'must: estás casi seguro de que algo es verdad: You\'ve been working all day. You must be tired.',
        'can\'t: estás casi seguro de que NO es verdad: That can\'t be Tom. He\'s in Paris.',
        'Ojo: para la deducción negativa no se usa "mustn\'t", sino "can\'t".',
      ],
      examples: [{ en: 'She can\'t be at work. It\'s Sunday.' }, { en: 'She mustn\'t be at work. It\'s Sunday.', wrong: true, es: 'Deducción negativa: can\'t.' }],
    },
  ],
  exercises: [
    {
      id: 'b1-gr-mp-1',
      kind: 'choice',
      title: 'Elige el modal',
      focus: 'Posibilidad y deducción',
      items: [
        ch('Take an umbrella. It ___ rain this afternoon.', 'might', ['must', 'can\'t'], 'Es posible, no seguro: might.'),
        ch('He\'s been running for two hours. He ___ be exhausted.', 'must', ['can\'t', 'might not'], 'Deducción casi segura: must.'),
        ch('That ___ be your phone. Yours is black and this one is white.', 'can\'t', ['mustn\'t', 'might'], 'Deducción negativa segura: can\'t.'),
        ch('I\'m not sure, but she ___ be Spanish.', 'may', ['must', 'can\'t'], '"I\'m not sure": posibilidad, may.'),
        ch('I ___ go to the party. I haven\'t decided yet.', 'might not', ['can\'t', 'mustn\'t'], 'Puede que no: might not.'),
        ch('Someone is knocking. It ___ be the postman. He usually comes at ten, and it\'s ten now.', 'must', ['can\'t', 'mustn\'t'], 'Hay pruebas: deducción casi segura, must.'),
      ],
    },
    {
      id: 'b1-gr-mp-2',
      kind: 'gap',
      title: 'Completa',
      focus: 'Deducción',
      items: [
        g('You haven\'t eaten all day. You ___ be hungry. (seguro que sí)', ['must'], 'Deducción afirmativa: must.'),
        g('This ___ be the right house. The number is 12, not 21. (seguro que no)', ["can't", 'cannot'], 'Deducción negativa: can\'t.'),
        g('I ___ visit my cousins this summer, but I\'m not sure yet. (posibilidad)', ['might', 'may', 'could'], 'Posibilidad: might, may o could.'),
        g('They\'re speaking French. They ___ be from France or Belgium. (posibilidad)', ['might', 'may', 'could'], 'Posibilidad entre opciones: might, may o could.'),
        g('She ___ not know about the meeting. Nobody told her. (puede que no)', ['may', 'might'], 'Puede que no: may not o might not.'),
        g('He ___ be at home. His car isn\'t here. (seguro que no)', ["can't", 'cannot'], 'Deducción negativa: can\'t.'),
      ],
    },
    {
      id: 'b1-gr-mp-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('That [mustn\'t] be true. It\'s impossible!', "can't", 'Deducción negativa: can\'t, no mustn\'t.'),
        er('It [might to] snow tonight.', 'might', 'Después de "might", infinitivo sin "to".'),
        er('She must be very happy about her new job.', null, 'La frase es correcta.'),
        er('I [may to] be late tomorrow.', 'may', 'Después de "may", infinitivo sin "to".'),
        er('He [musts] be at the gym.', 'must', 'Los modales no llevan -s.'),
      ],
    },
  ],
}

export const b1Conditionals: PartInfo = {
  slug: 'conditionals',
  name: 'Conditionals',
  nameEs: 'Condicionales (zero, first, second)',
  summary: 'If it rains, I\'ll… / If I had…, I would…',
  suggestedMinutes: 7,
  theory: [
    {
      title: 'Zero conditional',
      points: [
        'If + presente, presente: cosas que siempre pasan. If you heat ice, it melts.',
      ],
    },
    {
      title: 'First conditional',
      points: [
        'If + presente, will + infinitivo: situaciones posibles en el futuro. If it rains, we\'ll stay at home.',
        'Nunca "will" después de "if": If I see him, I\'ll tell him (no "If I will see").',
        'Unless = if not: I won\'t go unless you come with me.',
      ],
      examples: [{ en: 'If you study, you\'ll pass.' }, { en: 'If you will study, you\'ll pass.', wrong: true, es: 'Después de "if", presente.' }],
    },
    {
      title: 'Second conditional',
      points: [
        'If + pasado, would + infinitivo: situaciones imaginarias o poco probables. If I had more money, I would travel more.',
        'Con "be" se puede usar "were" para todas las personas: If I were you, I\'d talk to her (para dar consejos).',
      ],
    },
  ],
  exercises: [
    {
      id: 'b1-gr-co-1',
      kind: 'choice',
      title: 'Elige la forma',
      focus: 'Tipos de condicional',
      items: [
        ch('If it ___ tomorrow, we\'ll go to the museum.', 'rains', ['will rain', 'rained'], 'First conditional: if + presente.'),
        ch('If I ___ a million euros, I would buy a big house.', 'won', ['win', 'will win'], 'Situación imaginaria: if + pasado.'),
        ch('If you mix red and white, you ___ pink.', 'get', ['would get', 'got'], 'Algo que siempre pasa: zero conditional.'),
        ch('If I were you, I ___ take the job.', 'would', ['will', 'am'], 'Consejo con "If I were you": would.'),
        ch('We won\'t catch the train ___ we hurry.', 'unless', ['if', 'when'], '"Unless" = if not: si no nos damos prisa.'),
        ch('What would you do if you ___ your passport on holiday?', 'lost', ['lose', 'will lose'], 'Situación imaginaria: if + pasado.'),
      ],
    },
    {
      id: 'b1-gr-co-2',
      kind: 'gap',
      title: 'Completa',
      focus: 'Forma del verbo',
      items: [
        g('If you ___ hungry, there\'s some pizza in the fridge. (be)', ['are', "'re"], 'Situación real: if + presente.'),
        g('If I see Anna, I ___ give her your message. (will)', ["'ll", 'will'], 'First conditional: will + infinitivo.'),
        g('If I ___ how to drive, I would take you to the airport. (know)', ['knew'], 'Situación imaginaria: if + pasado.'),
        g('I ___ go out tonight if I have too much homework. (not)', ["won't", 'will not'], 'Resultado negativo en first conditional: won\'t.'),
        g('If we ___ a car, we could go to the mountains more often. (have)', ['had'], 'Second conditional: if + pasado.'),
        g('If I ___ you, I would apologise. (be)', ['were', 'was'], '"If I were you" para dar consejos (también se oye "was").'),
      ],
    },
    {
      id: 'b1-gr-co-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('If I [will have] time, I\'ll help you.', 'have', 'Después de "if", presente.'),
        er('If I had a dog, I [will] walk it every day.', 'would', 'Second conditional: would.'),
        er('If you press this button, the machine starts.', null, 'La frase es correcta: zero conditional.'),
        er('If I [would know] the answer, I would tell you.', 'knew', 'Después de "if", pasado, no "would".'),
        er('I\'ll call you if I [will need] anything.', 'need', 'Después de "if", presente.'),
      ],
    },
  ],
}

export const b1Questions: PartInfo = {
  slug: 'questions',
  name: 'Questions',
  nameEs: 'Preguntas y question tags',
  summary: 'Who called? / Can you tell me…? / …, isn\'t it?',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Orden de las preguntas',
      points: [
        'Palabra interrogativa + auxiliar + sujeto + verbo: Where do you live? What did she say? How long have you been here?',
        'Preguntas de sujeto (cuando "who" o "what" es el sujeto): no llevan do/does/did. Who called you? What happened?',
      ],
      examples: [{ en: 'Who told you?' }, { en: 'Who did tell you?', wrong: true, es: '"Who" es el sujeto: sin "did".' }],
    },
    {
      title: 'Preguntas indirectas',
      points: [
        'Más educadas: Can you tell me…? Do you know…? I\'d like to know…',
        'Después de la introducción, orden de frase afirmativa y sin do/does/did: Can you tell me where the station is? Do you know what time it starts?',
        'Para preguntas de sí o no, se usa "if" o "whether": Do you know if she\'s coming?',
      ],
    },
    {
      title: 'Question tags',
      points: [
        'Coletillas para confirmar: afirmativa + tag negativo, negativa + tag afirmativo.',
        'Se repite el auxiliar: It\'s cold, isn\'t it? You don\'t smoke, do you? She can swim, can\'t she? They went home, didn\'t they?',
      ],
    },
  ],
  exercises: [
    {
      id: 'b1-gr-qu-1',
      kind: 'choice',
      title: 'Elige la opción',
      focus: 'Orden y question tags',
      items: [
        ch('Who ___ the window?', 'broke', ['did break', 'did broke'], 'Pregunta de sujeto: sin "did".'),
        ch('Can you tell me where ___ ?', 'the bank is', ['is the bank', 'does the bank'], 'Pregunta indirecta: orden afirmativo.'),
        ch('You\'re coming to the party, ___ ?', 'aren\'t you', ['don\'t you', 'are you'], 'Frase afirmativa con "are": tag "aren\'t you".'),
        ch('She didn\'t call you, ___ ?', 'did she', ['didn\'t she', 'does she'], 'Frase negativa en pasado: tag "did she".'),
        ch('How long ___ learning English?', 'have you been', ['you have been', 'are you'], 'Auxiliar antes del sujeto: have you been.'),
        ch('Do you know ___ the shop opens on Sundays?', 'if', ['that', 'what'], 'Pregunta indirecta de sí o no: if.'),
      ],
    },
    {
      id: 'b1-gr-qu-2',
      kind: 'gap',
      title: 'Completa',
      focus: 'Auxiliares',
      items: [
        g('What time ___ the film start?', ['does'], 'Presente simple con "the film" (it): does.'),
        g('Where ___ you go on holiday last year?', ['did'], 'Pasado simple: did.'),
        g('It\'s a beautiful day, ___ it?', ["isn't"], 'Afirmativa con "is": tag "isn\'t it".'),
        g('You can\'t drive, ___ you?', ['can'], 'Negativa con "can\'t": tag "can you".'),
        g('___ wrote this book? (pregunta de sujeto)', ['Who'], 'Pregunta por el sujeto: Who wrote…?'),
        g('Could you tell me what time it ___ ?', ['is'], 'Pregunta indirecta: orden afirmativo (what time it is).'),
      ],
    },
    {
      id: 'b1-gr-qu-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('Where [you live]?', 'do you live', 'Falta el auxiliar: Where do you live?'),
        er('Do you know where [is the post office]?', 'the post office is', 'Pregunta indirecta: orden afirmativo.'),
        er('What [did happen] at school today?', 'happened', '"What" es el sujeto: sin "did".'),
        er('He likes pizza, doesn\'t he?', null, 'La frase es correcta.'),
        er('They live in Rome, [don\'t it]?', "don't they", 'El tag repite el sujeto con pronombre: they.'),
      ],
    },
  ],
}
