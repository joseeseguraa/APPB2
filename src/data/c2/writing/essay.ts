import type { PartInfo, WritingTask } from '../../../types'

const task = (id: string, title: string, focus: string, text1: string, text2: string, plan: string[]): WritingTask => ({
  id,
  kind: 'writing',
  title,
  focus,
  prompt: `Read the two texts below.
Write an essay summarising and evaluating the key points from both texts. Use your own words throughout as far as possible, and include your own ideas in your answer.
Write your answer in 240–280 words.

Text 1
${text1}

Text 2
${text2}`,
  plan,
})

export const c2Essay: PartInfo = {
  slug: 'essay',
  name: 'Essay',
  nameEs: 'Essay de resumen y valoración, Part 1 (obligatorio)',
  summary: 'Part 1, obligatorio, 240–280 palabras',
  suggestedMinutes: 45,
  words: [240, 280],
  theory: [
    {
      title: 'Qué es',
      points: [
        'Es la Part 1 del Writing de C2 y es OBLIGATORIA.',
        'Te dan dos textos breves (unas 100 palabras cada uno) sobre el mismo tema, a menudo con puntos de vista distintos.',
        'Tienes que hacer tres cosas: resumir las ideas clave de los dos textos, valorarlas (¿son convincentes?, ¿qué les falta?) y añadir tus propias ideas.',
        'Entre 240 y 280 palabras. Todo con tus palabras: copiar frases de los textos se penaliza.',
      ],
    },
    {
      title: 'Estructura',
      points: [
        'Introducción: presenta el tema y lo que plantean los dos textos en una o dos frases.',
        'Párrafo 2: las ideas clave del texto 1, parafraseadas, y tu valoración.',
        'Párrafo 3: las ideas clave del texto 2, relacionadas con el texto 1 (coincide, matiza, contradice), y tu valoración.',
        'Conclusión: tu postura razonada, que puede apoyar a uno de los textos o proponer una vía intermedia.',
        'Variante: también vale organizar por ideas (idea A en los dos textos, idea B en los dos textos), siempre que queden claras las cuatro ideas clave.',
      ],
    },
    {
      title: 'Parafrasear',
      points: [
        'Cambia la estructura, no solo las palabras: "Many people believe tourism damages local culture" → "The erosion of local traditions is often blamed on mass tourism".',
        'Nominaliza: "because prices are rising" → "in view of rising costs".',
        'Usa verbos de referencia variados: argue, contend, maintain, acknowledge, concede, dismiss, point out, warn, question.',
      ],
      examples: [
        { en: 'The first text contends that…, a view which, while persuasive, overlooks…' },
        { en: 'The writer of the second text takes a more sceptical line, questioning whether…' },
      ],
    },
    {
      title: 'Frases útiles',
      points: [
        'Presentar: Both texts address the question of… · The two writers take markedly different views on…',
        'Valorar: This argument carries considerable weight… · This claim is somewhat overstated… · What the writer fails to consider is…',
        'Relacionar: The second text echoes this concern… · By contrast, … · This is not to say that…',
        'Concluir: On balance, I am inclined to agree with… · The truth, I suspect, lies somewhere in between.',
      ],
    },
    {
      title: 'Errores típicos',
      points: [
        'Resumir sin valorar, o dar tu opinión sin resumir los textos.',
        'Olvidar una de las ideas clave (suele haber dos por texto).',
        'Copiar frases enteras de los textos.',
        'Tratar los textos por separado sin relacionarlos entre sí.',
      ],
    },
  ],
  model: {
    prompt: `Read the two texts below.
Write an essay summarising and evaluating the key points from both texts. Use your own words throughout as far as possible, and include your own ideas in your answer.

Text 1: The value of failure
Schools today seem determined to protect children from failure at all costs. Competitive sports days have been replaced by events where everyone wins, and teachers are encouraged to praise effort rather than point out mistakes. Yet failure is one of life's great teachers. Children who never experience disappointment grow into adults who are poorly equipped to deal with setbacks. A certain amount of struggle is not harmful; it builds the resilience young people will need.

Text 2: Learning without fear
Fear of failure is one of the greatest obstacles to learning. Pupils who are anxious about getting things wrong are less willing to take risks, ask questions or attempt difficult tasks. Rather than toughening them up, constant testing and public ranking can leave children feeling inadequate and disengaged. The aim should be to create classrooms in which mistakes are treated as a normal part of learning, not as a source of shame.`,
    text: `How schools should respond to failure is a question that divides educators. While both texts agree that failure plays a part in learning, they draw strikingly different conclusions about how far children should be exposed to it.

The first writer contends that schools have become excessively protective, eliminating competition and avoiding criticism. In doing so, the writer argues, they deprive children of the experience of disappointment, leaving them ill-prepared for the inevitable setbacks of adult life. This argument has considerable force; resilience is surely built through overcoming difficulties rather than avoiding them. However, the writer's examples, such as non-competitive sports days, seem somewhat selective, and the text rather overstates the extent to which schools shield pupils from failure.

The second text takes a different line, maintaining that it is anxiety about failure, rather than failure itself, that damages learning. Pupils who fear mistakes, the writer suggests, become reluctant to take risks, and an emphasis on testing and ranking may demoralise rather than strengthen them. This seems to me a valuable distinction, and one the first writer overlooks. Yet the proposed solution, classrooms in which errors carry no stigma, is perhaps easier to describe than to achieve.

On balance, I believe the two positions are less opposed than they first appear. Children undoubtedly need to experience failure, but the way in which it is framed is crucial. A setback that is treated as an opportunity to learn builds resilience; one that brings public humiliation is more likely to breed fear. The challenge for schools is not to eliminate failure but to make it safe.`,
    comments: [
      'La introducción presenta el tema y la relación entre los dos textos sin copiar sus frases.',
      'Recoge las dos ideas clave de cada texto con sus propias palabras (sobreprotección / falta de resiliencia; miedo al error / efecto del ranking).',
      'Valora cada texto: reconoce lo convincente ("considerable force", "a valuable distinction") y señala debilidades ("selective", "easier to describe than to achieve").',
      'Relaciona los textos ("one the first writer overlooks") y concluye con una postura propia que los reconcilia.',
      'Vocabulario y estructuras de C2: contends, ill-prepared, takes a different line, breed fear, framed.',
    ],
  },
  checklist: [
    'He resumido las DOS ideas clave de cada texto.',
    'He valorado cada texto, no solo lo he resumido.',
    'He relacionado los dos textos entre sí.',
    'He incluido mis propias ideas y una conclusión clara.',
    'He usado mis propias palabras, sin copiar frases de los textos.',
    'He escrito entre 240 y 280 palabras, con un registro formal.',
  ],
  exercises: [
    task(
      'c2-wr-es-1',
      'Tourism and local communities',
      'Turismo',
      `Mass tourism brings enormous economic benefits to communities that might otherwise struggle to survive. Hotels, restaurants and shops create jobs for local people, and the income from visitors pays for infrastructure that residents also enjoy. While it is true that popular destinations can become crowded, the solution is better management, not fewer tourists. Closing the door on visitors would hurt the very people it claims to protect.`,
      `In many historic cities, residents are being priced out of their own neighbourhoods. Flats are converted into holiday rentals, local shops are replaced by souvenir stalls, and the character that attracted visitors in the first place gradually disappears. The economic benefits of tourism are real, but they are unevenly shared, flowing largely to international companies rather than the people who live there.`,
      [
        'Introducción: el turismo de masas como fuente de riqueza y de problemas.',
        'Texto 1: beneficios económicos y empleo; la solución es gestionar mejor. Valora: ¿se puede gestionar sin limitar?',
        'Texto 2: expulsión de residentes y pérdida de carácter; beneficios mal repartidos. Valora.',
        'Conclusión: tu postura, por ejemplo, tasas turísticas o límites a los alquileres vacacionales.',
      ],
    ),
    task(
      'c2-wr-es-2',
      'Technology in the classroom',
      'Educación',
      `Digital technology has the potential to transform education. Interactive software allows pupils to learn at their own pace, receiving instant feedback that no teacher with thirty students could provide. Online resources give children in remote areas access to the same materials as those in the best-funded schools. Rather than resisting this change, schools should embrace it and train teachers to make the most of it.`,
      `The evidence that screens improve learning is surprisingly thin. Several large studies have found that pupils who use computers heavily in class perform no better, and sometimes worse, than those who do not. Reading on a screen appears to encourage skimming rather than deep understanding. Above all, education is a human relationship, and no device can replace the inspiration of a good teacher.`,
      [
        'Introducción: el debate sobre la tecnología en las aulas.',
        'Texto 1: aprendizaje al propio ritmo, feedback inmediato, igualdad de acceso. Valora.',
        'Texto 2: pocas pruebas de mejora, lectura superficial, importancia del profesor. Valora.',
        'Conclusión: una postura matizada sobre cuándo ayuda la tecnología.',
      ],
    ),
    task(
      'c2-wr-es-3',
      'The four-day working week',
      'Trabajo',
      `Trials of a four-day working week have produced remarkable results. Employees report lower stress and better health, while many companies have seen productivity remain stable or even rise. A shorter week also gives people more time for their families and communities. Given these benefits, governments should encourage employers to adopt the model as widely as possible.`,
      `The enthusiasm for a four-day week ignores the realities of many jobs. It may work in offices where tasks can be compressed, but hospitals, schools and shops cannot simply close for an extra day. Introducing it in some sectors but not others risks creating a two-tier workforce. Moreover, the early trials involved volunteer companies, which were hardly a representative sample.`,
      [
        'Introducción: la semana de cuatro días como propuesta de moda.',
        'Texto 1: menos estrés, productividad estable, más tiempo libre; los gobiernos deberían impulsarla.',
        'Texto 2: no sirve para todos los sectores, riesgo de desigualdad, pruebas poco representativas.',
        'Conclusión: tu postura (por ejemplo, flexibilidad según el sector).',
      ],
    ),
    task(
      'c2-wr-es-4',
      'Museums and their collections',
      'Cultura',
      `Many objects in Western museums were taken from other countries during periods of colonial rule, often by force or under unfair conditions. Returning them is a matter of basic justice. These artefacts are part of the cultural heritage of the communities they came from, and those communities have a right to see and care for them in their own countries.`,
      `Great museums such as the Louvre or the British Museum allow millions of people from around the world to see the achievements of many civilisations side by side. Breaking up these collections would deprive visitors of that unique perspective. Rather than returning objects permanently, museums should develop long-term loans and partnerships with the countries of origin.`,
      [
        'Introducción: el debate sobre la devolución de obras.',
        'Texto 1: justicia, patrimonio cultural, derecho de las comunidades. Valora.',
        'Texto 2: valor de ver civilizaciones juntas; préstamos en lugar de devoluciones. Valora.',
        'Conclusión: tu postura, quizá distinguiendo según cómo se obtuvo cada objeto.',
      ],
    ),
    task(
      'c2-wr-es-5',
      'Social media and democracy',
      'Sociedad',
      `Social media has given a voice to people who were once excluded from public debate. Activists can organise protests in hours, citizens can expose wrongdoing by sharing videos, and politicians can be held to account directly by the people they represent. For all its faults, it has made public life more open and more democratic than ever before.`,
      `The algorithms that drive social media reward content that provokes outrage, because outrage keeps users scrolling. The result is a public sphere dominated by extreme views, where misinformation spreads faster than corrections and people increasingly encounter only opinions that confirm their own. Far from strengthening democracy, these platforms may be quietly undermining it.`,
      [
        'Introducción: las redes sociales y la vida democrática.',
        'Texto 1: dan voz a todos, facilitan la movilización y el control del poder. Valora.',
        'Texto 2: los algoritmos premian la indignación, desinformación y burbujas. Valora.',
        'Conclusión: tu postura (por ejemplo, regular los algoritmos sin limitar la libertad).',
      ],
    ),
    task(
      'c2-wr-es-6',
      'Living longer',
      'Salud y sociedad',
      `Advances in medicine mean that many people can now expect to live well into their nineties. This should be celebrated. Older people contribute enormously to society, as volunteers, carers and sources of experience, and longer lives give everyone more time to pursue their goals. The challenge is to ensure that these extra years are healthy ones.`,
      `An ageing population places enormous strain on public finances. Pensions and health care for older people are funded largely by the taxes of a shrinking working-age population, and this cannot continue indefinitely. Unless retirement ages rise significantly, younger generations will face higher taxes and poorer public services to pay for benefits they may never receive themselves.`,
      [
        'Introducción: vivir más años como logro y como reto.',
        'Texto 1: aportación de los mayores, más tiempo para metas; que sean años sanos. Valora.',
        'Texto 2: presión sobre pensiones y sanidad, carga para los jóvenes. Valora.',
        'Conclusión: tu postura (jubilación flexible, prevención sanitaria…).',
      ],
    ),
  ],
}
