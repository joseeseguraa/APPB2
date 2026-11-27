import type { PartInfo } from '../../../types'
import { ch, er, g } from '../../helpers'

// C2 Vocabulary (2): matices y estilo.

export const c2Confusing: PartInfo = {
  slug: 'confusing-words-advanced',
  name: 'Confusing words: advanced',
  nameEs: 'Palabras que se confunden en C2',
  summary: 'affect/effect, imply/infer, discreet/discrete, continual/continuous',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Parejas difíciles',
      points: [
        'imply (insinuar, quien habla) / infer (deducir, quien escucha).',
        'continual (repetido con interrupciones) / continuous (sin interrupción).',
        'discreet (discreto) / discrete (separado, diferenciado).',
        'economic (de la economía) / economical (que ahorra).',
        'historic (de importancia histórica) / historical (del pasado, relativo a la historia).',
        'complement (completar) / compliment (halagar).',
        'principle (principio) / principal (principal; director).',
        'uninterested (sin interés) / disinterested (imparcial).',
        'flaunt (presumir de) / flout (incumplir una norma).',
      ],
      examples: [{ en: 'What are you implying?' }, { en: 'From her tone, I inferred that she was angry.' }],
    },
  ],
  exercises: [
    {
      id: 'c2-vo-cf-1',
      kind: 'choice',
      title: 'Elige la palabra',
      focus: 'Parejas difíciles',
      items: [
        ch('Are you ___ that I\'m lying?', 'implying', ['inferring', 'deducing'], 'Quien habla insinúa: imply.'),
        ch('The judge must be completely ___.', 'disinterested', ['uninterested', 'non-interested'], 'Imparcial: disinterested.'),
        ch('The signing of the treaty was a ___ moment.', 'historic', ['historical', 'history'], 'De gran importancia histórica: historic.'),
        ch('Many drivers openly ___ the speed limit.', 'flout', ['flaunt', 'float'], 'Incumplir una norma: flout.'),
        ch('The software divides the data into ___ categories.', 'discrete', ['discreet', 'discretionary'], 'Separadas, diferenciadas: discrete.'),
        ch('This car is very ___; it uses very little fuel.', 'economical', ['economic', 'economy'], 'Que ahorra: economical.'),
      ],
    },
    {
      id: 'c2-vo-cf-2',
      kind: 'gap',
      title: 'Completa',
      focus: 'Palabra correcta',
      items: [
        g('The wine perfectly ___ the food. (complementa)', ['complements'], '"Complement": completar, combinar bien.'),
        g('I refuse to do it on ___. (por principio)', ['principle'], '"On principle".'),
        g('The noise was ___: it never stopped all night. (sin interrupción)', ['continuous', 'constant'], 'Sin parar: continuous.'),
        g('From his silence, we ___ that he disagreed. (dedujimos)', ['inferred'], 'Quien escucha deduce: infer.'),
        g('She ___ her wealth by wearing expensive jewellery. (presumir)', ['flaunts', 'flaunted'], '"Flaunt": presumir.'),
        g('Please be ___; nobody else must know. (discreto)', ['discreet'], '"Discreet": discreto.'),
      ],
    },
    {
      id: 'c2-vo-cf-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('He [complimented] his salary with a second job.', 'supplemented', 'Completar ingresos: supplement (no compliment, que es halagar).'),
        er('The country is facing serious [economical] problems.', 'economic', 'De la economía: economic.'),
        er('The museum holds historical documents from the 17th century.', null, 'La frase es correcta.'),
        er('The [principle] reason for the delay was the weather.', 'principal', 'Principal: principal.'),
        er('I [implied] from her email that she was upset.', 'inferred', 'Quien lee deduce: infer.'),
      ],
    },
  ],
}

export const c2Register: PartInfo = {
  slug: 'register',
  name: 'Register: formal and informal',
  nameEs: 'Registro formal e informal',
  summary: 'commence/start, endeavour/try, reside/live',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Equivalentes formales',
      points: [
        'start → commence · try → endeavour · live → reside · need → require · get → obtain · buy → purchase · help → assist · tell → inform · ask for → request · enough → sufficient · about → approximately · seem → appear.',
        'Phrasal verbs → verbos latinos: put off → postpone · find out → discover / ascertain · look into → investigate · set up → establish · cut down on → reduce.',
      ],
    },
    {
      title: 'Cuándo usar cada registro',
      points: [
        'Report y carta formal: formal, impersonal, sin contracciones.',
        'Article y review: neutro o semiformal; se admite algo de humor y algún coloquialismo.',
        'En C2 se penaliza tanto lo demasiado coloquial como lo artificialmente rebuscado.',
      ],
      examples: [{ en: 'We regret to inform you that the event has been postponed.' }, { en: 'Sorry, but we\'ve put the event off.', es: 'Mismo mensaje, registro informal.' }],
    },
  ],
  exercises: [
    {
      id: 'c2-vo-re-1',
      kind: 'choice',
      title: 'Elige el equivalente formal',
      focus: 'Registro',
      items: [
        ch('The meeting will ___ at 9 a.m. (empezar, formal)', 'commence', ['kick off', 'get going'], 'Formal: commence.'),
        ch('We will ___ to reply within 48 hours. (intentar, formal)', 'endeavour', ['have a go', 'give it a shot'], 'Formal: endeavour.'),
        ch('Applicants must ___ in the city. (vivir, formal)', 'reside', ['hang out', 'stay put'], 'Formal: reside.'),
        ch('The committee will ___ the complaint. (investigar, formal)', 'investigate', ['look into it', 'check out'], 'Formal: investigate.'),
        ch('Further information can be ___ from the office. (conseguir, formal)', 'obtained', ['got hold of', 'picked up'], 'Formal: obtain.'),
        ch('The event has been ___ until next month. (aplazar, formal)', 'postponed', ['put off', 'pushed back'], 'Formal: postpone.'),
      ],
    },
    {
      id: 'c2-vo-re-2',
      kind: 'gap',
      title: 'Escribe el equivalente formal',
      focus: 'Una palabra',
      items: [
        g('Please ___ us of any change of address. (tell)', ['inform', 'notify', 'advise'], 'Formal: inform / notify.'),
        g('Guests may ___ assistance at reception. (ask for)', ['request'], 'Formal: request.'),
        g('The company was ___ in 1998. (set up)', ['established', 'founded'], 'Formal: established / founded.'),
        g('Staff are ___ to wear identification. (need)', ['required'], 'Formal: required.'),
        g('The project will cost ___ two million euros. (about)', ['approximately', 'roughly', 'around'], 'Formal: approximately.'),
        g('There is not ___ evidence to support the claim. (enough)', ['sufficient', 'adequate'], 'Formal: sufficient.'),
      ],
    },
    {
      id: 'c2-vo-re-3',
      kind: 'error',
      title: 'Encuentra el registro inadecuado',
      focus: 'Report y carta formal',
      items: [
        er('In conclusion, the new system is [loads] better than the old one.', 'considerably', 'En un report: considerably / significantly.'),
        er('Dear Sir or Madam, I [wanna] complain about the service.', 'wish to', 'Carta formal: I wish to / I am writing to.'),
        er('It is recommended that the policy be reviewed annually.', null, 'La frase es correcta y formal.'),
        er('We [kind of] agree with the proposal.', 'broadly', 'Formal: We broadly agree.'),
        er('Respondents said the canteen was [rubbish].', 'unsatisfactory', 'Formal: unsatisfactory / of poor quality.'),
      ],
    },
  ],
}

export const c2Similes: PartInfo = {
  slug: 'binomials-similes',
  name: 'Binomials, similes & metaphors',
  nameEs: 'Binomios, comparaciones y metáforas',
  summary: 'by and large, sick and tired, as good as gold, a bone of contention',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Binomios (orden fijo)',
      points: [
        'by and large (en general) · sick and tired (harto) · pros and cons · odds and ends (cosas sueltas) · touch and go (incierto) · first and foremost · safe and sound · peace and quiet · trial and error · null and void.',
        'El orden no se puede cambiar: "peace and quiet", nunca "quiet and peace".',
      ],
    },
    {
      title: 'Comparaciones y metáforas fijas',
      points: [
        'as good as gold (muy bien portado) · as fit as a fiddle · as clear as mud (nada claro, irónico) · as hard as nails (duro, insensible) · like a fish out of water · spread like wildfire.',
        'a bone of contention (motivo de discordia) · a bottleneck · a breath of fresh air · a grey area · a hot potato (tema polémico) · a stumbling block (obstáculo).',
      ],
      examples: [{ en: 'By and large, the trip was a success.' }, { en: 'The news spread like wildfire.' }],
    },
  ],
  exercises: [
    {
      id: 'c2-vo-bi-1',
      kind: 'choice',
      title: 'Elige la palabra',
      focus: 'Binomios y comparaciones',
      items: [
        ch('By and ___, the reforms have worked.', 'large', ['big', 'wide'], '"By and large": en general.'),
        ch('After the surgery, it was touch and ___ for a while.', 'go', ['run', 'leave'], '"Touch and go": incierto.'),
        ch('The children were as good as ___ all afternoon.', 'gold', ['silver', 'angels'], '"As good as gold".'),
        ch('The rumour spread like ___.', 'wildfire', ['flames', 'smoke'], '"Spread like wildfire".'),
        ch('The border has long been a bone of ___ between the two countries.', 'contention', ['argument', 'dispute'], '"A bone of contention".'),
        ch('The new manager was a breath of fresh ___.', 'air', ['wind', 'breeze'], '"A breath of fresh air": un soplo de aire fresco.'),
      ],
    },
    {
      id: 'c2-vo-bi-2',
      kind: 'gap',
      title: 'Completa',
      focus: 'Expresiones fijas',
      items: [
        g('I\'m sick and ___ of hearing excuses.', ['tired'], '"Sick and tired": harto.'),
        g('We found the solution by trial and ___.', ['error'], '"Trial and error": ensayo y error.'),
        g('First and ___, I would like to thank the organisers.', ['foremost'], '"First and foremost".'),
        g('The contract was declared null and ___.', ['void'], '"Null and void": nulo.'),
        g('At the party, I felt like a fish out of ___.', ['water'], '"Like a fish out of water".'),
        g('The lack of funding is the main stumbling ___.', ['block'], '"A stumbling block": obstáculo.'),
      ],
    },
    {
      id: 'c2-vo-bi-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Orden y palabras fijas',
      items: [
        er('All I want is some [quiet and peace].', 'peace and quiet', 'Orden fijo: peace and quiet.'),
        er('We weighed up the [cons and pros].', 'pros and cons', 'Orden fijo: pros and cons.'),
        er('They arrived home safe and sound.', null, 'La frase es correcta.'),
        er('The instructions were as clear as [water].', 'mud', 'Irónico: "as clear as mud" (nada claras).'),
        er('Immigration has become a political hot [chip].', 'potato', '"A hot potato": tema polémico.'),
      ],
    },
  ],
}

export const c2WordFormation: PartInfo = {
  slug: 'word-formation-advanced',
  name: 'Word formation: advanced',
  nameEs: 'Formación de palabras avanzada',
  summary: 'unprecedented, irreconcilable, overrated, mis-, -ise, -hood',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Prefijos',
      points: [
        'Negativos: un-, in-/im-/il-/ir-, dis-, non- (unprecedented, irreconcilable, illegible, disproportionate, non-existent).',
        'De grado y relación: over- (overrated), under- (underestimate), out- (outnumber), mis- (misinterpret), counter- (counterproductive), inter- (interdependent).',
      ],
    },
    {
      title: 'Sufijos y cambios internos',
      points: [
        'Sustantivos: -ance/-ence, -ity, -ness, -hood, -ship, -dom, -ism (resilience, ambiguity, likelihood, hardship, boredom).',
        'Verbos: -ise/-ize, -en, -ify (prioritise, broaden, clarify). Adjetivos: -ive, -ous, -ible/-able, -ic, -less.',
        'Cambios de raíz: deep → depth, long → length, prove → proof, deceive → deception, perceive → perception.',
      ],
      examples: [{ en: 'The flooding was on an unprecedented scale.' }, { en: 'The likelihood of success is low.' }],
    },
  ],
  exercises: [
    {
      id: 'c2-vo-wf-1',
      kind: 'choice',
      title: 'Elige la palabra',
      focus: 'Prefijos y sufijos',
      items: [
        ch('The storm caused ___ damage.', 'unprecedented', ['precedented', 'unprecedent'], 'Sin precedentes: unprecedented.'),
        ch('I think the film is hugely ___. It\'s not that good.', 'overrated', ['underrated', 'outrated'], 'Sobrevalorado: overrated.'),
        ch('Punishing them would be ___. It would only make things worse.', 'counterproductive', ['unproductive', 'disproductive'], 'Contraproducente: counterproductive.'),
        ch('There is a strong ___ that prices will rise.', 'likelihood', ['likeness', 'likeliness'], 'Probabilidad: likelihood.'),
        ch('Their differences proved ___ and they divorced.', 'irreconcilable', ['unreconcilable', 'disreconcilable'], 'Irreconciliables: irreconcilable.'),
        ch('The evidence ___ that he was innocent.', 'proves', ['proofs', 'approves'], 'Verbo: prove → proves.'),
      ],
    },
    {
      id: 'c2-vo-wf-2',
      kind: 'gap',
      title: 'Forma la palabra',
      focus: 'Palabra entre paréntesis',
      items: [
        g('The ___ of the river is about three metres. (deep)', ['depth'], 'Deep → depth.'),
        g('We need to ___ our tasks and focus on the essentials. (priority)', ['prioritise', 'prioritize'], 'Verbo: prioritise.'),
        g('His handwriting was completely ___. (legible)', ['illegible'], 'Il- + legible.'),
        g('Our ___ of the problem has changed. (perceive)', ['perception'], 'Perceive → perception.'),
        g('Many families face real financial ___. (hard)', ['hardship'], 'Hard → hardship.'),
        g('Don\'t ___ how difficult the exam will be. (estimate, por debajo)', ['underestimate'], 'Under- + estimate.'),
      ],
    },
    {
      id: 'c2-vo-wf-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('The punishment was [unproportionate] to the crime.', 'disproportionate', 'Prefijo: dis-.'),
        er('The [lenght] of the course is two years.', 'length', 'Ortografía: length.'),
        er('There is some ambiguity in the contract.', null, 'La frase es correcta.'),
        er('He was accused of [deceivement].', 'deception', 'Deceive → deception.'),
        er('The protesters were [overnumbered] by the police.', 'outnumbered', 'Superar en número: outnumber.'),
      ],
    },
  ],
}
