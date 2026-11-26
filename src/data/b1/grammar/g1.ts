import type { PartInfo } from '../../../types'
import { ch, er, g } from '../../helpers'

// B1 Grammar: tiempos verbales. En las explicaciones no se citan letras (ch() baraja las opciones).

export const b1PresentTenses: PartInfo = {
  slug: 'present-tenses',
  name: 'Present simple & continuous',
  nameEs: 'Presente simple y continuo',
  summary: 'I work / I\'m working, verbos de estado',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Present simple',
      points: [
        'Rutinas y hábitos: I get up at seven. She plays tennis on Saturdays.',
        'Hechos que siempre son verdad: Water boils at 100 degrees.',
        'Horarios fijos: The train leaves at 8.15.',
        'Va con adverbios de frecuencia (always, usually, often, sometimes, never), que se colocan antes del verbo principal pero después de "be": I usually walk. / She is always late.',
      ],
      examples: [{ en: 'He doesn\'t like coffee.' }, { en: 'He don\'t like coffee.', wrong: true, es: 'Con he/she/it: doesn\'t.' }],
    },
    {
      title: 'Present continuous',
      points: [
        'Acciones que pasan ahora mismo: I\'m doing my homework.',
        'Situaciones temporales: She\'s staying with her aunt this month.',
        'Planes ya organizados para el futuro: We\'re meeting at six tomorrow.',
        'Expresiones típicas: now, at the moment, today, this week, Look!, Listen!',
      ],
    },
    {
      title: 'Verbos de estado',
      points: [
        'Algunos verbos casi nunca van en continuo porque expresan estados, no acciones: like, love, hate, want, need, know, understand, believe, remember, belong, own.',
        'I know the answer (no "I\'m knowing"). Do you understand? (no "Are you understanding?").',
      ],
      examples: [{ en: 'I want a new phone.' }, { en: 'I\'m wanting a new phone.', wrong: true, es: '"Want" es un verbo de estado.' }],
    },
  ],
  exercises: [
    {
      id: 'b1-gr-pr-1',
      kind: 'choice',
      title: 'Elige el tiempo',
      focus: 'Simple o continuo',
      items: [
        ch('My brother ___ football every Saturday.', 'plays', ['is playing', 'play'], 'Rutina ("every Saturday"): present simple. Con he/she/it, -s.'),
        ch('Be quiet! The baby ___ .', 'is sleeping', ['sleeps', 'sleep'], 'Está pasando ahora ("Be quiet!"): present continuous.'),
        ch('I ___ what you mean.', 'understand', ['am understanding', 'understands'], '"Understand" es un verbo de estado: no va en continuo.'),
        ch('We ___ in a hotel until we find a flat.', 'are staying', ['stay', 'stays'], 'Situación temporal: present continuous.'),
        ch('The film ___ at 8.30 tonight.', 'starts', ['is starting', 'start'], 'Horario fijo (cine, tren): present simple.'),
        ch('She ___ late for class.', 'is never', ['never is', 'does never'], 'Con "be", el adverbio de frecuencia va después: is never.'),
      ],
    },
    {
      id: 'b1-gr-pr-2',
      kind: 'gap',
      title: 'Completa con el verbo',
      focus: 'Forma correcta',
      items: [
        g('Look! It ___ . (snow)', ['is snowing', "'s snowing"], '"Look!": está pasando ahora. Present continuous.'),
        g('My dad ___ to work by bus. (go)', ['goes'], 'Rutina, tercera persona: goes.'),
        g('___ you like Italian food? (do)', ['Do'], 'Pregunta en present simple: Do + sujeto + verbo.'),
        g('I ___ this book. It\'s really boring. (not like)', ["don't like", 'do not like'], '"Like" es de estado: present simple en negativa.'),
        g('What ___ you doing at the moment? (be)', ['are'], '"At the moment": present continuous. Are you doing…?'),
        g('Sara ___ meat. She\'s a vegetarian. (not eat)', ["doesn't eat", 'does not eat'], 'Hábito, he/she/it: doesn\'t + verbo sin -s.'),
      ],
    },
    {
      id: 'b1-gr-pr-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('I [am knowing] the answer.', 'know', '"Know" es un verbo de estado.'),
        er('She [don\'t] work on Mondays.', "doesn't", 'Con he/she/it: doesn\'t.'),
        er('Listen! Someone [sings] in the garden.', 'is singing', '"Listen!": ahora mismo, present continuous.'),
        er('He usually has lunch at two.', null, 'La frase es correcta.'),
        er('[Do] she live near here?', 'Does', 'Pregunta con he/she/it: Does.'),
      ],
    },
  ],
}

export const b1PastTenses: PartInfo = {
  slug: 'past-tenses',
  name: 'Past simple, continuous & perfect',
  nameEs: 'Pasado simple, continuo y perfecto',
  summary: 'I went / I was going / I had gone, used to',
  suggestedMinutes: 7,
  theory: [
    {
      title: 'Past simple y past continuous',
      points: [
        'Past simple: acciones terminadas en el pasado, una tras otra: I got up, had breakfast and left.',
        'Past continuous: acción en curso en un momento del pasado, o el "fondo" de una historia: At nine I was having dinner. It was raining.',
        'Juntos: una acción larga interrumpida por otra corta: I was walking home when I saw the accident.',
        '"While" suele ir con el continuo: While I was cooking, the phone rang.',
      ],
    },
    {
      title: 'Past perfect',
      points: [
        'Had + participio: algo que pasó ANTES de otro momento del pasado.',
        'When I arrived, the film had already started (empezó antes de que yo llegara).',
        'Muy útil en historias: She realised she had left her keys at home.',
      ],
    },
    {
      title: 'Used to',
      points: [
        'Hábitos o estados del pasado que ya no son así: I used to live in Madrid. He used to have long hair.',
        'Negativa y pregunta sin -d: I didn\'t use to like fish. Did you use to play football?',
      ],
      examples: [{ en: 'I didn\'t use to like vegetables.' }, { en: 'I didn\'t used to like vegetables.', wrong: true, es: 'Después de "didn\'t", "use" sin -d.' }],
    },
  ],
  exercises: [
    {
      id: 'b1-gr-pa-1',
      kind: 'choice',
      title: 'Elige el tiempo',
      focus: 'Tiempos del pasado',
      items: [
        ch('I ___ a shower when the lights went out.', 'was having', ['had', 'have had'], 'Acción en curso interrumpida por otra: past continuous.'),
        ch('We ___ to the beach last weekend.', 'went', ['were going', 'have gone'], 'Acción terminada con tiempo pasado ("last weekend"): past simple.'),
        ch('When we got to the station, the train ___ .', 'had already left', ['already left', 'was leaving already'], 'El tren se fue ANTES de que llegáramos: past perfect.'),
        ch('My grandparents ___ live in the countryside, but now they live in the city.', 'used to', ['use to', 'were used'], 'Hábito del pasado que ya no ocurre: used to + infinitivo.'),
        ch('While she ___ , she hurt her knee.', 'was running', ['ran', 'has run'], '"While" + acción larga en curso: past continuous.'),
        ch('Did you ___ play with dolls when you were little?', 'use to', ['used to', 'using to'], 'En preguntas con "did", "use to" sin -d.'),
      ],
    },
    {
      id: 'b1-gr-pa-2',
      kind: 'gap',
      title: 'Completa con el verbo',
      focus: 'Forma correcta',
      items: [
        g('I ___ my keys yesterday, so I couldn\'t get into the house. (lose)', ['lost'], 'Pasado simple de "lose" (irregular): lost.'),
        g('What ___ you doing at ten o\'clock last night? (be)', ['were'], 'Past continuous en pregunta: were you doing.'),
        g('She was tired because she ___ well the night before. (not sleep)', ["hadn't slept", 'had not slept'], 'Algo anterior a otro momento del pasado: past perfect negativo.'),
        g('He ___ to work by bike, but now he drives. (use)', ['used to go', 'used to cycle', 'used to ride', 'used to travel'], 'Hábito pasado que ya no ocurre: used to + infinitivo.'),
        g('It ___ when we left the house, so we took umbrellas. (rain)', ['was raining'], 'Fondo de la escena: past continuous.'),
        g('Where ___ you buy that jacket? (do)', ['did'], 'Pregunta en past simple: did + sujeto + infinitivo.'),
      ],
    },
    {
      id: 'b1-gr-pa-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('I [have seen] that film last week.', 'saw', 'Con un tiempo pasado terminado ("last week"), past simple.'),
        er('When I arrived, they [already ate].', 'had already eaten', 'Comieron antes de que yo llegara: past perfect.'),
        er('I didn\'t [used] to like tomatoes.', 'use', 'Después de "didn\'t", "use" sin -d.'),
        er('We were watching TV when the doorbell rang.', null, 'La frase es correcta: acción larga interrumpida por otra corta.'),
        er('She [buyed] a new dress for the party.', 'bought', '"Buy" es irregular: bought.'),
      ],
    },
  ],
}

export const b1PresentPerfect: PartInfo = {
  slug: 'present-perfect',
  name: 'Present perfect',
  nameEs: 'Present perfect y past simple',
  summary: 'ever, never, already, yet, just, for, since',
  suggestedMinutes: 7,
  theory: [
    {
      title: 'Cuándo se usa',
      points: [
        'Experiencias en la vida, sin decir cuándo: I\'ve been to London twice. Have you ever tried sushi?',
        'Acciones recientes con resultado ahora: I\'ve lost my phone (y ahora no lo tengo).',
        'Situaciones que empezaron en el pasado y siguen: She has lived here for ten years.',
        'Se forma con have/has + participio: I have finished, she has gone.',
      ],
    },
    {
      title: 'Palabras que lo acompañan',
      points: [
        'ever (alguna vez) y never (nunca): Have you ever…? I\'ve never…',
        'just (acabar de): I\'ve just eaten.',
        'already (ya, en afirmativas): She\'s already left. yet (ya, en preguntas; todavía, en negativas, al final): Have you finished yet? I haven\'t finished yet.',
        'for + periodo (for two years) y since + momento de inicio (since 2020, since Monday).',
      ],
    },
    {
      title: 'Present perfect o past simple',
      points: [
        'Si dices CUÁNDO pasó (yesterday, last year, in 2019, two days ago), usa past simple: I saw him yesterday.',
        'Si no importa cuándo, o el periodo no ha terminado (today, this week), present perfect: I\'ve seen him today.',
        'been / gone: She\'s been to Paris (fue y volvió). She\'s gone to Paris (está allí ahora).',
      ],
      examples: [{ en: 'I went to Rome in 2022.' }, { en: 'I have been to Rome in 2022.', wrong: true, es: 'Con una fecha, past simple.' }],
    },
  ],
  exercises: [
    {
      id: 'b1-gr-pp-1',
      kind: 'choice',
      title: 'Elige la opción',
      focus: 'Present perfect o past simple',
      items: [
        ch('I ___ Tom since we were at primary school.', 'have known', ['know', 'knew'], 'Situación que empezó en el pasado y sigue ("since"): present perfect.'),
        ch('We ___ to Paris two years ago.', 'went', ['have been', 'have gone'], '"Two years ago" dice cuándo: past simple.'),
        ch('Have you finished your homework ___ ?', 'yet', ['already', 'just'], 'En preguntas, "yet" al final.'),
        ch('She isn\'t here. She ___ to the supermarket.', 'has gone', ['has been', 'went'], 'Está allí ahora, no ha vuelto: has gone.'),
        ch('I\'ve lived in this town ___ five years.', 'for', ['since', 'during'], '"For" + periodo de tiempo.'),
        ch('Have you ___ eaten Indian food?', 'ever', ['yet', 'already'], 'Experiencia en la vida: Have you ever…?'),
      ],
    },
    {
      id: 'b1-gr-pp-2',
      kind: 'gap',
      title: 'Completa',
      focus: 'Forma y palabras clave',
      items: [
        g('I ___ never seen the sea. (have)', ['have', "'ve"], 'Present perfect: have + never + participio.'),
        g('She has worked here ___ 2019.', ['since'], '"Since" + momento en que empezó.'),
        g('"Is Mark here?" "No, he\'s ___ left." (acaba de irse)', ['just'], '"Just": acabar de hacer algo.'),
        g('I haven\'t read the book ___ .', ['yet'], '"Yet" en negativa, al final: todavía no.'),
        g('How long ___ you had your car?', ['have'], 'How long + have + sujeto + participio.'),
        g('My parents ___ married in 1998. (get)', ['got'], 'Con una fecha concreta, past simple.'),
      ],
    },
    {
      id: 'b1-gr-pp-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('I [live] here since 2015.', 'have lived', 'Con "since", present perfect.'),
        er('I\'ve [saw] that film three times.', 'seen', 'Present perfect: have + participio. El participio de "see" es "seen".'),
        er('I [have bought] this jacket last Saturday.', 'bought', 'Con "last Saturday", past simple.'),
        er('She has [went] to the bank.', 'gone', 'Participio de "go": gone.'),
        er('We\'ve already had lunch.', null, 'La frase es correcta.'),
      ],
    },
  ],
}

export const b1Future: PartInfo = {
  slug: 'future',
  name: 'Future forms',
  nameEs: 'Formas de futuro',
  summary: 'will, going to, present continuous',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Will',
      points: [
        'Decisiones en el momento de hablar: It\'s cold. I\'ll close the window.',
        'Predicciones basadas en lo que piensas: I think it will be a great party.',
        'Ofrecimientos y promesas: I\'ll help you. I won\'t tell anyone.',
      ],
    },
    {
      title: 'Going to',
      points: [
        'Planes e intenciones decididos antes: I\'m going to study medicine.',
        'Predicciones con pruebas que se ven ahora: Look at those clouds. It\'s going to rain.',
      ],
    },
    {
      title: 'Present continuous para el futuro',
      points: [
        'Planes ya organizados, con día y hora: I\'m seeing the dentist on Friday. We\'re flying to Rome tomorrow.',
        'Después de when, before, after, as soon as, until no se usa "will", sino presente: I\'ll call you when I arrive.',
      ],
      examples: [{ en: 'I\'ll phone you when I get home.' }, { en: 'I\'ll phone you when I will get home.', wrong: true, es: 'Después de "when", presente.' }],
    },
  ],
  exercises: [
    {
      id: 'b1-gr-fu-1',
      kind: 'choice',
      title: 'Elige la forma de futuro',
      focus: 'will, going to, presente continuo',
      items: [
        ch('"The phone\'s ringing." "Don\'t worry, I ___ it."', 'will answer', ['am going to answer', 'answer'], 'Decisión en el momento: will.'),
        ch('Look at that car! It ___ crash!', 'is going to', ['will', 'is'], 'Predicción con algo que se ve ahora: going to.'),
        ch('I ___ my grandparents this Sunday. It\'s all arranged.', 'am visiting', ['will visit', 'visit'], 'Plan organizado: present continuous.'),
        ch('I think Spain ___ the match.', 'will win', ['is winning', 'wins'], 'Predicción con "I think": will.'),
        ch('We\'ll start dinner when Dad ___ home.', 'gets', ['will get', 'is going to get'], 'Después de "when", presente.'),
        ch('She ___ be a doctor. She has already applied to medical school.', 'is going to', ['will', 'is being'], 'Intención decidida antes: going to.'),
      ],
    },
    {
      id: 'b1-gr-fu-2',
      kind: 'gap',
      title: 'Completa',
      focus: 'Forma correcta',
      items: [
        g('I promise I ___ be late again. (will not)', ["won't", 'will not'], 'Promesa negativa: won\'t.'),
        g('What ___ you going to do this summer?', ['are'], 'Pregunta con going to: are you going to…?'),
        g('We\'re ___ a party next Saturday. Do you want to come? (have)', ['having'], 'Plan organizado: present continuous.'),
        g('I\'ll text you as soon as the film ___ . (finish)', ['finishes'], 'Después de "as soon as", presente.'),
        g('"I\'m thirsty." "I ___ get you some water." (will)', ["'ll", 'will'], 'Ofrecimiento espontáneo: I\'ll.'),
        g('It\'s ___ to snow. The sky is very dark. (go)', ['going'], 'Predicción con evidencia: going to.'),
      ],
    },
    {
      id: 'b1-gr-fu-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('I\'ll call you when I [will arrive].', 'arrive', 'Después de "when", presente.'),
        er('[I help] you with your bags.', "I'll help", 'Ofrecimiento: will.'),
        er('Are you going to study tonight?', null, 'La frase es correcta.'),
        er('I [meet] Sam at six tomorrow. We booked a table.', "'m meeting", 'Plan organizado con hora: present continuous.'),
        er('I think it [is raining] tomorrow.', 'will rain', 'Predicción con "I think": will.'),
      ],
    },
  ],
}
