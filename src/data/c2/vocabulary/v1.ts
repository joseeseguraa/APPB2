import type { PartInfo } from '../../../types'
import { ch, er, g } from '../../helpers'

// C2 Vocabulary (1): palabras que van juntas.

export const c2Collocations: PartInfo = {
  slug: 'collocations-advanced',
  name: 'Advanced collocations',
  nameEs: 'Colocaciones avanzadas',
  summary: 'bear the brunt, a foregone conclusion, wreak havoc',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Verbo + sustantivo',
      points: [
        'bear the brunt (of) (llevarse la peor parte) · wreak havoc (causar estragos) · pose a threat · strike a balance · draw a distinction · voice concern · harbour doubts · incur costs · meet a deadline · reach a consensus.',
      ],
    },
    {
      title: 'Adjetivo + sustantivo y adverbio + adjetivo',
      points: [
        'a foregone conclusion (algo que se da por hecho) · a vested interest · a sweeping generalisation · a heated debate · a glaring error · a narrow escape · a moot point (algo discutible).',
        'deeply ingrained · highly contentious · utterly devoid of · painfully aware · bitterly disappointed · fiercely independent · wholly unacceptable.',
      ],
      examples: [{ en: 'The result was a foregone conclusion.' }, { en: 'Coastal towns bore the brunt of the storm.' }],
    },
  ],
  exercises: [
    {
      id: 'c2-vo-co-1',
      kind: 'choice',
      title: 'Elige la palabra',
      focus: 'Colocaciones',
      items: [
        ch('Low-income families will ___ the brunt of the tax increase.', 'bear', ['carry', 'hold'], '"Bear the brunt of".'),
        ch('The outcome of the election was a ___ conclusion.', 'foregone', ['forgotten', 'foreseen'], '"A foregone conclusion".'),
        ch('We need to ___ a balance between growth and sustainability.', 'strike', ['hit', 'beat'], '"Strike a balance".'),
        ch('The report contains a ___ error on the first page.', 'glaring', ['shining', 'staring'], '"A glaring error": un error garrafal.'),
        ch('These attitudes are deeply ___ in our culture.', 'ingrained', ['inserted', 'included'], '"Deeply ingrained": muy arraigado.'),
        ch('Several MPs ___ concern about the new law.', 'voiced', ['spoke', 'said'], '"Voice concern".'),
      ],
    },
    {
      id: 'c2-vo-co-2',
      kind: 'gap',
      title: 'Completa',
      focus: 'Colocaciones',
      items: [
        g('The floods ___ havoc across the region. (causaron estragos)', ['wreaked', 'caused'], '"Wreak havoc".'),
        g('He has a ___ interest in the project, since his company would profit. (intereses creados)', ['vested'], '"A vested interest".'),
        g('That\'s a ___ generalisation; not all teenagers are lazy.', ['sweeping'], '"A sweeping generalisation".'),
        g('I am painfully ___ of my own shortcomings.', ['aware', 'conscious'], '"Painfully aware".'),
        g('Whether it would have worked is now a ___ point. (discutible, ya sin importancia)', ['moot'], '"A moot point".'),
        g('The committee failed to ___ a consensus.', ['reach'], '"Reach a consensus".'),
      ],
    },
    {
      id: 'c2-vo-co-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('The plan [makes] a serious threat to wildlife.', 'poses', '"Pose a threat".'),
        er('We had a [thin] escape when the car skidded.', 'narrow', '"A narrow escape".'),
        er('The debate became extremely heated.', null, 'La frase es correcta.'),
        er('The company [made] huge costs during the move.', 'incurred', '"Incur costs": incurrir en gastos.'),
        er('The proposal is [highly] devoid of logic.', 'utterly', '"Utterly devoid of".'),
      ],
    },
  ],
}

export const c2Idioms: PartInfo = {
  slug: 'idioms',
  name: 'Idioms',
  nameEs: 'Expresiones idiomáticas',
  summary: 'a red herring, by the skin of your teeth, the tip of the iceberg',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Idioms frecuentes en C2',
      points: [
        'a red herring (una pista falsa) · the tip of the iceberg · a double-edged sword · the elephant in the room · a blessing in disguise.',
        'by the skin of your teeth (por los pelos) · on the spur of the moment (sin pensarlo) · in the nick of time · at the drop of a hat (sin dudar).',
        'bite the bullet (afrontar algo desagradable) · cut corners (hacer chapuzas para ahorrar) · get the wrong end of the stick (entender mal) · pull your weight (hacer tu parte) · turn a blind eye (hacer la vista gorda).',
      ],
    },
    {
      title: 'Cómo usarlos',
      points: [
        'En el Writing, úsalos con moderación y en el registro adecuado: en un article sí, en un report casi nunca.',
        'No se pueden cambiar sus palabras: "the tip of the iceberg", no "the top of the iceberg".',
      ],
      examples: [{ en: 'The complaints we\'ve received are just the tip of the iceberg.' }, { en: 'He caught the train by the skin of his teeth.' }],
    },
  ],
  exercises: [
    {
      id: 'c2-vo-id-1',
      kind: 'choice',
      title: 'Elige la expresión',
      focus: 'Significado',
      items: [
        ch('Losing that job was a blessing in ___; it pushed me to start my own business.', 'disguise', ['hiding', 'secret'], '"A blessing in disguise": un mal que trajo un bien.'),
        ch('The ambulance arrived in the ___ of time.', 'nick', ['tick', 'point'], '"In the nick of time": justo a tiempo.'),
        ch('The detective realised the clue was a red ___.', 'herring', ['salmon', 'fox'], '"A red herring": pista falsa.'),
        ch('The managers turned a blind ___ to the safety problems.', 'eye', ['face', 'ear'], '"Turn a blind eye": hacer la vista gorda.'),
        ch('If everyone pulls their ___, we\'ll finish by Friday.', 'weight', ['strength', 'force'], '"Pull your weight": hacer tu parte.'),
        ch('I think you\'ve got the wrong end of the ___. That\'s not what I said.', 'stick', ['rope', 'story'], '"Get the wrong end of the stick": entender mal.'),
      ],
    },
    {
      id: 'c2-vo-id-2',
      kind: 'gap',
      title: 'Completa',
      focus: 'Expresiones',
      items: [
        g('He passed the exam by the skin of his ___.', ['teeth'], '"By the skin of your teeth": por los pelos.'),
        g('We decided to go to Paris on the spur of the ___.', ['moment'], '"On the spur of the moment": de improviso.'),
        g('Social media can be a double-edged ___.', ['sword'], '"A double-edged sword": arma de doble filo.'),
        g('Nobody mentioned the budget cuts, but they were the elephant in the ___.', ['room'], '"The elephant in the room": el tema que nadie quiere tocar.'),
        g('In the end I had to bite the ___ and tell him the truth.', ['bullet'], '"Bite the bullet".'),
        g('The builders cut ___ and the roof started leaking.', ['corners'], '"Cut corners".'),
      ],
    },
    {
      id: 'c2-vo-id-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Expresiones mal formadas',
      items: [
        er('These problems are just the [top] of the iceberg.', 'tip', '"The tip of the iceberg".'),
        er('She would help anyone at the [fall] of a hat.', 'drop', '"At the drop of a hat".'),
        er('Losing the match was a blessing in disguise.', null, 'La frase es correcta.'),
        er('He made it in the [neck] of time.', 'nick', '"In the nick of time".'),
        er('Stop beating around the [tree] and tell me what happened.', 'bush', '"Beat around / about the bush": andarse por las ramas.'),
      ],
    },
  ],
}

export const c2Phrasal: PartInfo = {
  slug: 'phrasal-verbs-advanced',
  name: 'Phrasal verbs: advanced',
  nameEs: 'Phrasal verbs avanzados',
  summary: 'bring about, play down, stem from, gloss over, come up against',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Phrasal verbs de registro culto',
      points: [
        'bring about (provocar) · stem from (derivarse de) · account for (explicar; representar) · come up against (toparse con) · play down (quitar importancia) · gloss over (pasar por alto a propósito) · do away with (abolir) · fall through (fracasar un plan) · iron out (resolver detalles) · lay off (despedir).',
        'touch on (mencionar de pasada) · pore over (estudiar con detenimiento) · rule out (descartar) · hold back (contener; frenar) · get round to (encontrar tiempo para).',
      ],
      examples: [{ en: 'The government tried to play down the crisis.' }, { en: 'Many problems stem from poor communication.' }],
    },
  ],
  exercises: [
    {
      id: 'c2-vo-ph-1',
      kind: 'choice',
      title: 'Elige el phrasal verb',
      focus: 'Significado',
      items: [
        ch('The minister tried to ___ the seriousness of the situation.', 'play down', ['play up', 'play out'], '"Play down": quitar importancia.'),
        ch('Most of his problems ___ a lack of confidence.', 'stem from', ['stand for', 'stem out'], '"Stem from": derivarse de.'),
        ch('The deal ___ at the last minute.', 'fell through', ['fell out', 'fell off'], '"Fall through": fracasar.'),
        ch('The report ___ the most serious failings.', 'glossed over', ['looked over', 'went over'], '"Gloss over": pasar por alto deliberadamente.'),
        ch('Police have ___ the possibility of foul play.', 'ruled out', ['ruled off', 'left out'], '"Rule out": descartar.'),
        ch('Tourism ___ almost half of the island\'s income.', 'accounts for', ['makes for', 'stands for'], '"Account for": representar.'),
      ],
    },
    {
      id: 'c2-vo-ph-2',
      kind: 'gap',
      title: 'Completa la partícula',
      focus: 'Partículas',
      items: [
        g('The new technology brought ___ huge changes in the industry.', ['about'], '"Bring about": provocar.'),
        g('We still need to iron ___ a few details before signing.', ['out'], '"Iron out": resolver.'),
        g('They want to do ___ with the old system entirely.', ['away'], '"Do away with": eliminar.'),
        g('She spent hours poring ___ old maps.', ['over'], '"Pore over": estudiar con detenimiento.'),
        g('The company had to lay ___ two hundred workers.', ['off'], '"Lay off": despedir.'),
        g('I never got round ___ reading that book.', ['to'], '"Get round to": encontrar tiempo para.'),
      ],
    },
    {
      id: 'c2-vo-ph-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('We came up [to] a number of obstacles.', 'against', '"Come up against".'),
        er('The lecture only touched [in] the topic.', 'on', '"Touch on".'),
        er('Fear held him back from applying.', null, 'La frase es correcta.'),
        er('The plan fell [down] because of a lack of funding.', 'through', '"Fall through" = fracasar.'),
        er('Can you account [of] the missing money?', 'for', '"Account for" = explicar.'),
      ],
    },
  ],
}

export const c2Prepositions: PartInfo = {
  slug: 'dependent-prepositions-advanced',
  name: 'Dependent prepositions: advanced',
  nameEs: 'Preposiciones dependientes avanzadas',
  summary: 'oblivious to, conducive to, at odds with, in keeping with',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Adjetivo + preposición',
      points: [
        'oblivious to/of · conducive to · averse to · prone to · devoid of · indicative of · tantamount to · incompatible with · fraught with · synonymous with · commensurate with · immune to/from.',
      ],
    },
    {
      title: 'Expresiones con preposición',
      points: [
        'at odds with (en desacuerdo con) · in keeping with (acorde con) · in the wake of · on the verge of · at the expense of · in the face of · with a view to + -ing · by virtue of · in lieu of (en lugar de).',
      ],
      examples: [{ en: 'His behaviour is at odds with his principles.' }, { en: 'The atmosphere was not conducive to work.' }],
    },
  ],
  exercises: [
    {
      id: 'c2-vo-pr-1',
      kind: 'choice',
      title: 'Elige la preposición',
      focus: 'Preposiciones',
      items: [
        ch('He seemed completely oblivious ___ the danger.', 'to', ['for', 'with'], '"Oblivious to/of".'),
        ch('Noise is not conducive ___ concentration.', 'to', ['for', 'of'], '"Conducive to".'),
        ch('Her views are at odds ___ those of her party.', 'with', ['to', 'against'], '"At odds with".'),
        ch('The expedition was fraught ___ danger.', 'with', ['of', 'by'], '"Fraught with".'),
        ch('Salary will be commensurate ___ experience.', 'with', ['to', 'for'], '"Commensurate with".'),
        ch('They bought the land with a view ___ building houses.', 'to', ['of', 'for'], '"With a view to + -ing".'),
      ],
    },
    {
      id: 'c2-vo-pr-2',
      kind: 'gap',
      title: 'Completa la preposición',
      focus: 'Preposiciones',
      items: [
        g('The design is in keeping ___ the style of the old town.', ['with'], '"In keeping with".'),
        g('She\'s not averse ___ taking risks.', ['to'], '"Averse to".'),
        g('His silence was tantamount ___ an admission of guilt.', ['to'], '"Tantamount to".'),
        g('The company was on the verge ___ bankruptcy.', ['of'], '"On the verge of".'),
        g('He was promoted ___ virtue of his experience.', ['by'], '"By virtue of".'),
        g('The speech was devoid ___ any real content.', ['of'], '"Devoid of".'),
      ],
    },
    {
      id: 'c2-vo-pr-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('This old car is prone [of] breaking down.', 'to', '"Prone to".'),
        er('The symptoms are indicative [for] a serious illness.', 'of', '"Indicative of".'),
        er('Growth came at the expense of the environment.', null, 'La frase es correcta.'),
        er('Children seem immune [against] the cold.', 'to', '"Immune to".'),
        er('In the face [to] such opposition, they withdrew the plan.', 'of', '"In the face of".'),
      ],
    },
  ],
}
