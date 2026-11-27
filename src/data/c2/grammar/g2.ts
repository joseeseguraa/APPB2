import type { PartInfo } from '../../../types'
import { ch, er, g } from '../../helpers'

// C2 Grammar (2).

export const c2Conditionals: PartInfo = {
  slug: 'conditionals-advanced',
  name: 'Conditionals: advanced',
  nameEs: 'Condicionales avanzadas',
  summary: 'mixtas, but for, provided, otherwise, if it weren\'t for',
  suggestedMinutes: 7,
  theory: [
    {
      title: 'Mixtas',
      points: [
        'Pasado → presente: If I had taken the job, I would be living in Paris now.',
        'Presente → pasado: If she weren\'t so stubborn, she would have apologised.',
      ],
    },
    {
      title: 'Alternativas a "if"',
      points: [
        'provided / providing (that), on condition that, as long as: solo si.',
        'but for + sustantivo = if it hadn\'t been for: But for the rain, we would have won.',
        'otherwise / or else: Hurry up, otherwise we\'ll miss the train.',
        'supposing / suppose, imagine, assuming (that): Assuming the plane lands on time, we\'ll be there by six.',
        'if + should / happen to / were to para posibilidades remotas: If you were to win, what would you do?',
      ],
      examples: [{ en: 'But for her advice, I would have failed.' }, { en: 'But for she advised me, I would have failed.', wrong: true, es: '"But for" va con sustantivo.' }],
    },
  ],
  exercises: [
    {
      id: 'c2-gr-co-1',
      kind: 'choice',
      title: 'Elige la forma',
      focus: 'Condicionales',
      items: [
        ch('If I hadn\'t missed that flight, I ___ my wife.', 'wouldn\'t have met', ['won\'t meet', 'didn\'t meet'], 'Condición y resultado en el pasado: would have + participio.'),
        ch('If he ___ so arrogant, people would have listened to him.', 'weren\'t', ['hadn\'t', 'isn\'t'], 'Mixta: condición presente permanente (weren\'t) y resultado pasado.'),
        ch('___ the traffic, we would have arrived on time.', 'But for', ['Unless', 'Without that'], '"But for + sustantivo": si no hubiera sido por.'),
        ch('You can borrow the car ___ you bring it back by six.', 'provided', ['unless', 'in case'], '"Provided (that)": siempre que, a condición de que.'),
        ch('Leave now, ___ you\'ll get stuck in the rush hour.', 'otherwise', ['unless', 'in case'], '"Otherwise": si no, de lo contrario.'),
        ch('If the government ___ to raise taxes, there would be protests.', 'were', ['will be', 'would be'], '"If + were to": hipótesis remota.'),
      ],
    },
    {
      id: 'c2-gr-co-2',
      kind: 'gap',
      title: 'Completa',
      focus: 'Una palabra',
      items: [
        g('If I had listened to you, I wouldn\'t ___ in this mess now.', ['be'], 'Mixta: resultado presente (wouldn\'t be).'),
        g('___ that the weather is good, we\'ll have the party outside.', ['Assuming', 'Providing', 'Provided'], '"Assuming / Providing (that)".'),
        g('If it ___ for the NHS, my operation would have cost a fortune.', ["hadn't been", 'had not been'], '"If it hadn\'t been for…": si no hubiera sido por.'),
        g('You can come on ___ that you help with the cooking.', ['condition'], '"On condition that".'),
        g('If you happen ___ see Anna, give her my regards.', ['to'], '"If you happen to…": si por casualidad.'),
        g('___ you won the lottery, would you give up work?', ['Suppose', 'Supposing', 'Imagine'], '"Suppose / Supposing": supón que.'),
      ],
    },
    {
      id: 'c2-gr-co-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('If I [would have known], I would have told you.', 'had known', 'En la condición, past perfect, no "would have".'),
        er('But for [he helped], I would have given up.', 'his help', '"But for" + sustantivo.'),
        er('If she had studied medicine, she would be a doctor now.', null, 'La frase es correcta: condicional mixta.'),
        er('Take an umbrella [unless] it rains.', 'in case', 'Precaución: in case (por si).'),
        er('[Provided] you don\'t hurry, you\'ll miss the bus.', 'Unless', '"Unless" = a menos que.'),
      ],
    },
  ],
}

export const c2Subjunctive: PartInfo = {
  slug: 'subjunctive',
  name: 'The subjunctive',
  nameEs: 'El subjuntivo y las estructuras formales',
  summary: 'insist that he be, it is vital that, lest, come what may',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Subjuntivo presente',
      points: [
        'Tras verbos y adjetivos de petición, necesidad o recomendación: suggest, insist, recommend, demand, propose, it is essential / vital / imperative that…',
        'Se usa el infinitivo sin "to" para todas las personas: They insisted that he resign. It is vital that she be informed.',
        'En inglés británico menos formal se usa should: It is vital that she should be informed.',
      ],
      examples: [{ en: 'The doctor recommended that he rest.' }, { en: 'The doctor recommended that he rests.', wrong: true, es: 'Subjuntivo: rest, sin -s.' }],
    },
    {
      title: 'Expresiones fijas',
      points: [
        'Come what may (pase lo que pase), Be that as it may (sea como sea), Suffice it to say (baste decir), God save the King, So be it, Far be it from me to…',
        'Lest (formal) = para que no: He spoke quietly lest he wake the baby.',
        'Were en hipótesis: If I were you… I wish it were true.',
      ],
    },
  ],
  exercises: [
    {
      id: 'c2-gr-su-1',
      kind: 'choice',
      title: 'Elige la forma',
      focus: 'Subjuntivo',
      items: [
        ch('The committee recommended that the plan ___ immediately.', 'be abandoned', ['is abandoned', 'was abandoned'], 'Subjuntivo tras "recommend that": be + participio.'),
        ch('It is essential that every passenger ___ a valid ticket.', 'have', ['has', 'had'], 'Subjuntivo: have, sin -s.'),
        ch('She insisted that he ___ the money back.', 'pay', ['pays', 'will pay'], 'Subjuntivo tras "insist that".'),
        ch('___ that as it may, we still need a decision.', 'Be', ['Being', 'Is'], 'Expresión fija: "Be that as it may".'),
        ch('He wrote it down ___ he forget.', 'lest', ['unless', 'so'], '"Lest": para que no (formal).'),
        ch('___ to say, the meeting did not go well.', 'Suffice it', ['Sufficient it', 'It suffices'], 'Expresión fija: "Suffice it to say".'),
      ],
    },
    {
      id: 'c2-gr-su-2',
      kind: 'gap',
      title: 'Completa',
      focus: 'Una palabra',
      items: [
        g('The judge ordered that the prisoner ___ released. (be)', ['be'], 'Subjuntivo: be released.'),
        g('Come what ___, I will finish this book.', ['may'], '"Come what may": pase lo que pase.'),
        g('Far ___ it from me to criticise, but are you sure about this?', ['be'], '"Far be it from me to…": no soy quién para…'),
        g('It is imperative that she ___ told the truth. (be)', ['be'], 'Subjuntivo pasivo: be told.'),
        g('I wish it ___ possible to help, but it isn\'t. (be)', ['were', 'was'], '"Wish + were": deseo irreal.'),
        g('They demanded that the minister ___ immediately. (resign)', ['resign'], 'Subjuntivo: resign, sin -s.'),
      ],
    },
    {
      id: 'c2-gr-su-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('I suggest that he [takes] a few days off.', 'take', 'Subjuntivo: take, sin -s.'),
        er('It is vital that the patient [is not] disturbed.', 'not be', 'Subjuntivo negativo: not be.'),
        er('She proposed that the meeting be postponed.', null, 'La frase es correcta.'),
        er('[Be it as] it may, the decision is final.', 'Be that as', 'La expresión es "Be that as it may".'),
        er('They insisted that she [would stay] for dinner.', 'stay', 'Subjuntivo tras "insist that": stay.'),
      ],
    },
  ],
}

export const c2Ellipsis: PartInfo = {
  slug: 'ellipsis-substitution',
  name: 'Ellipsis & substitution',
  nameEs: 'Elipsis y sustitución',
  summary: 'so do I, I hope so, I\'d like to, if so, one/ones',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Sustitución',
      points: [
        'so / not tras think, hope, suppose, expect, be afraid, appear: I hope so. I\'m afraid not. I don\'t think so.',
        'so / neither / nor + auxiliar + sujeto: "I can\'t swim." "Neither can I."',
        'one / ones para sustantivos contables: I prefer the blue one.',
        'do so / do it / do that para acciones: He promised to call, but he never did so.',
        'if so / if not: Are you coming? If so, bring a coat.',
      ],
    },
    {
      title: 'Elipsis',
      points: [
        'Se omite lo que ya se ha dicho, dejando el auxiliar: "Have you finished?" "I have."',
        'Infinitivo reducido a "to": "Would you like to come?" "I\'d love to."',
        'Tras comparativas: She earns more than I do.',
      ],
      examples: [{ en: '"Will it rain?" "I hope not."' }, { en: '"Will it rain?" "I don\'t hope so."', wrong: true, es: 'Con "hope", la negativa es "I hope not".' }],
    },
  ],
  exercises: [
    {
      id: 'c2-gr-el-1',
      kind: 'choice',
      title: 'Elige la opción',
      focus: 'Sustitución y elipsis',
      items: [
        ch('"Is the shop still open?" "I\'m afraid ___."', 'not', ['no', 'so not'], '"I\'m afraid not": me temo que no.'),
        ch('"I\'ve never been to Japan." "___ have I."', 'Neither', ['So', 'Either'], 'Respuesta negativa: Neither / Nor have I.'),
        ch('He said he would apologise, but he never ___.', 'did', ['made', 'had'], 'Elipsis con el auxiliar: he never did (apologise).'),
        ch('"Would you like to join us?" "I\'d love ___."', 'to', ['it', 'that'], 'Infinitivo reducido: I\'d love to.'),
        ch('These shoes are too small. Have you got any bigger ___?', 'ones', ['one', 'them'], '"Ones" sustituye a un contable plural.'),
        ch('Do you need help? If ___, just ask.', 'so', ['yes', 'it'], '"If so": en tal caso.'),
      ],
    },
    {
      id: 'c2-gr-el-2',
      kind: 'gap',
      title: 'Completa',
      focus: 'Una palabra',
      items: [
        g('"Will the train be late?" "I hope ___."', ['not'], '"I hope not": espero que no.'),
        g('She can speak four languages, and so ___ her brother.', ['can'], '"So + auxiliar + sujeto".'),
        g('"Did you lock the door?" "I think ___."', ['so'], '"I think so": creo que sí.'),
        g('He works harder than his colleagues ___.', ['do'], 'Elipsis tras comparativa: than his colleagues do.'),
        g('I asked him to leave, but he refused to ___ so.', ['do'], '"Do so" sustituye a la acción.'),
        g('"Has she replied?" "Not ___."', ['yet'], '"Not yet": todavía no.'),
      ],
    },
    {
      id: 'c2-gr-el-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('"Is it going to snow?" "I [don\'t hope so]."', 'hope not', 'Con "hope", negativa: I hope not.'),
        er('"I love jazz." "So [I do]."', 'do I', 'Acuerdo: So do I (inversión).'),
        er('"Are you coming?" "I\'d like to, but I can\'t."', null, 'La frase es correcta.'),
        er('I prefer this jacket to the black [one jacket].', 'one', '"One" sustituye al sustantivo, no lo acompaña.'),
        er('"I haven\'t seen it." "[Me neither have I]."', 'Neither have I', 'Formal: Neither have I (o informal: Me neither).'),
      ],
    },
  ],
}

export const c2Participles: PartInfo = {
  slug: 'participle-clauses',
  name: 'Participle & reduced clauses',
  nameEs: 'Participios y oraciones reducidas',
  summary: 'Having finished…, Built in 1900…, With prices rising…',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Oraciones de participio',
      points: [
        'Presente (-ing): acción simultánea o causa: Feeling tired, she went to bed.',
        'Perfecto (having + participio): acción anterior: Having finished the report, he went home.',
        'Pasado (pasiva): Built in 1900, the bridge is still in use.',
        'El sujeto implícito debe ser el mismo que el de la principal. Si no, es un "dangling participle": Walking home, the rain started (incorrecto).',
      ],
      examples: [{ en: 'Walking home, I got caught in the rain.' }, { en: 'Walking home, the rain started.', wrong: true, es: 'La lluvia no iba andando a casa.' }],
    },
    {
      title: 'Otras reducciones',
      points: [
        'With + sustantivo + -ing / participio: With prices rising, many families are struggling. With the work done, we relaxed.',
        'Sujeto propio (absoluto): The meeting over, everyone went home. Weather permitting, we\'ll eat outside.',
        'Relativos reducidos: The man standing there is my uncle. The goods ordered last week have arrived.',
      ],
    },
  ],
  exercises: [
    {
      id: 'c2-gr-pa-1',
      kind: 'choice',
      title: 'Elige la forma',
      focus: 'Participios',
      items: [
        ch('___ the instructions, he started assembling the furniture.', 'Having read', ['Reading had', 'Read'], 'Acción anterior: Having + participio.'),
        ch('___ in 1889, the tower was originally meant to be temporary.', 'Built', ['Building', 'Having built'], 'Pasiva: Built (fue construida).'),
        ch('___ prices rising so fast, many people are cutting back.', 'With', ['As', 'Because'], '"With + sustantivo + -ing".'),
        ch('The documents ___ yesterday contain several errors.', 'sent', ['sending', 'were sent'], 'Relativo reducido pasivo: which were sent → sent.'),
        ch('___ no reply, I phoned the office.', 'Having received', ['Received', 'Being received'], 'Acción anterior con el mismo sujeto (I).'),
        ch('Weather ___, the match will go ahead.', 'permitting', ['permitted', 'permits'], 'Absoluta fija: weather permitting.'),
      ],
    },
    {
      id: 'c2-gr-pa-2',
      kind: 'gap',
      title: 'Completa',
      focus: 'Una palabra',
      items: [
        g('___ been warned about the risks, they decided to go ahead anyway.', ['Having'], 'Perfecto pasivo: Having been warned.'),
        g('Anyone ___ to attend should register online. (wish)', ['wishing'], 'Relativo reducido activo: who wishes → wishing.'),
        g('Not ___ what to say, she remained silent. (know)', ['knowing'], 'Causa en negativa: Not knowing…'),
        g('All things ___, it was a successful year. (consider)', ['considered'], 'Absoluta fija: all things considered.'),
        g('The speech ___, the guests moved to the dining room. (end, participio)', ['ended', 'over', 'finished'], 'Absoluta con sujeto propio.'),
        g('___ the money in his pocket, he walked out. (put, anterioridad)', ['Having put'], 'Anterioridad: Having put.'),
      ],
    },
    {
      id: 'c2-gr-pa-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('[Being] finished the essay, she went out.', 'Having', 'Anterioridad: Having finished.'),
        er('Driving through the forest, [a deer jumped] in front of us.', 'we saw a deer jump', 'Dangling participle: el sujeto de "driving" debe ser "we".'),
        er('Having been told the news, he phoned his parents.', null, 'La frase es correcta.'),
        er('The houses [building] last year are already for sale.', 'built', 'Pasiva: built (que se construyeron).'),
        er('[Knowing not] the way, we took a taxi.', 'Not knowing', 'La negación va delante: Not knowing.'),
      ],
    },
  ],
}
