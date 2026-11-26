import type { MatchingExercise } from '../../../types'

// B1 Reading Part 2: 5 personas y 8 textos; sobran 3.
export const b1Part2: MatchingExercise[] = [
  {
    id: 'b1-rd2-01',
    kind: 'matching',
    title: 'Evening classes',
    focus: 'Cursos',
    intro: 'Las cinco personas quieren apuntarse a una clase por la tarde. Lee los ocho anuncios y decide cuál es el mejor para cada persona.',
    sections: [
      {
        title: 'Cooking for beginners',
        text: 'Learn to make simple, healthy meals in our modern kitchen. Classes are on Monday evenings and you take home what you cook. All ingredients are included in the price, so you don\'t need to bring anything.',
      },
      {
        title: 'Digital photography',
        text: 'Take better pictures with your phone or camera. This course is for people who already know the basics. We meet on Thursdays, and on two Saturdays we go out to take photos around the city.',
      },
      {
        title: 'Spanish for travellers',
        text: 'A short, fun course for people who are going on holiday soon. In six weeks you\'ll learn how to order food, ask for directions and book a hotel room. Tuesday evenings. No experience needed.',
      },
      {
        title: 'Painting with watercolours',
        text: 'Discover the relaxing world of watercolour painting. Beginners are welcome. Classes are on Wednesday evenings. Please bring your own paints and brushes; a list will be sent when you book.',
      },
      {
        title: 'Guitar for everyone',
        text: 'Have you always wanted to play the guitar? Our Thursday classes start with the very basics. Guitars are provided for the first month, after which you\'ll need your own.',
      },
      {
        title: 'Italian cooking',
        text: 'Make fresh pasta and real pizza with our Italian chef. This course is for people who are already confident in the kitchen. Fridays. Please bring an apron and a container to take your food home.',
      },
      {
        title: 'Conversation club',
        text: 'Practise your English, French or German in a friendly group. Each Monday evening we choose a topic and chat over coffee. You should be at intermediate level or above.',
      },
      {
        title: 'Phone photography',
        text: 'Never taken a good photo? This course is for complete beginners and you only need your phone. Classes are on Tuesday evenings and the course lasts eight weeks.',
      },
    ],
    questions: [
      {
        statement: 'Ruth has never cooked much and would like to learn. She works late on Fridays and doesn\'t want to have to buy or bring anything for the class.',
        answer: 0,
        explanation: 'A (Cooking for beginners) es para principiantes, es los lunes y los ingredientes están incluidos ("you don\'t need to bring anything"). F (Italian cooking) es para gente con experiencia, es los viernes y hay que llevar delantal y táper.',
      },
      {
        statement: 'Omar is going to Mexico next month and wants to be able to speak a little of the language there. He has never studied it before. He is free on Tuesdays.',
        answer: 2,
        explanation: 'C (Spanish for travellers) es para gente que se va pronto de viaje, no pide experiencia y es los martes. G (Conversation club) incluye otros idiomas, exige nivel intermedio y es los lunes.',
      },
      {
        statement: 'Leila has just bought a smartphone and wants to learn to take good photos with it. She doesn\'t know anything about photography and can only come on Tuesdays.',
        answer: 7,
        explanation: 'H (Phone photography) es para principiantes absolutos, solo hace falta el móvil y es los martes. B (Digital photography) es para gente que ya sabe lo básico y es los jueves.',
      },
      {
        statement: 'Pablo would like to learn a musical instrument. He hasn\'t got one yet and doesn\'t want to buy one until he knows he enjoys it.',
        answer: 4,
        explanation: 'E (Guitar for everyone) empieza desde cero y presta las guitarras el primer mes, así que Pablo puede probar antes de comprar. Es la única opción de música.',
      },
      {
        statement: 'Hannah wants a hobby that will help her relax after work. She has never done it before, she already has some art materials at home, and she is only free on Wednesdays.',
        answer: 3,
        explanation: 'D (Painting with watercolours) es relajante, acepta principiantes, es los miércoles y hay que llevar el material, que Hannah ya tiene. Las demás clases son otros días.',
      },
    ],
  },
  {
    id: 'b1-rd2-02',
    kind: 'matching',
    title: 'Places to stay',
    focus: 'Alojamiento',
    intro: 'Las cinco personas buscan alojamiento para unas vacaciones. Lee los ocho anuncios y decide cuál es el mejor para cada persona.',
    sections: [
      {
        title: 'Seaview Hotel',
        text: 'A large hotel right on the beach with two swimming pools and a kids\' club. All rooms have a sea view. Breakfast and dinner are included. Rooms from £120 a night.',
      },
      {
        title: 'The Old Mill',
        text: 'A quiet cottage in the countryside, perfect for walkers. It sleeps two people and has a small kitchen. The nearest village with shops is 5 km away. Pets are welcome. £60 a night.',
      },
      {
        title: 'City Rooms',
        text: 'Simple, clean rooms in the centre of town, close to museums and the railway station. There is no restaurant, but there are lots of cafés nearby. From £45 a night.',
      },
      {
        title: 'Lakeside Camping',
        text: 'Bring your own tent or stay in one of our ready-made tents. Boats and bikes can be hired. There is a shop on site. Children love it here. Dogs are not allowed.',
      },
      {
        title: 'Hill Farm',
        text: 'Stay on a working farm and help feed the animals! Our family rooms sleep up to five people, and we serve a big farm breakfast every morning. 20 minutes by car from the beach.',
      },
      {
        title: 'The Grand',
        text: 'A luxury hotel in the city centre with a spa, a gym and an excellent restaurant. Ideal for a special weekend. Rooms from £200 a night. Children over 12 only.',
      },
      {
        title: 'Forest Cabins',
        text: 'Wooden cabins in the middle of the forest, each with its own kitchen. Walking and cycling paths start from the door. Cabins sleep four. Sorry, no pets.',
      },
      {
        title: 'Harbour Hostel',
        text: 'Cheap beds in shared rooms, right next to the harbour and the town\'s best bars. There\'s a kitchen for guests to use, and we organise boat trips and walking tours. From £18 a night.',
      },
    ],
    questions: [
      {
        statement: 'Jack and his wife want a quiet holiday where they can go walking every day. They want to cook for themselves and take their dog with them.',
        answer: 1,
        explanation: 'B (The Old Mill) es tranquila, perfecta para caminar, tiene cocina y acepta mascotas. G (Forest Cabins) también tiene cocina y caminos, pero no admite mascotas.',
      },
      {
        statement: 'The Lee family have three young children who love animals. They would like their meals to be provided at least once a day, and they want to be able to go to the beach.',
        answer: 4,
        explanation: 'E (Hill Farm) tiene animales, habitaciones para cinco, desayuno incluido y está a 20 minutos de la playa. A (Seaview Hotel) está en la playa y da comidas, pero no tiene animales.',
      },
      {
        statement: 'Sofia is a student who wants to spend as little money as possible. She would like to meet other travellers and go on organised trips.',
        answer: 7,
        explanation: 'H (Harbour Hostel) es lo más barato (£18), las habitaciones son compartidas, así que conocerá a otros viajeros, y organizan excursiones. C (City Rooms) es barato, pero no organiza actividades.',
      },
      {
        statement: 'Martin is going to visit the city\'s museums for a few days. He doesn\'t want to spend a lot on accommodation and he\'s arriving by train.',
        answer: 2,
        explanation: 'C (City Rooms) está en el centro, cerca de los museos y de la estación, y es barato. F (The Grand) está en el centro, pero es muy caro.',
      },
      {
        statement: 'Anna and Tom want to celebrate their anniversary somewhere really comfortable. They\'d like to relax and eat well without leaving the hotel. Money is not a problem.',
        answer: 5,
        explanation: 'F (The Grand) es de lujo, tiene spa y un restaurante excelente, e "ideal for a special weekend". A también tiene comidas, pero es un hotel familiar con club infantil, no un sitio para una ocasión especial.',
      },
    ],
  },
  {
    id: 'b1-rd2-03',
    kind: 'matching',
    title: 'Books to read',
    focus: 'Libros',
    intro: 'Las cinco personas buscan un libro. Lee las ocho reseñas y decide cuál es el mejor para cada persona.',
    sections: [
      {
        title: 'The Last Signal',
        text: 'A space adventure about a group of astronauts who receive a strange message from another planet. It\'s full of action and the ending is a real surprise. Long, but you won\'t want to stop reading.',
      },
      {
        title: 'Garden Year',
        text: 'A practical guide to growing your own fruit and vegetables, month by month. With clear photos and simple instructions, it\'s perfect for people who have never grown anything before.',
      },
      {
        title: 'Running Free',
        text: 'The true story of a woman who started running at the age of fifty and went on to complete races all over the world. Short, funny and full of useful advice for anyone starting a sport.',
      },
      {
        title: 'Murder at the Museum',
        text: 'A detective story set in 1920s London. Inspector Grey must find out who stole a famous painting before the thief strikes again. The first in a series of six books.',
      },
      {
        title: 'Kitchen Science',
        text: 'Why does bread rise? Why do onions make you cry? This colourful book explains the science behind everyday cooking, with fun experiments that children can do at home.',
      },
      {
        title: 'Ten Cities',
        text: 'A travel writer describes her favourite cities around the world, with tips on where to eat and what to see. Beautiful photos, but it\'s a heavy book to carry around.',
      },
      {
        title: 'The Quiet House',
        text: 'A short, frightening story about a family who move into an old house in the country. Each chapter is only a few pages long, which makes it ideal for reading on the bus.',
      },
      {
        title: 'Big Ideas',
        text: 'A history of the most important inventions, from the wheel to the internet. It\'s written for adults, but the language is simple and every chapter can be read on its own.',
      },
    ],
    questions: [
      {
        statement: 'Paul loves crime stories. When he finds a character he likes, he enjoys reading more books about them.',
        answer: 3,
        explanation: 'D (Murder at the Museum) es una novela de detectives y es la primera de una serie de seis, así que Paul podrá seguir leyendo sobre el inspector.',
      },
      {
        statement: 'Grace wants a book for her nine-year-old son, who loves doing experiments. It should also teach him something about food.',
        answer: 4,
        explanation: 'E (Kitchen Science) explica la ciencia de la cocina y tiene experimentos para niños. H (Big Ideas) enseña ciencia e inventos, pero es para adultos y no trata de comida.',
      },
      {
        statement: 'Ian has just started jogging and would like a book that will make him laugh and give him some tips.',
        answer: 2,
        explanation: 'C (Running Free) es divertido ("funny") y tiene consejos para quien empieza un deporte. Es el único libro sobre correr.',
      },
      {
        statement: 'Rosa reads on the bus to work every day, so she likes books she can read in short pieces. She enjoys stories that are a bit scary.',
        answer: 6,
        explanation: 'G (The Quiet House) da miedo ("frightening") y tiene capítulos muy cortos, ideales para el autobús. H también se puede leer por capítulos, pero no da miedo.',
      },
      {
        statement: 'Ken has just moved to a house with a garden and wants to start growing his own food, although he has no experience.',
        answer: 1,
        explanation: 'B (Garden Year) es una guía para cultivar frutas y verduras, pensada para quien nunca ha cultivado nada.',
      },
    ],
  },
  {
    id: 'b1-rd2-04',
    kind: 'matching',
    title: 'Weekend activities',
    focus: 'Ocio',
    intro: 'Las cinco personas buscan algo que hacer el fin de semana. Lee los ocho anuncios y decide cuál es el mejor para cada persona.',
    sections: [
      {
        title: 'River Kayaking',
        text: 'Spend a morning on the river with our experienced guides. No experience needed, but you must be able to swim. Minimum age 14. Equipment provided. Saturdays only.',
      },
      {
        title: 'Castle Tour',
        text: 'Discover 800 years of history with a guided tour of the castle. Tours last two hours and run every day. There are lots of steps, so the tour is not suitable for wheelchairs.',
      },
      {
        title: 'Farmers\' Market',
        text: 'Every Sunday morning in the town square. Buy fresh bread, cheese and vegetables from local farmers, and enjoy live music. Free entry.',
      },
      {
        title: 'Climbing Centre',
        text: 'Indoor climbing walls for all levels. Children\'s sessions on Saturday mornings for ages 6–12, with qualified instructors. Parents can watch from our café.',
      },
      {
        title: 'Art in the Park',
        text: 'An outdoor painting workshop for adults on Saturday afternoons. All materials are provided. If it rains, the workshop moves inside to the community hall.',
      },
      {
        title: 'Science Museum',
        text: 'Hands-on exhibitions for all ages, open every day. On Sundays there are free science shows for children. The museum is fully accessible for wheelchair users.',
      },
      {
        title: 'Mountain Bike Trail',
        text: 'A 20 km trail through the forest for experienced riders. Bikes can be hired at the start. The trail is closed after heavy rain.',
      },
      {
        title: 'Cooking Market Tour',
        text: 'Walk round the Sunday market with a chef, choose your ingredients and then cook a meal together. For adults only. Booking essential.',
      },
    ],
    questions: [
      {
        statement: 'Sam (15) and his dad want to try a water sport together on Saturday. Neither of them has done it before, and they haven\'t got any equipment.',
        answer: 0,
        explanation: 'A (River Kayaking) es los sábados, no necesita experiencia, la edad mínima es 14 y el equipo está incluido.',
      },
      {
        statement: 'Maria uses a wheelchair. She wants to take her two nephews somewhere interesting on Sunday, ideally where they can learn something.',
        answer: 5,
        explanation: 'F (Science Museum) está adaptado para sillas de ruedas y los domingos hay espectáculos de ciencia para niños. B (Castle Tour) también enseña algo, pero no es accesible en silla de ruedas.',
      },
      {
        statement: 'Ben wants to do something creative outdoors on Saturday afternoon. He hasn\'t got any art materials and is worried about the weather.',
        answer: 4,
        explanation: 'E (Art in the Park) es creativo, al aire libre, el sábado por la tarde, incluye el material y, si llueve, se hace dentro.',
      },
      {
        statement: 'Lucy loves food. On Sunday she would like to buy fresh ingredients and learn to cook something new with them.',
        answer: 7,
        explanation: 'H (Cooking Market Tour) combina comprar ingredientes en el mercado del domingo y cocinar con un chef. C (Farmers\' Market) es el domingo y vende comida fresca, pero no enseña a cocinar.',
      },
      {
        statement: 'Jenny wants her eight-year-old daughter to try a new sport on Saturday morning with a teacher. Jenny would prefer to relax while she waits.',
        answer: 3,
        explanation: 'D (Climbing Centre) tiene sesiones para niños de 6 a 12 años el sábado por la mañana, con monitores, y los padres esperan en la cafetería. A (kayak) es el sábado, pero la edad mínima es 14.',
      },
    ],
  },
]
