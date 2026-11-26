import type { MatchingExercise } from '../../../types'

// B1 Reading Part 2 (2.ª tanda): 5 personas y 8 textos; sobran 3.
export const b1Part2B: MatchingExercise[] = [
  {
    id: 'b1-rd2-05',
    kind: 'matching',
    title: 'Restaurants',
    focus: 'Comer fuera',
    intro: 'Las cinco personas quieren ir a comer o cenar fuera. Lee los ocho anuncios y decide cuál es el mejor para cada persona.',
    sections: [
      {
        title: 'Green Leaf',
        text: 'A vegetarian café with a garden. Our menu changes every day, depending on what\'s fresh. Open for breakfast and lunch only, closed on Mondays.',
      },
      {
        title: 'Marco\'s',
        text: 'Family-run Italian restaurant with a play area for children and a special kids\' menu. Open every evening from 6. Large groups welcome, but please book.',
      },
      {
        title: 'The Fish House',
        text: 'Fresh fish straight from the boats, served by the harbour. We don\'t take bookings, so come early to get a table. Open for lunch and dinner.',
      },
      {
        title: 'Spice Road',
        text: 'Indian dishes from mild to very hot. Take-away and home delivery available until midnight. A great choice after the cinema.',
      },
      {
        title: 'Rooftop 21',
        text: 'Amazing views of the city from the 21st floor. Our chef creates beautiful dishes for special occasions. Smart clothes only. Booking essential.',
      },
      {
        title: 'Burger Barn',
        text: 'Big burgers at small prices! Our student discount gives you 20% off every day. Open from 11 until late.',
      },
      {
        title: 'Sunrise Diner',
        text: 'Breakfast served all day, every day, from 7 am. Pancakes, eggs and fresh fruit. Free Wi-Fi and plenty of tables to work at.',
      },
      {
        title: 'Noodle Bar',
        text: 'Quick, healthy Asian food. Sit at our long tables or take your food away. Lots of vegetarian choices. Open for lunch and dinner, seven days a week.',
      },
    ],
    questions: [
      {
        statement: 'Nina is a vegetarian. She wants to have dinner with friends on Monday night somewhere quick and not too formal.',
        answer: 7,
        explanation: 'H (Noodle Bar) es rápido, informal, tiene opciones vegetarianas y abre cada día, también por la noche. A (Green Leaf) es vegetariano, pero no abre por la noche y cierra los lunes.',
      },
      {
        statement: 'The Garcias are organising a birthday dinner for twelve people, including five children aged between 3 and 8.',
        answer: 1,
        explanation: 'B (Marco\'s) tiene zona de juegos y menú infantil, abre por la noche y acepta grupos grandes con reserva.',
      },
      {
        statement: 'Dev wants to take his parents somewhere really special for their anniversary. He is happy to dress up and reserve a table in advance.',
        answer: 4,
        explanation: 'E (Rooftop 21) es para ocasiones especiales, exige ropa elegante y reserva. Dev está dispuesto a las dos cosas.',
      },
      {
        statement: 'Ellie is a student. She wants to eat cheaply with her friends after their classes finish at 9 pm.',
        answer: 5,
        explanation: 'F (Burger Barn) es barato, tiene descuento para estudiantes y abre hasta tarde. D (Spice Road) también abre tarde, pero no dice que sea barato ni que tenga descuento.',
      },
      {
        statement: 'Max works from home and wants to get out of the house. He would like somewhere he can eat breakfast at midday and use his laptop.',
        answer: 6,
        explanation: 'G (Sunrise Diner) sirve desayunos todo el día, tiene Wi-Fi y mesas para trabajar. A (Green Leaf) sirve desayunos, pero no menciona internet ni dice que sirva desayunos a mediodía.',
      },
    ],
  },
  {
    id: 'b1-rd2-06',
    kind: 'matching',
    title: 'Holiday jobs',
    focus: 'Trabajo de verano',
    intro: 'Las cinco personas buscan un trabajo para el verano. Lee los ocho anuncios y decide cuál es el mejor para cada persona.',
    sections: [
      {
        title: 'Summer camp helper',
        text: 'Help us run sports and art activities for children aged 7–12. You must be at least 18. Accommodation and meals are provided. Six weeks from July.',
      },
      {
        title: 'Café assistant',
        text: 'Busy beach café needs staff to serve customers and clear tables. Weekends only. No experience necessary, as full training is given. Minimum age 16.',
      },
      {
        title: 'Tour guide',
        text: 'Show tourists around our historic city. You must speak English and at least one other language well. Full-time, June to September. Training provided.',
      },
      {
        title: 'Fruit picker',
        text: 'Work outdoors picking strawberries on our farm. Early starts (6 am) but you finish at 1 pm. Weekdays only. Free transport from the town centre.',
      },
      {
        title: 'Hotel receptionist',
        text: 'Welcome guests and answer the phone. Previous experience in a similar job is essential. Evening and night shifts.',
      },
      {
        title: 'Shop assistant',
        text: 'Our bookshop needs a friendly person to help customers and organise the shelves. Saturdays only. You must have worked in a shop before.',
      },
      {
        title: 'Swimming pool lifeguard',
        text: 'You must have a lifeguard certificate and be a strong swimmer. Full-time, July and August. Good pay.',
      },
      {
        title: 'Dog walker',
        text: 'Busy owners need someone to walk their dogs during the day, Monday to Friday. Choose the hours that suit you. You must be at least 16 and love animals.',
      },
    ],
    questions: [
      {
        statement: 'Katie is 17 and has a weekday job already. She wants to earn some extra money at the weekends but has never worked in a job like this before.',
        answer: 1,
        explanation: 'B (Café assistant) es solo los fines de semana, no pide experiencia (dan formación) y la edad mínima es 16. F (Shop assistant) es los sábados, pero exige haber trabajado antes en una tienda.',
      },
      {
        statement: 'Diego is studying languages at university and speaks French and Italian. He wants a full-time summer job where he can use them.',
        answer: 2,
        explanation: 'C (Tour guide) es a jornada completa en verano y exige hablar inglés y otro idioma. Es el único trabajo donde usaría sus idiomas.',
      },
      {
        statement: 'Ollie is 19 and loves working with children. He would like to spend the summer away from home without paying for somewhere to live.',
        answer: 0,
        explanation: 'A (Summer camp helper) es con niños, pide 18 años o más y el alojamiento y la comida están incluidos.',
      },
      {
        statement: 'Hana has afternoon classes every day, so she needs a job that finishes before lunch. She enjoys being outside and doesn\'t have a car.',
        answer: 3,
        explanation: 'D (Fruit picker) termina a la 1, es al aire libre y tiene transporte gratis desde el centro. H (Dog walker) es al aire libre, pero no dice que termine antes de comer ni que haya transporte.',
      },
      {
        statement: 'Leo is 16 and wants a job he can fit around his family\'s plans. He has two dogs at home and is happy to work on weekdays.',
        answer: 7,
        explanation: 'H (Dog walker) deja elegir el horario ("choose the hours that suit you"), es de lunes a viernes, pide tener al menos 16 años y que te gusten los animales. Es el único trabajo con horario flexible.',
      },
    ],
  },
  {
    id: 'b1-rd2-07',
    kind: 'matching',
    title: 'Gyms and sports centres',
    focus: 'Deporte',
    intro: 'Las cinco personas quieren hacer ejercicio. Lee los ocho anuncios y decide cuál es el mejor para cada persona.',
    sections: [
      {
        title: 'FitZone',
        text: 'Open 24 hours a day, seven days a week. Modern machines and free weights. No classes, but personal trainers are available at extra cost.',
      },
      {
        title: 'Aqua Centre',
        text: 'Olympic-size pool with lanes for serious swimmers. Swimming lessons for adults and children. Family tickets available at weekends.',
      },
      {
        title: 'Yoga Studio',
        text: 'Small, calm classes for all levels in the morning and evening. The first class is free, so you can see if you like it.',
      },
      {
        title: 'Riverside Tennis Club',
        text: 'Six outdoor courts. Members can book courts online. We also offer group lessons for beginners on Tuesday and Thursday evenings.',
      },
      {
        title: 'Community Sports Hall',
        text: 'Cheap sessions of badminton, basketball and table tennis. No membership needed: just pay when you come. Open 9 am to 9 pm.',
      },
      {
        title: 'Dance Factory',
        text: 'Salsa, hip hop and Latin dance classes for adults. No partner needed. Our classes are fun, friendly and a great way to get fit.',
      },
      {
        title: 'Peak Climbing',
        text: 'Indoor climbing for experienced climbers only. You must pass a safety test before you can climb without an instructor.',
      },
      {
        title: 'Park Run Club',
        text: 'Free group runs every Saturday at 9 am in Central Park. All abilities welcome, from walkers to fast runners.',
      },
    ],
    questions: [
      {
        statement: 'Ravi works at different times every week, sometimes until midnight. He wants to use gym equipment whenever he is free.',
        answer: 0,
        explanation: 'A (FitZone) abre 24 horas y tiene máquinas, perfecto para un horario cambiante. E (Community Sports Hall) cierra a las 9 de la noche.',
      },
      {
        statement: 'Amy has always wanted to try salsa, but she hasn\'t got anyone to go with.',
        answer: 5,
        explanation: 'F (Dance Factory) da clases de salsa y no hace falta ir con pareja ("No partner needed").',
      },
      {
        statement: 'The Browns want an activity the whole family can do together on Sundays. Their youngest child can\'t swim yet.',
        answer: 1,
        explanation: 'B (Aqua Centre) tiene clases para niños (el pequeño puede aprender) y entradas familiares los fines de semana. H (Park Run Club) es para todos, pero solo los sábados.',
      },
      {
        statement: 'Joe wants to get fit but hasn\'t got much money. He doesn\'t want to join a club or pay a monthly fee, and he only has time on Saturday mornings.',
        answer: 7,
        explanation: 'H (Park Run Club) es gratis, no hay que hacerse socio y es los sábados a las 9. E (Community Sports Hall) no exige ser socio, pero hay que pagar cada vez.',
      },
      {
        statement: 'Clara feels stressed and wants something relaxing, but she isn\'t sure if she\'ll enjoy it, so she\'d like to try before she pays.',
        answer: 2,
        explanation: 'C (Yoga Studio) es tranquilo y la primera clase es gratis, así que puede probar antes de pagar.',
      },
    ],
  },
  {
    id: 'b1-rd2-08',
    kind: 'matching',
    title: 'Apps for your phone',
    focus: 'Tecnología',
    intro: 'Las cinco personas buscan una aplicación para el móvil. Lee las ocho descripciones y decide cuál es la mejor para cada persona.',
    sections: [
      {
        title: 'WordUp',
        text: 'Learn new words in more than 20 languages with five-minute games every day. The basic version is free, but you have to pay to remove the adverts.',
      },
      {
        title: 'PlantPal',
        text: 'Take a photo of any plant and the app will tell you its name and how to look after it. It also reminds you when to water your plants.',
      },
      {
        title: 'TripMate',
        text: 'Plan your holiday: find flights and hotels, and keep all your tickets in one place. Works without the internet once you have downloaded your plans.',
      },
      {
        title: 'MoneyBox',
        text: 'Keep track of what you spend and set saving goals. The app shows you clear charts of where your money goes each month.',
      },
      {
        title: 'ChefNow',
        text: 'Tell the app what you\'ve got in the fridge and it suggests recipes. You can choose easy or quick recipes, and there are videos for each step.',
      },
      {
        title: 'StepCount',
        text: 'Counts your steps and lets you compete with friends. Win medals when you reach your daily goal. Completely free.',
      },
      {
        title: 'SleepWell',
        text: 'Relaxing sounds and stories to help you fall asleep. Works without the internet. Free for one week, then a monthly payment.',
      },
      {
        title: 'TalkTogether',
        text: 'Practise speaking a language with real people from other countries through video calls. You help them with your language and they help you with theirs.',
      },
    ],
    questions: [
      {
        statement: 'Ivan wants to improve his spoken English by chatting to native speakers. He\'s happy to help other people learn Russian in return.',
        answer: 7,
        explanation: 'H (TalkTogether) es para practicar hablando con personas reales a cambio de ayudarles con tu idioma. A (WordUp) enseña idiomas, pero con juegos de vocabulario, no hablando.',
      },
      {
        statement: 'Bella is a terrible cook. She wants to use the food she has at home and needs to see exactly what to do.',
        answer: 4,
        explanation: 'E (ChefNow) sugiere recetas con lo que tienes en la nevera y tiene vídeos de cada paso.',
      },
      {
        statement: 'Tim is going backpacking in the mountains, where there is often no internet connection. He wants to keep his travel documents on his phone.',
        answer: 2,
        explanation: 'C (TripMate) guarda los billetes y funciona sin internet. G (SleepWell) también funciona sin conexión, pero no sirve para los documentos de viaje.',
      },
      {
        statement: 'Lily wants to walk more. She is very competitive and doesn\'t want to pay anything.',
        answer: 5,
        explanation: 'F (StepCount) cuenta los pasos, permite competir con amigos y es totalmente gratis.',
      },
      {
        statement: 'Greg is saving for a car and wants to understand how he spends his money every month.',
        answer: 3,
        explanation: 'D (MoneyBox) controla los gastos, permite poner objetivos de ahorro y enseña gráficos mensuales.',
      },
    ],
  },
]
