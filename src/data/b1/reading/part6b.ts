import type { OpenClozeExercise } from '../../../types'

// B1 Reading Part 6 (2.ª tanda).
export const b1Part6B: OpenClozeExercise[] = [
  {
    id: 'b1-rd6-05',
    kind: 'open-cloze',
    title: 'Life in Antarctica',
    focus: 'Comparativos y cantidades',
    text: `Antarctica is the coldest place on Earth. In winter, the temperature can fall to minus 80 degrees, and the sun doesn't rise {1} several months.

Nobody lives there permanently, but about 4,000 scientists work there in summer. In winter, there are far {2} people – only about 1,000. They live in research stations, {3} are like small villages with bedrooms, a kitchen and even a gym.

Life there isn't easy. There are no shops, so all the food has to be brought in by ship or by plane. Fresh fruit and vegetables are especially hard to get, and the scientists have to eat a {4} of tinned food.

{5} the difficulties, many scientists say that working in Antarctica is the best experience of their lives. "It's so beautiful and peaceful," says one. "There's nowhere else like it {6} the world."`,
    gaps: [
      { answers: ['for'], explanation: '"For several months": durante varios meses. "For" + periodo de tiempo.' },
      { answers: ['fewer', 'less'], explanation: '"Far fewer people": muchas menos personas. Con sustantivos contables se usa "fewer" (en inglés informal también se oye "less").' },
      { answers: ['which'], explanation: 'Relativo para cosas con coma: las estaciones, que son como pueblos pequeños. Con coma no se puede usar "that".' },
      { answers: ['lot'], explanation: '"A lot of": mucho, mucha. Falta "lot".' },
      { answers: ['Despite'], explanation: '"Despite + sustantivo": a pesar de las dificultades. "Although" necesitaría un verbo.' },
      { answers: ['in'], explanation: '"In the world": en el mundo.' },
    ],
  },
  {
    id: 'b1-rd6-06',
    kind: 'open-cloze',
    title: 'How I met my best friend',
    focus: 'Tiempos verbales',
    text: `I met my best friend, Kate, on the first day of secondary school. I was very nervous because I didn't know {1} in my class.

When the teacher asked us to sit down, I chose a seat at the back. A moment later, a girl with a big smile sat down next to me and said, "Hi, I'm Kate. Can I borrow a pen? I've forgotten {2}!" I gave her one, and we started talking.

We soon discovered that we had lots in common. We both loved drawing, we {3} both afraid of dogs and we both hated maths!

That was fifteen years {4}. Kate now lives in Australia, so we don't see each other very often. But we talk on the phone every Sunday, and she is still the first person I call when something good or bad happens {5} me. I'm so glad she forgot her pen {6} day.`,
    gaps: [
      { answers: ['anyone', 'anybody'], explanation: '"Not… anyone": no conocía a nadie. En frases negativas se usa "anyone" o "anybody".' },
      { answers: ['mine'], explanation: 'Pronombre posesivo: "I\'ve forgotten mine" (el mío, mi boli).' },
      { answers: ['were'], explanation: '"Be afraid of": pasado de "be" con "we" es "were".' },
      { answers: ['ago'], explanation: '"Fifteen years ago": hace quince años.' },
      { answers: ['to'], explanation: '"Happen to someone": pasarle algo a alguien.' },
      { answers: ['that'], explanation: '"That day": aquel día. Demostrativo para un momento del pasado.' },
    ],
  },
  {
    id: 'b1-rd6-07',
    kind: 'open-cloze',
    title: 'Review: The Blue Door café',
    focus: 'Gramática mixta',
    text: `The Blue Door is a small café in the old part of town. It opened {1} year and it has quickly become one of my favourite places.

The café is decorated with old furniture and lots of plants, which {2} it feel very relaxing. The staff are friendly and the coffee is excellent. They also make delicious cakes, {3} are all baked in the café every morning.

The only problem is that the café is quite small, so it can be difficult {4} find a table at lunchtime. If you want to go at the weekend, I'd suggest arriving early.

Prices are reasonable, {5} you don't need to spend much to have a nice lunch. I'd definitely recommend The Blue Door to anyone {6} likes good coffee and a quiet atmosphere.`,
    gaps: [
      { answers: ['last'], explanation: '"Last year": el año pasado. Va con pasado simple (opened).' },
      { answers: ['makes'], explanation: '"Make + objeto + adjetivo": hace que se sienta relajante. Tercera persona: makes.' },
      { answers: ['which'], explanation: 'Relativo con coma para cosas: los pasteles, que se hacen cada mañana.' },
      { answers: ['to'], explanation: '"It is difficult to + infinitivo".' },
      { answers: ['so'], explanation: 'Consecuencia: los precios son razonables, ASÍ QUE no hace falta gastar mucho.' },
      { answers: ['who', 'that'], explanation: 'Relativo para personas: a cualquiera a quien le guste. También vale "that".' },
    ],
  },
  {
    id: 'b1-rd6-08',
    kind: 'open-cloze',
    title: 'Learning to drive',
    focus: 'Modales y conectores',
    text: `When I was seventeen, I started having driving lessons. My instructor, Mr Hall, was very patient, {1} I was a terrible driver at first. I couldn't remember which pedal was which, and I {2} to stop the car suddenly every time I saw another car coming.

After twenty lessons, Mr Hall said I was ready to take my test. I was so nervous on the day of the test that I couldn't eat {3}. I made a small mistake at a roundabout, but the examiner said it wasn't serious {4} to fail me.

When she told me I had passed, I was so happy that I nearly hugged her! Now I drive to work every day. I still remember Mr Hall's advice: "You {5} always drive as if everyone else on the road is going to make a mistake." It's the best advice I've {6} been given.`,
    gaps: [
      { answers: ['although', 'though', 'but'], explanation: 'Contraste: era muy paciente, aunque yo conducía fatal. Valen "although", "though" y "but".' },
      { answers: ['used', 'had', 'tended', 'wanted'], explanation: '"Used to + infinitivo" para un hábito del pasado. También tienen sentido "had to" o "wanted to".' },
      { answers: ['anything'], explanation: '"Couldn\'t eat anything": no podía comer nada. En negativa, "anything".' },
      { answers: ['enough'], explanation: '"Adjetivo + enough + to": lo bastante grave como para suspenderme.' },
      { answers: ['should', 'must'], explanation: 'Consejo u obligación: should (deberías) o must (debes).' },
      { answers: ['ever'], explanation: '"The best… I\'ve ever…": el mejor que me han dado nunca. Superlativo + present perfect + "ever".' },
    ],
  },
]
