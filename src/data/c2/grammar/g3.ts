import type { PartInfo } from '../../../types'
import { ch, er, g } from '../../helpers'

// C2 Grammar (3).

export const c2Nominal: PartInfo = {
  slug: 'nominalisation',
  name: 'Nominalisation',
  nameEs: 'Nominalización y estilo formal',
  summary: 'the introduction of, a decline in, there has been an increase',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Qué es',
      points: [
        'Convertir verbos y adjetivos en sustantivos para dar un estilo más formal, impersonal y compacto.',
        'The government introduced the law, which caused protests → The introduction of the law caused protests.',
        'Prices have risen sharply → There has been a sharp rise in prices.',
      ],
    },
    {
      title: 'Preposiciones típicas',
      points: [
        'an increase / a rise / a fall / a decline in · a demand / a need for · an impact / an effect on · a solution to · a reduction in · an awareness of · a reluctance to · a tendency to',
        'Los adverbios pasan a adjetivos: rose dramatically → a dramatic rise.',
      ],
      examples: [{ en: 'There has been a significant decline in birth rates.' }, { en: 'There has been a significant decline of birth rates.', wrong: true, es: 'Decline IN.' }],
    },
  ],
  exercises: [
    {
      id: 'c2-gr-no-1',
      kind: 'choice',
      title: 'Elige la opción',
      focus: 'Sustantivo + preposición',
      items: [
        ch('There has been a dramatic increase ___ online shopping.', 'in', ['of', 'on'], '"An increase in".'),
        ch('The new policy had little impact ___ unemployment.', 'on', ['in', 'to'], '"An impact on".'),
        ch('Nobody has yet found a solution ___ the problem.', 'to', ['for', 'of'], '"A solution to".'),
        ch('The ___ of the new rules caused confusion.', 'introduction', ['introducing of', 'introduce'], 'Sustantivo: the introduction of.'),
        ch('There is growing ___ of the risks among young people.', 'awareness', ['aware', 'awaring'], 'Sustantivo: awareness of.'),
        ch('There was a marked reluctance ___ accept the changes.', 'to', ['for', 'of'], '"A reluctance to + infinitivo".'),
      ],
    },
    {
      id: 'c2-gr-no-2',
      kind: 'gap',
      title: 'Nominaliza',
      focus: 'Palabra entre paréntesis',
      items: [
        g('The ___ of the factory led to hundreds of job losses. (close)', ['closure'], 'Close → closure.'),
        g('There has been a sharp ___ in the number of visitors. (fall / drop)', ['fall', 'drop', 'decline', 'decrease'], 'Sustantivo: a sharp fall / drop / decline.'),
        g('His ___ to cooperate surprised everyone. (refuse)', ['refusal'], 'Refuse → refusal.'),
        g('The ___ of the bridge took five years. (construct)', ['construction'], 'Construct → construction.'),
        g('There is an urgent ___ for more nurses. (need)', ['need', 'demand'], '"An urgent need for".'),
        g('The report highlights the ___ of early diagnosis. (important)', ['importance'], 'Important → importance.'),
      ],
    },
    {
      id: 'c2-gr-no-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('There has been a steady rise [of] house prices.', 'in', '"A rise in".'),
        er('The [arrive] of the new manager changed everything.', 'arrival', 'Sustantivo: arrival.'),
        er('The proposal met with strong opposition from residents.', null, 'La frase es correcta.'),
        er('There was a [dramatically] fall in sales.', 'dramatic', 'Con sustantivo, adjetivo: a dramatic fall.'),
        er('The government\'s [decide] to raise taxes was unpopular.', 'decision', 'Sustantivo: decision.'),
      ],
    },
  ],
}

export const c2Verbpatterns: PartInfo = {
  slug: 'verb-patterns-advanced',
  name: 'Verb patterns: advanced',
  nameEs: 'Patrones verbales avanzados',
  summary: 'object to doing, be accused of, can\'t help but, deny having',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Patrones que confunden',
      points: [
        '"to" como preposición (+ -ing): object to, be used to, look forward to, be committed to, when it comes to, in addition to.',
        'Gerundio perfecto para algo anterior: He denied having taken the money. She admitted having lied.',
        'Pasiva con -ing: I don\'t like being told what to do. He resents being ignored.',
        'Verbo + objeto + -ing: I can\'t imagine him saying that. Excuse my interrupting.',
      ],
      examples: [{ en: 'I object to being treated like a child.' }, { en: 'I object to be treated like a child.', wrong: true, es: '"Object to" + -ing.' }],
    },
    {
      title: 'Otros patrones',
      points: [
        'can\'t help + -ing / can\'t help but + infinitivo: I can\'t help thinking / I can\'t help but think…',
        'have difficulty / trouble + -ing: She had difficulty finding a job.',
        'there\'s no point in + -ing · it\'s no use + -ing · it\'s worth + -ing.',
        'be said / thought / believed to have + participio: He is said to have been a spy.',
      ],
    },
  ],
  exercises: [
    {
      id: 'c2-gr-vp-1',
      kind: 'choice',
      title: 'Elige la forma',
      focus: 'Patrones',
      items: [
        ch('She strongly objects ___ for her opinions.', 'to being criticised', ['to be criticised', 'being criticised'], '"Object to" + -ing (aquí pasivo).'),
        ch('He denied ___ the documents.', 'having seen', ['to have seen', 'to see'], '"Deny" + gerundio perfecto.'),
        ch('I can\'t help ___ that something is wrong.', 'feeling', ['to feel', 'feel'], '"Can\'t help + -ing".'),
        ch('They had great difficulty ___ a flat.', 'finding', ['to find', 'in find'], '"Have difficulty (in) + -ing".'),
        ch('The painting is believed ___ in the 15th century.', 'to have been painted', ['to be painting', 'having painted'], 'Pasiva impersonal sobre el pasado.'),
        ch('When it comes ___ money, he is very careful.', 'to', ['for', 'with'], '"When it comes to + sustantivo / -ing".'),
      ],
    },
    {
      id: 'c2-gr-vp-2',
      kind: 'gap',
      title: 'Completa',
      focus: 'Forma del verbo',
      items: [
        g('I don\'t remember ___ asked to the meeting. (be)', ['being'], 'Pasiva con -ing: being asked.'),
        g('She resents ___ treated differently from her colleagues. (be)', ['being'], '"Resent being + participio".'),
        g('There\'s no point ___ arguing about it now.', ['in'], '"There\'s no point in + -ing".'),
        g('He admitted ___ made a serious mistake. (have)', ['having'], 'Gerundio perfecto: having made.'),
        g('We\'re committed ___ reducing our carbon footprint.', ['to'], '"Be committed to + -ing".'),
        g('I can\'t help ___ wonder what would have happened.', ['but'], '"Can\'t help but + infinitivo".'),
      ],
    },
    {
      id: 'c2-gr-vp-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('I look forward to [hear] from you.', 'hearing', '"Look forward to" + -ing.'),
        er('He is said [to be] a spy during the war.', 'to have been', 'Sobre el pasado: to have been.'),
        er('It\'s no use crying over spilt milk.', null, 'La frase es correcta.'),
        er('She is used to [work] long hours.', 'working', '"Be used to" + -ing.'),
        er('I hate [being tell] what to do.', 'being told', 'Pasiva con -ing: being told.'),
      ],
    },
  ],
}

export const c2Articles: PartInfo = {
  slug: 'articles-determiners',
  name: 'Articles & determiners: fine points',
  nameEs: 'Artículos y determinantes: casos difíciles',
  summary: 'the + adjetivo, a + nombre propio, either/neither, few/a few',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Casos difíciles con artículos',
      points: [
        'the + adjetivo para grupos: the rich, the elderly, the unemployed (verbo en plural).',
        'a / an + nombre propio: un tal, una obra de: A Mr Jones called. They own a Picasso.',
        'Instituciones sin artículo cuando se va por su función: go to prison / hospital / church; con "the" si se va como visitante: She went to the prison to visit him.',
        'Generalizar: sin artículo (Dogs are loyal) o con "the" + singular, más formal (The dog is a loyal animal).',
      ],
    },
    {
      title: 'Determinantes',
      points: [
        'few / little (pocos, sentido negativo) frente a a few / a little (algunos, positivo): Few people came (decepción). A few people came.',
        'quite a few = bastantes. only a few = solo unos pocos.',
        'either / neither (de dos) frente a any / none (de más de dos).',
        'each (uno a uno) frente a every (todos, en general); every no se usa con of: each of the students.',
      ],
      examples: [{ en: 'The unemployed need more support.' }, { en: 'The unemployeds need more support.', wrong: true, es: '"The + adjetivo" no lleva -s.' }],
    },
  ],
  exercises: [
    {
      id: 'c2-gr-ar-1',
      kind: 'choice',
      title: 'Elige la opción',
      focus: 'Artículos y determinantes',
      items: [
        ch('___ elderly are often the most affected by heatwaves.', 'The', ['An', '(nada)'], '"The + adjetivo" para un grupo.'),
        ch('Very ___ people understood the speech, which was a disappointment.', 'few', ['a few', 'little'], 'Pocos, con sentido negativo: few.'),
        ch('___ of the two candidates was suitable.', 'Neither', ['None', 'No one'], 'De dos: neither.'),
        ch('He was sent to ___ prison for five years.', '(nada)', ['the', 'a'], 'Por su función: go to prison, sin artículo.'),
        ch('___ of the students received a certificate.', 'Each', ['Every', 'All'], '"Every" no va con "of": each of.'),
        ch('There\'s ___ Ms Patel on the phone for you.', 'a', ['the', '(nada)'], '"A + nombre": una tal Ms Patel, desconocida.'),
      ],
    },
    {
      id: 'c2-gr-ar-2',
      kind: 'gap',
      title: 'Completa',
      focus: 'Una palabra',
      items: [
        g('We still have ___ little time, so let\'s not panic.', ['a'], '"A little": algo de tiempo (positivo).'),
        g('Quite ___ few people complained about the noise.', ['a'], '"Quite a few": bastantes.'),
        g('___ rich should pay more taxes, according to the report.', ['The'], '"The rich": los ricos.'),
        g('I\'ve read both books, but I didn\'t enjoy ___ of them.', ['either'], 'De dos, en negativa: either.'),
        g('There were ___ few problems at the start, but nothing serious.', ['a', 'quite a'], '"A few": algunos (sentido neutro o positivo).'),
        g('None ___ the guests knew each other.', ['of'], '"None of + plural".'),
      ],
    },
    {
      id: 'c2-gr-ar-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('[Every of] the rooms has a balcony.', 'Each of', '"Every" no va con "of".'),
        er('The homeless [needs] more help.', 'need', '"The + adjetivo" lleva verbo en plural.'),
        er('Few politicians admit their mistakes.', null, 'La frase es correcta.'),
        er('[None] of my parents speaks English.', 'Neither', 'De dos personas: neither.'),
        er('He was sent to [the] prison for ten years.', 'prison', 'Como preso, sin artículo: be sent to prison.'),
      ],
    },
  ],
}

export const c2Linking: PartInfo = {
  slug: 'linking-advanced',
  name: 'Linking & discourse markers',
  nameEs: 'Conectores y marcadores del discurso',
  summary: 'albeit, notwithstanding, whereby, insofar as, be that as it may',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Concesión y contraste',
      points: [
        'albeit (+ adjetivo / adverbio, formal): a small, albeit significant, change.',
        'notwithstanding (+ sustantivo, delante o detrás): Notwithstanding the costs, … / The costs notwithstanding, …',
        'much as / even though / while / whereas · granted (that) · that said · be that as it may.',
      ],
    },
    {
      title: 'Otros conectores formales',
      points: [
        'whereby (por el cual): a system whereby users pay monthly.',
        'insofar as / inasmuch as (en la medida en que).',
        'hence / thus / consequently / accordingly (por tanto).',
        'in view of / in the light of / given (that) (teniendo en cuenta).',
        'furthermore / moreover / what is more / not to mention.',
      ],
      examples: [{ en: 'The plan was successful, albeit expensive.' }, { en: 'The plan was successful, albeit it was expensive.', wrong: true, es: '"Albeit" no va con sujeto y verbo.' }],
    },
  ],
  exercises: [
    {
      id: 'c2-gr-li-1',
      kind: 'choice',
      title: 'Elige el conector',
      focus: 'Conectores formales',
      items: [
        ch('The results were positive, ___ limited.', 'albeit', ['although', 'despite'], '"Albeit + adjetivo" sin verbo.'),
        ch('They introduced a scheme ___ employees could buy shares cheaply.', 'whereby', ['whereas', 'thereby'], '"Whereby": mediante el cual.'),
        ch('___ the bad weather, the event went ahead.', 'Notwithstanding', ['Albeit', 'Whereas'], '"Notwithstanding + sustantivo".'),
        ch('___ I admire his talent, I can\'t stand his arrogance.', 'Much as', ['Despite', 'However'], '"Much as": por mucho que.'),
        ch('The theory is useful ___ it explains some of the data.', 'insofar as', ['in case', 'as if'], '"Insofar as": en la medida en que.'),
        ch('Costs rose sharply; ___, prices had to increase.', 'consequently', ['nevertheless', 'whereas'], 'Consecuencia: consequently.'),
      ],
    },
    {
      id: 'c2-gr-li-2',
      kind: 'gap',
      title: 'Completa',
      focus: 'Una palabra',
      items: [
        g('In ___ of recent events, the concert has been cancelled.', ['view', 'light'], '"In view of / In the light of": teniendo en cuenta.'),
        g('The project failed; ___, lessons were learned. (dicho esto)', ['nevertheless', 'nonetheless', 'still'], 'Contraste: nevertheless / nonetheless.'),
        g('___ that the trains are on strike, we\'d better drive.', ['Given', 'Seeing'], '"Given that": dado que.'),
        g('He is talented, not to ___ extremely hard-working.', ['mention'], '"Not to mention": por no hablar de.'),
        g('Be that ___ it may, we need to act now.', ['as'], '"Be that as it may".'),
        g('The bridge was damaged, ___ the long detour.', ['hence'], '"Hence + sustantivo": de ahí.'),
      ],
    },
    {
      id: 'c2-gr-li-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('The film was enjoyable, [albeit it was] too long.', 'albeit', '"Albeit" sin sujeto ni verbo: albeit too long.'),
        er('[Despite of] the rain, we went out.', 'Despite', '"Despite" sin "of" (o "in spite of").'),
        er('The objections notwithstanding, the plan was approved.', null, 'La frase es correcta.'),
        er('[Notwithstanding of] the risks, they went ahead.', 'Notwithstanding', '"Notwithstanding" no lleva "of".'),
        er('A system [whereas] votes are counted electronically.', 'whereby', '"Whereby": mediante el cual.'),
      ],
    },
  ],
}
