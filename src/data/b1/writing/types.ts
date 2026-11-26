import type { PartInfo } from '../../../types'

export const b1Email: PartInfo = {
  slug: 'email',
  name: 'Email',
  nameEs: 'Responder a un email, Part 1 (obligatoria)',
  summary: 'Part 1, obligatorio, unas 100 palabras',
  suggestedMinutes: 20,
  theory: [
    {
      title: 'Qué es',
      points: [
        'Es la Part 1 del Writing y es OBLIGATORIA.',
        'Te dan un email (de un amigo, de un profesor, de una escuela…) con cuatro notas escritas al lado. Tienes que responder usando las CUATRO notas.',
        'Hay que escribir unas 100 palabras. Si te dejas una nota, pierdes puntos de Content.',
        'Las notas suelen pedirte cosas como: "Say which…", "Explain why…", "Tell X about…", "Suggest…" o reaccionar ("Great!", "No, because…").',
      ],
    },
    {
      title: 'Estructura',
      points: [
        'Saludo: Hi Sam, / Dear Mrs Jones, (según a quién escribas).',
        'Primer párrafo: agradece el email o reacciona a la noticia (Thanks for your email! It was great to hear from you.).',
        'Cuerpo: un párrafo corto o dos con las cuatro notas, en el orden en que aparecen. Cada nota, una o dos frases.',
        'Cierre: una frase final (Write back soon! / I hope to hear from you soon.) y despedida (Love, / Best wishes, / Kind regards,) con tu nombre.',
      ],
    },
    {
      title: 'Registro',
      points: [
        'A un amigo: informal. Puedes usar contracciones (I\'m, can\'t), exclamaciones y expresiones como "Guess what!" o "By the way".',
        'A un profesor, una escuela o un desconocido: neutro. Sin expresiones muy coloquiales, saludo "Dear…" y despedida "Best wishes" o "Kind regards".',
        'Responde como si fuera un email real: no copies frases enteras del email que te dan.',
      ],
    },
    {
      title: 'Frases útiles',
      points: [
        'Empezar: Thanks for your email. · It was great to hear from you. · Sorry I haven\'t written for a while.',
        'Aceptar o reaccionar: That\'s great news! · I\'d love to come. · What a good idea!',
        'Explicar: The reason is that… · That\'s because… · I prefer… because…',
        'Sugerir: Why don\'t we…? · How about + -ing? · We could… · Let\'s…',
        'Preguntar: Could you tell me…? · Do you know if…? · What time shall we meet?',
        'Terminar: I can\'t wait to see you! · Write back soon. · See you soon!',
      ],
    },
    {
      title: 'Errores típicos',
      points: [
        'Olvidar una de las cuatro notas. Táchalas a medida que las uses.',
        'Escribir mucho sobre una nota y casi nada sobre otra.',
        'No saludar o no despedirse.',
        'Escribir solo frases cortas sin conectores. Usa and, but, because, so, also.',
      ],
    },
  ],
  model: {
    prompt: `Read this email from your English-speaking friend Sam and the notes you have made.

From: Sam
Subject: Visit

Hi! I'm coming to stay with you next month. I'm really excited! [Me too!]
What's the weather like in your town at that time of year? [Tell Sam]
Is there anything special you'd like to do while I'm there? [Suggest…]
And should I bring anything? [No, because…]
See you soon,
Sam

Write your email to Sam using all the notes.`,
    text: `Hi Sam,

Thanks for your email. I'm so excited about your visit too! It's going to be great.

In April the weather here is usually warm and sunny, but it sometimes rains in the afternoon, so bring a light jacket.

I'd love to take you to the mountains for a day. There's a beautiful lake where we can swim and have a picnic. We could also go to a concert in the old castle on Saturday night.

You don't need to bring anything special because I've got towels and a spare bike for you to use.

Write back soon!
Love,
Ana`,
    comments: [
      'Responde a las cuatro notas en orden: reacciona ("I\'m so excited… too!"), habla del tiempo, sugiere planes y dice que no hace falta traer nada explicando por qué.',
      'Un párrafo por nota: el lector encuentra cada respuesta con facilidad.',
      'Registro informal adecuado para un amigo: contracciones, exclamaciones, "Love,".',
      'Estructuras variadas de B1: "It\'s going to be", "We could…", "There\'s… where…", "because", "so".',
      'Tiene unas 110 palabras: ni se queda corto ni se alarga.',
    ],
  },
  checklist: [
    'He respondido a las CUATRO notas.',
    'He empezado con un saludo y he terminado con una frase de cierre y una despedida.',
    'El registro es el adecuado para la persona a la que escribo.',
    'He usado conectores (and, but, because, so, also).',
    'He escrito unas 100 palabras.',
    'He revisado los tiempos verbales y la ortografía.',
  ],
  exercises: [
    {
      id: 'b1-wr-em-1',
      kind: 'writing',
      title: 'A birthday party',
      focus: 'Email a un amigo',
      prompt: `Read this email from your English-speaking friend Jo.

From: Jo
Subject: My birthday

Hi! I'm having a party for my birthday on Saturday 14th and I'd love you to come. It starts at 7 at my house.
Can you come?
Could you help me with the food? I don't know what to make.
Also, I'm not sure what music to play.
Let me know!
Jo

Write your email to Jo using all the notes.`,
      notes: ['Yes! / Great!', 'Explain how you can help', 'Suggest some food', 'Tell Jo about your favourite music'],
      plan: [
        'Saludo y reacción: Hi Jo, Thanks for inviting me! Of course I can come.',
        'Ayuda: dile qué puedes hacer (ir antes, traer platos, preparar algo).',
        'Comida: sugiere dos o tres cosas fáciles (pizza, sándwiches, una tarta) con "How about…?" o "We could…".',
        'Música: cuéntale qué música te gusta y por qué sería buena para la fiesta.',
        'Cierre: See you on Saturday! / Love,',
      ],
    },
    {
      id: 'b1-wr-em-2',
      kind: 'writing',
      title: 'An English course',
      focus: 'Email neutro a un profesor',
      prompt: `Read this email from your English teacher, Mr Brown.

From: Mr Brown
Subject: Summer course

Dear students,
The school is organising a two-week English course in England this summer.
Would you be interested in going?
Which would you prefer: staying with a family or in a student hall?
What activities would you like to do in your free time?
Please let me know if you have any questions.
Best wishes,
Mr Brown

Write your email to Mr Brown using all the notes.`,
      notes: ['Yes', 'Explain which accommodation you prefer and why', 'Tell Mr Brown which activities you would like', 'Ask a question about the course'],
      plan: [
        'Saludo neutro: Dear Mr Brown,',
        'Interés: Thank you for your email. I would be very interested in going on the course.',
        'Alojamiento: elige familia o residencia y da una razón (practicar inglés, conocer a otros estudiantes).',
        'Actividades: dos o tres ideas (visitar Londres, hacer deporte, ir a un musical).',
        'Pregunta: por ejemplo, el precio, las fechas o el nivel de las clases. Cierre: Best wishes, + tu nombre.',
      ],
    },
    {
      id: 'b1-wr-em-3',
      kind: 'writing',
      title: 'A new flat',
      focus: 'Email a un amigo',
      prompt: `Read this email from your English-speaking friend Chris.

From: Chris
Subject: Moving house

Guess what? I've just moved into a new flat in the city centre!
I don't know many people here yet. What do you do to meet new people?
I want to decorate my bedroom, but I can't decide what colour to paint it.
Would you like to come and see it soon?
Chris

Write your email to Chris using all the notes.`,
      notes: ['Great news!', 'Explain how you meet new people', 'Suggest a colour', 'Yes, say when you can visit'],
      plan: [
        'Saludo y reacción: That\'s great news! I\'m really happy for you.',
        'Conocer gente: explica qué haces tú (clubes, deporte, clases, voluntariado).',
        'Color: sugiere uno y di por qué (relajante, luminoso).',
        'Visita: acepta y propone un día concreto.',
        'Cierre: See you soon! / Love,',
      ],
    },
    {
      id: 'b1-wr-em-4',
      kind: 'writing',
      title: 'A school trip',
      focus: 'Email a un amigo',
      prompt: `Read this email from your English-speaking friend Alex.

From: Alex
Subject: Your trip

Hi! You said you went on a school trip last week. Where did you go?
Did you enjoy it?
What was the best part?
My class is going on a trip next month. Have you got any advice?
Alex

Write your email to Alex using all the notes.`,
      notes: ['Tell Alex where you went', 'Yes, because…', 'Explain the best part', 'Give Alex some advice'],
      plan: [
        'Saludo: Hi Alex, Thanks for your email.',
        'Lugar: dónde fuiste y con quién (pasado simple).',
        'Opinión: sí te gustó y por qué.',
        'Lo mejor: describe un momento concreto.',
        'Consejo: You should… / Don\'t forget to… Cierre: Have a great time! / Love,',
      ],
    },
    {
      id: 'b1-wr-em-5',
      kind: 'writing',
      title: 'A sports club',
      focus: 'Email neutro',
      prompt: `Read this email from Sarah Lee, the manager of a sports club.

From: Sarah Lee
Subject: Your membership

Dear member,
Thank you for joining Riverside Sports Club last month.
How often do you come to the club?
Which activity do you enjoy most?
We are planning to offer a new class. What would you like it to be?
Is there anything we could improve?
Kind regards,
Sarah Lee

Write your email to Sarah using all the notes.`,
      notes: ['Tell Sarah how often you go', 'Explain which activity you enjoy and why', 'Suggest a new class', 'Yes, say what could be improved'],
      plan: [
        'Saludo neutro: Dear Ms Lee,',
        'Frecuencia: twice a week, every Saturday…',
        'Actividad favorita y por qué.',
        'Nueva clase: sugiere una (yoga, baile, escalada) con una razón.',
        'Mejora: una cosa concreta (vestuarios, horarios, precio). Cierre: Kind regards, + tu nombre.',
      ],
    },
    {
      id: 'b1-wr-em-6',
      kind: 'writing',
      title: 'A film night',
      focus: 'Email a un amigo',
      prompt: `Read this email from your English-speaking friend Mel.

From: Mel
Subject: Film night

Hi! Some friends are coming to my house on Friday to watch a film. Do you want to come?
What kind of films do you like?
Can you recommend a good film?
Maybe we can meet another day instead.
Mel

Write your email to Mel using all the notes.`,
      notes: ["Sorry, explain why you can't come", 'Tell Mel what films you like', 'Recommend a film', 'Suggest another day'],
      plan: [
        'Saludo: Hi Mel, Thanks for inviting me.',
        'Disculpa: I\'m sorry, but I can\'t come on Friday because…',
        'Gustos: qué tipo de películas te gustan.',
        'Recomendación: una película y por qué merece la pena.',
        'Otro día: propone un día y un plan. Cierre: Write back soon! / Love,',
      ],
    },
  ],
}

export const b1Article: PartInfo = {
  slug: 'article',
  name: 'Article',
  nameEs: 'Artículo, Part 2 (a elegir)',
  summary: 'Part 2, a elegir, unas 100 palabras',
  suggestedMinutes: 20,
  theory: [
    {
      title: 'Qué es',
      points: [
        'Es una de las dos opciones de la Part 2. Lo escribes para una revista o una web en inglés.',
        'El enunciado te hace dos o tres preguntas sobre un tema de la vida diaria (tu mejor amigo, tu ciudad, la música, el deporte…). Tienes que contestar a todas.',
        'Hay que escribir unas 100 palabras.',
        'El objetivo es interesar al lector: escribes sobre tu experiencia y tu opinión.',
      ],
    },
    {
      title: 'Estructura',
      points: [
        'Título: corto y atractivo (My favourite place, Why I love football).',
        'Introducción: una pregunta al lector o una frase llamativa (Have you ever…? / Everyone has a favourite…).',
        'Cuerpo: uno o dos párrafos que responden a las preguntas del enunciado, con razones y ejemplos.',
        'Conclusión: una frase final con tu opinión o una recomendación al lector.',
      ],
    },
    {
      title: 'Registro y estilo',
      points: [
        'Neutro o informal: puedes hablar al lector (you) y usar alguna contracción.',
        'Usa adjetivos variados (amazing, relaxing, exciting) en lugar de repetir "good" y "nice".',
        'Da ejemplos de tu vida: hace el texto más interesante.',
      ],
    },
    {
      title: 'Frases útiles',
      points: [
        'Empezar: Have you ever…? · Do you like…? · Imagine…',
        'Opinar: In my opinion… · I think… · For me, the best thing about… is…',
        'Dar razones: That\'s why… · The reason is that… · because…',
        'Añadir: Also, … · What\'s more, … · Another thing I love is…',
        'Terminar: If you…, you should… · I\'d recommend it to anyone. · Why don\'t you try it?',
      ],
    },
    {
      title: 'Errores típicos',
      points: [
        'No poner título.',
        'Contestar solo a una de las preguntas.',
        'Escribirlo como un email (con saludo y despedida).',
        'No dar razones ni ejemplos: solo una lista de cosas.',
      ],
    },
  ],
  model: {
    prompt: `You see this announcement on an English-language website.

Articles wanted!
My favourite place
Where is your favourite place? What do you do there? Why do you like it so much?
Write an article answering these questions.
The best articles will be published on our website.

Write your article.`,
    text: `My secret beach

Have you got a place where you feel completely relaxed? Mine is a small beach about twenty minutes from my town.

To get there, you have to walk down a narrow path through the trees, so not many tourists know about it. When I go there, I usually swim, read a book or just lie on the sand listening to the waves.

I love it because it's so peaceful. Even in August, there are only a few people, and the water is clear and warm. I also have great memories of going there with my family when I was little.

If you ever need a break, find your own secret place!`,
    comments: [
      'Tiene título y empieza con una pregunta al lector para captar su atención.',
      'Responde a las tres preguntas: dónde está, qué hace allí y por qué le gusta.',
      'Usa adjetivos variados (narrow, peaceful, clear, warm) y un recuerdo personal.',
      'Estructuras de B1: "you have to", "so", "even in August", "I have great memories of going".',
      'La última frase habla al lector y cierra el artículo con una recomendación.',
    ],
  },
  checklist: [
    'Tiene título.',
    'He contestado a TODAS las preguntas del enunciado.',
    'Empiezo con algo que llama la atención del lector.',
    'He dado razones y ejemplos de mi experiencia.',
    'Termino con una opinión o una recomendación.',
    'He escrito unas 100 palabras.',
  ],
  exercises: [
    {
      id: 'b1-wr-ar-1',
      kind: 'writing',
      title: 'My best friend',
      focus: 'Personas',
      prompt: `You see this announcement in an English-language magazine.

Articles wanted!
My best friend
Tell us about your best friend. How did you meet? Why are they important to you?
Write an article answering these questions. The best articles will appear in next month's magazine.

Write your article.`,
      plan: [
        'Título: por ejemplo "A friend for life".',
        'Introducción: una pregunta al lector (Do you have a friend who…?) y presenta a tu amigo.',
        'Cómo os conocisteis: cuándo y dónde (pasado simple).',
        'Por qué es importante: dos razones con un ejemplo.',
        'Conclusión: una frase final sobre la amistad.',
      ],
    },
    {
      id: 'b1-wr-ar-2',
      kind: 'writing',
      title: 'Sport in my life',
      focus: 'Deporte',
      prompt: `You see this announcement on an English-language website.

Articles wanted!
Sport and me
Do you play a sport or prefer watching it? Which sport do you like most, and why? Is sport important for young people?
Write an article answering these questions.

Write your article.`,
      plan: [
        'Título atractivo.',
        'Introducción: ¿practicas o prefieres verlo?',
        'Tu deporte favorito y por qué te gusta.',
        'Importancia para los jóvenes: salud, amigos, disciplina.',
        'Conclusión: recomienda al lector que pruebe un deporte.',
      ],
    },
    {
      id: 'b1-wr-ar-3',
      kind: 'writing',
      title: 'A perfect weekend',
      focus: 'Tiempo libre',
      prompt: `You see this announcement in an English-language magazine for students.

Articles wanted!
My perfect weekend
What would your perfect weekend be like? Where would you go and who would you be with? What would you do?
Write an article answering these questions.

Write your article.`,
      plan: [
        'Título.',
        'Introducción: Imagine a weekend with no homework and no work…',
        'Dónde y con quién (would + infinitivo).',
        'Qué harías el sábado y el domingo.',
        'Conclusión: por qué sería perfecto.',
      ],
    },
    {
      id: 'b1-wr-ar-4',
      kind: 'writing',
      title: 'Technology and me',
      focus: 'Tecnología',
      prompt: `You see this announcement on an English-language website.

Articles wanted!
Could you live without your phone?
How do you use your phone every day? What would be difficult without it? Do you think people use their phones too much?
Write an article answering these questions.

Write your article.`,
      plan: [
        'Título con gancho: "Me and my phone".',
        'Introducción: una pregunta al lector.',
        'Cómo usas el móvil cada día (presente simple, frecuencia).',
        'Qué sería difícil sin él (would).',
        'Tu opinión sobre si lo usamos demasiado, y conclusión.',
      ],
    },
  ],
}

export const b1Story: PartInfo = {
  slug: 'story',
  name: 'Story',
  nameEs: 'Historia, Part 2 (a elegir)',
  summary: 'Part 2, a elegir, unas 100 palabras',
  suggestedMinutes: 20,
  theory: [
    {
      title: 'Qué es',
      points: [
        'Es la otra opción de la Part 2. Te dan la primera frase de la historia y tienes que continuarla.',
        'Hay que escribir unas 100 palabras.',
        'La primera frase se usa tal cual: no la cambies. A veces el nombre del personaje o el lugar ya vienen en ella.',
        'Se valora que la historia tenga sentido, que se entienda el orden de los hechos y que tenga un final.',
      ],
    },
    {
      title: 'Estructura',
      points: [
        'Principio: la frase que te dan + una o dos frases que presentan la situación (dónde, cuándo, quién).',
        'Desarrollo: qué pasó, en orden. Incluye un problema o una sorpresa.',
        'Final: cómo terminó y cómo se sintió el personaje. Un final claro, aunque sea abierto o divertido.',
      ],
    },
    {
      title: 'Tiempos verbales y conectores',
      points: [
        'Past simple para los hechos principales: She opened the door and saw…',
        'Past continuous para el fondo de la escena: It was raining and everyone was sleeping.',
        'Past perfect para algo anterior: He realised he had left his keys at home.',
        'Conectores de tiempo: First, Then, After that, Suddenly, A few minutes later, In the end, Finally.',
      ],
    },
    {
      title: 'Frases útiles',
      points: [
        'Crear ambiente: It was a cold, dark night. · The sun was shining and…',
        'Sorpresa: Suddenly, … · To my surprise, … · I couldn\'t believe my eyes!',
        'Sentimientos: I was so nervous that… · She felt really relieved. · He was terrified.',
        'Final: In the end, … · It was the best day of my life. · I\'ll never forget that day.',
      ],
    },
    {
      title: 'Errores típicos',
      points: [
        'Cambiar la primera frase o no usarla.',
        'Mezclar presente y pasado sin motivo.',
        'Contar muchas cosas sin que pase nada interesante.',
        'Quedarse sin palabras antes del final: planifica el final antes de empezar.',
      ],
    },
  ],
  model: {
    prompt: `Your English teacher has asked you to write a story.
Your story must begin with this sentence:

When I opened the box, I couldn't believe what was inside.

Write your story.`,
    text: `When I opened the box, I couldn't believe what was inside. It was a tiny grey kitten, looking up at me with big green eyes.

It was my twelfth birthday, and I had asked my parents for a pet for years, but they had always said no. That morning, they had told me my present was "something small".

The kitten was hungry, so we gave it some milk. Then it jumped onto my bed and fell asleep. I sat next to it all afternoon, too happy to move.

In the end, I called her Luna. She's now eight years old and she still sleeps on my bed every night.`,
    comments: [
      'Usa la primera frase exactamente como la dan y la conecta enseguida con la sorpresa.',
      'Mezcla bien los tiempos: past simple para los hechos, past perfect para lo anterior ("had asked", "had told").',
      'Tiene principio, desarrollo y un final claro con "In the end".',
      'Describe sentimientos ("too happy to move") y detalles (tiny, big green eyes).',
      'El último párrafo salta al presente para cerrar la historia, y queda natural.',
    ],
  },
  checklist: [
    'He usado la primera frase tal como me la dan.',
    'La historia tiene principio, desarrollo y final.',
    'He usado tiempos del pasado (simple, continuous y perfect).',
    'He usado conectores de tiempo (then, suddenly, in the end).',
    'He contado cómo se sentían los personajes.',
    'He escrito unas 100 palabras.',
  ],
  exercises: [
    {
      id: 'b1-wr-st-1',
      kind: 'writing',
      title: 'The phone call',
      focus: 'Historia',
      prompt: `Your English teacher has asked you to write a story.
Your story must begin with this sentence:

The phone rang at three o'clock in the morning.

Write your story.`,
      plan: [
        'Principio: la frase + quién se despertó y cómo se sintió.',
        'Quién llamaba y qué pasaba (una sorpresa o un problema).',
        'Qué hizo el personaje.',
        'Final: cómo terminó (bien, mal o con humor).',
      ],
    },
    {
      id: 'b1-wr-st-2',
      kind: 'writing',
      title: 'The wrong train',
      focus: 'Historia',
      prompt: `Your English teacher has asked you to write a story.
Your story must begin with this sentence:

As soon as the train left the station, Maria realised she had made a mistake.

Write your story.`,
      plan: [
        'Principio: la frase + qué error era (tren equivocado, olvidó algo).',
        'Cómo reaccionó y qué intentó hacer.',
        'Alguien la ayudó o pasó algo inesperado.',
        'Final: el error acabó siendo algo bueno o malo.',
      ],
    },
    {
      id: 'b1-wr-st-3',
      kind: 'writing',
      title: 'The old key',
      focus: 'Historia',
      prompt: `Your English teacher has asked you to write a story.
Your story must begin with this sentence:

I found an old key in my grandfather's garden.

Write your story.`,
      plan: [
        'Principio: la frase + cómo era la llave.',
        'Qué decidiste hacer: buscar qué abría.',
        'Qué encontraste (una caja, una puerta, un secreto familiar).',
        'Final: qué sentiste y qué pasó después.',
      ],
    },
    {
      id: 'b1-wr-st-4',
      kind: 'writing',
      title: 'A day to remember',
      focus: 'Historia',
      prompt: `Your English teacher has asked you to write a story.
Your story must end with this sentence:

It was the best day of my life.

Write your story.`,
      plan: [
        'Ojo: esta vez la frase va AL FINAL. Planifica la historia hacia ella.',
        'Principio: dónde y cuándo; quizá un problema al empezar el día.',
        'Desarrollo: lo que pasó, con una sorpresa.',
        'Final: usa la frase exacta como última frase.',
      ],
    },
  ],
}
