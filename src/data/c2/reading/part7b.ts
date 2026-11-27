import type { MatchingExercise } from '../../../types'

// C2 Reading Part 7 (2.ª tanda).
export const c2Part7B: MatchingExercise[] = [
  {
    id: 'c2-rd7-04',
    kind: 'matching',
    title: 'Reviewing the biographies',
    focus: 'Cuatro reseñas de biografías',
    intro: 'You are going to read four reviews of recent biographies. For questions 1–10, choose from the reviews (A–D). The reviews may be chosen more than once.',
    sections: [
      {
        title: 'A life of the composer Clara Wieck',
        text: `This is a scrupulously researched book, and its author has unearthed a wealth of letters that previous biographers either overlooked or ignored. The picture that emerges is of a woman far more ambitious and less saintly than the legend suggests. Unfortunately, the sheer volume of detail sometimes threatens to bury the story. Whole chapters are devoted to concert tours that differ from one another only in their itineraries, and readers without a specialist interest may find their attention wandering. A firmer editor would have cut a hundred pages without losing anything of substance.`,
      },
      {
        title: 'A life of the explorer Isabella Bird',
        text: `Bird has had many biographers, and one might reasonably ask whether another was needed. This one justifies its existence by approaching her travels from an unexpected angle, examining the economic arrangements that made them possible and the local guides and servants on whom she depended but rarely acknowledged. The result is a more complicated and less heroic figure, which some admirers will find uncomfortable. The prose is lively and occasionally very funny, and the book is mercifully short.`,
      },
      {
        title: 'A life of the physicist Lise Meitner',
        text: `The author, a physicist herself, is admirably clear when explaining Meitner's scientific work, and lay readers will come away with a genuine understanding of nuclear fission. She is less sure-footed with the personal story, however. Meitner was a famously private woman, and in the absence of evidence the author is too willing to speculate about her feelings, often in language that reads more like a novel than a biography. These passages are signposted, to be fair, but they sit awkwardly beside the rigour of the scientific chapters.`,
      },
      {
        title: 'A life of the painter Paula Modersohn-Becker',
        text: `Written with evident passion, this is the first full-length biography in English of an artist who has long been better known in Germany than elsewhere. The author makes a persuasive case for her importance, placing her work in the context of the European avant-garde rather than treating her, as earlier writers did, mainly as the wife of another painter. The reproductions are excellent. My one reservation is that the author's admiration occasionally tips into reverence; Modersohn-Becker emerges as a figure almost without faults, which seems unlikely.`,
      },
    ],
    questions: [
      { statement: 'praises the way complex ideas are made accessible', answer: 2, explanation: 'La autora explica con claridad la física de Meitner para lectores no especialistas.' },
      { statement: 'suggests the book would have benefited from being shorter', answer: 0, explanation: 'La reseña de Clara Wieck dice que un buen editor habría quitado cien páginas.' },
      { statement: 'questions whether a new book on the subject was necessary', answer: 1, explanation: '"One might reasonably ask whether another was needed."' },
      { statement: 'criticises the author for being too uncritical of the subject', answer: 3, explanation: 'La admiración de la autora "tips into reverence": el personaje parece no tener defectos.' },
      { statement: 'notes that the book draws on material previous writers did not use', answer: 0, explanation: 'La autora ha encontrado cartas que otros pasaron por alto o ignoraron.' },
      { statement: 'mentions that the book reveals the subject\'s reliance on people who were given little credit', answer: 1, explanation: 'Analiza los guías y sirvientes de los que dependía Bird pero que rara vez reconocía.' },
      { statement: 'objects to the author inventing the subject\'s inner life', answer: 2, explanation: 'La autora especula sobre los sentimientos de Meitner sin pruebas.' },
      { statement: 'praises the author for challenging an earlier way of presenting the subject', answer: 3, explanation: 'Ya no la trata principalmente como la esposa de otro pintor.' },
      { statement: 'predicts that some readers may be unhappy with the portrait offered', answer: 1, explanation: 'Un retrato menos heroico "which some admirers will find uncomfortable".' },
      { statement: 'comments favourably on the quality of the illustrations', answer: 3, explanation: '"The reproductions are excellent."' },
    ],
  },
  {
    id: 'c2-rd7-05',
    kind: 'matching',
    title: 'Working from home',
    focus: 'Cinco opiniones sobre el teletrabajo',
    intro: 'You are going to read five people\'s experiences of working from home. For questions 1–10, choose from the people (A–E). The people may be chosen more than once.',
    sections: [
      {
        title: 'Lena, software developer',
        text: `For the kind of work I do, which requires long periods of uninterrupted concentration, home is far better than any office I've worked in. Open-plan offices are designed for people who like to chat, not people who need to think. The downside is that the boundary between work and the rest of my life has almost disappeared. My laptop is always within reach, and I find it very hard not to check messages late at night.`,
      },
      {
        title: 'Rafael, junior accountant',
        text: `I joined my company during the period when everyone was working remotely, and I think I missed out on a lot. When you're new, you learn mostly by overhearing how experienced colleagues handle problems, and you can't do that on a video call. It took me twice as long as it should have to feel competent. Now we're back in the office three days a week, and I've noticed how much more confident I've become.`,
      },
      {
        title: 'Grace, manager',
        text: `My initial worry was that people wouldn't work as hard at home, and I'm slightly ashamed of that now. Productivity in my team actually went up. What I hadn't anticipated was how much harder it is to spot when someone is struggling. In the office, you notice when a colleague looks tired or upset. Online, people can hide behind a camera that's switched off, and problems can go unnoticed for months.`,
      },
      {
        title: 'Tom, graphic designer',
        text: `Working from home has allowed me to move out of the city to a village where I could actually afford a house. That has transformed my life, and I wouldn't go back for any amount of money. I do miss the creative energy of a studio, though. Some of my best ideas used to come from casual conversations over coffee, and you can't schedule spontaneity on a video call, however hard companies try.`,
      },
      {
        title: 'Aisha, teacher and parent',
        text: `My job can't be done from home, but my husband's can, and it has changed our family life enormously. He's there when the children come back from school, and he does far more of the cooking and housework than before. I'm aware, though, that it's not an option for everyone, and I worry that we're creating a two-tier workforce, with professional workers enjoying flexibility while people in jobs like mine have none.`,
      },
    ],
    questions: [
      { statement: 'admits to having held an assumption that turned out to be wrong', answer: 2, explanation: 'Grace pensaba que la gente trabajaría menos en casa y la productividad subió.' },
      { statement: 'is concerned about growing inequality between different kinds of workers', answer: 4, explanation: 'Aisha teme "a two-tier workforce" entre quien puede teletrabajar y quien no.' },
      { statement: 'feels their development was slowed by working remotely', answer: 1, explanation: 'Rafael tardó el doble en sentirse competente porque no aprendía escuchando a otros.' },
      { statement: 'finds it difficult to switch off from work', answer: 0, explanation: 'Lena revisa mensajes por la noche: la frontera entre trabajo y vida ha desaparecido.' },
      { statement: 'has been able to make a major change to where they live', answer: 3, explanation: 'Tom se mudó a un pueblo donde podía permitirse una casa.' },
      { statement: 'believes that unplanned interactions are important for generating ideas', answer: 3, explanation: 'Sus mejores ideas venían de charlas casuales; "you can\'t schedule spontaneity".' },
      { statement: 'thinks that some workplaces are poorly suited to certain tasks', answer: 0, explanation: 'Lena dice que las oficinas abiertas no sirven para quien necesita concentrarse.' },
      { statement: 'describes a change in how responsibilities are shared at home', answer: 4, explanation: 'Su marido hace mucho más de la cocina y la casa.' },
      { statement: 'worries that colleagues\' difficulties may be hidden', answer: 2, explanation: 'Grace: online es más difícil notar cuando alguien lo está pasando mal.' },
      { statement: 'has noticed an improvement since returning to the workplace part-time', answer: 1, explanation: 'Rafael ha notado que tiene mucha más confianza desde que vuelve a la oficina tres días.' },
    ],
  },
  {
    id: 'c2-rd7-06',
    kind: 'matching',
    title: 'Why I left social media',
    focus: 'Cuatro testimonios',
    intro: 'You are going to read four people explaining why they stopped using social media. For questions 1–10, choose from the people (A–D). The people may be chosen more than once.',
    sections: [
      {
        title: 'Joe, 34',
        text: `There was no single moment of revelation. I simply noticed, over several months, that I felt worse after every session of scrolling, and that I was scrolling more and more. I deleted the apps from my phone as an experiment, fully expecting to reinstall them within a week. That was two years ago. The first fortnight was genuinely uncomfortable; I kept reaching for my phone without knowing why. But the urge faded, and I now find it slightly baffling that I spent so much time on something I didn't enjoy.`,
      },
      {
        title: 'Marta, 22',
        text: `For people my age, leaving social media is a bigger deal than older people realise. It's where invitations happen, where you find out what's going on. For the first few months, I definitely missed things, and some friendships faded. I don't regret it, though. The friends who mattered made the effort to text or call, and those relationships are stronger now. I've also started reading again, which I hadn't done properly since I was about twelve.`,
      },
      {
        title: 'David, 51',
        text: `My reasons were mainly political. I became increasingly uneasy about the amount of data these companies collect and the way their algorithms reward outrage. It felt hypocritical to complain about it while continuing to use the platforms every day. I'll admit it hasn't made me noticeably happier, and I'm sometimes out of the loop at work, where a lot of informal communication happens online. But I feel I'm acting in line with my principles, and that matters to me.`,
      },
      {
        title: 'Yasmin, 29',
        text: `I'm a photographer, so leaving was a professional risk. Most of my clients found me through my profile, and I was genuinely afraid my business would collapse. In fact, it took a hit for about six months and then recovered, mainly through word of mouth and a simple website. What surprised me most was how much more creative I became. I'd been taking pictures for an audience, chasing likes, and once that pressure was gone I started photographing what actually interested me.`,
      },
    ],
    questions: [
      { statement: 'had expected the change to be temporary', answer: 0, explanation: 'Joe borró las apps "as an experiment", esperando reinstalarlas en una semana.' },
      { statement: 'says that leaving has not improved their mood', answer: 2, explanation: 'David admite que no se siente más feliz.' },
      { statement: 'describes the decision as a matter of consistency with their beliefs', answer: 2, explanation: 'Le parecía hipócrita quejarse y seguir usándolas; actúa según sus principios.' },
      { statement: 'feared that leaving would damage their income', answer: 3, explanation: 'Yasmin temía que su negocio se hundiera.' },
      { statement: 'thinks that the importance of social media for young people is underestimated', answer: 1, explanation: 'Marta: "a bigger deal than older people realise".' },
      { statement: 'found their work improved once they no longer sought approval', answer: 3, explanation: 'Sin la presión de los "likes", empezó a fotografiar lo que de verdad le interesaba.' },
      { statement: 'describes a period of physical habit that gradually disappeared', answer: 0, explanation: 'Joe buscaba el móvil sin saber por qué, pero el impulso desapareció.' },
      { statement: 'says that some relationships became closer as a result', answer: 1, explanation: 'Los amigos que importaban hicieron el esfuerzo y esas relaciones son más fuertes.' },
      { statement: 'mentions a practical disadvantage in their workplace', answer: 2, explanation: 'David a veces se queda fuera de la comunicación informal del trabajo.' },
      { statement: 'has returned to an activity they had abandoned', answer: 1, explanation: 'Marta ha vuelto a leer, algo que no hacía desde los doce años.' },
    ],
  },
]
