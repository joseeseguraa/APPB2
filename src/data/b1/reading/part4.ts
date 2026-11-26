import type { GappedTextExercise } from '../../../types'
import { gapped } from '../../helpers'

// B1 Reading Part 4: 5 huecos y 8 frases (sobran 3). Las frases se escriben en el orden de los huecos
// y las 3 últimas son las que sobran; gapped() las baraja. Sin letras en las explicaciones.
export const b1Part4: GappedTextExercise[] = [
  {
    id: 'b1-rd4-01',
    kind: 'gapped-text',
    title: 'The bike that went round the world',
    focus: 'Viajes',
    text: `When Lena Fischer finished university, she didn't look for a job. Instead, she got on her bicycle and started cycling around the world. {1} She has now been to thirty-two countries.

Lena didn't plan her route very carefully. She had a map and a rough idea of where she wanted to go, but she often changed her mind. {2} "That's how I ended up spending a month in Georgia," she laughs. "I only meant to stay for a week!"

Of course, there were difficult moments. In Kazakhstan, her bike broke down in the middle of nowhere. {3} Luckily, a farmer stopped his truck and offered to take her to the nearest town, where a mechanic repaired it for free.

Lena says the best part of the trip has been the people. {4} Some of them have become close friends, and she still writes to them regularly.

She is now back home, writing a book about her adventure. {5} "I've already started planning the next trip," she says. "This time I'd like to cycle across South America."`,
    ...gapped(
      'b1-rd4-01',
      [
        'That was four years ago.',
        'If someone recommended a place, she would go there.',
        'She had no phone signal and didn\'t know what to do.',
        'All over the world, strangers invited her into their homes.',
        'But she doesn\'t think she will stay there for long.',
        'She had always wanted to be a mechanic.',
        'It was the first time she had been abroad.',
        'They told her it was too dangerous to cycle alone.',
      ],
      [
        'Tras decir que empezó a recorrer el mundo, "That was four years ago" sitúa en el tiempo el viaje y enlaza con "She has now been to thirty-two countries".',
        'El párrafo dice que cambiaba a menudo de planes; la frase explica cómo (si alguien le recomendaba un sitio, iba) y prepara el ejemplo de Georgia.',
        'La bici se rompe "in the middle of nowhere": la frase describe el problema (sin cobertura, sin saber qué hacer) y "Luckily" introduce la solución.',
        '"The best part… has been the people": la frase da el ejemplo (desconocidos la invitaban a sus casas) y "Some of them" se refiere a esas personas.',
        'Está en casa escribiendo un libro; "But she doesn\'t think she will stay there for long" enlaza con que ya planea el próximo viaje. "There" es "home".',
      ],
      3,
    ),
  },
  {
    id: 'b1-rd4-02',
    kind: 'gapped-text',
    title: 'A school garden',
    focus: 'Educación',
    text: `Three years ago, there was nothing behind Hillside Primary School except an old car park. Today it is a garden full of vegetables, flowers and fruit trees, and it's all thanks to the pupils.

The idea came from a teacher, Mr Ahmed. {1} "Some of them didn't know that potatoes grow under the ground," he says. "I thought a garden would be the best way to teach them."

At first, the head teacher wasn't sure. {2} So Mr Ahmed asked local businesses for help. A garden centre gave them seeds and tools, and parents came at weekends to remove the old concrete.

Now every class spends one hour a week in the garden. {3} The younger children water the plants, while the older ones learn how to plant seeds and when to pick the vegetables.

The vegetables are used in the school kitchen. {4} "The children are much happier to eat vegetables they've grown themselves," says the cook, Mrs Bell.

The garden has also become a place for the whole community. {5} Last summer, more than two hundred people came to the school's first garden party.`,
    ...gapped(
      'b1-rd4-02',
      [
        'He noticed that many children had no idea where their food came from.',
        'She was worried that it would cost too much money.',
        'Each group has different jobs to do.',
        'Anything they can\'t use is sold to parents after school.',
        'Neighbours often come to help or just to sit and relax.',
        'The pupils wanted to build a new car park.',
        'Most of the parents didn\'t like the idea.',
        'The garden is closed during the school holidays.',
      ],
      [
        'La idea fue de Mr Ahmed; la frase explica por qué (los niños no sabían de dónde venía la comida) y enlaza con el ejemplo de las patatas.',
        'La directora no estaba segura porque le preocupaba el coste; por eso ("So") Mr Ahmed pidió ayuda a los negocios del barrio.',
        'Cada clase va una hora a la semana; "Each group has different jobs" se desarrolla luego: los pequeños riegan y los mayores siembran.',
        'Las verduras se usan en la cocina del colegio y lo que sobra se vende a los padres. La frase siguiente sigue hablando de comer verduras.',
        'El jardín es para toda la comunidad: los vecinos vienen a ayudar o a descansar, y después se cuenta la fiesta con doscientas personas. Los padres sí ayudaron, así que "Most of the parents didn\'t like the idea" no encaja.',
      ],
      3,
    ),
  },
  {
    id: 'b1-rd4-03',
    kind: 'gapped-text',
    title: 'My first job',
    focus: 'Trabajo',
    text: `When I was sixteen, I got a summer job in a busy café near the beach. I thought it would be easy. After all, how difficult could it be to make coffee and carry plates? {1}

On my first day, the manager, Rosa, gave me a uniform and showed me how to use the coffee machine. {2} By lunchtime, there was a long queue of customers, and I was so nervous that I dropped a whole tray of glasses.

I was sure Rosa would be angry. {3} "Everyone drops something on their first day," she said. "I broke three cups when I started here."

After that, things got better. I learned the regular customers' names and what they usually ordered. {4} One old man came in every morning for a black coffee and always left me a small tip.

By the end of the summer, I was sad to leave. {5} I also learned that every job, even one that looks easy, needs a lot of skill.`,
    ...gapped(
      'b1-rd4-03',
      [
        'I soon found out that I was completely wrong.',
        'It looked simple when she did it, but it wasn\'t.',
        'Instead, she just smiled and helped me clean up.',
        'Some of them even started to chat with me.',
        'I had made new friends and earned enough money for a new laptop.',
        'I decided to look for a job in a shop instead.',
        'She told me I would have to pay for the glasses.',
        'The café was always quiet in the mornings.',
      ],
      [
        'Pensaba que sería fácil; "I soon found out that I was completely wrong" anuncia que no lo fue, y el texto lo demuestra después.',
        'Rosa le enseña la máquina de café: parecía fácil cuando lo hacía ella, pero no lo era. "She" es Rosa.',
        '"I was sure Rosa would be angry" + "Instead" (en lugar de enfadarse) sonrió y la ayudó; luego cita lo que dijo. La frase de pagar los vasos contradice lo que sigue.',
        'Aprendió los nombres de los clientes habituales; "Some of them" son esos clientes y el ejemplo del señor mayor continúa la idea.',
        'Estaba triste al irse porque había hecho amigos y ganado dinero; "also" en la frase siguiente añade otra cosa que aprendió.',
      ],
      3,
    ),
  },
  {
    id: 'b1-rd4-04',
    kind: 'gapped-text',
    title: 'The library of things',
    focus: 'Comunidad',
    text: `Most people know that you can borrow books from a library. But in the town of Millford, you can now borrow a drill, a tent or even a sewing machine. {1}

The idea came from Sophie Grant, who was tired of buying things she only used once or twice. "I bought a ladder to paint my kitchen," she says. "Since then, it's been in my garage for five years." {2}

The library opened last year in an empty shop in the town centre. {3} Members pay a small fee each year and can borrow up to three items at a time.

The most popular items are tools for the house and garden. {4} Camping equipment is also very popular in the summer, and the library recently added some board games for families.

Sophie hopes the idea will spread to other towns. {5} "If everyone shares, we all save money and produce less rubbish," she explains.`,
    ...gapped(
      'b1-rd4-04',
      [
        'Welcome to the "library of things".',
        'She realised that lots of her neighbours had the same problem.',
        'All the items were given by local people.',
        'Some people borrow them every weekend.',
        'She also believes it is good for the environment.',
        'Books are not available at the library.',
        'Ladders are too big to keep in a shop.',
        'Most members are students who live in the centre.',
      ],
      [
        'Tras decir que en Millford se pueden pedir prestados taladros o tiendas de campaña, la frase presenta el nombre del proyecto.',
        'Sophie se dio cuenta de que a sus vecinos les pasaba lo mismo (cosas que usan una o dos veces). Así se entiende que la idea sea para todo el pueblo.',
        'La biblioteca abrió en una tienda vacía; la frase explica de dónde salieron los objetos (los donaron los vecinos).',
        'Las herramientas son lo más popular y algunas personas las piden cada fin de semana. "Them" se refiere a "tools".',
        'Sophie quiere que la idea se extienda; "also" añade otra razón (el medio ambiente) que enlaza con "produce less rubbish".',
      ],
      3,
    ),
  },
]
