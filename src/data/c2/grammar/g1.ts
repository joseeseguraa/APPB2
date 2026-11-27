import type { PartInfo } from '../../../types'
import { ch, er, g } from '../../helpers'

// C2 Grammar (1). ch() baraja las opciones: sin letras en las explicaciones.

export const c2Tenses: PartInfo = {
  slug: 'tenses-nuances',
  name: 'Tenses: nuances',
  nameEs: 'Matices de los tiempos verbales',
  summary: 'pasado de distancia, futuro en el pasado, continuo con matiz',
  suggestedMinutes: 7,
  theory: [
    {
      title: 'El pasado para tomar distancia',
      points: [
        'El pasado puede expresar cortesía o distancia en presente: I was wondering if you could help. Did you want to see me?',
        'Tras it\'s time, would rather, as if / as though (irreal): It\'s high time we left. I\'d rather you didn\'t mention it. He talks as if he owned the place.',
      ],
    },
    {
      title: 'Futuro en el pasado',
      points: [
        'was / were going to, would, was / were to (+ have + participio si no ocurrió): She was to become one of the great writers of her age. They were to have married in June, but the war intervened.',
        'was / were about to, was / were on the point of + -ing: I was on the point of leaving when he called.',
      ],
    },
    {
      title: 'Continuo con matiz',
      points: [
        'Irritación con always / forever: He\'s forever losing his keys.',
        'Verbos de estado en continuo con cambio de sentido: I\'m seeing a specialist (tengo cita). You\'re being unreasonable (te estás comportando así ahora).',
        'Present perfect continuous para efectos visibles: Have you been crying? Your eyes are red.',
      ],
      examples: [{ en: 'It\'s time we went home.' }, { en: 'It\'s time we go home.', wrong: true, es: 'Tras "it\'s time + sujeto", pasado.' }],
    },
  ],
  exercises: [
    {
      id: 'c2-gr-te-1',
      kind: 'choice',
      title: 'Elige la forma',
      focus: 'Matices',
      items: [
        ch('It\'s high time the government ___ something about housing.', 'did', ['does', 'will do'], 'Tras "it\'s (high) time + sujeto", pasado.'),
        ch('The ceremony ___ place in May, but it was postponed because of the strike.', 'was to have taken', ['was to take', 'would take'], 'Plan del pasado que no se cumplió: was to have + participio.'),
        ch('You ___ very difficult today. What\'s wrong?', 'are being', ['are', 'have been being'], '"Be" en continuo: comportamiento temporal, ahora.'),
        ch('I\'d rather you ___ anyone about this yet.', 'didn\'t tell', ['don\'t tell', 'won\'t tell'], '"Would rather + sujeto + pasado": preferencia sobre otra persona.'),
        ch('She ___ complaining about the noise. It drives me mad.', 'is forever', ['forever is', 'has forever'], 'Continuo con "forever" para expresar irritación.'),
        ch('Little did they know that the young clerk ___ prime minister.', 'would one day become', ['will one day become', 'one day becomes'], 'Futuro visto desde el pasado: would.'),
      ],
    },
    {
      id: 'c2-gr-te-2',
      kind: 'gap',
      title: 'Completa',
      focus: 'Una o dos palabras',
      items: [
        g('He talks as though he ___ the boss, but he only started last week. (be)', ['were', 'was'], 'Irreal con "as though": pasado (were, o was en estilo informal).'),
        g('I was ___ the point of giving up when the email arrived.', ['on'], '"Be on the point of + -ing": estar a punto de.'),
        g('I ___ wondering whether you might have a moment to talk. (be)', ['was'], 'Pasado continuo de cortesía.'),
        g('Your hands are covered in paint. What have you ___ doing?', ['been'], 'Present perfect continuous para un efecto visible.'),
        g('They were ___ have opened the bridge last year, but it still isn\'t finished.', ['to'], '"Were to have + participio": plan que no se cumplió.'),
        g('Suppose you ___ the lottery, what would you do? (win)', ['won'], '"Suppose" con situación hipotética: pasado.'),
      ],
    },
    {
      id: 'c2-gr-te-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('It\'s about time you [start] taking your studies seriously.', 'started', 'Tras "it\'s about time + sujeto", pasado.'),
        er('I\'d sooner you [don\'t] smoke in here.', "didn't", '"Would sooner / rather + sujeto + pasado".'),
        er('I [am seeing] what you mean, but I disagree.', 'see', '"See" de entender no va en continuo.'),
        er('She was to become one of the most influential scientists of her generation.', null, 'La frase es correcta: futuro en el pasado.'),
        er('He behaves as if nothing [has happened].', 'had happened', 'Irreal con "as if" sobre algo anterior: past perfect.'),
      ],
    },
  ],
}

export const c2Modals: PartInfo = {
  slug: 'modals-advanced',
  name: 'Modals: advanced uses',
  nameEs: 'Modales: usos avanzados',
  summary: 'needn\'t have, might as well, can\'t have, should have, be bound to',
  suggestedMinutes: 7,
  theory: [
    {
      title: 'Modales en pasado',
      points: [
        'must / can\'t / couldn\'t have + participio: deducción sobre el pasado. She can\'t have seen us.',
        'should / ought to have: crítica o expectativa no cumplida. The parcel should have arrived by now.',
        'needn\'t have + participio: lo hiciste, pero no hacía falta. / didn\'t need to: no hacía falta (normalmente no se hizo).',
        'could have: posibilidad no realizada o crítica. You could have told me!',
      ],
      examples: [
        { en: 'You needn\'t have brought a present.', es: 'Lo trajiste, pero no hacía falta.' },
        { en: 'I didn\'t need to buy a ticket.', es: 'No hacía falta (probablemente no lo compré).' },
      ],
    },
    {
      title: 'Expresiones modales',
      points: [
        'might / may as well: no hay razón para no hacerlo. We might as well go home.',
        'be bound to / be sure to: seguro que. It\'s bound to rain.',
        'be supposed to: se espera que, en teoría. You\'re supposed to book in advance.',
        'would have you believe: querría hacerte creer. The advertisers would have you believe it\'s healthy.',
        'dare / need como modales: How dare you! You needn\'t worry.',
      ],
    },
  ],
  exercises: [
    {
      id: 'c2-gr-mo-1',
      kind: 'choice',
      title: 'Elige el modal',
      focus: 'Pasado y matices',
      items: [
        ch('You ___ cooked so much. Only three people came.', 'needn\'t have', ['didn\'t need to', 'mustn\'t have'], 'Se cocinó, pero no hacía falta: needn\'t have + participio.'),
        ch('She ___ left already. Her coat is still here.', 'can\'t have', ['mustn\'t have', 'shouldn\'t have'], 'Deducción negativa sobre el pasado: can\'t have.'),
        ch('There\'s nothing on TV. We ___ go to bed.', 'might as well', ['had better to', 'would rather to'], '"Might as well": no hay razón para no hacerlo.'),
        ch('If you leave it in the sun, it\'s ___ melt.', 'bound to', ['due to', 'about to'], '"Be bound to": seguro que ocurrirá.'),
        ch('The train ___ arrived at six. It\'s now seven and there\'s no sign of it.', 'should have', ['must have', 'can have'], 'Expectativa no cumplida: should have.'),
        ch('The company ___ have you believe that its products are eco-friendly.', 'would', ['will', 'should'], '"Would have you believe": querría hacerte creer (con escepticismo).'),
      ],
    },
    {
      id: 'c2-gr-mo-2',
      kind: 'gap',
      title: 'Completa',
      focus: 'Modales',
      items: [
        g('How ___ you speak to me like that!', ['dare'], '"How dare you…!": ¿cómo te atreves?'),
        g('You were ___ to be here at nine. Where have you been?', ['supposed', 'meant'], '"Be supposed to": deberías (según lo previsto).'),
        g('I ___ have phoned you, but I didn\'t have your number. (posibilidad no realizada)', ['would', 'could', 'might'], 'Posibilidad no realizada: would/could/might have.'),
        g('He ___ have taken the wrong road; otherwise he\'d be here by now. (deducción)', ['must'], 'Deducción afirmativa sobre el pasado: must have.'),
        g('You ___ well tell him the truth; he\'ll find out anyway.', ['may', 'might'], '"May / might as well": más vale que.'),
        g('She ___ not have known about the change; nobody told her.', ['may', 'might', 'could'], 'Posibilidad negativa en el pasado.'),
      ],
    },
    {
      id: 'c2-gr-mo-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('He [mustn\'t have] heard the alarm; he slept through it.', "can't have", 'Deducción negativa sobre el pasado: can\'t have.'),
        er('You [didn\'t need to have] waited for me.', "needn't have", 'Hecho innecesario ya realizado: needn\'t have + participio.'),
        er('It\'s bound to be crowded on a Saturday.', null, 'La frase es correcta.'),
        er('You [would better] leave before it gets dark.', 'had better', '"Had better", no "would better".'),
        er('She [might as good] stay the night.', 'might as well', 'La expresión es "might as well".'),
      ],
    },
  ],
}

export const c2Inversion: PartInfo = {
  slug: 'inversion',
  name: 'Inversion',
  nameEs: 'Inversión',
  summary: 'Never have I…, Not until…, Little did…, So… that, Should you…',
  suggestedMinutes: 7,
  theory: [
    {
      title: 'Tras expresiones negativas o restrictivas',
      points: [
        'Never, Rarely, Seldom, Little, Hardly… when, No sooner… than, Not only… but also, At no time, Under no circumstances, On no account, In no way.',
        'Se invierte como en una pregunta: Little did she realise… Not only did he lie, but he also… Under no circumstances should you…',
        'Con Not until / Only when / Only after / Only if / Only by, la inversión va en la oración principal: Not until I left did I realise… Only by working together can we succeed.',
      ],
      examples: [{ en: 'Not until the next day did I hear the news.' }, { en: 'Not until the next day I heard the news.', wrong: true, es: 'Falta la inversión: did I hear.' }],
    },
    {
      title: 'Otras inversiones',
      points: [
        'So / Such para énfasis: So strong was the wind that… Such was his anger that…',
        'Condicionales sin if: Should you need help, call me. Had I known, I would have come. Were it not for her, we\'d be lost.',
        'Concesivas: Try as he might, he couldn\'t open it. Strange as it may seem, …',
      ],
    },
  ],
  exercises: [
    {
      id: 'c2-gr-in-1',
      kind: 'choice',
      title: 'Elige la forma',
      focus: 'Orden de palabras',
      items: [
        ch('Little ___ that the decision would change her life.', 'did she know', ['she knew', 'she did know'], 'Tras "Little" negativo, inversión con auxiliar.'),
        ch('Only after the results were published ___ the scale of the problem.', 'did we realise', ['we realised', 'we did realise'], 'Con "Only after…", la inversión va en la principal.'),
        ch('___ I known about the delay, I would have taken a later flight.', 'Had', ['If', 'Should'], 'Condicional tipo 3 sin "if": Had + sujeto + participio.'),
        ch('So severe ___ that the airport was closed.', 'was the storm', ['the storm was', 'did the storm'], '"So + adjetivo" al principio + inversión con "be".'),
        ch('Try ___, she couldn\'t remember his name.', 'as she might', ['although she might', 'she might as'], 'Concesiva fija: "Try as she might": por más que lo intentó.'),
        ch('At no time ___ that the money had been stolen.', 'was it suggested', ['it was suggested', 'it suggested'], '"At no time" + inversión: was it suggested.'),
      ],
    },
    {
      id: 'c2-gr-in-2',
      kind: 'gap',
      title: 'Completa',
      focus: 'Una palabra',
      items: [
        g('No sooner had I sat down ___ the phone rang.', ['than'], '"No sooner… than".'),
        g('___ you require further information, please do not hesitate to contact us.', ['Should'], 'Condicional formal: Should you…'),
        g('Not only ___ he forget my birthday, but he also forgot our anniversary.', ['did'], '"Not only" + inversión en pasado: did he forget.'),
        g('___ it not for your help, I would never have finished.', ['Were'], '"Were it not for": si no fuera por.'),
        g('Such ___ the demand that tickets sold out in minutes.', ['was'], '"Such + be + sujeto + that".'),
        g('Hardly had the film started ___ the power went off.', ['when', 'before'], '"Hardly… when".'),
      ],
    },
    {
      id: 'c2-gr-in-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('Rarely [we see] such dedication.', 'do we see', 'Tras "Rarely" al principio, inversión.'),
        er('Not until he apologised [she agreed] to talk to him.', 'did she agree', 'Con "Not until", inversión en la principal.'),
        er('Under no circumstances should you open this door.', null, 'La frase es correcta.'),
        er('No sooner had we arrived [when] it started to rain.', 'than', '"No sooner… than"; "hardly… when".'),
        er('[If had I known], I would have helped.', 'Had I known', 'Sin "if" cuando hay inversión.'),
      ],
    },
  ],
}

export const c2Cleft: PartInfo = {
  slug: 'cleft-sentences',
  name: 'Cleft sentences & emphasis',
  nameEs: 'Cleft sentences y énfasis',
  summary: 'It was… that, What… is, All I…, The reason why…',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'It-cleft',
      points: [
        'It + be + parte destacada + that / who: It was Sarah who told me (no otra persona). It wasn\'t until midnight that they arrived.',
      ],
    },
    {
      title: 'Wh-cleft y otras estructuras',
      points: [
        'What + oración + be: What I need is a holiday. What happened was that the car broke down.',
        'All (that) + oración + be = lo único: All I want is some peace.',
        'The thing / reason / place / person + relativo + be: The reason (why) I called is…',
        'Para destacar una acción: What she did was (to) resign.',
        'Énfasis con do / does / did: I did tell you! She does look tired.',
      ],
      examples: [{ en: 'What annoys me is the noise.' }, { en: 'What it annoys me is the noise.', wrong: true, es: 'Sin "it": "what" ya es el sujeto.' }],
    },
  ],
  exercises: [
    {
      id: 'c2-gr-cl-1',
      kind: 'choice',
      title: 'Elige la opción',
      focus: 'Estructuras de énfasis',
      items: [
        ch('___ I can\'t understand is why she resigned.', 'What', ['That', 'Which'], 'Wh-cleft: What + oración + be.'),
        ch('It was only when I got home ___ I noticed my wallet was missing.', 'that', ['when', 'which'], 'It-cleft: It was… that.'),
        ch('All I ___ is a bit of respect.', 'ask for', ['am asking for it', 'ask it for'], '"All I ask for is…": lo único que pido.'),
        ch('What he did ___ to call the police.', 'was', ['did', 'had'], 'Para destacar una acción: What he did was (to) + verbo.'),
        ch('"You didn\'t lock the door." "I ___ lock it!"', 'did', ['have', 'was'], '"Did" enfático para contradecir.'),
        ch('The reason ___ I left early was that I felt ill.', 'why', ['because', 'for'], '"The reason why… was that…".'),
      ],
    },
    {
      id: 'c2-gr-cl-2',
      kind: 'gap',
      title: 'Completa',
      focus: 'Una palabra',
      items: [
        g('It ___ his attitude, not his ability, that worried us. (be, pasado)', ['was'], 'It-cleft en pasado: It was…'),
        g('What surprised me most ___ how calm she was.', ['was'], 'Wh-cleft: What… was…'),
        g('___ I want to know is who gave the order.', ['What', 'All'], 'Wh-cleft: What (o All) I want to know is…'),
        g('It wasn\'t until 1990 ___ women were allowed to join.', ['that'], '"It wasn\'t until… that…".'),
        g('The place ___ we first met has been turned into a car park.', ['where'], 'The place where…'),
        g('She ___ look exhausted, doesn\'t she? (énfasis)', ['does'], '"Does" enfático en presente.'),
      ],
    },
    {
      id: 'c2-gr-cl-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('What [it] really matters is your health.', 'What really matters', '"What" ya es el sujeto: sin "it".'),
        er('It was in Paris [where] they first met.', 'that', 'It-cleft con lugar: It was in Paris that…'),
        er('All I need is a good night\'s sleep.', null, 'La frase es correcta.'),
        er('What she did [it was] resign.', 'was', 'What she did was (to) resign.'),
        er('It is Tom [which] deserves the credit.', 'who', 'Para personas: It is Tom who / that…'),
      ],
    },
  ],
}
