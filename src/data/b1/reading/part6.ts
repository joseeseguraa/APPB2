import type { OpenClozeExercise } from '../../../types'

// B1 Reading Part 6: texto corto con 6 huecos, una palabra por hueco.
export const b1Part6: OpenClozeExercise[] = [
  {
    id: 'b1-rd6-01',
    kind: 'open-cloze',
    title: 'An email from Sara',
    focus: 'Gramática básica',
    text: `Hi Emma,

Thanks for your email. I'm sorry I didn't reply sooner, but I've been really busy {1} I started my new job.

The job is great. I work in an office in the city centre, so I go there {2} train every morning. My colleagues are very friendly and one of {3} has already invited me to her birthday party.

{4} you doing anything next weekend? I'd love you to come and visit. There's a new Italian restaurant near my flat and I've heard it's {5} best in town. We could go there on Saturday evening.

Let me know {6} you can come!

Love,
Sara`,
    gaps: [
      { answers: ['since'], explanation: 'Present perfect + "since" + el momento en que empezó: desde que empecé mi nuevo trabajo.' },
      { answers: ['by'], explanation: '"By train", "by bus", "by car": medio de transporte sin artículo.' },
      { answers: ['them'], explanation: '"One of them": uno de ellos. Después de "of" va el pronombre objeto.' },
      { answers: ['Are'], explanation: 'Pregunta en present continuous para planes: "Are you doing anything…?".' },
      { answers: ['the'], explanation: 'Los superlativos llevan "the": the best.' },
      { answers: ['if', 'whether'], explanation: '"Let me know if…": avísame si puedes venir. También vale "whether".' },
    ],
  },
  {
    id: 'b1-rd6-02',
    kind: 'open-cloze',
    title: 'The bicycle',
    focus: 'Preposiciones y artículos',
    text: `The bicycle is one {1} the most popular ways of getting around in the world. There are more than a billion bikes, and in some countries, {2} as the Netherlands, there are more bikes than people.

The first bicycles were made in the early nineteenth century. They didn't have pedals, so people had to push {3} feet against the ground to move. These early bikes were heavy and not very comfortable, but they were {4} lot faster than walking.

Today, cycling is becoming more popular again because it's cheap, healthy and good {5} the environment. Many cities have built special lanes so that cyclists can travel safely. If you haven't ridden a bike for a long time, why {6} try it again?`,
    gaps: [
      { answers: ['of'], explanation: '"One of the most…": uno de los más… Siempre lleva "of".' },
      { answers: ['such'], explanation: '"Such as": como, por ejemplo. Introduce un ejemplo de la lista.' },
      { answers: ['their'], explanation: 'Posesivo que se refiere a "people": empujaban con sus pies.' },
      { answers: ['a'], explanation: '"A lot faster": mucho más rápido. "A lot" refuerza el comparativo.' },
      { answers: ['for'], explanation: '"Good for": bueno para. "Good at" se usa con habilidades.' },
      { answers: ['not'], explanation: '"Why not + infinitivo?": ¿por qué no…? Sirve para sugerir.' },
    ],
  },
  {
    id: 'b1-rd6-03',
    kind: 'open-cloze',
    title: 'My grandmother',
    focus: 'Tiempos verbales y auxiliares',
    text: `My grandmother is eighty-five, but she is one of the most active people I know. She gets up at six every morning and goes for a walk, even {1} it's raining.

When she was young, she worked as a nurse. She {2} to tell me stories about the hospital when I was a child, and I loved listening to them.

Last year she decided to learn how to use a computer. At first she found it difficult, but now she sends me emails {3} week. She has also started a blog about her life, and more than a thousand people have read it {4} far.

Next month she is going to travel to Japan with her best friend. She has wanted to go there {5} many years. I hope I have as much energy as she {6} when I'm her age!`,
    gaps: [
      { answers: ['if', 'when'], explanation: '"Even if": aunque, incluso si. También vale "even when".' },
      { answers: ['used'], explanation: '"Used to + infinitivo": hábito del pasado que ya no ocurre.' },
      { answers: ['every', 'each'], explanation: '"Every week": cada semana. También vale "each".' },
      { answers: ['so'], explanation: '"So far": hasta ahora. Va con present perfect.' },
      { answers: ['for'], explanation: '"For" + periodo de tiempo (many years) con present perfect.' },
      { answers: ['has', 'does'], explanation: 'Se repite el verbo de la comparación: as much energy as she has. También vale "does".' },
    ],
  },
  {
    id: 'b1-rd6-04',
    kind: 'open-cloze',
    title: 'Notice: Summer sports club',
    focus: 'Conectores y pronombres',
    text: `SUMMER SPORTS CLUB

Are you aged between 8 and 14? Do you want to try new sports and make new friends? Then come and join our summer sports club!

The club runs from Monday {1} Friday, from 9 am to 3 pm, for four weeks in July. Every day there are different activities, {2} as football, tennis, swimming and climbing.

You don't need to be good at sport. Our instructors will help you, {3} you have never played before. All equipment is provided, {4} please bring a packed lunch and a water bottle.

Places are limited, so book early. You can book online or at the sports centre reception. If you have {5} questions, please call Jo on 0123 456789. We look forward to seeing {6} there!`,
    gaps: [
      { answers: ['to', 'till', 'until'], explanation: '"From Monday to Friday": de lunes a viernes. También valen "till" y "until".' },
      { answers: ['such'], explanation: '"Such as" introduce ejemplos de actividades.' },
      { answers: ['even'], explanation: '"Even if": incluso si nunca has jugado.' },
      { answers: ['but'], explanation: 'Contraste: el equipo está incluido, PERO trae comida y agua.' },
      { answers: ['any'], explanation: '"Any" en frases condicionales con "if": si tienes alguna pregunta.' },
      { answers: ['you'], explanation: '"Look forward to seeing you": tenemos ganas de veros. Objeto de "seeing".' },
    ],
  },
]
