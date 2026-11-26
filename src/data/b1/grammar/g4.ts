import type { PartInfo } from '../../../types'
import { ch, er, g } from '../../helpers'

// B1 Grammar: palabras pequeñas (comparativos, artículos, cantidades y conectores).

export const b1Comparison: PartInfo = {
  slug: 'comparison',
  name: 'Comparatives & superlatives',
  nameEs: 'Comparativos y superlativos',
  summary: 'bigger, more expensive, the best, as… as',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Cómo se forman',
      points: [
        'Adjetivos de una sílaba: + -er / the + -est. cheap → cheaper → the cheapest. Si acaba en consonante-vocal-consonante, se dobla: big → bigger.',
        'Adjetivos de dos sílabas acabados en -y: -ier / -iest. happy → happier → the happiest.',
        'Adjetivos largos: more / the most. expensive → more expensive → the most expensive.',
        'Irregulares: good → better → the best · bad → worse → the worst · far → further/farther → the furthest.',
      ],
    },
    {
      title: 'Otras estructuras',
      points: [
        'Comparativo + than: My brother is taller than me.',
        'as + adjetivo + as (igual de): She\'s as tall as her mum. not as… as (no tan… como): It\'s not as cold as yesterday.',
        'Superlativo + in (lugares y grupos) u of: the tallest building in the city, the best of all.',
        'Para reforzar: much / a lot / a bit + comparativo: much cheaper, a bit older.',
      ],
      examples: [{ en: 'This test was easier than the last one.' }, { en: 'This test was more easy than the last one.', wrong: true, es: 'Adjetivo en -y: easier.' }],
    },
  ],
  exercises: [
    {
      id: 'b1-gr-cm-1',
      kind: 'choice',
      title: 'Elige la forma',
      focus: 'Comparativo o superlativo',
      items: [
        ch('This is ___ film I\'ve ever seen.', 'the worst', ['the baddest', 'worse'], 'Superlativo irregular de "bad": the worst.'),
        ch('Trains are ___ than buses.', 'more comfortable', ['comfortabler', 'the most comfortable'], 'Adjetivo largo: more + adjetivo + than.'),
        ch('My sister is two years ___ than me.', 'older', ['old', 'oldest'], 'Comparativo de una sílaba: older than.'),
        ch('Today isn\'t ___ hot as yesterday.', 'as', ['so much', 'than'], 'Not as + adjetivo + as.'),
        ch('It\'s the biggest park ___ the city.', 'in', ['of', 'than'], 'Superlativo + in + lugar.'),
        ch('Your English is ___ better than mine!', 'much', ['very', 'more'], 'Para reforzar un comparativo: much, no "very".'),
      ],
    },
    {
      id: 'b1-gr-cm-2',
      kind: 'gap',
      title: 'Completa',
      focus: 'Forma del adjetivo',
      items: [
        g('Summer is ___ than winter here. (hot)', ['hotter'], 'Consonante-vocal-consonante: se dobla la t.'),
        g('This is the ___ day of my life! (happy)', ['happiest'], 'Adjetivo en -y: happiest.'),
        g('Walking is ___ than driving for short journeys. (good)', ['better'], 'Comparativo irregular: better.'),
        g('Who is the ___ person in your family? (funny)', ['funniest'], 'Adjetivo en -y: funniest.'),
        g('The exam was ___ difficult than I expected. (more / less)', ['more', 'less'], 'Comparativo con adjetivo largo: more o less difficult.'),
        g('My phone is not as new ___ yours.', ['as'], 'not as… as.'),
      ],
    },
    {
      id: 'b1-gr-cm-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('She is [more tall] than her brother.', 'taller', 'Adjetivo de una sílaba: taller.'),
        er('This is the best pizza [of] the town.', 'in', 'Superlativo + in + lugar.'),
        er('He\'s taller [that] me.', 'than', 'Comparativo + than.'),
        er('Madrid is bigger than Seville.', null, 'La frase es correcta.'),
        er('It\'s the [most cheap] hotel in the area.', 'cheapest', 'Adjetivo de una sílaba: the cheapest.'),
      ],
    },
  ],
}

export const b1Articles: PartInfo = {
  slug: 'articles',
  name: 'Articles',
  nameEs: 'Artículos: a, an, the o nada',
  summary: 'a/an, the, sin artículo',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'a / an',
      points: [
        'Con sustantivos contables en singular, cuando hablas de algo por primera vez o de uno cualquiera: I saw a dog. She\'s got an idea.',
        'Con profesiones: She\'s a doctor (en español se dice "es médica", sin artículo).',
        'an delante de sonido vocálico: an apple, an hour (la h no suena). a delante de sonido consonántico: a university, a European.',
      ],
    },
    {
      title: 'the',
      points: [
        'Cuando el oyente sabe de qué hablas: I saw a dog. The dog was huge. Close the door, please.',
        'Con cosas únicas: the sun, the internet, the world.',
        'Con superlativos y con ríos, mares y algunos países: the best, the Thames, the USA, the UK.',
      ],
    },
    {
      title: 'Sin artículo',
      points: [
        'Al hablar en general con plurales o incontables: I love dogs. Music is important to me. (En español: "Me encantan LOS perros").',
        'Con comidas, deportes, idiomas y la mayoría de países y ciudades: have lunch, play tennis, speak French, live in Spain.',
        'En expresiones como: go to bed, at home, at work, at school, by bus, next week, last year.',
      ],
      examples: [{ en: 'I don\'t like coffee.' }, { en: 'I don\'t like the coffee.', wrong: true, es: 'En general, sin artículo.' }],
    },
  ],
  exercises: [
    {
      id: 'b1-gr-ar-1',
      kind: 'choice',
      title: 'Elige el artículo',
      focus: 'a, an, the, sin artículo',
      items: [
        ch('My mother is ___ engineer.', 'an', ['a', 'the'], 'Profesión con sonido vocálico: an engineer.'),
        ch('I think ___ life is too short to worry.', '(nada)', ['the', 'a'], 'Hablas de la vida en general: sin artículo.'),
        ch('Can you pass me ___ salt, please?', 'the', ['a', '(nada)'], 'Los dos sabéis qué sal: the.'),
        ch('We usually have ___ dinner at nine.', '(nada)', ['the', 'a'], 'Comidas en general: sin artículo.'),
        ch('She waited for ___ hour.', 'an', ['a', '(nada)'], '"Hour" empieza por sonido vocálico (la h no suena): an hour.'),
        ch('___ moon looks beautiful tonight.', 'The', ['A', '(nada)'], 'Cosa única: the moon.'),
      ],
    },
    {
      id: 'b1-gr-ar-2',
      kind: 'gap',
      title: 'Completa con a, an o the',
      focus: 'Artículos',
      items: [
        g('I bought ___ new jacket yesterday. (primera vez que se menciona)', ['a'], 'Se menciona por primera vez: a.'),
        g('I\'ve got two brothers. ___ older one lives in Canada.', ['The'], 'Sabemos de cuál hablamos: the.'),
        g('She goes to ___ university in Madrid.', ['a', 'the'], '"University" suena /ju/: a university. También "the" si se sabe cuál.'),
        g('Is there ___ bank near here?', ['a'], 'Uno cualquiera: a.'),
        g('It\'s ___ best restaurant in town.', ['the'], 'Superlativo: the best.'),
        g('My uncle is ___ actor.', ['an'], 'Profesión con sonido vocálico: an.'),
      ],
    },
    {
      id: 'b1-gr-ar-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('[The] dogs are very loyal animals.', 'Dogs', 'En general: sin artículo.'),
        er('My sister is [teacher].', 'a teacher', 'Profesión: a teacher.'),
        er('I play [the] football every Sunday.', 'football', 'Deportes: sin artículo.'),
        er('We went to the beach by bus.', null, 'La frase es correcta.'),
        er('She\'s [a] honest person.', 'an', '"Honest" empieza por sonido vocálico: an honest.'),
      ],
    },
  ],
}

export const b1Quantifiers: PartInfo = {
  slug: 'quantifiers',
  name: 'Quantifiers',
  nameEs: 'Cantidades: some, any, much, many…',
  summary: 'some, any, much, many, a few, a little, too, enough',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Some / any / no',
      points: [
        'some en afirmativas (y en ofrecimientos: Would you like some tea?). any en negativas y preguntas: There isn\'t any milk. Have you got any questions?',
        'Compuestos: something, anything, nothing, somebody, anybody, nobody, somewhere, anywhere, nowhere.',
        'Con nothing / nobody el verbo va en afirmativa: I saw nothing (= I didn\'t see anything).',
      ],
    },
    {
      title: 'Much / many / a lot of',
      points: [
        'many + contables (many books), much + incontables (much time). Sobre todo en negativas y preguntas.',
        'a lot of / lots of: con los dos, sobre todo en afirmativas: a lot of friends, a lot of money.',
        'How many…? (contables) / How much…? (incontables y precios).',
      ],
    },
    {
      title: 'A few / a little, too / enough',
      points: [
        'a few + contables (unos pocos): a few friends. a little + incontables (un poco): a little sugar.',
        'too + adjetivo (demasiado): It\'s too expensive. too much / too many + sustantivo.',
        'adjetivo + enough (suficientemente): He isn\'t old enough. enough + sustantivo: We haven\'t got enough chairs.',
      ],
      examples: [{ en: 'There aren\'t enough chairs.' }, { en: 'There aren\'t chairs enough.', wrong: true, es: '"Enough" va antes del sustantivo.' }],
    },
  ],
  exercises: [
    {
      id: 'b1-gr-qn-1',
      kind: 'choice',
      title: 'Elige la palabra',
      focus: 'Cantidades',
      items: [
        ch('How ___ money have you got?', 'much', ['many', 'lot'], '"Money" es incontable: much.'),
        ch('There aren\'t ___ eggs in the fridge.', 'any', ['some', 'no'], 'Negativa: any.'),
        ch('I\'ve got ___ friends in London, so I\'m not lonely there.', 'a few', ['a little', 'much'], '"Friends" es contable: a few.'),
        ch('This coffee is ___ hot to drink.', 'too', ['enough', 'very much'], 'Demasiado + adjetivo: too hot.'),
        ch('Is he old ___ to drive?', 'enough', ['too', 'much'], 'Adjetivo + enough.'),
        ch('There\'s ___ at the door. Can you open it?', 'somebody', ['anybody', 'nobody'], 'Afirmativa: somebody.'),
      ],
    },
    {
      id: 'b1-gr-qn-2',
      kind: 'gap',
      title: 'Completa',
      focus: 'Cantidades',
      items: [
        g('How ___ people came to the party?', ['many'], 'Contable: How many.'),
        g('Could I have a ___ milk in my tea, please?', ['little', 'bit'], 'Incontable: a little (o a bit of, informal).'),
        g('I didn\'t buy ___ at the shops.', ['anything'], 'Negativa: anything.'),
        g('There were too ___ cars on the road.', ['many'], 'Contable: too many.'),
        g('We haven\'t got ___ time. Let\'s hurry!', ['much', 'enough'], 'Incontable en negativa: much o enough.'),
        g('I looked everywhere, but I found ___ . (nada, verbo afirmativo)', ['nothing'], 'Verbo afirmativo + nothing.'),
      ],
    },
    {
      id: 'b1-gr-qn-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('I haven\'t got [some] money.', 'any', 'Negativa: any.'),
        er('There are [much] tourists in summer.', 'a lot of', 'Contable en afirmativa: a lot of (o many).'),
        er('I didn\'t see [nobody].', 'anybody', 'Verbo negativo + anybody (doble negación no).'),
        er('We have a little time before the train leaves.', null, 'La frase es correcta.'),
        er('She isn\'t [enough tall] to play basketball.', 'tall enough', 'Adjetivo + enough.'),
      ],
    },
  ],
}

export const b1Linkers: PartInfo = {
  slug: 'linking-words',
  name: 'Linking words',
  nameEs: 'Conectores',
  summary: 'because, so, although, however, but, so that',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Añadir y contrastar',
      points: [
        'and, also, too, as well: añadir. I like tennis. I also like golf. / I like golf too.',
        'but: contraste dentro de la frase. It\'s small but comfortable.',
        'although / even though + frase: Although it was cold, we went out.',
        'however: contraste entre dos frases, con coma. It was cold. However, we went out.',
        'despite / in spite of + sustantivo o -ing: Despite the rain, we went out.',
      ],
    },
    {
      title: 'Causa, resultado y finalidad',
      points: [
        'because + frase / because of + sustantivo: I stayed home because I was ill / because of the rain.',
        'so: resultado. I was tired, so I went to bed.',
        'to + infinitivo / so that + frase: finalidad. I saved money to buy a bike. I left early so that I wouldn\'t be late.',
      ],
      examples: [{ en: 'We didn\'t go because of the storm.' }, { en: 'We didn\'t go because the storm.', wrong: true, es: 'Delante de sustantivo: because of.' }],
    },
    {
      title: 'Ordenar',
      points: [
        'First (of all), Then, After that, Finally, In the end.',
        'For example / For instance / such as: dar ejemplos.',
      ],
    },
  ],
  exercises: [
    {
      id: 'b1-gr-li-1',
      kind: 'choice',
      title: 'Elige el conector',
      focus: 'Contraste, causa y resultado',
      items: [
        ch('I was hungry, ___ I made a sandwich.', 'so', ['because', 'although'], 'Resultado: so.'),
        ch('___ it was raining, we played football.', 'Although', ['However', 'Despite'], 'Contraste + frase completa: although.'),
        ch('The film was long. ___, it was very good.', 'However', ['Although', 'Because'], 'Contraste entre dos frases, con coma: however.'),
        ch('We couldn\'t fly ___ the fog.', 'because of', ['because', 'so'], 'Causa + sustantivo: because of.'),
        ch('___ being tired, she finished her homework.', 'Despite', ['Although', 'However'], 'Despite + -ing.'),
        ch('I\'m learning English ___ get a better job.', 'to', ['for', 'so'], 'Finalidad: to + infinitivo.'),
      ],
    },
    {
      id: 'b1-gr-li-2',
      kind: 'gap',
      title: 'Completa',
      focus: 'Conectores',
      items: [
        g('I didn\'t go to school ___ I had a temperature.', ['because', 'as', 'since'], 'Causa + frase: because (también as o since).'),
        g('She studied hard, ___ she passed the exam.', ['so'], 'Resultado: so.'),
        g('He\'s rich, ___ he isn\'t happy.', ['but', 'yet'], 'Contraste dentro de la frase: but.'),
        g('In ___ of the traffic, we arrived on time.', ['spite'], 'In spite of + sustantivo.'),
        g('I like pizza, and my sister likes it ___ .', ['too'], 'Añadir al final: too.'),
        g('Speak slowly so ___ everyone can understand.', ['that'], 'Finalidad con frase: so that.'),
      ],
    },
    {
      id: 'b1-gr-li-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('[Despite] it was late, we went for a walk.', 'Although', 'Delante de una frase con verbo: although.'),
        er('We stayed inside [because] the rain.', 'because of', 'Delante de sustantivo: because of.'),
        er('I went to the shop [for buy] some bread.', 'to buy', 'Finalidad: to + infinitivo, no "for".'),
        er('It was expensive. However, I bought it.', null, 'La frase es correcta.'),
        er('She was ill, [because] she stayed in bed.', 'so', 'Resultado: so.'),
      ],
    },
  ],
}
