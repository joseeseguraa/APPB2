import { getLevel } from '../lib/level'
import { Link } from 'react-router-dom'
import { PageHeader, Panel } from '../components/ui'

interface Tip {
  part: string
  to: string
  minutes: string
  steps: string[]
  trap: string
}

const READING: Tip[] = [
  {
    part: 'Part 1, Multiple-choice cloze',
    to: '/s/use-of-english/part-1',
    minutes: '8 min',
    steps: [
      'Lee el texto entero por encima antes de mirar las opciones: el sentido general descarta muchas.',
      'Mira la palabra que va DESPUÉS del hueco. La preposición o la estructura que sigue (to, of, -ing, that) suele decidir entre dos opciones parecidas.',
      'Piensa en colocaciones fijas: make a decision, take part in, pay attention to.',
    ],
    trap: 'Las cuatro opciones casi siempre significan algo parecido. Lo que cambia es con qué palabras se combinan.',
  },
  {
    part: 'Part 2, Open cloze',
    to: '/s/use-of-english/part-2',
    minutes: '10 min',
    steps: [
      'Decide primero QUÉ TIPO de palabra falta: artículo, preposición, pronombre relativo, auxiliar, conector.',
      'Lee la frase completa, también lo que viene después del hueco: muchas respuestas dependen de la segunda mitad (although… / despite…).',
      'Repasa las palabras más frecuentes: which, who, there, it, been, as, such, so, whether, own, unless.',
    ],
    trap: 'Una sola palabra por hueco. Las contracciones (didn\'t) no valen como una palabra.',
  },
  {
    part: 'Part 3, Word formation',
    to: '/s/use-of-english/part-3',
    minutes: '10 min',
    steps: [
      'Antes de escribir, decide si el hueco necesita sustantivo, adjetivo, verbo o adverbio.',
      'Comprueba si hace falta plural (a few ___S) o un sentido negativo (un-, dis-, -less). Suele haber uno o dos negativos por texto.',
      'Revisa la ortografía letra a letra: una palabra mal escrita es un error.',
    ],
    trap: 'A veces hay que hacer dos cambios a la vez: prefijo y sufijo (UNEXPECTEDLY) o un cambio interno (strong, strength).',
  },
  {
    part: 'Part 4, Key word transformation',
    to: '/s/use-of-english/part-4',
    minutes: '12 min',
    steps: [
      'No cambies la palabra clave y úsala tal cual.',
      'Escribe entre 2 y 5 palabras. Las contracciones cuentan como dos (didn\'t = did not).',
      'Busca la estructura que se está probando: pasiva, estilo indirecto, condicional, wish, phrasal verb, expresión fija.',
      'Lee la frase final completa y comprueba que significa exactamente lo mismo que la original y que el tiempo verbal concuerda.',
    ],
    trap: 'Cada pregunta vale 2 puntos y se puede puntuar a medias. Si no lo tienes entero, escribe lo que sepas: nunca la dejes en blanco.',
  },
  {
    part: 'Part 5, Multiple choice',
    to: '/s/reading/part-5',
    minutes: '13 min',
    steps: [
      'Lee el texto una vez para la idea general.',
      'Las preguntas siguen el orden del texto. Localiza el párrafo de cada una y léelo con atención.',
      'Formula tu respuesta antes de mirar las opciones, y luego busca la que coincide.',
    ],
    trap: 'Las opciones incorrectas suelen repetir palabras exactas del texto. La correcta lo dice con otras palabras.',
  },
  {
    part: 'Part 6, Gapped text',
    to: '/s/reading/part-6',
    minutes: '12 min',
    steps: [
      'Lee el texto sin las frases para entender cómo avanza.',
      'Fíjate en las pistas de unión: pronombres (this, they, it), conectores (however, as a result) y palabras que se repiten.',
      'Comprueba que la frase encaja con lo que va ANTES y con lo que va DESPUÉS del hueco.',
    ],
    trap: 'Sobra una frase. Si dudas entre dos huecos, deja ese par para el final y resuelve antes los seguros.',
  },
  {
    part: 'Part 7, Multiple matching',
    to: '/s/reading/part-7',
    minutes: '10 min',
    steps: [
      'Lee las preguntas antes que los textos y subraya la idea clave de cada una.',
      'Lee el texto buscando esas ideas (scanning). No hace falta entenderlo todo.',
      'Una misma sección puede ser la respuesta de varias preguntas.',
    ],
    trap: 'Es la parte más rápida si vas con las preguntas en la cabeza. Si te quedas sin tiempo, deja esta para el final.',
  },
]

const WRITING = [
  'Tienes 1 h 20 min para dos textos: unos 40 minutos para cada uno.',
  'Dedica los primeros 5–10 minutos a planificar: párrafos, una idea por párrafo, y qué vocabulario y conectores vas a usar.',
  'Part 1 es siempre un essay y tienes que tratar los dos puntos que te dan y añadir una idea tuya.',
  'En la Part 2 elige el tipo de texto que mejor domines, no el tema que más te guste.',
  'Respeta el registro: formal en cartas a desconocidos y reports, informal en emails a amigos.',
  'Guarda 5 minutos al final para revisar concordancias, tiempos verbales, ortografía y el número de palabras (140–190).',
]

const C1_READING: Tip[] = [
  {
    part: 'Part 1, Multiple-choice cloze',
    to: '/s/use-of-english/part-1',
    minutes: '7 min',
    steps: [
      'Lee el texto entero primero: en C1 el sentido general elimina pocas opciones, pero te da el registro.',
      'Las cuatro opciones casi siempre son sinónimos. Decide por la palabra que va al lado (colocación) y por la preposición que sigue.',
      'Si dudas, piensa en qué combinación has leído más veces: "pose a threat", no "make a threat".',
    ],
    trap: 'Elegir la palabra con el significado correcto pero la combinación equivocada.',
  },
  {
    part: 'Part 2, Open cloze',
    to: '/s/use-of-english/part-2',
    minutes: '9 min',
    steps: [
      'Busca estructuras de dos piezas: not only… but, no sooner… than, the more… the more, such… that.',
      'Fíjate en lo que viene detrás: un "than" exige comparativo antes; un verbo invertido exige una expresión negativa.',
      'Repasa las palabras que más salen: whether, whereby, albeit, nor, hardly, rather, as, such, it, there.',
    ],
    trap: 'Una palabra por hueco y sin contracciones. Muchas respuestas son partes de expresiones fijas (by no means, as a result).',
  },
  {
    part: 'Part 3, Word formation',
    to: '/s/use-of-english/part-3',
    minutes: '9 min',
    steps: [
      'Decide la categoría (sustantivo, adjetivo, verbo, adverbio) y si hace falta plural o negativo.',
      'En C1 suelen hacer falta dos o tres cambios: prefijo + sufijo, o un cambio interno (RESIDE → residential).',
      'Comprueba la ortografía letra a letra: -able/-ible y dobles consonantes son los fallos típicos.',
    ],
    trap: 'Quedarse en el primer cambio cuando el texto pide más (care → careless → carelessness).',
  },
  {
    part: 'Part 4, Key word transformation',
    to: '/s/use-of-english/part-4',
    minutes: '13 min',
    steps: [
      'Escribe entre 3 y 6 palabras, con la palabra clave sin cambiarla.',
      'En C1 casi siempre hay una expresión fija o una estructura avanzada: in the dark, take for granted, no sooner, it\'s high time.',
      'Comprueba que no se pierde ningún matiz de la frase original (un "hardly", un "completely").',
    ],
    trap: 'Cada pregunta vale 2 puntos y se puntúa a medias: escribe siempre algo, aunque no estés seguro de todo.',
  },
  {
    part: 'Part 5, Multiple choice',
    to: '/s/reading/part-5',
    minutes: '15 min',
    steps: [
      'Lee el texto entero rápido para captar el tono: ¿es irónico, crítico, nostálgico?',
      'Responde con tus palabras antes de mirar las opciones.',
      'Distingue lo que piensa el autor de lo que cuenta que piensan otros.',
    ],
    trap: 'Opciones que repiten palabras del texto pero dicen otra cosa.',
  },
  {
    part: 'Part 6, Cross-text multiple matching',
    to: '/s/reading/part-6',
    minutes: '10 min',
    steps: [
      'Lee las 4 preguntas y apunta los temas sobre los que se compara a los autores.',
      'Lee los 4 textos y, para cada tema, anota en una tabla qué opina cada uno: a favor, en contra o matizado.',
      'Con la tabla, cada pregunta es una comparación rápida.',
    ],
    trap: 'Elegir a un autor que menciona el tema sin dar una opinión clara sobre él.',
  },
  {
    part: 'Part 7, Gapped text',
    to: '/s/reading/part-7',
    minutes: '15 min',
    steps: [
      'Lee el texto principal entero antes de mirar los párrafos A–G.',
      'Mira el final del párrafo anterior y el principio del siguiente: el párrafo correcto enlaza con los dos.',
      'Subraya referencias: "this approach", "the second", "she", "however", fechas y tiempos verbales.',
    ],
    trap: 'Sobra un párrafo que trata el mismo tema: comprueba las referencias, no solo el tema.',
  },
  {
    part: 'Part 8, Multiple matching',
    to: '/s/reading/part-8',
    minutes: '12 min',
    steps: [
      'Lee los 10 enunciados y subraya la idea exacta (regrets, was surprised, had expected).',
      'Lee sección por sección y marca los enunciados que encajan.',
      'Busca la idea parafraseada, no la palabra repetida.',
    ],
    trap: 'Es la parte más rápida si llevas las preguntas en la cabeza; si vas mal de tiempo, no la dejes en blanco.',
  },
]

const C1_WRITING = [
  'Tienes 1 h 30 min para dos textos de 220 a 260 palabras: unos 45 minutos cada uno.',
  'Part 1 es un essay: elige DOS de los tres puntos, y en la conclusión di cuál es más importante o eficaz y por qué.',
  'Puedes usar las opiniones del enunciado, pero siempre con tus palabras.',
  'En la Part 2 elige el tipo que domines (email o carta, proposal, report o review), no el tema que más te guste.',
  'Lo que diferencia un C1: matizar (admittedly, this is not to say that…), vocabulario preciso y estructuras complejas usadas con naturalidad.',
  'Guarda 5 minutos para revisar registro, concordancias, ortografía y el número de palabras.',
]

const B1_READING: Tip[] = [
  {
    part: 'Part 1, Avisos y mensajes',
    to: '/s/reading/part-1',
    minutes: '6 min',
    steps: [
      'Fíjate en quién escribe, a quién y para qué: un aviso, un mensaje de un amigo, una nota en la oficina.',
      'Lee el texto y piensa qué quiere decir con tus palabras antes de mirar las tres opciones.',
      'Comprueba cada opción con el texto: la correcta dice lo mismo con otras palabras.',
    ],
    trap: 'Las opciones incorrectas repiten palabras del texto, pero cambian el sentido (quién, cuándo, si es obligatorio o no).',
  },
  {
    part: 'Part 2, Emparejar personas y textos',
    to: '/s/reading/part-2',
    minutes: '8 min',
    steps: [
      'Lee primero las 5 descripciones de personas y subraya lo que cada una NECESITA (normalmente tres cosas).',
      'Busca en los 8 textos el único que cumple las tres condiciones.',
      'Sobran 3 textos: muchos cumplen dos condiciones, pero no la tercera.',
    ],
    trap: 'Elegir un texto porque cumple una o dos condiciones. Tiene que cumplirlas todas.',
  },
  {
    part: 'Part 3, Texto largo',
    to: '/s/reading/part-3',
    minutes: '10 min',
    steps: [
      'Lee el texto entero una vez para entender la idea general.',
      'Las preguntas van en el orden del texto, salvo la última, que suele preguntar por el texto completo o la opinión del autor.',
      'Busca la parte del texto de cada pregunta y lee la frase anterior y la siguiente.',
    ],
    trap: 'Una opción puede ser verdad según el texto pero no responder a la pregunta.',
  },
  {
    part: 'Part 4, Frases que faltan',
    to: '/s/reading/part-4',
    minutes: '9 min',
    steps: [
      'Lee el texto entero antes de mirar las frases A–H.',
      'Mira lo que hay antes y después de cada hueco: pronombres (it, they, this), conectores (but, also, so) y tiempos verbales.',
      'Sobran 3 frases. Cuando termines, lee el texto con tus respuestas para comprobar que tiene sentido.',
    ],
    trap: 'Una frase puede hablar del mismo tema y aun así no encajar por un pronombre o un conector.',
  },
  {
    part: 'Part 5, Huecos con 4 opciones',
    to: '/s/reading/part-5',
    minutes: '6 min',
    steps: [
      'Lee la frase entera, no solo el hueco: la palabra de después decide muchas veces (interested IN, good AT).',
      'Piensa en combinaciones fijas: make friends, do homework, take a photo.',
      'Descarta las opciones que tienen otro significado o no encajan con la gramática.',
    ],
    trap: 'Palabras de significado parecido que se usan de forma distinta: say/tell, look/see, borrow/lend.',
  },
  {
    part: 'Part 6, Huecos sin opciones',
    to: '/s/reading/part-6',
    minutes: '6 min',
    steps: [
      'Decide qué tipo de palabra falta: preposición, artículo, pronombre, auxiliar, conector.',
      'Escribe UNA sola palabra, sin contracciones.',
      'Relee la frase completa con tu palabra para comprobarla.',
    ],
    trap: 'La ortografía cuenta. Una palabra mal escrita es un punto perdido.',
  },
]

const B1_WRITING = [
  'Tienes 45 minutos para dos textos de unas 100 palabras: unos 20 minutos para cada uno y 5 para revisar.',
  'Part 1 es siempre un email y es obligatorio. Tienes que responder a las cuatro notas que acompañan al email.',
  'En la Part 2 eliges entre un article y una story. Elige el que mejor sepas organizar, no el tema que más te guste.',
  'En la story, la primera frase o el título te los dan: úsalos tal como están y cuenta la historia en pasado.',
  'Escribe unas 100 palabras. Si escribes muchas menos, te dejas información; si escribes muchas más, cometes más errores.',
  'Guarda tiempo para revisar los tiempos verbales, la ortografía y que has respondido a todo.',
]

const GENERAL = [
  'Los errores no restan puntos. No dejes nunca una pregunta en blanco.',
  'En la hoja de respuestas de Use of English (Parts 2, 3 y 4) se escribe en MAYÚSCULAS, a lápiz.',
  'Pasa las respuestas a la hoja sobre la marcha o reserva 5 minutos al final para hacerlo. No hay tiempo extra.',
  'La ortografía cuenta en las Parts 2, 3 y 4. Escribe con letra clara: si no se lee, no se puntúa.',
  'Si una pregunta te atasca, márcala y sigue. Vuelve a ella al final.',
]

const B1_GENERAL = [
  'Los errores no restan puntos. No dejes nunca una pregunta en blanco.',
  'Todas las preguntas del Reading valen 1 punto, así que no te quedes atascado en ninguna.',
  'En la Part 6 se escribe con letra clara y en MAYÚSCULAS si haces el examen en papel. La ortografía cuenta.',
  'Si haces el examen en papel, pasa las respuestas a la hoja sobre la marcha: no hay tiempo extra al final.',
  'Si una pregunta te atasca, márcala y sigue. Vuelve a ella al final.',
]

const C2_READING: Tip[] = [
  {
    part: 'Part 1, Multiple-choice cloze',
    to: '/s/use-of-english/part-1',
    minutes: '8 min',
    steps: [
      'Lee el texto entero: en C2 el contexto decide entre palabras casi sinónimas.',
      'Fíjate en lo que va detrás del hueco: preposiciones, "that", "to" o un sustantivo concreto que exige una colocación.',
      'Piensa en expresiones idiomáticas y colocaciones fijas (a foregone conclusion, to all intents and purposes).',
    ],
    trap: 'Las cuatro opciones suelen significar casi lo mismo; solo una forma la combinación correcta.',
  },
  {
    part: 'Part 2, Open cloze',
    to: '/s/use-of-english/part-2',
    minutes: '8 min',
    steps: [
      'Busca estructuras: inversión (Not only…), comparativas (the more…, the more…), conectores (notwithstanding, whereby).',
      'Mira si falta parte de una expresión fija: by no means, in so far as, for all that.',
      'Una sola palabra y bien escrita.',
    ],
    trap: 'Pensar en vocabulario cuando falta una palabra gramatical.',
  },
  {
    part: 'Part 3, Word formation',
    to: '/s/use-of-english/part-3',
    minutes: '8 min',
    steps: [
      'Decide la categoría y el sentido (¿positivo o negativo?, ¿singular o plural?).',
      'En C2 a menudo hay que hacer dos o tres cambios a la vez: prefijo + sufijo + plural (un-question-ably).',
      'Comprueba la ortografía: doble consonante, -able/-ible, cambios de raíz (deep → depth).',
    ],
    trap: 'Olvidar el prefijo negativo o el plural que pide el contexto.',
  },
  {
    part: 'Part 4, Key word transformation',
    to: '/s/use-of-english/part-4',
    minutes: '12 min',
    steps: [
      'Entre 3 y 8 palabras, con la palabra clave sin cambiarla.',
      'Suelen poner a prueba expresiones idiomáticas (take something for granted, come as no surprise) y estructuras como la inversión.',
      'Comprueba que la frase nueva dice exactamente lo mismo y que no has dejado fuera ninguna información.',
    ],
    trap: 'Una respuesta que suena bien pero cambia el matiz o el tiempo verbal.',
  },
  {
    part: 'Part 5, Multiple choice',
    to: '/s/reading/part-5',
    minutes: '18 min',
    steps: [
      'Lee el texto entero antes de las preguntas: suelen ser textos literarios o de opinión con ironía.',
      'Las preguntas preguntan por actitud, tono, propósito y lo que se insinúa.',
      'Busca la frase exacta que justifica tu respuesta. Si no la encuentras, la opción es una trampa.',
    ],
    trap: 'Opciones que son ciertas en general pero no son lo que dice el autor en ese punto.',
  },
  {
    part: 'Part 6, Gapped text (párrafos)',
    to: '/s/reading/part-6',
    minutes: '18 min',
    steps: [
      'Lee el texto con los huecos para entender la línea del argumento o de la historia.',
      'Lee los 8 párrafos (sobra uno) y subraya referencias: nombres, fechas, "this", "such", "the latter", conectores.',
      'Comprueba cada párrafo con lo que hay antes Y después del hueco.',
    ],
    trap: 'Elegir por el tema sin comprobar la referencia del principio y del final del párrafo.',
  },
  {
    part: 'Part 7, Multiple matching',
    to: '/s/reading/part-7',
    minutes: '18 min',
    steps: [
      'Lee primero las 10 preguntas y subraya la idea clave de cada una.',
      'Lee los textos uno a uno y anota qué preguntas responde cada uno.',
      'Las respuestas están parafraseadas: nunca repiten las palabras de la pregunta.',
    ],
    trap: 'Dos textos que hablan de lo mismo, pero solo uno dice exactamente lo que pide la pregunta.',
  },
]

const C2_WRITING = [
  'Tienes 1 h 30 min para dos textos: unos 40 minutos para cada uno y 10 para revisar.',
  'Part 1 (240–280 palabras): lee los dos textos, identifica las dos ideas clave de cada uno, resúmelas CON TUS PALABRAS y valóralas, añadiendo tu opinión.',
  'En la Part 1 no copies frases de los textos: se penaliza. Parafrasea y conecta las ideas de los dos textos entre sí.',
  'Part 2 (280–320 palabras): elige el tipo de texto en el que mejor controles el registro (article, letter, report o review).',
  'En C2 se espera un estilo natural y variado: colocaciones, expresiones idiomáticas bien usadas y estructuras complejas sin errores.',
  'Planifica antes de escribir: un texto bien organizado con conectores precisos puntúa más que uno largo y desordenado.',
]

export default function StrategyPage() {
  const level = getLevel()
  const c1 = level === 'c1'
  const b1 = level === 'b1'
  const c2 = level === 'c2'
  const reading = b1 ? B1_READING : c1 ? C1_READING : c2 ? C2_READING : READING
  const writing = b1 ? B1_WRITING : c1 ? C1_WRITING : c2 ? C2_WRITING : WRITING
  const general = b1 ? B1_GENERAL : GENERAL
  return (
    <div className="max-w-3xl">
      <PageHeader
        icon="tips"
        title="Estrategia para el examen"
        lead="Cómo repartir el tiempo y qué hacer en cada parte. Practica con estas pautas en el modo examen para llegar con el ritmo hecho."
      />

      <section className="mb-10">
        <h2 className="text-xl font-bold mb-3">Antes de nada</h2>
        <Panel className="divide-y divide-line">
          {general.map((t) => (
            <p key={t} className="px-5 py-3 text-[0.97rem]">
              {t}
            </p>
          ))}
        </Panel>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold mb-1">{b1 ? 'Reading' : 'Reading & Use of English'}</h2>
        <p className="text-ink-2 mb-4">
          {b1
            ? '45 min para 6 partes. Este reparto suma 45 minutos'
            : c1
              ? '1 h 30 min para 8 partes. Este reparto suma 90 minutos'
              : c2
              ? '1 h 30 min para 7 partes. Este reparto suma 90 minutos'
              : '1 h 15 min para 7 partes. Este reparto suma 75 minutos'}
          ; ajústalo a tus puntos fuertes.
        </p>
        <div className="space-y-4">
          {reading.map((t) => (
            <Panel key={t.part} className="p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                <h3 className="font-bold text-lg">{t.part}</h3>
                <span className="text-sm text-ink-2 tabular-nums">{t.minutes}</span>
              </div>
              <ul className="list-disc pl-5 space-y-1.5 text-[0.97rem]">
                {t.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <p className="mt-3 rounded-md bg-print-soft px-3 py-2 text-[0.95rem]">
                <span className="font-semibold text-print-deep">Ojo: </span>
                {t.trap}
              </p>
              <Link to={t.to} className="inline-block mt-3 text-sm font-semibold text-print hover:underline">
                Practicar esta parte
              </Link>
            </Panel>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-bold mb-3">Writing</h2>
        <Panel className="divide-y divide-line">
          {writing.map((t) => (
            <p key={t} className="px-5 py-3 text-[0.97rem]">
              {t}
            </p>
          ))}
        </Panel>
        <Link to="/s/writing" className="inline-block mt-3 text-sm font-semibold text-print hover:underline">
          Ver los tipos de texto y sus estructuras
        </Link>
      </section>
    </div>
  )
}
