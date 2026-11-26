import type { ReadingMcExercise } from '../../../types'
import { rq } from '../../helpers'

// B1 Reading Part 3: un texto largo y 5 preguntas de 4 opciones. Sin letras en las explicaciones (se barajan).
export const b1Part3: ReadingMcExercise[] = [
  {
    id: 'b1-rd3-01',
    kind: 'reading-mc',
    title: 'My year without a car',
    focus: 'Experiencia personal',
    text: `Last January, my car broke down for the third time in six months. The mechanic told me it would cost more to repair than the car was worth, so I made a decision that surprised my friends: I would try living without a car for a whole year.

I live in a small town, about fifteen kilometres from the city where I work. At first, I was worried about getting there every day. The bus takes almost an hour, compared with twenty-five minutes by car. But I soon discovered that I could use that time. I started reading on the bus, and by the end of the year I had finished more books than in the previous five years together.

Shopping was harder. I used to drive to a big supermarket once a week and fill the car. Now I had to carry everything home, so I started going to the small shops in my street two or three times a week. It took more time, but I got to know the people who worked there, and I began to feel much more part of the town.

There were difficult moments, of course. In November, my sister had a baby and I wanted to visit her in the hospital, which is in a village with only two buses a day. In the end, a friend drove me there, but I hated having to ask for help.

Now the year is over, and people keep asking if I'm going to buy another car. The honest answer is: probably not. I've saved a lot of money, I'm fitter because I walk and cycle more, and I don't miss sitting in traffic. I might hire a car now and then for longer trips, but for everyday life I've realised I simply don't need one.`,
    questions: [
      rq(
        'Why did the writer decide to stop driving?',
        'Repairing his car was not worth the money.',
        ['His friends advised him to try it.', 'He wanted to help the environment.', 'He could no longer afford to buy petrol.'],
        'El mecánico le dijo que arreglarlo costaba más de lo que valía el coche ("it would cost more to repair than the car was worth"). Sus amigos se sorprendieron, no se lo aconsejaron, y no habla del medio ambiente ni de la gasolina.',
      ),
      rq(
        'What does the writer say about travelling to work by bus?',
        'He found a good way to spend the journey.',
        ['It was quicker than he had expected.', 'He sometimes arrived late at work.', 'It was more comfortable than driving.'],
        'El autobús tarda casi una hora, pero aprovechó el tiempo para leer ("I could use that time"). No dice que fuera más rápido, que llegara tarde ni que fuera más cómodo.',
      ),
      rq(
        'How did shopping in small shops change the writer\'s life?',
        'He started to feel closer to his local community.',
        ['He spent less money on food than before.', 'He was able to buy everything in one trip.', 'He found better quality products.'],
        'Conoció a los dependientes y empezó a sentirse "much more part of the town". Ahora va dos o tres veces por semana, no en un solo viaje, y no habla de gastar menos en comida ni de calidad.',
      ),
      rq(
        'How did the writer feel about the visit to his sister?',
        'He didn\'t like depending on someone else.',
        ['He was sorry that he couldn\'t go.', 'He was pleased that the buses were so frequent.', 'He was angry with his friend for driving.'],
        '"I hated having to ask for help": no le gustó depender de otra persona. Sí fue (le llevó un amigo) y solo había dos autobuses al día.',
      ),
      rq(
        'What would be the best title for this article?',
        'Why I won\'t be buying another car',
        ['How to repair an old car', 'The best bus routes in my town', 'Why everyone should live in the city'],
        'El texto cuenta su año sin coche y termina diciendo que probablemente no comprará otro porque no lo necesita. Los demás títulos hablan de detalles que no son el tema principal o que el texto no dice.',
      ),
    ],
  },
  {
    id: 'b1-rd3-02',
    kind: 'reading-mc',
    title: 'The young baker',
    focus: 'Entrevista',
    text: `When Maya Okafor was twelve, she baked a chocolate cake for her grandmother's birthday. "It was a disaster," she laughs. "It was flat and burnt on top, but my grandmother ate two pieces and said it was the best cake she'd ever had." Six years later, Maya has her own small business, selling cakes to cafés in her home town.

It all started when Maya began posting photos of her cakes online. "I just wanted to show my friends what I was making," she explains. "I never expected strangers to be interested." But a local café owner saw the pictures and asked if she could make a few cakes for his customers. They sold out in one morning.

Running a business while she was still at school wasn't easy. "I used to get up at five to bake before lessons," Maya says. "My parents were worried that my school work would suffer, so we agreed that if my marks went down, I would stop." In fact, her marks stayed the same, and she says baking helped her to organise her time better.

Not everything has gone well. Last year, Maya received a big order for a wedding, but her oven stopped working the night before. "I had to ask our neighbours if I could use their kitchens," she remembers. "I was running from house to house all night. The cake arrived on time, but I learned that I always need a plan B."

Maya has just finished school and has decided not to go to university, at least for now. "Everyone expected me to study business," she says, "but I'd rather learn by doing. Maybe in a few years I'll want to study, but right now I want to see how far I can take this."`,
    questions: [
      rq(
        'What does Maya say about the first cake she made?',
        'It didn\'t turn out well, but someone enjoyed it.',
        ['It was the best cake she has ever made.', 'Her grandmother helped her to make it.', 'She was too embarrassed to give it to anyone.'],
        'Dice que fue un desastre (plano y quemado), pero su abuela se comió dos trozos. Era la abuela quien decía que era el mejor pastel, no Maya, y no dice que la ayudara.',
      ),
      rq(
        'Why did Maya first put photos of her cakes online?',
        'She wanted her friends to see them.',
        ['She was hoping to find customers.', 'A café owner asked her to do it.', 'She wanted to become famous.'],
        '"I just wanted to show my friends what I was making." No esperaba que se interesaran desconocidos; el dueño del café vio las fotos después.',
      ),
      rq(
        'What did Maya and her parents agree?',
        'She would stop baking if her school results got worse.',
        ['She would only bake at weekends.', 'They would help her with her business.', 'She would get up early to do her homework.'],
        'Acordaron que si bajaban sus notas dejaría de hacer pasteles ("if my marks went down, I would stop"). Se levantaba a las cinco para hornear, no para hacer deberes.',
      ),
      rq(
        'What did Maya learn from the wedding order?',
        'It is important to be prepared for problems.',
        ['She should not accept such big orders.', 'She needs to buy a more expensive oven.', 'Her neighbours are very good bakers.'],
        '"I learned that I always need a plan B": hay que estar preparado por si algo sale mal. No dice que no deba aceptar pedidos grandes ni que necesite otro horno.',
      ),
      rq(
        'What does Maya say about university?',
        'She might decide to go later.',
        ['She is going to study business next year.', 'Her parents won\'t let her go.', 'She thinks it is a waste of time.'],
        '"Maybe in a few years I\'ll want to study": no descarta ir más adelante. Los demás esperaban que estudiara empresariales, pero ella ha decidido no ir por ahora; tampoco dice que sea una pérdida de tiempo.',
      ),
    ],
  },
  {
    id: 'b1-rd3-03',
    kind: 'reading-mc',
    title: 'Learning to swim at forty',
    focus: 'Experiencia personal',
    text: `I grew up in a city far from the sea, and nobody in my family could swim. At school, we had swimming lessons for a few weeks, but I was so frightened of the water that I always pretended to be ill. By the time I was an adult, I was too embarrassed to tell anyone I couldn't swim, so I just avoided pools and beaches.

Everything changed when my daughter, Lucía, started swimming lessons. She was six and absolutely loved it. One day she asked me to come into the pool and play with her, and I had to say no. The look of disappointment on her face made me decide that it was time to learn.

I found a class for adult beginners at my local sports centre. I nearly didn't go to the first lesson. I sat in the car park for ten minutes, thinking of reasons to go home. But when I finally walked in, I was surprised to see that the other seven people in the group were just as nervous as I was. Our teacher, Ben, was very patient. In the first lesson we didn't even swim; we just practised putting our faces in the water.

It took me three months to swim a whole length of the pool. I'm still not fast, and I don't think I'll ever enjoy swimming in deep water. But last summer, on holiday, I went into the sea with Lucía for the first time. She held my hand and said, "See, Mum? It's easy!"

If you're an adult who can't swim, my advice is simple: find a class with other beginners. Being with people who share your fears makes everything much easier.`,
    questions: [
      rq(
        'Why didn\'t the writer learn to swim as a child?',
        'She was too scared of the water.',
        ['There were no swimming lessons at her school.', 'She was often ill when she was young.', 'Her family didn\'t want her to learn.'],
        'Tenía tanto miedo del agua que fingía estar enferma ("pretended to be ill"). Sí había clases en el colegio y no estaba enferma de verdad.',
      ),
      rq(
        'What made the writer decide to have swimming lessons?',
        'She didn\'t want to disappoint her daughter again.',
        ['Her daughter\'s teacher suggested it.', 'She wanted to go on a beach holiday.', 'Her friends found out she couldn\'t swim.'],
        'La cara de decepción de su hija cuando le dijo que no se metía en la piscina la hizo decidirse. No se lo sugirió nadie y las vacaciones en la playa vinieron después.',
      ),
      rq(
        'How did the writer feel when she arrived at the first lesson?',
        'Less worried, because others felt the same.',
        ['Angry, because the class started late.', 'Disappointed, because they didn\'t swim.', 'Embarrassed, because the others were better.'],
        'Se sorprendió al ver que los demás estaban igual de nerviosos que ella, lo que la tranquilizó. No dice que estuviera enfadada ni que los demás nadaran mejor.',
      ),
      rq(
        'What does the writer say about her swimming now?',
        'There are still some things she doesn\'t like.',
        ['She is now a fast swimmer.', 'She loves swimming in deep water.', 'She can\'t swim a whole length yet.'],
        'Dice que no es rápida y que no cree que llegue a disfrutar nadando en aguas profundas. Ya nada un largo entero (le costó tres meses).',
      ),
      rq(
        'What is the writer\'s main advice?',
        'Learn together with other people who can\'t swim.',
        ['Start learning when you are young.', 'Ask your children to teach you.', 'Choose a teacher who is very patient.'],
        '"Find a class with other beginners": estar con gente que comparte tus miedos lo hace más fácil. El profesor paciente ayudó, pero no es el consejo principal.',
      ),
    ],
  },
  {
    id: 'b1-rd3-04',
    kind: 'reading-mc',
    title: 'A different kind of holiday',
    focus: 'Viajes',
    text: `Every summer, Tom Harris and his family used to go to the same hotel by the sea. "It was easy," Tom says. "We knew the place, the kids had fun in the pool, and we didn't have to plan anything." But three years ago, his son Jamie, who was then fourteen, said he was bored and didn't want to go again.

"At first I was a bit hurt," Tom admits. "But then I realised he was right. We were all spending the whole holiday on our phones by the pool." So the family decided to try something completely different: a walking holiday in the mountains, staying in a different small guesthouse every night.

The first two days were hard. Tom's daughter, Ella, got blisters on her feet, and it rained so much that they all wanted to go home. "We nearly gave up," Tom says. "But on the third day the sun came out, and we walked along a ridge with amazing views on both sides. Everyone was quiet for about an hour – not because we were tired, but because it was so beautiful."

The family have been on a walking holiday every year since then. Each person chooses one thing to do: Jamie usually wants to swim in a lake, while Ella likes to visit a town with a market. Tom's job is to plan the route. "It takes me weeks," he says, "but I enjoy it almost as much as the holiday itself."

Tom admits the holidays are not cheaper than the hotel. "Guesthouses can be expensive, and we eat in restaurants every evening. But what we get is time together, talking and laughing. That's worth a lot more than money."`,
    questions: [
      rq(
        'Why did the family go to the same hotel every year?',
        'It didn\'t need much organising.',
        ['It was the cheapest place they could find.', 'Jamie loved the swimming pool.', 'It was close to their home.'],
        '"We didn\'t have to plan anything": era cómodo porque no había que organizar nada. Los niños se divertían en la piscina, pero esa no es la razón principal, y no se habla del precio ni de la distancia.',
      ),
      rq(
        'How did Tom react when Jamie said he was bored?',
        'He was upset at first but then agreed with him.',
        ['He was angry and refused to change their plans.', 'He was surprised because Jamie loved the hotel.', 'He decided to let Jamie stay at home.'],
        '"At first I was a bit hurt… But then I realised he was right." Se sintió dolido y luego le dio la razón.',
      ),
      rq(
        'What happened on the third day of the first walking holiday?',
        'The good weather and the views changed how they felt.',
        ['Ella hurt her feet and couldn\'t walk.', 'The family decided to go home early.', 'They were too tired to speak to each other.'],
        'Salió el sol y las vistas eran tan bonitas que se quedaron en silencio. Explica que no era por cansancio. Las ampollas fueron en los dos primeros días.',
      ),
      rq(
        'What does Tom say about planning the route?',
        'He finds it very enjoyable.',
        ['He wishes someone else would do it.', 'His children help him with it.', 'It only takes him a few hours.'],
        '"I enjoy it almost as much as the holiday itself." Le lleva semanas, no horas, y es su tarea, no la de sus hijos.',
      ),
      rq(
        'What is Tom\'s opinion of walking holidays?',
        'They are worth the cost because the family spends real time together.',
        ['They are better because they cost less than hotels.', 'They are fun but too tiring for children.', 'They are only enjoyable when the weather is good.'],
        'Dice que no son más baratos, pero que lo que ganan, tiempo juntos, "is worth a lot more than money".',
      ),
    ],
  },
]
