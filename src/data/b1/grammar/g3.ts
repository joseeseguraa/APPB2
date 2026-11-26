import type { PartInfo } from '../../../types'
import { ch, er, g } from '../../helpers'

// B1 Grammar: estructuras de la frase.

export const b1Passive: PartInfo = {
  slug: 'passive',
  name: 'The passive',
  nameEs: 'La voz pasiva',
  summary: 'is made, was built, has been sold, will be opened',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Forma',
      points: [
        'be (en el tiempo que toque) + participio: English is spoken here. The bridge was built in 1900.',
        'Present simple: is/are made. Past simple: was/were made. Present perfect: has/have been made. Futuro: will be made. Con modales: can be made, must be done.',
        'Quien hace la acción se introduce con "by", solo si es importante: The book was written by a young teacher.',
      ],
    },
    {
      title: 'Cuándo se usa',
      points: [
        'Cuando lo importante es la acción o el objeto, no quién lo hace: My bike was stolen yesterday.',
        'Cuando no se sabe quién lo hizo o es obvio: The rubbish is collected on Mondays.',
        'Es muy frecuente en noticias, instrucciones y textos informativos.',
      ],
      examples: [{ en: 'The museum was opened in 2010.' }, { en: 'The museum was open in 2010 by the king.', wrong: true, es: 'Participio de "open": opened.' }],
    },
  ],
  exercises: [
    {
      id: 'b1-gr-pv-1',
      kind: 'choice',
      title: 'Elige la forma',
      focus: 'Tiempos en pasiva',
      items: [
        ch('Cheese ___ from milk.', 'is made', ['makes', 'is making'], 'Hecho general en pasiva: is made.'),
        ch('The Eiffel Tower ___ in 1889.', 'was built', ['is built', 'built'], 'Pasado en pasiva: was built.'),
        ch('My car ___ . I can\'t find it anywhere!', 'has been stolen', ['has stolen', 'was stealing'], 'Acción reciente con resultado ahora: has been stolen.'),
        ch('The results ___ next week.', 'will be announced', ['will announce', 'are announcing'], 'Futuro en pasiva: will be + participio.'),
        ch('This medicine must ___ after meals.', 'be taken', ['take', 'taken'], 'Modal + be + participio.'),
        ch('The letters ___ every morning at nine.', 'are delivered', ['deliver', 'is delivered'], '"The letters" es plural: are delivered.'),
      ],
    },
    {
      id: 'b1-gr-pv-2',
      kind: 'gap',
      title: 'Completa en pasiva',
      focus: 'be + participio',
      items: [
        g('Spanish ___ in many countries. (speak)', ['is spoken'], 'Presente en pasiva: is spoken.'),
        g('The windows ___ yesterday. (clean)', ['were cleaned'], 'Pasado, plural: were cleaned.'),
        g('This song ___ by a 15-year-old girl. (write)', ['was written'], 'Pasado en pasiva + by.'),
        g('Dinner will ___ at eight o\'clock. (serve)', ['be served'], 'Futuro en pasiva: will be served.'),
        g('Two people ___ in the accident last night. (hurt)', ['were hurt'], 'Pasado en pasiva, plural.'),
        g('The new library has just ___ . (open)', ['been opened'], 'Present perfect en pasiva: has been opened.'),
      ],
    },
    {
      id: 'b1-gr-pv-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('The film [was direct] by a famous director.', 'was directed', 'Falta el participio: directed.'),
        er('Paper [is make] from wood.', 'is made', 'Participio de "make": made.'),
        er('The house [built] in 1950.', 'was built', 'La casa no construyó nada: pasiva, was built.'),
        er('The tickets will be sent by email.', null, 'La frase es correcta.'),
        er('These cars [is] made in Germany.', 'are', '"These cars" es plural: are.'),
      ],
    },
  ],
}

export const b1Reported: PartInfo = {
  slug: 'reported-speech',
  name: 'Reported speech',
  nameEs: 'Estilo indirecto',
  summary: 'She said (that) she was tired. He asked me if…',
  suggestedMinutes: 7,
  theory: [
    {
      title: 'Afirmaciones',
      points: [
        'Con say o tell en pasado, el verbo suele dar un paso atrás: "I\'m tired" → She said she was tired.',
        'present → past · past / present perfect → past perfect · will → would · can → could.',
        'Cambian los pronombres y las referencias de tiempo: "I\'ll see you tomorrow" → He said he would see me the next day.',
      ],
    },
    {
      title: 'Say o tell',
      points: [
        'say (something): She said (that) she was busy.',
        'tell + persona: She told me (that) she was busy. No se dice "she said me".',
      ],
      examples: [{ en: 'He told me he was leaving.' }, { en: 'He said me he was leaving.', wrong: true, es: '"Say" no lleva persona: told me.' }],
    },
    {
      title: 'Preguntas y órdenes',
      points: [
        'Preguntas: asked + if/whether (sí o no) o palabra interrogativa, con orden afirmativo: "Are you OK?" → She asked if I was OK. "Where do you live?" → He asked where I lived.',
        'Órdenes y peticiones: tell/ask + persona + (not) to + infinitivo: "Sit down" → She told me to sit down. "Don\'t be late" → He asked us not to be late.',
      ],
    },
  ],
  exercises: [
    {
      id: 'b1-gr-rs-1',
      kind: 'choice',
      title: 'Elige la opción',
      focus: 'Estilo indirecto',
      items: [
        ch('"I like this song." → She said she ___ that song.', 'liked', ['likes', 'has liked'], 'Present simple → past simple.'),
        ch('"I\'ll call you." → He said he ___ me.', 'would call', ['will call', 'calls'], 'will → would.'),
        ch('She ___ me she was going to be late.', 'told', ['said', 'asked'], '"Tell" + persona: told me.'),
        ch('"Are you hungry?" → My mum asked me ___ hungry.', 'if I was', ['was I', 'if was I'], 'Pregunta de sí o no: if + orden afirmativo.'),
        ch('"Close the door, please." → She asked me ___ the door.', 'to close', ['close', 'closing'], 'Petición: ask + persona + to + infinitivo.'),
        ch('"I can\'t swim." → He said he ___ swim.', 'couldn\'t', ['can\'t', 'didn\'t can'], 'can → could.'),
      ],
    },
    {
      id: 'b1-gr-rs-2',
      kind: 'gap',
      title: 'Completa',
      focus: 'Cambios de tiempo y pronombres',
      items: [
        g('"I\'m tired." → Tom said he ___ tired.', ['was'], 'am → was.'),
        g('"We have finished." → They said they ___ finished.', ['had'], 'present perfect → past perfect.'),
        g('"Where do you work?" → She asked me where I ___ .', ['worked'], 'Pregunta con palabra interrogativa: orden afirmativo y pasado.'),
        g('"Don\'t touch it!" → He told me ___ to touch it.', ['not'], 'Orden negativa: told me not to…'),
        g('Anna ___ that she wanted to go home. (say)', ['said'], '"Say" sin persona: said that…'),
        g('"I saw the film." → He said he ___ seen the film.', ['had'], 'past simple → past perfect.'),
      ],
    },
    {
      id: 'b1-gr-rs-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('She [said me] that she was ill.', 'told me', '"Say" no lleva persona: told me.'),
        er('He asked me where [did I live].', 'I lived', 'Pregunta indirecta: orden afirmativo, sin "did".'),
        er('My teacher told us [don\'t] talk.', 'not to', 'Orden negativa: told us not to talk.'),
        er('She said she would be late.', null, 'La frase es correcta.'),
        er('They asked me [that] I liked the food.', 'if', 'Pregunta de sí o no: if o whether.'),
      ],
    },
  ],
}

export const b1Relatives: PartInfo = {
  slug: 'relative-clauses',
  name: 'Relative clauses',
  nameEs: 'Oraciones de relativo',
  summary: 'who, which, that, where, whose',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Pronombres relativos',
      points: [
        'who: personas. The girl who lives next door is a nurse.',
        'which: cosas y animales. The book which I bought is great.',
        'that: personas o cosas (más informal). The film that we saw was funny.',
        'where: lugares. That\'s the café where we met.',
        'whose: posesión (cuyo). That\'s the man whose dog bit me.',
      ],
    },
    {
      title: 'Con y sin coma',
      points: [
        'Sin coma: la información es necesaria para saber de quién o de qué hablas. Se puede usar "that".',
        'Con comas: información extra. No se puede usar "that": My brother, who lives in Paris, is a chef.',
        'Si el relativo es el objeto del verbo, se puede quitar: The book (that) I read was boring.',
      ],
      examples: [{ en: 'Madrid, which is the capital, is very big.' }, { en: 'Madrid, that is the capital, is very big.', wrong: true, es: 'Con comas, "which", no "that".' }],
    },
  ],
  exercises: [
    {
      id: 'b1-gr-re-1',
      kind: 'choice',
      title: 'Elige el relativo',
      focus: 'who, which, where, whose',
      items: [
        ch('The man ___ helped me was very kind.', 'who', ['which', 'where'], 'Persona: who.'),
        ch('This is the restaurant ___ we had dinner last week.', 'where', ['which', 'who'], 'Lugar donde pasó algo: where.'),
        ch('I lost the phone ___ my parents gave me.', 'which', ['who', 'whose'], 'Cosa: which.'),
        ch('That\'s the girl ___ brother plays in a band.', 'whose', ['who', 'who\'s'], 'Posesión: whose (cuyo hermano).'),
        ch('My car, ___ is ten years old, still works perfectly.', 'which', ['that', 'who'], 'Con comas y cosa: which (no "that").'),
        ch('Do you know anyone ___ speaks Japanese?', 'who', ['which', 'whose'], 'Persona: who.'),
      ],
    },
    {
      id: 'b1-gr-re-2',
      kind: 'gap',
      title: 'Completa con el relativo',
      focus: 'Pronombres relativos',
      items: [
        g('The town ___ I grew up is very small.', ['where'], 'Lugar: where.'),
        g('She\'s the teacher ___ taught me French.', ['who', 'that'], 'Persona: who o that.'),
        g('I\'ve got a friend ___ father is a pilot.', ['whose'], 'Posesión: whose.'),
        g('The cake ___ you made was delicious.', ['which', 'that'], 'Cosa: which o that.'),
        g('Paris, ___ I visited last year, is beautiful.', ['which'], 'Con comas: which.'),
        g('Is this the bus ___ goes to the airport?', ['which', 'that'], 'Cosa: which o that.'),
      ],
    },
    {
      id: 'b1-gr-re-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('The woman [which] lives upstairs is a doctor.', 'who', 'Persona: who.'),
        er('This is the hotel [which] we stayed.', 'where', 'Lugar donde pasó algo: where (o "which we stayed in").'),
        er('My sister, [that] lives in London, is coming tomorrow.', 'who', 'Con comas no se usa "that".'),
        er('The book I\'m reading is really exciting.', null, 'La frase es correcta: se puede quitar "that".'),
        er('That\'s the boy [who\'s] mother is my teacher.', 'whose', 'Posesión: whose. "Who\'s" es "who is".'),
      ],
    },
  ],
}

export const b1Gerunds: PartInfo = {
  slug: 'gerunds-infinitives',
  name: '-ing or to + infinitive',
  nameEs: 'Gerundio o infinitivo',
  summary: 'enjoy doing, want to do, interested in doing',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Verbo + -ing',
      points: [
        'Después de: enjoy, finish, mind, avoid, suggest, keep, practise, imagine, miss, can\'t stand. I enjoy cooking. Would you mind waiting?',
        'Después de preposiciones: I\'m interested in learning Chinese. Thanks for helping me. Before leaving, …',
        'Como sujeto: Swimming is good for you.',
      ],
    },
    {
      title: 'Verbo + to + infinitivo',
      points: [
        'Después de: want, decide, hope, plan, learn, need, agree, offer, promise, refuse, would like. I want to go home. She decided to stay.',
        'Para expresar finalidad: I went to the shop to buy some milk.',
        'Después de muchos adjetivos: It\'s easy to understand. I\'m happy to help.',
      ],
    },
    {
      title: 'Con los dos',
      points: [
        'like, love, hate, start y begin aceptan los dos casi sin cambio: I like reading / I like to read.',
        'stop: stop doing (dejar de hacer) / stop to do (pararse para hacer). He stopped smoking. He stopped to buy a newspaper.',
        'remember / forget: remember to do (acordarse de hacer algo que tienes que hacer) / remember doing (recordar algo que hiciste).',
      ],
      examples: [{ en: 'I\'m looking forward to seeing you.' }, { en: 'I\'m looking forward to see you.', wrong: true, es: 'Aquí "to" es preposición: seeing.' }],
    },
  ],
  exercises: [
    {
      id: 'b1-gr-gi-1',
      kind: 'choice',
      title: 'Elige la forma',
      focus: '-ing o to + infinitivo',
      items: [
        ch('I really enjoy ___ to music.', 'listening', ['to listen', 'listen'], '"Enjoy" + -ing.'),
        ch('We decided ___ a taxi.', 'to take', ['taking', 'take'], '"Decide" + to + infinitivo.'),
        ch('She\'s good at ___ pictures.', 'drawing', ['to draw', 'draw'], 'Después de preposición (at): -ing.'),
        ch('I went to the library ___ a book.', 'to borrow', ['for borrowing', 'borrowing'], 'Finalidad: to + infinitivo.'),
        ch('He stopped ___ when he was 40, and now he feels much healthier.', 'smoking', ['to smoke', 'smoke'], 'Stop + -ing: dejar de hacer algo.'),
        ch('Don\'t forget ___ the lights when you leave.', 'to turn off', ['turning off', 'turn off'], 'Forget to do: olvidarse de hacer algo que tienes que hacer.'),
      ],
    },
    {
      id: 'b1-gr-gi-2',
      kind: 'gap',
      title: 'Completa',
      focus: 'Forma del verbo',
      items: [
        g('Would you mind ___ the window? (open)', ['opening'], '"Mind" + -ing.'),
        g('I hope ___ you again soon. (see)', ['to see'], '"Hope" + to + infinitivo.'),
        g('Thank you for ___ me. (help)', ['helping'], 'Después de preposición (for): -ing.'),
        g('My brother is learning ___ the guitar. (play)', ['to play'], '"Learn" + to + infinitivo.'),
        g('___ is my favourite sport. (swim)', ['Swimming'], 'Como sujeto: -ing.'),
        g('It\'s not easy ___ a new language. (learn)', ['to learn'], 'Adjetivo + to + infinitivo.'),
      ],
    },
    {
      id: 'b1-gr-gi-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('I want [going] to the beach.', 'to go', '"Want" + to + infinitivo.'),
        er('She\'s interested in [to study] art.', 'studying', 'Después de preposición: -ing.'),
        er('They finished [to paint] the house.', 'painting', '"Finish" + -ing.'),
        er('I\'m looking forward to meeting you.', null, 'La frase es correcta.'),
        er('He promised [calling] me.', 'to call', '"Promise" + to + infinitivo.'),
      ],
    },
  ],
}
