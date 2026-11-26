import type { McClozeExercise } from '../../../types'
import { mc } from '../../helpers'

// B1 Reading Part 5: texto corto con 6 huecos y 4 opciones. mc() baraja las opciones.
export const b1Part5: McClozeExercise[] = [
  {
    id: 'b1-rd5-01',
    kind: 'mc-cloze',
    title: 'The world\'s oldest library',
    focus: 'Vocabulario general',
    text: `The Al-Qarawiyyin Library in Fez, Morocco, is one of the oldest libraries in the world. It was {1} in the year 859 by a woman called Fatima al-Fihri, who also started a university next to it.

For many years, the library was in very bad condition. Water was coming through the roof and many old books were {2} damaged. In 2012, the government asked an architect to {3} the building. She spent four years on the project and was {4} to save the most important parts.

Today the library is open to the {5}, although only students and researchers can read the oldest books. Visitors say it is well {6} a visit if you are ever in Fez.`,
    gaps: [
      mc('b1-5-01-1', 'founded', ['found', 'discovered', 'built up'], '"Found" (fundar) es regular: found, founded, founded. "Found" es también el pasado de "find" (encontrar), que no tiene sentido aquí.'),
      mc('b1-5-01-2', 'badly', ['strongly', 'deeply', 'hardly'], '"Badly damaged" es la combinación habitual: muy dañado. "Hardly" significa "apenas" y cambia el sentido; "strongly" y "deeply" no van con "damaged".'),
      mc('b1-5-01-3', 'repair', ['heal', 'mend', 'cure'], '"Repair a building" es lo natural para un edificio. "Mend" se usa con ropa o cosas pequeñas, y "cure" y "heal" con enfermedades y heridas.'),
      mc('b1-5-01-4', 'able', ['possible', 'capable', 'succeeded'], '"Be able to + infinitivo": pudo. "Capable" va con "of + -ing" y "succeeded" con "in + -ing".'),
      mc('b1-5-01-5', 'public', ['people', 'visitors', 'person'], '"Open to the public": abierto al público. Es una expresión fija.'),
      mc('b1-5-01-6', 'worth', ['valuable', 'good', 'deserved'], '"Be worth a visit": merece la pena visitarlo. Las otras palabras no van con esta estructura.'),
    ],
  },
  {
    id: 'b1-rd5-02',
    kind: 'mc-cloze',
    title: 'My first camping trip',
    focus: 'Colocaciones',
    text: `Last summer my friends and I decided to go camping for the first time. We {1} a tent from my uncle and took the train to the mountains.

When we arrived, it was already getting dark, so we had to {2} up the tent very quickly. Unfortunately, nobody had {3} attention to the instructions, and the tent fell down twice!

In the morning, we {4} a long walk to a lake. The water was very cold, but the views were {5}. We took lots of photos and had a picnic by the water.

We had a great time, but next time I will {6} sure I know how to put up a tent before we go!`,
    gaps: [
      mc('b1-5-02-1', 'borrowed', ['lent', 'rented', 'asked'], '"Borrow from" es tomar prestado de alguien. "Lend" es prestar a otra persona: my uncle lent us a tent.'),
      mc('b1-5-02-2', 'put', ['make', 'get', 'build'], '"Put up a tent" es montar una tienda, como en la última frase del texto. "Make up" es inventar y "build up" es aumentar poco a poco.'),
      mc('b1-5-02-3', 'paid', ['given', 'made', 'taken'], '"Pay attention to": prestar atención. Es una colocación fija.'),
      mc('b1-5-02-4', 'went for', ['made', 'did', 'took part'], '"Go for a walk": ir a dar un paseo. "Take part" va con "in" y significa participar.'),
      mc('b1-5-02-5', 'amazing', ['amazed', 'surprised', 'interested'], 'Las vistas causan asombro: adjetivo en -ing (amazing). Los adjetivos en -ed describen cómo se siente una persona.'),
      mc('b1-5-02-6', 'make', ['do', 'take', 'get'], '"Make sure": asegurarse. Es una expresión fija con "make".'),
    ],
  },
  {
    id: 'b1-rd5-03',
    kind: 'mc-cloze',
    title: 'Volunteering at the animal centre',
    focus: 'Vocabulario general',
    text: `Every Saturday, sixteen-year-old Holly works as a volunteer at an animal centre near her home. She doesn't get {1} for it, but she says it is the best part of her week.

Holly's job is to {2} after the dogs. She feeds them, cleans their beds and takes them for walks. "Some of the dogs are very {3} when they arrive," she says. "They've had a difficult life, so they don't trust people."

Holly is {4} of helping the dogs to feel safe again. Her favourite moment is when a dog finds a new {5}. "I'm always a bit sad to say goodbye," she says, "but I know they're going to a family who will love them."

Holly hopes to {6} a vet when she leaves school.`,
    gaps: [
      mc('b1-5-03-1', 'paid', ['earned', 'won', 'charged'], '"Get paid": que te paguen. "Earn" necesita un objeto (earn money) y "win" es ganar un premio.'),
      mc('b1-5-03-2', 'look', ['take', 'care', 'watch'], '"Look after": cuidar. "Take care of" y "care for" llevarían otras preposiciones.'),
      mc('b1-5-03-3', 'frightened', ['frightening', 'brave', 'boring'], 'Los perros sienten miedo porque no confían en la gente: "frightened" (asustados). "Frightening" es que dan miedo.'),
      mc('b1-5-03-4', 'proud', ['pleased', 'happy', 'glad'], '"Be proud of + -ing": estar orgullosa de. "Pleased" y "happy" no van con "of".'),
      mc('b1-5-03-5', 'home', ['house', 'place', 'family'], '"Find a new home": encontrar un hogar. "Home" es el lugar donde vives y te quieren; "house" es solo el edificio.'),
      mc('b1-5-03-6', 'become', ['turn', 'get', 'grow'], '"Become + profesión": llegar a ser. "Get" no va con un sustantivo de profesión.'),
    ],
  },
  {
    id: 'b1-rd5-04',
    kind: 'mc-cloze',
    title: 'A new way to travel to work',
    focus: 'Palabras que se confunden',
    text: `More and more people in our city are {1} to work by electric scooter. They are cheap to use and you don't have to wait for a bus or {2} time looking for a parking space.

However, not everyone is happy about them. Some people {3} that scooter riders go too fast on the pavement. Others say that scooters are often left in the {4} of the street, where people can fall over them.

The city council has now {5} new rules. Scooters must be used on roads or cycle lanes, and riders who break the rules will have to pay a {6}.`,
    gaps: [
      mc('b1-5-04-1', 'travelling', ['going on', 'journeying', 'driving'], '"Travel to work": ir al trabajo. "Drive" se usa con coche; con patinete se dice "ride".'),
      mc('b1-5-04-2', 'waste', ['pass', 'miss', 'keep'], '"Waste time": perder el tiempo (malgastarlo). "Miss" es perder un tren o echar de menos, y "pass the time" es entretenerse.'),
      mc('b1-5-04-3', 'complain', ['discuss', 'argue', 'shout'], '"Complain that…": quejarse de que. "Argue" es discutir y "discuss" no va con "that".'),
      mc('b1-5-04-4', 'middle', ['centre', 'half', 'between'], '"In the middle of the street": en medio de la calle. "Centre" se usa más con ciudades: the city centre.'),
      mc('b1-5-04-5', 'introduced', ['put', 'started off', 'opened'], '"Introduce new rules": establecer normas nuevas. "Put" necesitaría otra palabra (put in place) y "open" o "start off" no van con "rules".'),
      mc('b1-5-04-6', 'fine', ['price', 'cost', 'fee'], '"Pay a fine": pagar una multa. "Fee" es una tarifa por un servicio.'),
    ],
  },
]
