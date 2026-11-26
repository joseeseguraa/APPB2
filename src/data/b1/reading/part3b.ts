import type { ReadingMcExercise } from '../../../types'
import { rq } from '../../helpers'

// B1 Reading Part 3 (2.ª tanda).
export const b1Part3B: ReadingMcExercise[] = [
  {
    id: 'b1-rd3-05',
    kind: 'reading-mc',
    title: 'The phone-free school',
    focus: 'Educación',
    text: `Two years ago, Greenfield Secondary School made a decision that many students hated: mobile phones would not be allowed at school at all. Students now have to leave their phones in a locker when they arrive and collect them at the end of the day.

Head teacher Sarah Bell explains why. "Teachers were spending too much time asking students to put their phones away," she says. "And at break time, the playground was silent. Everyone was looking at a screen instead of talking to each other." She also noticed that more students were coming to her with problems caused by messages they had received online during the day.

At first, there were lots of complaints, especially from parents. "Some parents were worried that they couldn't contact their children in an emergency," Ms Bell says. "So we made sure that the school office phone was always answered, and parents could leave a message there." After a few weeks, most of the complaints stopped.

Fifteen-year-old Daniel admits that he was against the idea. "I thought it was unfair. We're old enough to decide for ourselves," he says. "But now I actually prefer it. At lunch we play football or just chat, and I'm not checking my phone every two minutes. I think I concentrate better in class too."

Not everyone agrees. Some students say they need their phones for school work, for example to look things up. Ms Bell understands this. "We're not against technology," she says. "Students use laptops in lessons when they need to. We just want them to have a break from their phones for a few hours a day."`,
    questions: [
      rq(
        'What was one reason for the school\'s decision?',
        'Students weren\'t talking to each other at break time.',
        ['Students were stealing each other\'s phones.', 'Phones were too expensive for some families.', 'Teachers wanted to use their own phones in class.'],
        'La directora explica que en el recreo nadie hablaba: todos miraban la pantalla. También menciona el tiempo perdido en clase y los mensajes. No se habla de robos ni del precio.',
      ),
      rq(
        'How did the school deal with parents\' worries?',
        'It made sure parents could always reach the school.',
        ['It allowed students to keep phones in their bags.', 'It gave parents the teachers\' phone numbers.', 'It let students call home at lunchtime.'],
        'Se aseguraron de que el teléfono de la oficina siempre se contestara y los padres pudieran dejar mensajes allí.',
      ),
      rq(
        'How has Daniel\'s opinion changed?',
        'He now thinks the rule is a good idea.',
        ['He still thinks the rule is unfair.', 'He has always agreed with the rule.', 'He thinks students should decide for themselves.'],
        'Al principio estaba en contra, pero "now I actually prefer it". Lo de decidir por sí mismos era lo que pensaba antes.',
      ),
      rq(
        'What does Ms Bell say about technology?',
        'Students can still use computers in lessons.',
        ['She thinks students use it too much at home.', 'She would like to stop using laptops too.', 'She believes phones are useful for school work.'],
        '"Students use laptops in lessons when they need to." No está en contra de la tecnología; solo quiere un descanso del móvil.',
      ),
      rq(
        'What is the writer trying to do in this article?',
        'Describe a school rule and different opinions about it.',
        ['Persuade other schools to ban phones.', 'Explain how to use phones safely.', 'Complain about students\' behaviour.'],
        'El texto explica la norma y recoge opiniones de la directora, de los padres, de un alumno a favor y de alumnos en contra. No intenta convencer a otros centros ni quejarse.',
      ),
    ],
  },
  {
    id: 'b1-rd3-06',
    kind: 'reading-mc',
    title: 'My grandfather\'s garden',
    focus: 'Recuerdos',
    text: `When I was a child, I spent every summer at my grandfather's house in the countryside. He had a huge garden full of vegetables, fruit trees and flowers, and he spent almost all day working in it. I used to follow him around, asking questions about everything.

To be honest, I wasn't always very helpful. I remember once pulling up a whole row of carrots because I thought they were weeds. I was sure my grandfather would be angry, but he just laughed and said, "Well, now we know what to have for dinner." That evening we ate carrot soup, and he told everyone that I had made it.

My grandfather never read a book about gardening. Everything he knew, he had learned from his own father and from years of mistakes. He could tell when it was going to rain by looking at the sky, and he planted his seeds according to the moon. My mother thought this was silly, but his vegetables were always the best in the village.

When he died, the house was sold and I didn't think about gardening for many years. Then, last spring, I moved into a flat with a small balcony. Almost without thinking, I bought some pots and planted tomatoes, beans and a few herbs. Most of them died, because I forgot to water them when it was hot.

This year, I'm trying again, and things are going better. I still don't plant by the moon, but I check the weather every morning and talk to my plants, just as he did. I like to think my grandfather would be proud – and that he would laugh at my mistakes.`,
    questions: [
      rq(
        'What did the writer do in the garden when she was a child?',
        'She went everywhere with her grandfather.',
        ['She looked after the flowers on her own.', 'She spent most of her time reading.', 'She was given her own vegetables to grow.'],
        '"I used to follow him around, asking questions." No cuidaba sola las flores ni tenía su propio huerto.',
      ),
      rq(
        'How did the grandfather react when the writer pulled up the carrots?',
        'He made a joke and turned it into something positive.',
        ['He was angry but didn\'t say anything.', 'He told her to plant them again.', 'He asked her to make soup on her own.'],
        'Se rió y dijo que ya sabían qué cenar; luego contó a todos que ella había hecho la sopa. La niña creía que se enfadaría, pero no fue así.',
      ),
      rq(
        'What does the writer say about her grandfather\'s methods?',
        'They worked even though some people didn\'t believe in them.',
        ['He learned them from gardening books.', 'Her mother used them in her own garden.', 'They didn\'t always produce good vegetables.'],
        'Su madre pensaba que plantar según la luna era una tontería, pero sus verduras eran siempre las mejores del pueblo. Nunca leyó libros de jardinería.',
      ),
      rq(
        'Why did most of the writer\'s plants die last year?',
        'She didn\'t give them enough water.',
        ['Her balcony was too small.', 'She planted them at the wrong time.', 'The weather was too cold.'],
        '"I forgot to water them when it was hot." El problema fue el riego, no el tamaño del balcón ni el frío.',
      ),
      rq(
        'How does the writer feel about her grandfather now?',
        'She remembers him with love and still follows some of his habits.',
        ['She feels sad that she never learned from him.', 'She thinks his ideas about gardening were wrong.', 'She is sorry that she sold his house.'],
        'Revisa el tiempo cada mañana y habla con sus plantas "just as he did", y cree que estaría orgulloso. No dice que ella vendiera la casa ni que sus ideas fueran erróneas.',
      ),
    ],
  },
  {
    id: 'b1-rd3-07',
    kind: 'reading-mc',
    title: 'Life as a zoo keeper',
    focus: 'Trabajo',
    text: `Kofi Mensah has worked at City Zoo for eight years. He looks after the giraffes and zebras, and he says no two days are ever the same. "People think my job is just feeding animals and playing with them," he says. "In fact, I spend most of my morning cleaning."

Kofi's day starts at seven, before the zoo opens. First, he checks that all the animals are healthy. "You get to know them really well," he explains. "If a giraffe isn't eating, or is standing in a different place from usual, I know something might be wrong." If he's worried, he calls the zoo vet.

After cleaning and feeding, Kofi gives a short talk to visitors at eleven o'clock. This was the part of the job he was most nervous about when he started. "I'm quite shy," he admits. "The first time, my hands were shaking. But now I really enjoy it, especially when children ask questions. Their questions are often more difficult than the adults'!"

The job is not always pleasant. In winter, Kofi spends hours outside in the cold and rain, and the work is physically hard. The pay isn't very high either. "Nobody does this job for the money," he says. "You do it because you care about animals."

Kofi thinks zoos have changed a lot in recent years. "When I was young, zoos were mainly for entertainment," he says. "Now we're much more focused on protecting animals that are in danger. Some of the zebras born here will be sent to parks in Africa. That's what makes me proud."`,
    questions: [
      rq(
        'What does Kofi say about his job in the first paragraph?',
        'It involves more cleaning than people imagine.',
        ['He spends most of his time playing with animals.', 'He would prefer to work with different animals.', 'It is very similar every day.'],
        '"In fact, I spend most of my morning cleaning": la gente cree que solo da de comer y juega con los animales. Dice que ningún día es igual.',
      ),
      rq(
        'How does Kofi know when an animal might be ill?',
        'It behaves differently from normal.',
        ['The vet checks every animal each morning.', 'Visitors tell him if something is wrong.', 'The animal makes a lot of noise.'],
        'Si una jirafa no come o está en otro sitio de lo habitual, sabe que algo puede ir mal. Él revisa a los animales y solo llama al veterinario si está preocupado.',
      ),
      rq(
        'How does Kofi feel about giving talks now?',
        'He enjoys them, especially answering children\'s questions.',
        ['He still feels very nervous before them.', 'He prefers talking to adults.', 'He would like to stop doing them.'],
        'Al principio le temblaban las manos, pero "now I really enjoy it, especially when children ask questions".',
      ),
      rq(
        'What does Kofi say about the disadvantages of his job?',
        'It is tiring and not well paid.',
        ['He has to work every weekend.', 'He is often in danger from the animals.', 'He doesn\'t like working with the public.'],
        'El trabajo es físicamente duro, pasa frío en invierno y el sueldo no es alto. No habla de fines de semana ni de peligro.',
      ),
      rq(
        'What makes Kofi proud of his work?',
        'The zoo helps to protect animals in danger.',
        ['City Zoo is the most popular zoo in the country.', 'Visitors are entertained by the animals.', 'He has worked there for a long time.'],
        'Lo que le enorgullece es que el zoo protege especies en peligro y que algunas cebras nacidas allí irán a parques de África.',
      ),
    ],
  },
  {
    id: 'b1-rd3-08',
    kind: 'reading-mc',
    title: 'The village that saved its shop',
    focus: 'Comunidad',
    text: `For more than a hundred years, the village of Ashby had a small shop and post office. It was the only shop in the village, and the nearest supermarket was twelve kilometres away. So when the owner, Mrs Price, announced that she was going to retire and nobody wanted to buy the business, people were worried.

"Lots of older people here don't drive," explains Jack Moore, who lives in the village. "Without the shop, they would have had to depend on the bus, which only comes twice a day." So Jack called a meeting in the village hall. More than eighty people came, which surprised everyone, as the village only has about four hundred residents.

At the meeting, they decided to buy the shop together. Each family paid what they could, and the village also received some money from the local council. Within six months, they had enough to buy the building and reopen the shop. It is now run by one paid manager and a team of volunteers, who each work a few hours a week.

The shop has changed in some ways. It now sells bread from a local bakery and vegetables from nearby farms, and there is a small café in the corner. "It has become a meeting place," says volunteer Emma Lewis. "People come in for a newspaper and stay for an hour, chatting."

Not everything is easy. Finding enough volunteers in the summer, when people go on holiday, can be difficult, and the shop doesn't make much money. But Jack is confident about the future. "We didn't just save a shop," he says. "We brought the village together."`,
    questions: [
      rq(
        'Why were people in Ashby worried about the shop closing?',
        'Some people would find it difficult to go shopping.',
        ['Mrs Price was going to sell it to a supermarket.', 'The post office was going to close too.', 'Prices at the supermarket were very high.'],
        'Muchas personas mayores no conducen y el autobús solo pasa dos veces al día, así que les costaría hacer la compra. No se habla de venderla a un supermercado ni de los precios.',
      ),
      rq(
        'What surprised people about the meeting?',
        'How many people came to it.',
        ['How quickly they made a decision.', 'Who decided to organise it.', 'Where it took place.'],
        'Vinieron más de ochenta personas en un pueblo de unos cuatrocientos, "which surprised everyone".',
      ),
      rq(
        'How did the village get the money to buy the shop?',
        'Families gave money and the council helped.',
        ['They borrowed it from a bank.', 'Mrs Price gave them the building.', 'Each family paid the same amount.'],
        '"Each family paid what they could" (no lo mismo) y el ayuntamiento también aportó dinero.',
      ),
      rq(
        'What does Emma say about the shop?',
        'It is a place where people meet and talk.',
        ['It sells more newspapers than before.', 'The café is too small.', 'It needs more volunteers.'],
        '"It has become a meeting place": la gente entra a por el periódico y se queda una hora charlando.',
      ),
      rq(
        'What is the main idea of the article?',
        'A village worked together to keep its shop open.',
        ['A shop owner retired after many years.', 'Village shops cannot compete with supermarkets.', 'Volunteers are difficult to find in summer.'],
        'El texto cuenta cómo el pueblo compró y reabrió la tienda entre todos. La jubilación de Mrs Price y la falta de voluntarios en verano son detalles.',
      ),
    ],
  },
]
