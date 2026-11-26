import type { McClozeExercise } from '../../../types'
import { mc } from '../../helpers'

// B1 Reading Part 5 (2.ª tanda).
export const b1Part5B: McClozeExercise[] = [
  {
    id: 'b1-rd5-05',
    kind: 'mc-cloze',
    title: 'The chocolate museum',
    focus: 'Vocabulario general',
    text: `If you love chocolate, the Chocolate Museum in Cologne, Germany, is the {1} place for you. It tells the story of chocolate, from the cocoa trees of South America to the sweets we buy today.

Visitors can {2} how chocolate is made in a small factory inside the museum. There is also a three-metre-high chocolate fountain, and everyone is {3} to try a piece of wafer dipped in warm chocolate.

The museum is very popular, so it's a good idea to {4} your tickets online. It can get very {5} at weekends and in the school holidays. Don't forget to visit the shop at the end, but be careful: it's easy to {6} more money than you planned!`,
    gaps: [
      mc('b1-5-05-1', 'perfect', ['complete', 'whole', 'total'], '"The perfect place for you": el sitio ideal. "Complete", "whole" y "total" significan "entero" o "completo".'),
      mc('b1-5-05-2', 'watch', ['look', 'see at', 'notice'], '"Watch how…": observar algo que pasa o se mueve. "Look" necesitaría "at", y "see at" no existe.'),
      mc('b1-5-05-3', 'invited', ['offered', 'suggested', 'told off'], '"Be invited to + infinitivo": te invitan a probar. "Suggest" no va con "to + infinitivo" en pasiva y "tell off" es regañar.'),
      mc('b1-5-05-4', 'book', ['order', 'keep', 'save'], '"Book tickets": reservar entradas. "Keep" y "save" significan guardar.'),
      mc('b1-5-05-5', 'crowded', ['full up', 'busy with', 'filled'], '"Crowded": lleno de gente. "Full up" se usa con comida (estar lleno) o con plazas, y "busy with" necesita un complemento.'),
      mc('b1-5-05-6', 'spend', ['pay', 'cost', 'waste'], '"Spend money": gastar dinero. "Pay" va con "for" y "cost" tiene como sujeto la cosa, no la persona.'),
    ],
  },
  {
    id: 'b1-rd5-06',
    kind: 'mc-cloze',
    title: 'Moving to a new country',
    focus: 'Palabras que se confunden',
    text: `When Ali was twelve, his family moved from Egypt to Canada. At first, he found it very difficult to {1} used to the cold weather. "I'd never seen snow before," he says.

School was hard too. Ali could speak a little English, but he couldn't {2} everything his teachers said. "I felt very lonely for the first few months," he remembers. "I really {3} my friends back home."

Things got better when he {4} the school football team. "Football is the same everywhere," he says. "I didn't need to speak perfect English to {5} part."

Now Ali is at university and speaks English {6}. He still visits Egypt every summer, but Canada feels like home too.`,
    gaps: [
      mc('b1-5-06-1', 'get', ['be', 'make', 'have'], '"Get used to": acostumbrarse (proceso). "Be used to" es estar acostumbrado, pero después de "find it difficult to" se necesita el cambio: get.'),
      mc('b1-5-06-2', 'understand', ['realise', 'hear about', 'know'], '"Understand what someone says": entender. "Realise" es darse cuenta y "know" es saber o conocer.'),
      mc('b1-5-06-3', 'missed', ['lost', 'forgot', 'left'], '"Miss someone": echar de menos. "Lose" es perder y "leave" es dejar o irse.'),
      mc('b1-5-06-4', 'joined', ['entered', 'became', 'went'], '"Join a team": entrar en un equipo, hacerse miembro. "Enter" se usa con lugares o concursos.'),
      mc('b1-5-06-5', 'take', ['make', 'do', 'have'], '"Take part": participar. Es una expresión fija.'),
      mc('b1-5-06-6', 'fluently', ['fluent', 'fluency', 'flowing'], 'Después del verbo "speak" se necesita un adverbio: fluently (con fluidez). "Fluent" es adjetivo: a fluent speaker.'),
    ],
  },
  {
    id: 'b1-rd5-07',
    kind: 'mc-cloze',
    title: 'A healthy breakfast',
    focus: 'Colocaciones',
    text: `Many people {1} breakfast because they don't have time in the morning. But doctors say it is the most important meal of the day.

A good breakfast gives you {2} for the morning and helps you to concentrate at school or work. People who eat breakfast are also less {3} to eat unhealthy snacks later in the day.

Breakfast doesn't have to {4} a long time to prepare. A bowl of cereal with milk, some fruit or a piece of toast with egg are all good {5}.

If you really aren't hungry when you get up, try {6} something small with you, such as a banana, and eat it later.`,
    gaps: [
      mc('b1-5-07-1', 'skip', ['miss out', 'jump', 'leave out'], '"Skip breakfast": saltarse el desayuno. "Miss out" necesita "on" y "leave out" es omitir algo de una lista.'),
      mc('b1-5-07-2', 'energy', ['power', 'strength', 'force'], '"Give you energy": dar energía. "Power" se usa con máquinas y "strength" es fuerza física.'),
      mc('b1-5-07-3', 'likely', ['possible', 'probable', 'sure'], '"Be likely to + infinitivo": ser probable que. "Possible" y "probable" no van con persona + "to".'),
      mc('b1-5-07-4', 'take', ['spend', 'last', 'need'], '"Take a long time to + infinitivo": llevar mucho tiempo. "Spend" tendría a una persona como sujeto.'),
      mc('b1-5-07-5', 'choices', ['elections', 'decisions', 'selections'], '"Good choices": buenas opciones. "Elections" son elecciones políticas: es un false friend típico.'),
      mc('b1-5-07-6', 'taking', ['holding', 'carrying on', 'getting'], '"Take something with you": llevarte algo. "Hold" es sujetar con la mano y "carry on" es continuar.'),
    ],
  },
  {
    id: 'b1-rd5-08',
    kind: 'mc-cloze',
    title: 'The town festival',
    focus: 'Vocabulario general',
    text: `Every year in June, our town {1} a festival to celebrate the start of summer. It lasts for three days and thousands of people come from the surrounding {2}.

On the first day there is a parade through the town centre. People {3} up in colourful costumes and dance to traditional music. In the evening there is a concert in the main square, which is free for everyone to {4}.

The last day of the festival is my favourite. There's a big market where local people sell food and things they have made. The festival {5} with fireworks over the river at midnight. It's an amazing sight and I would {6} it to anyone.`,
    gaps: [
      mc('b1-5-08-1', 'holds', ['makes', 'does', 'takes'], '"Hold a festival": celebrar u organizar un festival. Con "make", "do" o "take" no se forma esta combinación.'),
      mc('b1-5-08-2', 'area', ['zone', 'side', 'space'], '"The surrounding area": los alrededores, la zona. "Zone" se usa para zonas con una función concreta (a parking zone).'),
      mc('b1-5-08-3', 'dress', ['wear', 'put', 'make'], '"Dress up": disfrazarse. "Wear" no lleva "up" ni "in".'),
      mc('b1-5-08-4', 'attend', ['assist', 'go', 'visit'], '"Attend a concert": asistir. "Assist" significa ayudar: es un false friend. "Go" necesitaría "to".'),
      mc('b1-5-08-5', 'ends', ['stops', 'closes', 'completes'], '"End with": terminar con. "Complete" necesita objeto y "stop with" no se usa así.'),
      mc('b1-5-08-6', 'recommend', ['advise', 'inform', 'tell'], '"Recommend something to someone": recomendar algo a alguien. "Advise" y "tell" necesitan a la persona como objeto (advise someone to…) e "inform" es informar.'),
    ],
  },
]
