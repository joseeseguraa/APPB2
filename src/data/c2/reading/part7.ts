import type { MatchingExercise } from '../../../types'
import { c2Part7B } from './part7b'

// C2 Reading Part 7: 10 preguntas; las secciones se pueden elegir más de una vez.
const c2Part7A: MatchingExercise[] = [
  {
    id: 'c2-rd7-01',
    kind: 'matching',
    title: 'Writers on writing',
    focus: 'Cuatro escritores hablan de su oficio',
    intro: 'You are going to read four novelists talking about how they work. For questions 1–10, choose from the writers (A–D). The writers may be chosen more than once.',
    sections: [
      {
        title: 'Ruth Adeyemi',
        text: `I don't plan. People find that hard to believe, especially readers who admire the structure of my novels, but it's true. I start with an image, usually something trivial, like a woman standing at a bus stop holding a cake, and I follow it to see where it goes. Most of the time it goes nowhere, and I throw away a great deal of what I write. That doesn't bother me; I see it as part of the process rather than wasted effort. What does bother me is the way publishers now expect a detailed synopsis before they will commit to a book. I've learned to write them, but I treat them as works of fiction in their own right. The finished novel rarely bears much resemblance to what I promised.`,
      },
      {
        title: 'Daniel Fortier',
        text: `My training was as an architect, and I think that shows. Before I write a word, I know how the book will end and roughly what happens in each chapter. Some writers find that approach stifling, but for me it's liberating: once the structure is in place, I can concentrate entirely on the sentences. I write in the mornings, never more than three hours, because after that the quality drops off sharply. I used to force myself to keep going, and I always regretted it the next day. Reviews I read once and then never again. Early in my career I let a bad review paralyse me for months, and I resolved that it would never happen again.`,
      },
      {
        title: 'Inés Barroso',
        text: `For me, the hardest part is not starting but finishing. I can happily spend years on a first draft, adding scenes and characters, and I always have to be dragged, more or less kicking and screaming, towards the end. My editor has learned to set firm deadlines, which I resent at the time and am grateful for afterwards. I write in a small room with no internet connection, which sounds virtuous but is really an admission of weakness: if I can check my email, I will. I read a great deal while I'm writing, though never fiction in the same genre as the book I'm working on. I find it impossible not to start imitating whatever I'm reading.`,
      },
      {
        title: 'Tom Ashworth',
        text: `I came to writing late, after twenty years as a teacher, and I think that has made me less precious about it than some of my colleagues. Writing is a job, and I approach it like one: I'm at my desk by nine and I stop at five, whether or not things have gone well. Inspiration is overrated; most of my best ideas have come in the middle of a dull afternoon when I was simply putting one sentence after another. I do pay close attention to reviews, perhaps more than is healthy, because I think criticism, even unfair criticism, usually contains something worth hearing. The one thing I cannot do is write about people I know. My family have been relieved to discover this.`,
      },
    ],
    questions: [
      { statement: 'describes deliberately limiting the length of a working session', answer: 1, explanation: 'Daniel escribe "never more than three hours" porque después baja la calidad.' },
      { statement: 'admits to taking advantage of external pressure to complete a book', answer: 2, explanation: 'Inés agradece las fechas límite de su editora, aunque le molesten en el momento.' },
      { statement: 'rejects the idea that good ideas depend on special moments', answer: 3, explanation: 'Tom: "Inspiration is overrated", sus mejores ideas llegan una tarde cualquiera.' },
      { statement: 'regards discarding material as a normal part of writing', answer: 0, explanation: 'Ruth tira mucho de lo que escribe y no lo considera esfuerzo perdido.' },
      { statement: 'says that a previous experience led to a firm change of habit', answer: 1, explanation: 'Daniel: una mala crítica le paralizó meses y decidió no volver a leerlas más de una vez.' },
      { statement: 'describes taking practical steps to avoid distraction', answer: 2, explanation: 'Inés escribe en una habitación sin internet porque si puede mirar el correo, lo mira.' },
      { statement: 'suggests that a previous profession influences the way they work', answer: 1, explanation: 'Daniel se formó como arquitecto "and I think that shows": lo planifica todo.' },
      { statement: 'believes that even negative comments can be valuable', answer: 3, explanation: 'Tom: la crítica, incluso injusta, "usually contains something worth hearing".' },
      { statement: 'expresses some frustration with the expectations of the publishing industry', answer: 0, explanation: 'Ruth se queja de que los editores exijan una sinopsis detallada antes de comprometerse.' },
      { statement: 'avoids certain books because of their influence on their writing', answer: 2, explanation: 'Inés no lee ficción del mismo género porque acaba imitándola.' },
    ],
  },
  {
    id: 'c2-rd7-02',
    kind: 'matching',
    title: 'The future of the city',
    focus: 'Cinco expertos sobre las ciudades',
    intro: 'You are going to read five experts\' views on how cities should change. For questions 1–10, choose from the experts (A–E). The experts may be chosen more than once.',
    sections: [
      {
        title: 'An urban planner',
        text: `The idea of the "fifteen-minute city", where everything you need is within a short walk or cycle ride, has become fashionable, and rightly so. But we should be honest about how difficult it is to achieve in cities that were designed around the car. It isn't simply a matter of building cycle lanes. It means rethinking zoning laws that separate housing from shops and workplaces, and that is a slow, politically fraught process. I'm optimistic, but I'd caution against expecting results within a single electoral cycle.`,
      },
      {
        title: 'An architect',
        text: `What frustrates me is how much perfectly good building stock we demolish. Every time a structure is knocked down and replaced, an enormous amount of carbon is released, both in the demolition and in the manufacture of new materials. In most cases, adapting existing buildings would be cheaper and greener. The obstacle is largely cultural: developers and planners still tend to see a new building as a sign of progress and an old one as a problem to be solved.`,
      },
      {
        title: 'An ecologist',
        text: `Cities are often thought of as the opposite of nature, but some urban areas now support a greater variety of species than the farmland around them. Parks, gardens, railway embankments and even rooftops can be valuable habitats if they are managed sensitively. The key is to resist the urge to tidy everything. A neatly mown lawn is almost worthless to wildlife; a patch of long grass and wildflowers can be extraordinarily rich. Residents need to be persuaded that what looks untidy is often what is most alive.`,
      },
      {
        title: 'A sociologist',
        text: `Much of the debate about cities focuses on buildings and transport, but what really matters is how people relate to one another. The most successful neighbourhoods are those with plenty of places where people bump into each other informally: markets, libraries, benches, even launderettes. These "third places" are under threat from rising rents and the move online. When they disappear, loneliness rises, and that has real costs for public health. Planners should treat them as essential infrastructure, not optional extras.`,
      },
      {
        title: 'A transport engineer',
        text: `There's a tendency to treat technology as a magic solution. Self-driving cars, for example, are often presented as the answer to congestion. I'm sceptical. If they make car travel cheaper and more convenient, people will simply travel more, and we'll end up with just as much traffic. The evidence from a century of road building is clear: increase capacity and demand rises to fill it. The most effective measures are often the least glamorous: reliable buses, safe pavements and sensible pricing of road space.`,
      },
    ],
    questions: [
      { statement: 'warns that a popular idea may take longer to implement than people hope', answer: 0, explanation: 'El urbanista avisa de que la ciudad de quince minutos no se conseguirá en un solo mandato.' },
      { statement: 'argues that public attitudes need to change for an approach to succeed', answer: 2, explanation: 'La ecóloga dice que hay que convencer a los vecinos de que lo desordenado suele ser lo más vivo.' },
      { statement: 'suggests that a proposed solution could make a problem worse', answer: 4, explanation: 'El ingeniero cree que los coches autónomos harían viajar más y habría el mismo tráfico.' },
      { statement: 'highlights the environmental cost of replacing structures', answer: 1, explanation: 'La arquitecta explica el carbono liberado al derribar y construir de nuevo.' },
      { statement: 'links the loss of certain places to a health problem', answer: 3, explanation: 'El sociólogo relaciona la desaparición de los "third places" con más soledad y costes de salud.' },
      { statement: 'refers to historical evidence to support their view', answer: 4, explanation: '"The evidence from a century of road building is clear."' },
      { statement: 'says that a change in regulations is required', answer: 0, explanation: 'Hay que replantear las leyes de zonificación que separan viviendas de tiendas y trabajos.' },
      { statement: 'believes that professionals hold mistaken assumptions about what represents progress', answer: 1, explanation: 'Los promotores y urbanistas ven lo nuevo como progreso y lo viejo como un problema.' },
      { statement: 'challenges a common view of the relationship between cities and nature', answer: 2, explanation: 'Las ciudades se ven como lo contrario de la naturaleza, pero algunas tienen más especies que el campo.' },
      { statement: 'thinks that simple, unexciting measures are often the most effective', answer: 4, explanation: '"The most effective measures are often the least glamorous."' },
    ],
  },
  {
    id: 'c2-rd7-03',
    kind: 'matching',
    title: 'Learning an instrument as an adult',
    focus: 'Cuatro adultos aprenden música',
    intro: 'You are going to read four people describing their experience of learning a musical instrument as adults. For questions 1–10, choose from the people (A–D). The people may be chosen more than once.',
    sections: [
      {
        title: 'Priya, cello',
        text: `I'd wanted to play the cello since I was a child, but my parents couldn't afford lessons. When I finally started, at forty-five, I was shocked by how physically demanding it was. My hands ached for weeks, and I had to learn to sit in a completely new way. What kept me going was joining an amateur orchestra much earlier than my teacher thought wise. I was by far the weakest player, and I spent most rehearsals pretending to play the hardest passages. But being surrounded by the sound of the whole orchestra was so thrilling that I practised twice as hard.`,
      },
      {
        title: 'Simon, piano',
        text: `I'd had lessons as a boy and given up at fourteen, so in a sense I was returning rather than starting. That turned out to be a mixed blessing. My fingers remembered things my brain had forgotten, which was encouraging, but I also had a lot of bad habits to unlearn. My current teacher is younger than my daughter, which I found slightly humiliating at first. Now I think it's an advantage: she has no preconceptions about what a man of my age should or shouldn't be able to do.`,
      },
      {
        title: 'Hannah, saxophone',
        text: `I chose the saxophone almost at random, after hearing a busker in the street, and for the first few months I nearly gave up. The noise I produced was so awful that my neighbours complained. What made the difference was finding an online community of adult learners. We post recordings of ourselves and comment on each other's progress, and the encouragement is wonderful. I've never met any of them, but I'd describe some as friends. I'll probably never be very good, and I've made my peace with that. Playing has become a way of switching off from work, and that's enough.`,
      },
      {
        title: 'Marcus, violin',
        text: `I'm a scientist by profession, and I approached the violin as I would a research project. I read books on the psychology of practice and kept a detailed log of everything I did. Some of that was useful; some, I now realise, was a way of avoiding the actual work of playing. My teacher eventually told me, quite sharply, to stop analysing and start listening. It was the best advice I've ever been given. The other thing I've learned is that progress is not a straight line. There were months when I seemed to get worse, and then, suddenly, something would click.`,
      },
    ],
    questions: [
      { statement: 'was surprised by the physical effort involved', answer: 0, explanation: 'Priya se sorprendió de lo exigente físicamente que era el chelo.' },
      { statement: 'benefited from support from people they have never met in person', answer: 2, explanation: 'Hannah encontró una comunidad online de adultos que nunca ha conocido en persona.' },
      { statement: 'was given advice that changed their approach', answer: 3, explanation: 'El profesor de Marcus le dijo que dejara de analizar y escuchara: "the best advice I\'ve ever been given".' },
      { statement: 'has accepted that they will not reach a high level', answer: 2, explanation: 'Hannah: "I\'ll probably never be very good, and I\'ve made my peace with that."' },
      { statement: 'initially felt uncomfortable about the age of their teacher', answer: 1, explanation: 'Simon se sintió algo humillado porque su profesora es más joven que su hija.' },
      { statement: 'took a step earlier than recommended', answer: 0, explanation: 'Priya entró en una orquesta "much earlier than my teacher thought wise".' },
      { statement: 'found that previous experience brought disadvantages as well as advantages', answer: 1, explanation: 'Simon: "a mixed blessing"; sus dedos recordaban, pero tenía malos hábitos.' },
      { statement: 'recognises that some of their preparation was a form of avoidance', answer: 3, explanation: 'Marcus admite que su análisis "was a way of avoiding the actual work of playing".' },
      { statement: 'describes progress as uneven', answer: 3, explanation: 'Marcus: "progress is not a straight line".' },
      { statement: 'chose their instrument without much thought', answer: 2, explanation: 'Hannah eligió el saxofón "almost at random" tras oír a un músico callejero.' },
    ],
  },
]

export const c2Part7: MatchingExercise[] = [...c2Part7A, ...c2Part7B]
