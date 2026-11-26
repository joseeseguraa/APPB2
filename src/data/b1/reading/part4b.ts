import type { GappedTextExercise } from '../../../types'
import { gapped } from '../../helpers'

// B1 Reading Part 4 (2.ª tanda): 5 huecos y 8 frases; las 3 últimas sobran.
export const b1Part4B: GappedTextExercise[] = [
  {
    id: 'b1-rd4-05',
    kind: 'gapped-text',
    title: 'Running the marathon',
    focus: 'Deporte',
    text: `A year ago, Marco Silva could hardly run for the bus. Last month, he finished the city marathon in just under four and a half hours.

It all started when his doctor told him he needed to lose weight. {1} "I chose running because it was free and I could do it anywhere," Marco says.

His first run was a disaster. He managed to run for only two minutes before he had to stop. {2} But instead of giving up, he downloaded an app that helped him to build up slowly, running for one minute and walking for two.

After three months, he could run for half an hour without stopping. {3} A colleague suggested that they should run the marathon together, and Marco agreed, although he was a little worried.

Training for the marathon took up most of his free time. {4} His wife and children often came with him on their bikes, which made it more fun.

On the day of the race, Marco's colleague hurt his knee after ten kilometres. {5} "It was the hardest thing I've ever done," Marco says, "but crossing the finish line was the best feeling in the world."`,
    ...gapped(
      'b1-rd4-05',
      [
        'He decided it was time to do some exercise.',
        'He felt so embarrassed that he went straight home.',
        'That was when he started thinking about a bigger challenge.',
        'At weekends, he sometimes ran for more than three hours.',
        'Marco had to run the rest of the way on his own.',
        'He had always been the fastest runner in his class.',
        'His doctor told him to stop running immediately.',
        'Unfortunately, it rained on the day of the race.',
      ],
      [
        'El médico le dijo que tenía que adelgazar, así que decidió hacer ejercicio. Luego explica por qué eligió correr.',
        'Solo aguantó dos minutos y se fue a casa avergonzado; "But instead of giving up" muestra que, a pesar de eso, siguió.',
        'Ya podía correr media hora y entonces pensó en un reto mayor, que es el maratón que le propone su compañero.',
        'El entrenamiento le ocupaba casi todo su tiempo libre: los fines de semana corría más de tres horas. "Which made it more fun" habla de esas salidas.',
        'Su compañero se lesionó a los diez kilómetros, así que Marco corrió el resto solo. La frase siguiente habla de lo difícil que fue.',
      ],
      3,
    ),
  },
  {
    id: 'b1-rd4-06',
    kind: 'gapped-text',
    title: 'A home for old phones',
    focus: 'Tecnología y medio ambiente',
    text: `How many old mobile phones have you got at home? If you're like most people, the answer is probably two or three. {1}

A group of students at Westbridge College decided to do something about this. They put boxes in shops and cafés around the town and asked people to leave their old phones there. {2}

In the first month, they collected more than five hundred phones. {3} The students checked each one carefully and repaired the ones that still worked.

The repaired phones were then given to people who couldn't afford to buy one. {4} "A phone isn't a luxury any more," says student Amira Khan. "You need one to apply for jobs or to talk to your doctor."

Phones that couldn't be repaired were sent to a special recycling centre. {5} "We've stopped hundreds of phones from ending up in the rubbish," Amira says. "And we've learned a lot about electronics too!"`,
    ...gapped(
      'b1-rd4-06',
      [
        'Most of them are sitting in drawers, never used again.',
        'They didn\'t expect many people to take part.',
        'Some were very old, but others were almost new.',
        'Many of these were older people and families on low incomes.',
        'There, the valuable metals inside them can be used again.',
        'The students sold all the phones to a big company.',
        'Phones are much more expensive than they used to be.',
        'Nobody in the town wanted to give away their phones.',
      ],
      [
        'Tras preguntar cuántos móviles viejos tenemos, la frase dice qué pasa con ellos: están en cajones sin usar. "This" en el párrafo siguiente se refiere a ese problema.',
        'Pusieron cajas por la ciudad, aunque no esperaban mucha participación; por eso es llamativo que recogieran más de quinientos.',
        'Recogieron más de quinientos: algunos muy viejos y otros casi nuevos. Después explica que revisaron cada uno.',
        'Los móviles se regalaron a quien no podía comprarse uno; la frase dice quiénes eran (personas mayores y familias con pocos ingresos).',
        'Los que no se podían arreglar fueron a reciclaje; "There" es el centro de reciclaje, donde se reutilizan los metales.',
      ],
      3,
    ),
  },
  {
    id: 'b1-rd4-07',
    kind: 'gapped-text',
    title: 'Learning a language on holiday',
    focus: 'Idiomas',
    text: `Last summer, I spent two weeks in Portugal. Before I left, I decided that I wanted to learn some Portuguese. {1}

I started by learning a few useful phrases from a phrasebook, like "good morning", "thank you" and "how much is this?". {2} The woman in the bakery smiled and answered me in English!

I didn't give up, though. I kept trying to speak Portuguese wherever I went. {3} After a few days, people began to answer me in Portuguese, slowly and clearly, so that I could understand.

The best moment was in a small village restaurant. The owner didn't speak any English, so I had to order in Portuguese. {4} When the food arrived, it was exactly what I wanted.

Of course, two weeks isn't long enough to learn a language. {5} Now I'm taking an evening class, and I'm already planning my next trip.`,
    ...gapped(
      'b1-rd4-07',
      [
        'I didn\'t just want to use English everywhere.',
        'The first time I used them, I was very nervous.',
        'Most people seemed pleased that I was making an effort.',
        'It took a long time, and I used my hands a lot.',
        'But it was enough to make me want to learn more.',
        'Portuguese is very similar to Spanish.',
        'I spent most of my holiday on the beach.',
        'The owner of the restaurant was very rude to me.',
      ],
      [
        'Quería aprender algo de portugués porque no quería usar el inglés en todas partes. Las dos frases expresan la misma intención.',
        'Aprendió frases útiles; la primera vez que las usó ("them") estaba nervioso, y la panadera le contestó en inglés.',
        'Siguió hablando portugués y a la gente le gustaba su esfuerzo; por eso empezaron a contestarle en portugués despacio.',
        'Tuvo que pedir en portugués: le costó y usó mucho las manos, pero la comida fue justo lo que quería. La frase del dueño maleducado no encaja con el buen final.',
        'Dos semanas no bastan para aprender un idioma, "But" fue suficiente para querer aprender más: por eso ahora va a clases.',
      ],
      3,
    ),
  },
  {
    id: 'b1-rd4-08',
    kind: 'gapped-text',
    title: 'The night the lights went out',
    focus: 'Experiencia',
    text: `Last winter, there was a big storm in our town, and the electricity went off at about six o'clock in the evening. At first, my family didn't think it was a problem. {1}

But by eight o'clock, the house was getting cold and dark. My phone battery was nearly empty, and the internet wasn't working. {2} My younger brother was bored and kept complaining.

Then my dad found some old candles in a cupboard. {3} We all sat together in the living room, wrapped in blankets, and ate bread and cheese for dinner.

After dinner, my mum suggested playing a card game. I didn't want to at first, because I thought it would be boring. {4} We laughed so much that we forgot about the cold.

The electricity came back on at midnight. {5} Since then, we've had a "no screens" evening every Friday, and we always play cards.`,
    ...gapped(
      'b1-rd4-08',
      [
        'We thought it would come back on in a few minutes.',
        'There was nothing to do.',
        'He lit them and put them around the room.',
        'In the end, it was one of the best evenings we\'d had for ages.',
        'Strangely, we were all a bit disappointed.',
        'My brother fell asleep at eight o\'clock.',
        'We decided to go to a restaurant instead.',
        'The storm had damaged the roof of our house.',
      ],
      [
        'Al principio no les pareció un problema porque pensaban que la luz volvería en unos minutos. Luego "But by eight o\'clock" muestra que no fue así.',
        'Sin batería ni internet, no había nada que hacer; por eso su hermano se aburría.',
        'El padre encontró velas y las encendió ("them" son las velas); después se sentaron juntos con la luz de las velas.',
        'No quería jugar porque pensaba que sería aburrido, pero al final fue una de las mejores noches; luego dice que se rieron mucho.',
        'Volvió la luz y, curiosamente, les dio pena; por eso ahora hacen una noche sin pantallas cada viernes.',
      ],
      3,
    ),
  },
]
