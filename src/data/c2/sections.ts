import type { PartInfo, SectionInfo } from '../../types'
import { c2Part1 } from './uoe/part1'
import { c2Part2 } from './uoe/part2'
import { c2Part3 } from './uoe/part3'
import { c2Part4 } from './uoe/part4'
import { c2Part5 } from './reading/part5'
import { c2Part6 } from './reading/part6'
import { c2Part7 } from './reading/part7'
import { c2Essay } from './writing/essay'
import { c2Article, c2Letter, c2Report, c2Review } from './writing/part2'
import { c2Cleft, c2Inversion, c2Modals, c2Tenses } from './grammar/g1'
import { c2Conditionals, c2Ellipsis, c2Participles, c2Subjunctive } from './grammar/g2'
import { c2Articles, c2Linking, c2Nominal, c2Verbpatterns } from './grammar/g3'
import { c2Collocations, c2Idioms, c2Phrasal, c2Prepositions } from './vocabulary/v1'
import { c2Confusing, c2Register, c2Similes, c2WordFormation } from './vocabulary/v2'
import { c2Arts, c2Mind, c2Politics, c2Science } from './vocabulary/v3'

function grouped(group: string, parts: PartInfo[]): PartInfo[] {
  return parts.map((p) => ({ ...p, group }))
}

/** C2 Proficiency: Reading & Use of English (7 partes, 53 preguntas, 1 h 30 min). */
export const c2Sections: SectionInfo[] = [
  {
    slug: 'use-of-english',
    name: 'Use of English',
    nameEs: 'Uso del inglés',
    description: 'Partes 1–4 del Reading & Use of English de C2: colocaciones, gramática, formación de palabras y transformaciones.',
    icon: '🧩',
    available: true,
    intro: [
      'En C2 Proficiency, el Reading & Use of English dura 1 h 30 min y tiene 7 partes y 53 preguntas.',
      'Las Parts 2, 3 y 4 forman la nota de Use of English (28 puntos). La Part 1 cuenta para Reading.',
    ],
    parts: [
      {
        slug: 'part-1',
        number: 1,
        name: 'Multiple-choice cloze',
        nameEs: 'Huecos con 4 opciones',
        questions: 8,
        suggestedMinutes: 8,
        guide: {
          format: [
            'Un texto con 8 huecos y 4 opciones para cada uno. Cada acierto vale 1 punto y cuenta para Reading.',
            'Las cuatro opciones suelen tener un significado muy parecido.',
          ],
          tests: [
            'Colocaciones y combinaciones fijas de nivel C2 (a far cry from, to stand a chance, to bear the brunt).',
            'Expresiones idiomáticas, phrasal verbs y matices de significado entre sinónimos.',
            'Palabras que exigen una preposición o una estructura concreta detrás.',
          ],
          strategy: [
            'Lee el texto entero antes de elegir: el registro y el contexto descartan opciones.',
            'Mira lo que va justo detrás del hueco: "to", "of", "that", un sustantivo concreto.',
            'Si dudas entre dos, piensa en cuál forma una combinación que hayas leído muchas veces.',
          ],
          pitfalls: [
            'Elegir por el significado general sin comprobar la colocación.',
            'Fiarse de la traducción: muchas combinaciones no existen palabra por palabra en español.',
          ],
        },
        exercises: c2Part1,
      },
      {
        slug: 'part-2',
        number: 2,
        name: 'Open cloze',
        nameEs: 'Huecos sin opciones',
        questions: 8,
        suggestedMinutes: 8,
        guide: {
          format: ['Un texto con 8 huecos. Escribes UNA palabra en cada uno. Cada acierto vale 1 punto.'],
          tests: [
            'Estructuras gramaticales complejas: inversión, comparativas dobles, cleft sentences, relativos con preposición.',
            'Conectores y palabras de enlace formales (whereby, albeit, notwithstanding, insofar).',
            'Partes de expresiones fijas: by no means, for all that, to say nothing of.',
          ],
          strategy: [
            'Lee la frase entera y decide qué tipo de palabra falta.',
            'Busca estructuras incompletas: "Not only…", "So… that", "The more…".',
            'Relee el texto con tus respuestas: tiene que sonar natural.',
          ],
          pitfalls: ['Escribir dos palabras o una contracción.', 'Olvidar que la ortografía cuenta.'],
        },
        exercises: c2Part2,
      },
      {
        slug: 'part-3',
        number: 3,
        name: 'Word formation',
        nameEs: 'Formación de palabras',
        questions: 8,
        suggestedMinutes: 8,
        guide: {
          format: [
            'Un texto con 8 huecos. Al final de cada línea hay una palabra en mayúsculas que debes transformar. Cada acierto vale 1 punto.',
          ],
          tests: [
            'Prefijos y sufijos poco frecuentes, a menudo varios a la vez (in-compre-hens-ible, un-pre-cedent-ed).',
            'Cambios internos de la raíz (deep → depth, prove → proof) y palabras compuestas (out-, over-, under-).',
          ],
          strategy: [
            'Decide categoría gramatical, número y sentido (positivo o negativo).',
            'Piensa en toda la familia de palabras antes de escribir.',
            'Comprueba la ortografía con cuidado.',
          ],
          pitfalls: ['Dejar la palabra sin cambiar: la respuesta nunca es la raíz tal cual.', 'Olvidar el plural o el prefijo negativo.'],
        },
        exercises: c2Part3,
      },
      {
        slug: 'part-4',
        number: 4,
        name: 'Key word transformation',
        nameEs: 'Transformaciones con palabra clave',
        questions: 6,
        suggestedMinutes: 12,
        guide: {
          format: [
            '6 frases. Completa la segunda para que signifique lo mismo que la primera, usando la palabra clave sin cambiarla.',
            'Entre 3 y 8 palabras, incluida la palabra clave. Cada frase vale hasta 2 puntos (1 si está a medias).',
          ],
          tests: [
            'Expresiones idiomáticas y colocaciones (be at a loss, take exception to, come in for criticism).',
            'Estructuras: inversión, pasivas impersonales, cleft sentences, modales en pasado.',
          ],
          strategy: [
            'Identifica qué idea de la primera frase tiene que expresar la palabra clave.',
            'Piensa en la expresión fija que contiene esa palabra.',
            'Cuenta las palabras y comprueba que no falta ni sobra información.',
          ],
          pitfalls: ['Cambiar la forma de la palabra clave.', 'Cambiar el tiempo verbal o el matiz de la frase original.'],
        },
        exercises: c2Part4,
      },
    ],
  },
  {
    slug: 'reading',
    name: 'Reading',
    nameEs: 'Comprensión lectora',
    description: 'Partes 5–7 del Reading & Use of English de C2: texto largo, párrafos que faltan y emparejar.',
    icon: '📖',
    available: true,
    intro: [
      'Las Parts 5, 6 y 7, junto con la Part 1, forman la nota de Reading (44 puntos).',
      'Los textos son largos, a menudo literarios o de opinión, con ironía y significado implícito.',
    ],
    parts: [
      {
        slug: 'part-5',
        number: 5,
        name: 'Multiple choice',
        nameEs: 'Texto largo con preguntas',
        questions: 6,
        suggestedMinutes: 18,
        guide: {
          format: ['Un texto largo con 6 preguntas de 4 opciones. Cada acierto vale 2 puntos.'],
          tests: [
            'Detalle, opinión, actitud, tono, propósito e implicación.',
            'Entender el significado de una palabra o expresión por el contexto y las referencias (this, such, the latter).',
          ],
          strategy: [
            'Lee el texto entero antes de mirar las preguntas.',
            'Las preguntas siguen el orden del texto. Localiza el fragmento de cada una.',
            'Responde con tus palabras antes de leer las opciones y busca la que lo diga mejor.',
          ],
          pitfalls: [
            'Elegir una opción que es verdad pero no responde a la pregunta.',
            'No captar la ironía: en C2 el autor a menudo dice lo contrario de lo que piensa.',
          ],
        },
        exercises: c2Part5,
      },
      {
        slug: 'part-6',
        number: 6,
        name: 'Gapped text',
        nameEs: 'Párrafos que faltan',
        questions: 7,
        suggestedMinutes: 18,
        guide: {
          format: ['Un texto del que se han quitado 7 párrafos. Debajo hay 8 (A–H) y sobra uno. Cada acierto vale 2 puntos.'],
          tests: ['Comprender la estructura, la coherencia y el hilo de un texto largo.'],
          strategy: [
            'Lee el texto con los huecos para entender cómo avanza.',
            'Lee los párrafos y marca nombres, fechas, pronombres y conectores al principio y al final.',
            'Cada párrafo tiene que enlazar con lo de antes Y con lo de después.',
          ],
          pitfalls: ['Decidir solo por el tema.', 'No revisar el conjunto al final: un error suele arrastrar otro.'],
        },
        exercises: c2Part6,
      },
      {
        slug: 'part-7',
        number: 7,
        name: 'Multiple matching',
        nameEs: 'Emparejar',
        questions: 10,
        suggestedMinutes: 18,
        guide: {
          format: ['Un texto dividido en secciones o varios textos cortos, y 10 preguntas. Para cada una eliges la sección que la responde. Cada acierto vale 1 punto.'],
          tests: ['Encontrar información, opiniones y actitudes concretas expresadas con otras palabras.'],
          strategy: [
            'Lee las preguntas y subraya la idea clave de cada una.',
            'Lee una sección cada vez y anota qué preguntas responde.',
            'Una sección puede ser la respuesta de varias preguntas.',
          ],
          pitfalls: ['Buscar las mismas palabras de la pregunta en el texto: siempre están parafraseadas.'],
        },
        exercises: c2Part7,
      },
    ],
  },
  {
    slug: 'writing',
    name: 'Writing',
    nameEs: 'Expresión escrita',
    description: 'Essay de resumen y valoración, article, letter, report y review de nivel C2.',
    icon: '✍️',
    available: true,
    intro: [
      'El Writing de C2 Proficiency dura 1 h 30 min y tiene 2 partes con el mismo valor.',
      'Part 1 es obligatoria: lees dos textos breves y escribes un essay de 240–280 palabras que resume y valora sus ideas, con tu opinión.',
      'En la Part 2 eliges una tarea entre tres: article, letter, report o review, de 280–320 palabras.',
      'Se corrige con 4 criterios (Content, Communicative Achievement, Organisation y Language), de 0 a 5 cada uno: hasta 20 puntos por texto.',
    ],
    parts: [c2Essay, c2Article, c2Letter, c2Report, c2Review],
  },
  {
    slug: 'grammar',
    name: 'Grammar',
    nameEs: 'Gramática',
    description: 'Gramática de C2: inversión, cleft sentences, subjuntivo, elipsis, nominalización y matices de los tiempos.',
    icon: '📐',
    available: true,
    parts: [
      ...grouped('Tiempos y modales', [c2Tenses, c2Modals, c2Conditionals, c2Subjunctive]),
      ...grouped('Énfasis y orden', [c2Inversion, c2Cleft, c2Ellipsis, c2Participles]),
      ...grouped('Estilo y precisión', [c2Nominal, c2Verbpatterns, c2Articles, c2Linking]),
    ],
  },
  {
    slug: 'vocabulary',
    name: 'Vocabulary',
    nameEs: 'Vocabulario',
    description: 'Expresiones idiomáticas, colocaciones, phrasal verbs, registro y vocabulario académico de nivel C2.',
    icon: '📚',
    available: true,
    parts: [
      ...grouped('Palabras que van juntas', [c2Collocations, c2Idioms, c2Phrasal, c2Prepositions]),
      ...grouped('Matices y estilo', [c2Confusing, c2Register, c2Similes, c2WordFormation]),
      ...grouped('Vocabulario por temas', [c2Mind, c2Science, c2Politics, c2Arts]),
    ],
  },
  {
    slug: 'speaking',
    name: 'Speaking',
    nameEs: 'Expresión oral',
    description: 'Las 3 partes con temporizador, preguntas y grabación de tu voz.',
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
