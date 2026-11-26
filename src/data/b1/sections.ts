import type { PartInfo, SectionInfo } from '../../types'
import { b1Part1 } from './reading/part1'
import { b1Part1B } from './reading/part1b'
import { b1Part2 } from './reading/part2'
import { b1Part2B } from './reading/part2b'
import { b1Part3 } from './reading/part3'
import { b1Part3B } from './reading/part3b'
import { b1Part4 } from './reading/part4'
import { b1Part4B } from './reading/part4b'
import { b1Part5 } from './reading/part5'
import { b1Part5B } from './reading/part5b'
import { b1Part6 } from './reading/part6'
import { b1Part6B } from './reading/part6b'
import { b1Article, b1Email, b1Story } from './writing/types'
import { b1Future, b1PastTenses, b1PresentPerfect, b1PresentTenses } from './grammar/g1'
import { b1Conditionals, b1Modals, b1ModalsPossibility, b1Questions } from './grammar/g2'
import { b1Gerunds, b1Passive, b1Relatives, b1Reported } from './grammar/g3'
import { b1Articles, b1Comparison, b1Linkers, b1Quantifiers } from './grammar/g4'
import { b1Collocations, b1Confusing, b1FalseFriends, b1Phrasal, b1Prepositions, b1WordFormation } from './vocabulary/v1'
import { b1Education, b1FreeTime, b1Home, b1People, b1Travel } from './vocabulary/v2'
import { b1Food, b1Health, b1Shopping, b1Tech, b1Weather } from './vocabulary/v3'

function grouped(group: string, parts: PartInfo[]): PartInfo[] {
  return parts.map((p) => ({ ...p, group }))
}

/** B1 Preliminary: Reading (6 partes, 32 preguntas, 45 min). No hay Use of English. */
export const b1Sections: SectionInfo[] = [
  {
    slug: 'reading',
    name: 'Reading',
    nameEs: 'Comprensión lectora',
    description: 'Las 6 partes del Reading de B1: avisos, emparejar, texto largo, frases que faltan y dos textos con huecos.',
    icon: '📖',
    available: true,
    intro: [
      'El Reading de B1 Preliminary dura 45 minutos y tiene 6 partes con 32 preguntas. Todas valen 1 punto.',
      'En B1 no hay un paper de Use of English: la gramática y el vocabulario se evalúan en las Parts 5 y 6, que son textos con huecos.',
    ],
    parts: [
      {
        slug: 'part-1',
        number: 1,
        name: 'Multiple choice (short texts)',
        nameEs: 'Avisos, notas y mensajes',
        questions: 5,
        suggestedMinutes: 6,
        guide: {
          format: [
            'Cinco textos cortos de la vida real: avisos, carteles, notas, mensajes de móvil, emails breves o etiquetas.',
            'Para cada texto hay 3 opciones (A, B, C). Eliges la que dice lo mismo que el texto. Cada acierto vale 1 punto.',
          ],
          tests: [
            'Entender el mensaje principal: qué hay que hacer, qué ha cambiado, qué se pide o se ofrece.',
            'Saber para qué sirve el texto: avisar, pedir un favor, invitar, prohibir, informar de un cambio.',
          ],
          strategy: [
            'Mira primero qué tipo de texto es y quién lo escribe: no es lo mismo un cartel en una tienda que un mensaje de un amigo.',
            'Lee el texto y explica con tus palabras qué quiere decir antes de leer las opciones.',
            'Comprueba cada opción contra el texto. La correcta dice lo mismo con otras palabras; las otras cambian un detalle.',
            'Fíjate en palabras pequeñas que cambian todo: only, must, don\'t need to, before, until, if.',
          ],
          pitfalls: [
            'Elegir la opción que repite más palabras del texto. Suele ser una trampa.',
            'Confundir "you must" (obligación) con "you can" (posibilidad) o "you don\'t have to" (no es necesario).',
          ],
        },
        exercises: [...b1Part1, ...b1Part1B],
      },
      {
        slug: 'part-2',
        number: 2,
        name: 'Matching',
        nameEs: 'Emparejar personas y textos',
        questions: 5,
        suggestedMinutes: 8,
        guide: {
          format: [
            'Cinco descripciones de personas que buscan algo (un curso, un libro, un hotel, una excursión) y ocho textos cortos sobre el mismo tema.',
            'Para cada persona eliges el texto que mejor le encaja. Sobran 3 textos. Cada acierto vale 1 punto.',
          ],
          tests: [
            'Leer buscando información concreta.',
            'Reconocer la misma idea dicha con otras palabras (cheap = it doesn\'t cost much).',
          ],
          strategy: [
            'Lee las 5 personas y subraya lo que necesita cada una. Normalmente son tres condiciones.',
            'Lee los 8 textos y busca el único que cumple TODAS las condiciones de cada persona.',
            'Cuidado con los textos que cumplen dos condiciones pero fallan en la tercera: son los distractores.',
            'Cada texto solo puede ser la respuesta de una persona.',
          ],
          pitfalls: [
            'Elegir un texto porque menciona una palabra de la descripción sin comprobar las demás condiciones.',
            'No leer bien los detalles negativos: "no está abierto los lunes", "no es para principiantes".',
          ],
        },
        exercises: [...b1Part2, ...b1Part2B],
      },
      {
        slug: 'part-3',
        number: 3,
        name: 'Multiple choice (long text)',
        nameEs: 'Texto largo con preguntas',
        questions: 5,
        suggestedMinutes: 10,
        guide: {
          format: [
            'Un texto de unas 400 palabras (un artículo, una entrevista, la experiencia de alguien) y 5 preguntas de 4 opciones.',
            'Las 4 primeras preguntas siguen el orden del texto. La última suele preguntar por el texto entero.',
          ],
          tests: [
            'Entender detalles, la idea general y lo que el autor siente u opina.',
            'Entender lo que no se dice directamente (inferencia): cómo se sentía alguien, por qué hizo algo.',
          ],
          strategy: [
            'Lee el texto completo una vez para saber de qué va.',
            'Lee la pregunta (sin las opciones) y busca la parte del texto de la que habla.',
            'Contesta con tus palabras y luego busca la opción que dice lo mismo.',
            'En la última pregunta piensa en el texto completo: ¿qué título o qué resumen le va mejor?',
          ],
          pitfalls: [
            'Elegir una opción verdadera según el texto que no responde a la pregunta.',
            'Quedarse con lo que la persona pensaba al principio cuando el texto dice que cambió de opinión.',
          ],
        },
        exercises: [...b1Part3, ...b1Part3B],
      },
      {
        slug: 'part-4',
        number: 4,
        name: 'Gapped text',
        nameEs: 'Frases que faltan',
        questions: 5,
        suggestedMinutes: 9,
        guide: {
          format: [
            'Un texto del que se han quitado 5 frases. Debajo hay 8 frases (A–H) y eliges la que va en cada hueco.',
            'Sobran 3 frases. Cada acierto vale 1 punto.',
          ],
          tests: [
            'Entender cómo está organizado un texto y cómo se conectan las frases.',
            'Seguir pronombres (it, they, this, there) y conectores (but, so, also, however).',
          ],
          strategy: [
            'Lee el texto entero antes de mirar las frases.',
            'Para cada hueco, lee la frase de antes y la de después. La frase correcta tiene que conectar con las dos.',
            'Busca pistas: si la frase empieza por "They", ¿a quién se refiere? Si dice "But", ¿hay un contraste?',
            'Al terminar, lee el texto completo con tus respuestas.',
          ],
          pitfalls: [
            'Elegir una frase porque habla del mismo tema sin comprobar si los pronombres encajan.',
            'Usar la misma frase dos veces.',
          ],
        },
        exercises: [...b1Part4, ...b1Part4B],
      },
      {
        slug: 'part-5',
        number: 5,
        name: 'Multiple-choice cloze',
        nameEs: 'Huecos con 4 opciones',
        questions: 6,
        suggestedMinutes: 6,
        guide: {
          format: [
            'Un texto corto con 6 huecos. Para cada hueco hay 4 opciones (A–D). Cada acierto vale 1 punto.',
            'Es parecida a la Part 1 de Use of English del B2, pero más corta y con vocabulario de B1.',
          ],
          tests: [
            'Vocabulario: palabras de significado parecido (say/tell, look/watch, travel/trip).',
            'Combinaciones fijas: make a mistake, take a photo, do homework, pay attention.',
            'Phrasal verbs sencillos y la preposición que va con cada palabra (interested in, good at).',
          ],
          strategy: [
            'Lee el texto entero antes de elegir.',
            'Lee las palabras de después del hueco: muchas veces deciden la respuesta.',
            'Prueba cada opción en la frase y quédate con la única que suena bien y tiene sentido.',
          ],
          pitfalls: [
            'Traducir del español palabra por palabra: "hacer una foto" es "take a photo".',
            'Confundir palabras parecidas: borrow/lend, rob/steal, bring/take.',
          ],
        },
        exercises: [...b1Part5, ...b1Part5B],
      },
      {
        slug: 'part-6',
        number: 6,
        name: 'Open cloze',
        nameEs: 'Huecos sin opciones',
        questions: 6,
        suggestedMinutes: 6,
        guide: {
          format: [
            'Un texto corto con 6 huecos. Escribes UNA palabra en cada hueco. No hay opciones. Cada acierto vale 1 punto.',
            'La ortografía tiene que ser correcta y no valen las contracciones.',
          ],
          tests: [
            'Palabras gramaticales: preposiciones, artículos, pronombres, auxiliares, conectores, comparativos.',
            'Expresiones sencillas: at the weekend, a lot of, as well as, such as.',
          ],
          strategy: [
            'Lee el texto entero antes de escribir.',
            'Para cada hueco, piensa qué tipo de palabra falta: ¿un verbo auxiliar? ¿una preposición? ¿un pronombre?',
            'Fíjate en lo que viene antes y después: "more ___ " pide "than"; "one ___ the best" pide "of".',
            'Relee la frase con tu palabra.',
          ],
          pitfalls: [
            'Escribir dos palabras en un hueco.',
            'Olvidar el auxiliar en preguntas o el sujeto "it" o "there" al principio de la frase.',
          ],
        },
        exercises: [...b1Part6, ...b1Part6B],
      },
    ],
  },
  {
    slug: 'writing',
    name: 'Writing',
    nameEs: 'Expresión escrita',
    description: 'Email, article y story de nivel B1, con estructura, modelo comentado y tareas.',
    icon: '✍️',
    available: true,
    intro: [
      'El Writing de B1 Preliminary dura 45 minutos y tiene 2 partes. En cada una escribes unas 100 palabras.',
      'Part 1 es obligatoria: respondes a un email usando las cuatro notas que te dan. En la Part 2 eliges entre un article y una story.',
      'Se corrige con 4 criterios (Content, Communicative Achievement, Organisation y Language), de 0 a 5 cada uno: hasta 20 puntos por texto.',
      'Consejo: unos 20 minutos por texto y 5 para revisar al final.',
    ],
    parts: [b1Email, b1Article, b1Story],
  },
  {
    slug: 'grammar',
    name: 'Grammar',
    nameEs: 'Gramática',
    description: 'La gramática del B1: tiempos verbales, modales, condicionales, pasiva, relativos, comparativos y más.',
    icon: '📐',
    available: true,
    parts: [
      ...grouped('Tiempos verbales', [b1PresentTenses, b1PastTenses, b1PresentPerfect, b1Future]),
      ...grouped('Modales, condicionales y preguntas', [b1Modals, b1ModalsPossibility, b1Conditionals, b1Questions]),
      ...grouped('Estructuras de la frase', [b1Passive, b1Reported, b1Relatives, b1Gerunds]),
      ...grouped('Palabras pequeñas', [b1Comparison, b1Articles, b1Quantifiers, b1Linkers]),
    ],
  },
  {
    slug: 'vocabulary',
    name: 'Vocabulary',
    nameEs: 'Vocabulario',
    description: 'Phrasal verbs, colocaciones, preposiciones, palabras que se confunden y vocabulario por temas de nivel B1.',
    icon: '📚',
    available: true,
    parts: [
      ...grouped('Palabras que van juntas', [b1Phrasal, b1Collocations, b1Prepositions, b1WordFormation]),
      ...grouped('Palabras que se confunden', [b1Confusing, b1FalseFriends]),
      ...grouped('Vocabulario por temas', [b1Home, b1People, b1Education, b1FreeTime, b1Travel, b1Food, b1Shopping, b1Health, b1Weather, b1Tech]),
    ],
  },
  {
    slug: 'speaking',
    name: 'Speaking',
    nameEs: 'Expresión oral',
    description: 'Las 4 partes con temporizador, preguntas y grabación de tu voz.',
    icon: '🗣️',
    available: false,
    parts: [],
  },
  {
    slug: 'listening',
    name: 'Listening',
    nameEs: 'Comprensión auditiva',
    description: 'Las 4 partes del examen de listening.',
    icon: '🎧',
    available: false,
    parts: [],
  },
]
