import type { McClozeExercise } from '../../../types'
import { mc } from '../../helpers'

// C2 Use of English Part 1: 8 huecos, 4 opciones. mc() baraja las opciones: sin letras en las explicaciones.
export const c2Part1: McClozeExercise[] = [
  {
    id: 'c2-uoe1-01',
    kind: 'mc-cloze',
    title: 'The art of doing nothing',
    focus: 'Colocaciones y expresiones fijas',
    text: `In a culture that prizes productivity above almost everything else, idleness has acquired a {1} reputation. To admit that you spent a Sunday afternoon staring out of the window is to {2} the risk of being thought lazy, or worse, unambitious. Yet a growing body of research suggests that our aversion to doing nothing may be {3} misplaced.

When the mind is allowed to wander, it does not simply switch off. On the {4}, the brain regions associated with memory, imagination and self-reflection become remarkably active. Many of history's great ideas, it seems, were not hammered out at a desk but came to their originators {5} out of the blue, in the bath or on a long walk.

None of this is to {6} that we should abandon effort altogether. The point is rather that rest and work are not opposites but partners, and that a life with no {7} for idleness is likely to be poorer, not richer. Learning to do nothing well may, in the {8}, be one of the more useful skills we can acquire.`,
    gaps: [
      mc('c2-1-01-1', 'dubious', ['doubtful', 'suspect', 'questioning'], '"A dubious reputation": una reputación dudosa, poco respetable. "Doubtful" se usa más para personas que dudan o para hechos inciertos.'),
      mc('c2-1-01-2', 'run', ['put', 'hold', 'make'], '"Run the risk of + -ing": correr el riesgo de. Con "put", "hold" o "make" no existe esta expresión.'),
      mc('c2-1-01-3', 'wholly', ['highly', 'greatly', 'vastly'], '"Wholly misplaced": completamente equivocado. "Highly", "greatly" y "vastly" no se combinan con "misplaced".'),
      mc('c2-1-01-4', 'contrary', ['opposite', 'reverse', 'converse'], '"On the contrary": al contrario, se usa para negar lo anterior y afirmar lo opuesto. "On the opposite" no existe.'),
      mc('c2-1-01-5', 'seemingly', ['outwardly', 'ostensibly', 'visibly'], '"Seemingly out of the blue": aparentemente de la nada. "Outwardly" y "ostensibly" se refieren a la apariencia de una persona o a un motivo declarado, y "visibly" a algo que se ve.'),
      mc('c2-1-01-6', 'suggest', ['propose', 'advise', 'recommend'], '"None of this is to suggest that…": nada de esto quiere decir que… Es una fórmula fija para matizar un argumento.'),
      mc('c2-1-01-7', 'room', ['place', 'gap', 'margin'], '"No room for": sin sitio, sin margen para algo. "Margin" solo forma "margin for error"; "place" y "gap" no forman esta expresión.'),
      mc('c2-1-01-8', 'long run', ['far end', 'long way', 'big picture'], '"In the long run": a la larga. "In the long way" no existe y "in the big picture" no es idiomático.'),
    ],
  },
  {
    id: 'c2-uoe1-02',
    kind: 'mc-cloze',
    title: 'A city under water',
    focus: 'Matices entre sinónimos',
    text: `For centuries, Venice has lived in an uneasy truce with the sea. The lagoon that once {1} the city from invaders now threatens to swallow it, as rising water levels and sinking foundations combine to make flooding a {2} occurrence rather than a rare disaster.

The city's response has been a vast system of mobile barriers, which can be raised from the seabed when a high tide is {3}. The project was dogged by delays and allegations of corruption, and its costs {4} far beyond the original estimates. Critics also warned that frequent closures could {5} havoc with the delicate ecology of the lagoon.

Since the barriers began operating, however, the worst floods have been held at {6}, and even sceptics concede that the city would otherwise have suffered serious damage. The question now is whether a solution designed for occasional emergencies can {7} with a future in which the sea is likely to rise by more than anyone anticipated. For a city that has always lived on borrowed time, the answer may {8} its survival.`,
    gaps: [
      mc('c2-1-02-1', 'shielded', ['warded', 'fended', 'covered'], '"Shield something from something": proteger de un peligro. "Ward" y "fend" necesitan "off" (ward off, fend off) y "cover from" no se usa así.'),
      mc('c2-1-02-2', 'regular', ['usual', 'customary', 'habitual'], '"A regular occurrence": algo que pasa con frecuencia. "Usual" y "customary" se refieren a lo acostumbrado, no a la frecuencia de un suceso.'),
      mc('c2-1-02-3', 'forecast', ['expecting', 'anticipating', 'foreseeing'], 'Pasiva: "a high tide is forecast" (se prevé); "forecast" tiene el mismo participio. Las demás son formas en -ing que no forman pasiva.'),
      mc('c2-1-02-4', 'spiralled', ['inflated', 'heightened', 'enlarged'], '"Costs spiralled": los costes se dispararon. Las otras opciones necesitan objeto o no se usan con costes.'),
      mc('c2-1-02-5', 'wreak', ['make', 'do', 'raise'], '"Wreak havoc (with/on)": causar estragos. Es una colocación fija; con "make", "do" o "raise" no existe.'),
      mc('c2-1-02-6', 'bay', ['length', 'range', 'reach'], '"Hold / keep something at bay": mantener a raya. "At length" significa extensamente y "at range" o "at reach" no forman expresión.'),
      mc('c2-1-02-7', 'cope', ['handle', 'tackle', 'face'], '"Cope with": hacer frente a, arreglárselas con. "Handle", "tackle" y "face" no llevan "with".'),
      mc('c2-1-02-8', 'determine', ['conclude', 'resolve', 'settle'], '"Determine its survival": decidir, condicionar su supervivencia. Las otras no tienen este sentido de "ser decisivo para".'),
    ],
  },
  {
    id: 'c2-uoe1-03',
    kind: 'mc-cloze',
    title: 'The forgotten inventor',
    focus: 'Expresiones idiomáticas',
    text: `History has a habit of rewarding those who shout loudest. Few people today have heard of Nathan Stubblefield, a Kentucky farmer who, by some accounts, transmitted the human voice without wires several years before the practice became {1} knowledge. Stubblefield was a gifted but deeply suspicious man who {2} his ideas so closely to his chest that he refused to explain them even to potential investors.

It is easy, with the {3} of hindsight, to see where he went wrong. While his rivals courted the press and filed patents at every {4}, Stubblefield retreated to his farm, convinced that others were plotting to steal his work. His fears were not entirely {5}: the history of invention is littered with disputed claims. But his secrecy meant that, when the age of radio finally {6}, his name was nowhere to be found.

He died alone and in poverty in 1928. Whether he was a genuine pioneer or merely an ingenious tinkerer remains a matter of {7}. What is beyond question is that talent alone is rarely enough; without the ability to persuade others, even the most original ideas can {8} without trace.`,
    gaps: [
      mc('c2-1-03-1', 'common', ['ordinary', 'usual', 'normal'], '"Common knowledge": algo que todo el mundo sabe. Es una colocación fija.'),
      mc('c2-1-03-2', 'kept', ['pressed', 'clung', 'gripped'], '"Keep your cards close to your chest" → aquí "kept his ideas close to his chest": no revelar nada. "Clung" llevaría "to" y las otras no forman la expresión.'),
      mc('c2-1-03-3', 'benefit', ['help', 'aid', 'gift'], '"With the benefit of hindsight": a toro pasado, sabiendo lo que pasó después. Expresión fija.'),
      mc('c2-1-03-4', 'opportunity', ['instance', 'case', 'event'], '"At every opportunity": siempre que podían. Las demás no forman esta expresión.'),
      mc('c2-1-03-5', 'groundless', ['pointless', 'aimless', 'senseless'], '"Groundless fears": miedos infundados. "Pointless" es inútil, "aimless" sin rumbo y "senseless" absurdo.'),
      mc('c2-1-03-6', 'dawned', ['rose', 'broke', 'grew'], '"The age of radio dawned": amaneció, comenzó la era. "Dawn" se usa para el comienzo de una época.'),
      mc('c2-1-03-7', 'conjecture', ['estimation', 'assumption', 'supposing'], '"A matter of conjecture": un asunto sobre el que solo se puede especular.'),
      mc('c2-1-03-8', 'vanish', ['erase', 'wipe', 'remove'], '"Vanish without trace": desaparecer sin dejar rastro. "Erase", "wipe" y "remove" necesitan objeto.'),
    ],
  },
  {
    id: 'c2-uoe1-04',
    kind: 'mc-cloze',
    title: 'Learning from failure',
    focus: 'Colocaciones',
    text: `Few things are as {1} as a public failure. Yet in some industries, failure is not merely tolerated but actively studied. In aviation, for example, every accident and near miss is investigated in painstaking detail, and the findings are shared openly so that the same mistake is never {2} again.

Psychologists argue that this approach could be applied far more widely. In many organisations, mistakes are swept under the {3}, either because employees fear for their jobs or because managers are reluctant to {4} responsibility. The result is that lessons go unlearned and problems are allowed to {5}.

Changing such a culture is no easy {6}. It requires leaders who are willing to admit their own errors and to treat honest mistakes as opportunities rather than offences. But the potential rewards are considerable. Organisations that learn to view failure in a constructive {7} tend to be more innovative, because their staff feel free to take calculated risks. As one researcher puts it, the aim is not to fail more often, but to fail {8}.`,
    gaps: [
      mc('c2-1-04-1', 'mortifying', ['mortified', 'shamed', 'ashamed'], 'Algo que causa vergüenza: adjetivo en -ing, mortifying. "Mortified" y "ashamed" describen cómo se siente una persona.'),
      mc('c2-1-04-2', 'repeated', ['redone', 'copied', 'renewed'], '"The same mistake is never repeated": nunca se repite el mismo error.'),
      mc('c2-1-04-3', 'carpet', ['floor', 'mat', 'table'], '"Sweep something under the carpet": esconder un problema. "Under the table" significa a escondidas, con dinero.'),
      mc('c2-1-04-4', 'shoulder', ['back', 'hand over', 'arm'], '"Shoulder responsibility": asumir la responsabilidad. "Hand over" sería traspasarla.'),
      mc('c2-1-04-5', 'fester', ['spoil', 'rust', 'mould'], '"Problems fester": los problemas se enquistan y empeoran. Se usa con problemas, resentimientos y heridas.'),
      mc('c2-1-04-6', 'feat', ['act', 'deed', 'labour'], '"No easy feat": no es tarea fácil. También "no mean feat".'),
      mc('c2-1-04-7', 'light', ['shade', 'glow', 'tone'], '"View something in a positive / constructive light": ver algo de forma constructiva.'),
      mc('c2-1-04-8', 'better', ['finer', 'greater', 'higher'], 'Juego con la idea de fracasar "mejor", es decir, de forma que se aprenda. Adverbio comparativo de "well": better.'),
    ],
  },
  {
    id: 'c2-uoe1-05',
    kind: 'mc-cloze',
    title: 'The return of the wolf',
    focus: 'Vocabulario académico',
    text: `A century ago, the grey wolf had been all but {1} from much of western Europe. Hunted relentlessly as a threat to livestock, it survived only in remote mountain {2}. Today, thanks to legal protection and changes in land use, wolves are returning to regions where they have not been seen for generations.

Their comeback has {3} fierce debate. Conservationists hail it as a triumph, pointing to evidence that wolves help to restore the balance of ecosystems by keeping deer numbers in {4}. Farmers, on the other hand, argue that the costs of the recovery fall disproportionately on them, and that compensation for lost animals is slow and {5}.

Both sides have a point. What is clear is that coexistence will not happen by itself. It will {6} on practical measures such as guard dogs and electric fencing, and on a willingness to listen to people whose livelihoods are genuinely at {7}. If the return of the wolf is to be more than a short-lived success, the needs of humans and animals will have to be {8} with care.`,
    gaps: [
      mc('c2-1-05-1', 'eradicated', ['deleted', 'abolished', 'cancelled'], '"Eradicate": erradicar, eliminar por completo una especie o enfermedad. "Abolish" se usa con leyes o costumbres y "delete" con textos o archivos.'),
      mc('c2-1-05-2', 'strongholds', ['castles', 'fortresses', 'towers'], '"Strongholds": reductos, lugares donde una especie o un grupo resiste. Las otras son edificios.'),
      mc('c2-1-05-3', 'sparked', ['lit', 'fired', 'burned'], '"Spark a debate": desatar un debate. Colocación habitual.'),
      mc('c2-1-05-4', 'check', ['order', 'hold', 'bounds'], '"Keep something in check": mantener algo controlado.'),
      mc('c2-1-05-5', 'inadequate', ['unequal', 'incapable', 'unfit'], '"Inadequate compensation": compensación insuficiente. "Unequal" es desigual e "incapable" y "unfit" se usan con personas.'),
      mc('c2-1-05-6', 'hinge', ['base', 'lean', 'stand'], '"Hinge on": depender de algo decisivo.'),
      mc('c2-1-05-7', 'stake', ['danger', 'threat', 'peril'], '"At stake": en juego. Se dice "in danger" o "in peril", no "at".'),
      mc('c2-1-05-8', 'balanced', ['equalled', 'levelled', 'evened'], '"Balance the needs of X and Y": equilibrar.'),
    ],
  },
  {
    id: 'c2-uoe1-06',
    kind: 'mc-cloze',
    title: 'The rise of the micro-novel',
    focus: 'Phrasal verbs y colocaciones',
    text: `It has become fashionable to {1} the death of the attention span. We are told that, bombarded by notifications, we can no longer {2} ourselves in a long book. Publishers, however, have noticed a curious trend that seems to {3} this gloomy picture: the remarkable popularity of very short novels.

Books of under 150 pages, once dismissed by critics as {4} more than extended short stories, are now regularly shortlisted for major prizes. Readers say they {5} to them because they can be finished in a single sitting, yet still leave a lasting {6}.

Writers, too, relish the discipline the form imposes. With no room for padding, every sentence must {7} its place. "A short novel is not a long one with the boring bits cut out," one author remarked. "It is an entirely different animal." Whether the trend reflects shrinking attention spans or simply a hunger for books that {8} straight to the point is open to debate.`,
    gaps: [
      mc('c2-1-06-1', 'lament', ['regret', 'grieve', 'sorrow'], '"Lament the death of": lamentar públicamente. "Grieve" y "sorrow" llevan "for" u "over" y "regret" es arrepentirse.'),
      mc('c2-1-06-2', 'immerse', ['plunge', 'dive', 'soak'], '"Immerse yourself in a book": sumergirse en un libro. "Plunge" y "dive" llevarían "into".'),
      mc('c2-1-06-3', 'contradict', ['oppose', 'object', 'refuse'], '"Contradict a picture": contradecir una visión. "Object" lleva "to" y las otras no tienen este sentido.'),
      mc('c2-1-06-4', 'little', ['few', 'some', 'scarcely'], '"Little more than": poco más que. Con un sustantivo contable plural se esperaría "few", pero la expresión fija es "little more than".'),
      mc('c2-1-06-5', 'warm', ['heat', 'tend', 'lean'], '"Warm to something": empezar a gustarte algo.'),
      mc('c2-1-06-6', 'impression', ['print', 'sign', 'note'], '"Leave a lasting impression": dejar huella.'),
      mc('c2-1-06-7', 'earn', ['win', 'gain', 'reach'], '"Earn its place": ganarse su sitio con mérito. "Win" y "gain" no forman esta colocación.'),
      mc('c2-1-06-8', 'get', ['make', 'run', 'take'], '"Get straight to the point": ir directamente al grano.'),
    ],
  },
]
