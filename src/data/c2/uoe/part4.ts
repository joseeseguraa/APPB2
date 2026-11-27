import type { KwtExercise } from '../../../types'

// C2 Use of English Part 4: 6 frases, entre 3 y 8 palabras con la palabra clave.
export const c2Part4: KwtExercise[] = [
  {
    id: 'c2-uoe4-01',
    kind: 'kwt',
    title: 'Set 1',
    focus: 'Expresiones idiomáticas',
    items: [
      { original: 'I had absolutely no idea what to say to her.', keyword: 'LOSS', before: 'I was', after: 'what to say to her.', answers: ['completely at a loss as to', 'at a complete loss as to', 'totally at a loss as to', 'at a loss as to'], explanation: '"Be at a loss (as to) what to say": no saber qué decir. "At a complete loss" lo refuerza.' },
      { original: 'Her resignation surprised nobody.', keyword: 'CAME', before: 'Her resignation', after: 'anybody.', answers: ['came as no surprise to', 'came as no great surprise to'], explanation: '"Come as no surprise to somebody": no sorprender a nadie.' },
      { original: 'The minister was strongly criticised for his comments.', keyword: 'FIRE', before: 'The minister', after: 'for his comments.', answers: ['came under fire', 'came under heavy fire', 'came under fierce fire'], explanation: '"Come under fire (for)": recibir duras críticas.' },
      { original: 'Whatever happens, do not tell her the truth.', keyword: 'ACCOUNT', before: 'On', after: 'her the truth.', answers: ['no account must you tell', 'no account should you tell'], explanation: '"On no account" + inversión con el modal: On no account must you tell…' },
      { original: 'I only realised how much I loved the city when I left it.', keyword: 'UNTIL', before: 'It was', after: 'realised how much I loved the city.', answers: ['not until I left it that I', 'not until I had left it that I'], explanation: 'Cleft sentence: "It was not until… that…" = hasta que no… no…' },
      { original: 'He is extremely unlikely to win the election.', keyword: 'CHANCE', before: 'He', after: 'of winning the election.', answers: ["doesn't stand much of a chance", 'does not stand much of a chance', 'stands little chance', 'stands very little chance', "hasn't got much chance", 'has little chance'], explanation: '"Stand little / not much of a chance of + -ing": tener pocas posibilidades de.' },
    ],
  },
  {
    id: 'c2-uoe4-02',
    kind: 'kwt',
    title: 'Set 2',
    focus: 'Inversión y énfasis',
    items: [
      { original: 'As soon as we sat down, the fire alarm went off.', keyword: 'HARDLY', before: '', after: 'when the fire alarm went off.', answers: ['Hardly had we sat down', 'Hardly had we taken our seats'], explanation: 'Inversión: "Hardly had + sujeto + participio + when…" = en cuanto…' },
      { original: 'Although he is talented, he is also very lazy.', keyword: 'AS', before: 'Talented', after: ', he is also very lazy.', answers: ['as he may be', 'as he is', 'as he might be'], explanation: 'Concesiva con el adjetivo delante: "Talented as he may be, …" = por mucho talento que tenga.' },
      { original: 'You should never, under any circumstances, leave the door unlocked.', keyword: 'CIRCUMSTANCES', before: 'Under', after: 'leave the door unlocked.', answers: ['no circumstances should you', 'no circumstances must you'], explanation: '"Under no circumstances" + inversión: should you / must you.' },
      { original: 'The only thing that annoys me is his constant lateness.', keyword: 'WHAT', before: '', after: 'is his constant lateness.', answers: ['What annoys me', 'What really annoys me'], explanation: 'Pseudo-cleft: "What annoys me is…" pone el foco en lo que molesta. Es la estructura típica para enfatizar.' },
      { original: 'I had never seen such a beautiful sunset before.', keyword: 'NEVER', before: '', after: 'such a beautiful sunset.', answers: ['Never before had I seen', 'Never had I seen'], explanation: 'Inversión con adverbio negativo: "Never before had I seen…".' },
      { original: 'People say that the house is haunted.', keyword: 'SAID', before: 'The house', after: 'haunted.', answers: ['is said to be'], explanation: 'Pasiva impersonal: "be said to + infinitivo".' },
    ],
  },
  {
    id: 'c2-uoe4-03',
    kind: 'kwt',
    title: 'Set 3',
    focus: 'Colocaciones con sustantivos',
    items: [
      { original: 'She was very offended by his remarks.', keyword: 'EXCEPTION', before: 'She', after: 'his remarks.', answers: ['took great exception to', 'took exception to', 'took strong exception to'], explanation: '"Take (great) exception to": ofenderse por algo, sentirse molesto.' },
      { original: 'The company is considering moving its headquarters to Madrid.', keyword: 'TOYING', before: 'The company', after: 'moving its headquarters to Madrid.', answers: ['is toying with the idea of'], explanation: '"Toy with the idea of + -ing": darle vueltas a la idea de.' },
      { original: 'Nobody paid any attention to his warnings.', keyword: 'EARS', before: 'His warnings', after: '.', answers: ['fell on deaf ears'], explanation: '"Fall on deaf ears": caer en saco roto, que nadie haga caso.' },
      { original: 'You must take into account how inexperienced he is.', keyword: 'ALLOWANCES', before: 'You must', after: 'his inexperience.', answers: ['make allowances for'], explanation: '"Make allowances for": tener en cuenta algo para ser más comprensivo.' },
      { original: 'The project was cancelled because there was not enough money.', keyword: 'LACK', before: 'The project was cancelled', after: 'money.', answers: ['owing to a lack of', 'due to a lack of', 'because of a lack of'], explanation: '"Owing to / due to a lack of": por falta de.' },
      { original: 'I am sure he did not mean to upset you.', keyword: 'INTENTION', before: 'I am sure he', after: 'upsetting you.', answers: ['had no intention of', 'had absolutely no intention of'], explanation: '"Have no intention of + -ing": no tener intención de.' },
    ],
  },
  {
    id: 'c2-uoe4-04',
    kind: 'kwt',
    title: 'Set 4',
    focus: 'Modales y pasivas',
    items: [
      { original: 'It was a mistake for you to lend him all that money.', keyword: 'OUGHT', before: 'You', after: 'him all that money.', answers: ['ought not to have lent', "oughtn't to have lent"], explanation: 'Crítica del pasado: "ought not to have + participio".' },
      { original: 'It is possible that the letter was sent to the wrong address.', keyword: 'MAY', before: 'The letter', after: 'to the wrong address.', answers: ['may have been sent'], explanation: 'Posibilidad en el pasado y pasiva: may have been + participio.' },
      { original: 'There is no point in complaining about it now.', keyword: 'WORTH', before: 'It', after: 'about it now.', answers: ["isn't worth complaining", 'is not worth complaining', "'s not worth complaining"], explanation: '"It\'s not worth + -ing": no merece la pena.' },
      { original: 'I really regret not taking his advice.', keyword: 'WISH', before: 'I', after: 'his advice.', answers: ['really wish I had taken', 'wish I had taken', "wish I'd taken", 'really wish I had followed', 'wish I had followed'], explanation: 'Arrepentimiento sobre el pasado: wish + past perfect.' },
      { original: 'They are thought to have left the country.', keyword: 'BELIEVED', before: 'It', after: 'left the country.', answers: ['is believed that they have', 'is believed they have', 'is believed that they had'], explanation: 'Pasiva impersonal con "It": "It is believed that they have left…".' },
      { original: 'You needn\'t have bought so much food.', keyword: 'NECESSARY', before: 'It', after: 'to buy so much food.', answers: ["wasn't necessary for you", 'was not necessary for you'], explanation: '"It wasn\'t necessary (for you) to…": no hacía falta que…' },
    ],
  },
  {
    id: 'c2-uoe4-05',
    kind: 'kwt',
    title: 'Set 5',
    focus: 'Phrasal verbs y expresiones',
    items: [
      { original: 'I cannot tolerate his rudeness any longer.', keyword: 'PUT', before: 'I can no longer', after: 'his rudeness.', answers: ['put up with'], explanation: '"Put up with": aguantar, tolerar.' },
      { original: 'The meeting was postponed because the chairman was ill.', keyword: 'HELD', before: 'The meeting', after: 'the chairman\'s illness.', answers: ['was held over because of', 'was held over owing to', 'was held over due to'], explanation: '"Be held over": aplazarse. Fíjate en que "because of" va delante de un sustantivo (illness).' },
      { original: 'She finally managed to persuade him to accept the offer.', keyword: 'ROUND', before: 'She finally', after: 'accepting the offer.', answers: ['brought him round to', 'won him round to', 'talked him round to'], explanation: '"Bring / win somebody round (to something)": convencer a alguien.' },
      { original: 'He always makes a big fuss about small problems.', keyword: 'MOUNTAIN', before: 'He always makes', after: 'molehill.', answers: ['a mountain out of a'], explanation: '"Make a mountain out of a molehill": hacer una montaña de un grano de arena.' },
      { original: 'I didn\'t recognise her until she spoke.', keyword: 'ONLY', before: 'I', after: 'when she spoke.', answers: ['only recognised her', 'only recognized her'], explanation: '"Only… when": solo la reconocí cuando habló.' },
      { original: 'Everyone was talking about the scandal.', keyword: 'LIPS', before: 'The scandal was', after: '.', answers: ["on everyone's lips", 'on everybody\'s lips'], explanation: '"Be on everyone\'s lips": estar en boca de todos.' },
    ],
  },
  {
    id: 'c2-uoe4-06',
    kind: 'kwt',
    title: 'Set 6',
    focus: 'Estructuras con sustantivos',
    items: [
      { original: 'He resigned immediately after the scandal broke.', keyword: 'WAKE', before: 'He resigned', after: 'the scandal.', answers: ['in the immediate wake of', 'in the wake of', 'immediately in the wake of'], explanation: '"In the wake of": tras, como consecuencia de.' },
      { original: 'It is not certain that the plan will succeed.', keyword: 'BOUND', before: 'The plan', after: 'succeed.', answers: ["is not bound to", "isn't bound to", "is by no means bound to"], explanation: '"Be bound to": ser seguro que. En negativa: no es seguro que.' },
      { original: 'She was determined to win, whatever the cost.', keyword: 'BENT', before: 'She was', after: 'whatever the cost.', answers: ['bent on winning'], explanation: '"Be bent on + -ing": estar empeñado en.' },
      { original: 'He is very proud of his cooking.', keyword: 'PRIDE', before: 'He', after: 'his cooking.', answers: ['takes great pride in', 'takes pride in'], explanation: '"Take (great) pride in": enorgullecerse de.' },
      { original: 'I was just about to leave when the phone rang.', keyword: 'POINT', before: 'I was', after: 'when the phone rang.', answers: ['on the point of leaving', 'just on the point of leaving'], explanation: '"Be on the point of + -ing": estar a punto de.' },
      { original: 'The new law will affect millions of people.', keyword: 'BEARING', before: 'The new law will', after: 'millions of people.', answers: ['have a bearing on', 'have a direct bearing on', 'have a significant bearing on'], explanation: '"Have a bearing on": influir en, afectar a.' },
    ],
  },
]
