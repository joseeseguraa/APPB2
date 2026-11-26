import type { PartInfo } from '../../../types'
import { ch, er, g } from '../../helpers'

// B1 Vocabulary: temas (1).

export const b1Home: PartInfo = {
  slug: 'house-and-home',
  name: 'House & home',
  nameEs: 'La casa y las tareas',
  summary: 'flat, neighbour, furniture, do the washing-up',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Vivienda',
      points: [
        'flat (piso), house, block of flats, cottage (casita de campo), neighbourhood (barrio), neighbour (vecino), rent (alquiler, alquilar), landlord (casero), move house (mudarse).',
        'Partes: living room, bedroom, kitchen, bathroom, garden, balcony, stairs, upstairs / downstairs, ground floor (planta baja), first floor (primera planta).',
        'furniture (muebles, incontable: a piece of furniture), sofa, armchair, wardrobe (armario de ropa), cupboard (armario de cocina), shelf (estante), fridge, cooker (cocina), washing machine.',
      ],
    },
    {
      title: 'Tareas de casa',
      points: [
        'do the housework, do the washing-up (fregar los platos), do the washing (poner lavadoras), do the ironing, make the bed, tidy (up) your room, vacuum / hoover, take out the rubbish, lay the table (poner la mesa).',
      ],
      examples: [{ en: 'We bought some new furniture.' }, { en: 'We bought some new furnitures.', wrong: true, es: '"Furniture" es incontable.' }],
    },
  ],
  exercises: [
    {
      id: 'b1-vo-ho-1',
      kind: 'choice',
      title: 'Elige la palabra',
      focus: 'Casa',
      items: [
        ch('We live on the third ___ of a big building.', 'floor', ['flat', 'level'], 'Planta de un edificio: floor.'),
        ch('Can you ___ the table? Dinner is ready.', 'lay', ['put on', 'make'], 'Poner la mesa: lay the table.'),
        ch('Our ___ are very noisy. They have parties every weekend.', 'neighbours', ['neighbourhoods', 'landlords'], 'Vecinos: neighbours.'),
        ch('Put the plates in the ___ .', 'cupboard', ['wardrobe', 'armchair'], 'Armario de cocina: cupboard. "Wardrobe" es para la ropa.'),
        ch('We\'re going to ___ house next month.', 'move', ['change', 'go'], 'Mudarse: move house.'),
        ch('How much is the ___ for this flat?', 'rent', ['price of hire', 'loan'], 'Alquiler: rent.'),
      ],
    },
    {
      id: 'b1-vo-ho-2',
      kind: 'gap',
      title: 'Completa',
      focus: 'Tareas y muebles',
      items: [
        g('It\'s your turn to do the ___ -up. (fregar los platos)', ['washing'], 'Do the washing-up.'),
        g('Please ___ your bed before you go to school.', ['make'], 'Make the bed.'),
        g('Can you take ___ the rubbish, please?', ['out'], 'Take out the rubbish.'),
        g('I need a new ___ for my clothes. (armario)', ['wardrobe'], 'Armario de ropa: wardrobe.'),
        g('The bathroom is ___ , next to my bedroom. (en el piso de arriba)', ['upstairs'], 'Arriba: upstairs.'),
        g('My room is a mess. I need to ___ it up.', ['tidy'], 'Tidy up: ordenar.'),
      ],
    },
    {
      id: 'b1-vo-ho-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('We need some new [furnitures] for the living room.', 'furniture', '"Furniture" es incontable.'),
        er('I [did] the bed this morning.', 'made', 'Make the bed.'),
        er('Who is going to [make] the washing-up?', 'do', 'Do the washing-up.'),
        er('Our flat is on the ground floor.', null, 'La frase es correcta.'),
        er('We [changed] house when I was ten.', 'moved', 'Mudarse: move house.'),
      ],
    },
  ],
}

export const b1People: PartInfo = {
  slug: 'people-and-feelings',
  name: 'People & feelings',
  nameEs: 'Personas, carácter y sentimientos',
  summary: 'friendly, shy, look like, be like, nervous',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Aspecto y carácter',
      points: [
        'Aspecto: tall, short, slim, overweight, curly / straight / wavy hair, beard, moustache, good-looking.',
        'Carácter: friendly, kind, generous, polite (educado), rude (maleducado), shy (tímido), confident (seguro de sí), lazy (vago), hard-working, honest, funny, patient, selfish (egoísta).',
        'What does she look like? (¿cómo es físicamente?) / What is she like? (¿cómo es de carácter?) / What does she like? (¿qué le gusta?).',
      ],
    },
    {
      title: 'Sentimientos y relaciones',
      points: [
        'happy, sad, angry, upset (disgustado), nervous, worried, scared, proud, jealous, lonely (solo, que se siente solo), relaxed, disappointed (decepcionado), surprised.',
        'Relaciones: get on well with (llevarse bien), fall out with (enfadarse con), get married, get divorced, go out with (salir con), make up (reconciliarse).',
      ],
      examples: [{ en: 'What\'s your brother like? He\'s very funny.' }, { en: 'How is your brother like?', wrong: true, es: 'What is he like?' }],
    },
  ],
  exercises: [
    {
      id: 'b1-vo-pe-1',
      kind: 'choice',
      title: 'Elige la palabra',
      focus: 'Carácter y sentimientos',
      items: [
        ch('He never says "thank you". He\'s so ___ !', 'rude', ['polite', 'shy'], 'Maleducado: rude.'),
        ch('She doesn\'t like speaking in public because she\'s quite ___ .', 'shy', ['lazy', 'selfish'], 'Tímida: shy.'),
        ch('"What does your sister ___ like?" "She\'s tall with curly hair."', 'look', ['be', 'seem'], 'Aspecto físico: What does she look like?'),
        ch('I was really ___ when I didn\'t get the job.', 'disappointed', ['disappointing', 'jealous'], 'Decepcionado: disappointed.'),
        ch('My grandmother lives alone and sometimes feels ___ .', 'lonely', ['alone', 'only'], 'Sentirse solo: lonely. "Alone" es estar solo físicamente.'),
        ch('He\'s very ___ . He always shares his things.', 'generous', ['selfish', 'mean'], 'Generoso: generous.'),
      ],
    },
    {
      id: 'b1-vo-pe-2',
      kind: 'gap',
      title: 'Completa',
      focus: 'Personas y relaciones',
      items: [
        g('I get ___ really well with my cousins.', ['on', 'along'], 'Get on (well) with: llevarse bien.'),
        g('What is your new teacher ___ ? Is she nice?', ['like'], 'Carácter: What is she like?'),
        g('They fell ___ last week, but now they\'re friends again.', ['out'], 'Fall out: enfadarse.'),
        g('My parents got ___ in 1995. (casarse)', ['married'], 'Get married: casarse.'),
        g('She works very hard. She\'s really ___ -working.', ['hard'], 'Hard-working: trabajador.'),
        g('I\'m ___ about my exam tomorrow. (nervioso)', ['nervous', 'worried'], 'Nervioso: nervous (o worried).'),
      ],
    },
    {
      id: 'b1-vo-pe-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('[How] is your best friend like?', 'What', 'What is he/she like?'),
        er('She married [with] her neighbour.', 'married', '"Marry" sin preposición (o "got married to").'),
        er('He is very [educated]. He always says please and thank you.', 'polite', 'Educado (modales): polite. "Educated" es culto, con estudios.'),
        er('I felt nervous before the interview.', null, 'La frase es correcta.'),
        er('My brother has [a] long hair.', 'long hair', '"Hair" es incontable: has long hair.'),
      ],
    },
  ],
}

export const b1Education: PartInfo = {
  slug: 'education-and-work',
  name: 'Education & work',
  nameEs: 'Estudios y trabajo',
  summary: 'pass an exam, subject, apply for a job, salary',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Estudios',
      points: [
        'subject (asignatura), timetable (horario), homework (incontable), marks / grades (notas), term (trimestre), break (recreo), uniform, primary / secondary school, university, degree (carrera).',
        'take / sit an exam (presentarse), pass an exam (aprobar), fail an exam (suspender), revise (repasar para un examen), study, learn, teach.',
      ],
      examples: [{ en: 'I passed my exam!', es: 'Aprobé.' }, { en: 'I passed my exam but I failed.', wrong: true, es: '"Pass" no es "presentarse": take an exam.' }],
    },
    {
      title: 'Trabajo',
      points: [
        'job (un trabajo concreto, contable) / work (trabajo en general, incontable): I\'ve got a new job. I have a lot of work.',
        'apply for a job (solicitar), CV, interview, employer (empresa, jefe), employee (empleado), colleague (compañero de trabajo), boss, salary (sueldo), full-time / part-time, earn money, retire (jubilarse), unemployed (en paro).',
      ],
    },
  ],
  exercises: [
    {
      id: 'b1-vo-ed-1',
      kind: 'choice',
      title: 'Elige la palabra',
      focus: 'Estudios y trabajo',
      items: [
        ch('I\'m very happy because I ___ all my exams!', 'passed', ['approved', 'took'], 'Aprobar: pass. "Approve" es dar el visto bueno.'),
        ch('What\'s your favourite ___ at school?', 'subject', ['matter', 'signature'], 'Asignatura: subject.'),
        ch('She\'s ___ for a job at a bank.', 'applying', ['asking', 'requesting'], 'Solicitar un trabajo: apply for.'),
        ch('I need to ___ for my history exam tomorrow.', 'revise', ['review out', 'repeat'], 'Repasar para un examen: revise.'),
        ch('My dad has a lot of ___ this week.', 'work', ['works', 'jobs'], 'Trabajo en general, incontable: work.'),
        ch('He works ___ , only in the mornings.', 'part-time', ['half-time', 'full-time'], 'A media jornada: part-time.'),
      ],
    },
    {
      id: 'b1-vo-ed-2',
      kind: 'gap',
      title: 'Completa',
      focus: 'Estudios y trabajo',
      items: [
        g('I got good ___ in my exams this year. (notas)', ['marks', 'grades'], 'Notas: marks o grades.'),
        g('She\'s looking for a ___ in a hotel. (un trabajo)', ['job'], 'Un trabajo concreto: a job.'),
        g('Tom and I work together. He\'s my ___ . (compañero de trabajo)', ['colleague'], 'Compañero de trabajo: colleague.'),
        g('My grandfather ___ when he was 65. (jubilarse)', ['retired'], 'Jubilarse: retire.'),
        g('I have a job ___ tomorrow. I\'m so nervous! (entrevista)', ['interview'], 'Entrevista: interview.'),
        g('If you don\'t study, you\'ll ___ the exam. (suspender)', ['fail'], 'Suspender: fail.'),
      ],
    },
    {
      id: 'b1-vo-ed-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('I have a lot of [homeworks] tonight.', 'homework', '"Homework" es incontable.'),
        er('She [approved] all her exams.', 'passed', 'Aprobar un examen: pass.'),
        er('I\'m looking for a new [work].', 'job', 'Un trabajo concreto: a job.'),
        er('He earns a good salary.', null, 'La frase es correcta.'),
        er('My mother [teaches] me to drive last year.', 'taught', 'Pasado de "teach": taught.'),
      ],
    },
  ],
}

export const b1FreeTime: PartInfo = {
  slug: 'free-time-and-sport',
  name: 'Free time & sport',
  nameEs: 'Tiempo libre y deporte',
  summary: 'play, go, do + deporte; hobbies; win/beat',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Play, go, do',
      points: [
        'play + deportes con pelota o en equipo, y juegos: play football, play tennis, play chess, play cards.',
        'go + deportes en -ing: go swimming, go cycling, go skiing, go running.',
        'do + otras actividades: do yoga, do karate, do gymnastics, do exercise.',
      ],
      examples: [{ en: 'I go swimming twice a week.' }, { en: 'I practise swimming twice a week.', es: 'Posible, pero lo natural es "go swimming".' }],
    },
    {
      title: 'Ocio y deporte',
      points: [
        'hobby, collect (coleccionar), take up (empezar una afición), be into (ser aficionado a), relax, hang out with friends.',
        'win (ganar un partido o premio) / beat (ganar a alguien): We won the match. We beat them 2–0.',
        'team, player, coach (entrenador), match, score a goal, pitch (campo), court (pista de tenis o baloncesto), referee (árbitro), fan, draw (empatar).',
      ],
    },
  ],
  exercises: [
    {
      id: 'b1-vo-ft-1',
      kind: 'choice',
      title: 'Elige el verbo',
      focus: 'play, go, do, win, beat',
      items: [
        ch('Do you want to ___ cycling this weekend?', 'go', ['play', 'do'], 'Deporte en -ing: go cycling.'),
        ch('My sister ___ yoga every morning.', 'does', ['plays', 'goes'], 'Yoga va con do: do yoga.'),
        ch('We ___ basketball after school.', 'play', ['do', 'go'], 'Deporte con pelota: play.'),
        ch('Real Madrid ___ Barcelona 3–1.', 'beat', ['won', 'gained'], 'Ganar a alguien: beat.'),
        ch('The match ended in a ___ : 2–2.', 'draw', ['tie up', 'equal'], 'Empate: draw.'),
        ch('I\'ve recently ___ photography. It\'s my new hobby.', 'taken up', ['taken off', 'given up'], 'Empezar una afición: take up.'),
      ],
    },
    {
      id: 'b1-vo-ft-2',
      kind: 'gap',
      title: 'Completa',
      focus: 'Ocio y deporte',
      items: [
        g('Who ___ the match last night?', ['won'], 'Ganar un partido: win → won.'),
        g('He scored two ___ in the final. (goles)', ['goals'], 'Marcar goles: score goals.'),
        g('The tennis ___ is behind the school. (pista)', ['court'], 'Pista de tenis: court.'),
        g('I\'m really ___ music. I listen to it all the time. (ser aficionado a)', ['into'], 'Be into something.'),
        g('Our ___ makes us train three times a week. (entrenador)', ['coach', 'trainer'], 'Entrenador: coach.'),
        g('On Saturdays I usually hang ___ with my friends.', ['out'], 'Hang out: pasar el rato.'),
      ],
    },
    {
      id: 'b1-vo-ft-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('I [play] karate on Tuesdays.', 'do', 'Do karate.'),
        er('We [won] the other team easily.', 'beat', 'Ganar a alguien: beat.'),
        er('Let\'s [go to swim] this afternoon.', 'go swimming', 'Go + -ing.'),
        er('She plays chess with her grandfather.', null, 'La frase es correcta.'),
        er('She [made] gymnastics when she was young.', 'did', 'Do gymnastics.'),
      ],
    },
  ],
}

export const b1Travel: PartInfo = {
  slug: 'travel-and-transport',
  name: 'Travel & transport',
  nameEs: 'Viajes y transporte',
  summary: 'book, check in, get on/off, return ticket',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Transporte',
      points: [
        'by bus/train/car/plane, on foot (a pie). get on / get off (bus, tren), get in / get out of (coche, taxi).',
        'single / return ticket (ida / ida y vuelta), platform (andén), timetable, delay (retraso), cancel, miss / catch the bus.',
        'traffic jam (atasco), rush hour (hora punta), petrol station, crossing (paso de peatones).',
      ],
    },
    {
      title: 'Viajes',
      points: [
        'book a hotel / a flight (reservar), check in / check out, luggage (equipaje, incontable), suitcase, passport, abroad (en el extranjero, sin "to": go abroad).',
        'sightseeing (hacer turismo), souvenir, tourist, guide, accommodation, campsite, hostel.',
      ],
      examples: [{ en: 'We\'re going abroad this summer.' }, { en: 'We\'re going to abroad this summer.', wrong: true, es: '"Abroad" sin "to".' }],
    },
  ],
  exercises: [
    {
      id: 'b1-vo-tr-1',
      kind: 'choice',
      title: 'Elige la palabra',
      focus: 'Transporte y viajes',
      items: [
        ch('I\'d like a ___ ticket to Oxford, please. I\'m coming back tonight.', 'return', ['single', 'double'], 'Ida y vuelta: return.'),
        ch('Our train was cancelled, so we had a two-hour ___ .', 'delay', ['late', 'wait for'], 'Retraso: delay.'),
        ch('The train to Leeds leaves from ___ 4.', 'platform', ['station', 'track number'], 'Andén: platform.'),
        ch('How much ___ are you taking?', 'luggage', ['luggages', 'baggages'], '"Luggage" es incontable.'),
        ch('We need to ___ out of the hotel by 11.', 'check', ['get', 'go'], 'Dejar el hotel: check out.'),
        ch('I go to school ___ foot.', 'on', ['by', 'with'], 'A pie: on foot.'),
      ],
    },
    {
      id: 'b1-vo-tr-2',
      kind: 'gap',
      title: 'Completa',
      focus: 'Transporte y viajes',
      items: [
        g('We ___ a room in a small hotel by the sea. (reservar)', ['booked', 'reserved'], 'Reservar: book (o reserve).'),
        g('Hurry up or we\'ll ___ the bus! (perder)', ['miss'], 'Perder un transporte: miss.'),
        g('Get ___ the taxi. We\'re here.', ['out of'], 'Bajar de un taxi: get out of.'),
        g('I want to live ___ when I finish university. (en el extranjero)', ['abroad'], 'En el extranjero: abroad.'),
        g('There was a terrible traffic ___ on the motorway. (atasco)', ['jam'], 'Atasco: traffic jam.'),
        g('We spent the day ___ in Rome. (haciendo turismo)', ['sightseeing'], 'Hacer turismo: go sightseeing.'),
      ],
    },
    {
      id: 'b1-vo-tr-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('We travelled [with] train to Paris.', 'by', 'Medio de transporte: by train.'),
        er('I\'d love to go [to abroad].', 'abroad', '"Abroad" sin "to".'),
        er('We got [out] the bus at the station.', 'off', 'Bajar de un bus: get off.'),
        er('Don\'t forget your passport!', null, 'La frase es correcta.'),
        er('I have two [luggages].', 'suitcases', '"Luggage" es incontable: two suitcases (o two pieces of luggage).'),
      ],
    },
  ],
}
