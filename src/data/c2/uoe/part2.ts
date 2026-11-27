import type { OpenClozeExercise } from '../../../types'

// C2 Use of English Part 2: 8 huecos, una palabra por hueco.
export const c2Part2: OpenClozeExercise[] = [
  {
    id: 'c2-uoe2-01',
    kind: 'open-cloze',
    title: 'The myth of the lone genius',
    focus: 'Estructuras y expresiones fijas',
    text: `We like to imagine that great discoveries are made by solitary geniuses working in isolation. Rarely, {1}, is this the case. Even Isaac Newton, {2} famously claimed to have seen further by "standing on the shoulders of giants", relied heavily on the work of others.

Historians of science increasingly argue that breakthroughs are the product of networks rather than individuals. {3} the same idea occurs to several people at roughly the same time, it is usually because the necessary knowledge has become available to all of them. This would explain why so {4} inventions, from the telephone to calculus, were the subject of bitter disputes over who got there first.

None of this is to deny that some individuals are exceptionally gifted. But the myth of the lone genius does real harm, {5} only because it discourages collaboration. If we believe that brilliance is an inborn quality, we are less likely to invest in the teams and institutions on {6} progress actually depends. {7} all its romantic appeal, the story of the solitary hero is, at best, a half-truth, and at {8}, a dangerous distortion.`,
    gaps: [
      { answers: ['however'], explanation: 'Contraste con lo anterior, entre comas en medio de la frase: "Rarely, however, is this the case". Fíjate también en la inversión tras "Rarely".' },
      { answers: ['who'], explanation: 'Relativo explicativo (entre comas) referido a una persona: who.' },
      { answers: ['When', 'If', 'Where', 'Whenever'], explanation: 'Oración temporal o condicional: "When the same idea occurs to several people…". También valen If, Where o Whenever.' },
      { answers: ['many'], explanation: '"So many + sustantivo contable plural": tantos inventos.' },
      { answers: ['not'], explanation: '"Not only because…": aunque solo sea porque… Aquí, "does real harm, not only because…", no solo porque.' },
      { answers: ['which'], explanation: 'Relativo con preposición delante: "on which progress depends" (depend on). Detrás de preposición no se puede usar "that".' },
      { answers: ['For'], explanation: '"For all its romantic appeal": a pesar de todo su atractivo romántico. Expresión de concesión.' },
      { answers: ['worst'], explanation: '"At best…, at worst…": en el mejor de los casos…, en el peor…' },
    ],
  },
  {
    id: 'c2-uoe2-02',
    kind: 'open-cloze',
    title: 'Why we keep diaries',
    focus: 'Gramática avanzada',
    text: `There is something faintly old-fashioned about keeping a diary, and yet millions of people continue to do so. Some write every night without fail; {1} pick up their notebooks only in moments of crisis. What they share is a belief that putting experience into words somehow makes it easier to bear.

Psychologists have found that this belief is {2} without foundation. In a series of studies, people who wrote about difficult events for just fifteen minutes a day reported fewer visits to the doctor than those {3} wrote about neutral topics. The benefit seems to come not from simply venting emotion, but from the effort of organising chaotic feelings into a coherent story.

Diaries are, of course, valuable for another reason: they preserve a record of the past that would {4} be lost. Historians prize the private journals of ordinary people precisely {5} they reveal what official documents leave out. Many diarists insist that they write for {6} but themselves, yet it is hard not to suspect that a good number secretly hope to be read one day. {7} as it may seem, the most private form of writing may also be the one most concerned {8} posterity.`,
    gaps: [
      { answers: ['others'], explanation: '"Some…; others…": unos…; otros… Como pronombre, "others" (sin sustantivo detrás).' },
      { answers: ['not'], explanation: '"Not without foundation": no carece de fundamento. Doble negación para afirmar con cautela.' },
      { answers: ['who', 'that'], explanation: 'Relativo especificativo referido a personas: "those who wrote…". También vale "that".' },
      { answers: ['otherwise'], explanation: '"Would otherwise be lost": que de otro modo se perdería.' },
      { answers: ['because'], explanation: '"Precisely because…": precisamente porque…' },
      { answers: ['nobody', 'no-one', 'none'], explanation: '"Write for nobody but themselves": no escribir para nadie más que para sí mismos.' },
      { answers: ['Strange', 'Odd', 'Paradoxical', 'Ironic', 'Surprising', 'Curious'], explanation: 'Concesiva con inversión: "Strange as it may seem" = por extraño que parezca. Valen otros adjetivos con ese sentido (Odd, Paradoxical, Ironic…).' },
      { answers: ['with'], explanation: '"Be concerned with": tener que ver con, preocuparse por (un tema).' },
    ],
  },
  {
    id: 'c2-uoe2-03',
    kind: 'open-cloze',
    title: 'The economics of queuing',
    focus: 'Conectores y comparativas',
    text: `Nobody enjoys waiting in a queue, but research suggests that the misery we experience depends less on how long we wait {1} on how the wait feels. An unexplained delay of ten minutes can seem far longer {2} a twenty-minute wait whose cause is clearly understood.

This insight has not been lost {3} businesses. When passengers at one airport complained about long waits for their luggage, the airport did not speed up the baggage handling. Instead, it moved the arrival gates further away, {4} that passengers spent more time walking and less time standing at the carousel. Complaints fell almost overnight.

Fairness matters too. People will tolerate a long wait {5} long as they believe the system is just; what they cannot bear is the sight of someone pushing in. {6} is why a single queue feeding several counters, although no faster on average, is generally preferred to separate lines. The more uncertain a wait is, the {7} anxious we become, and the more we resent it. In {8} words, the psychology of queuing is as important as its mathematics.`,
    gaps: [
      { answers: ['than'], explanation: '"Less on X than on Y": depende menos de X que de Y. El comparativo pide "than".' },
      { answers: ['than'], explanation: '"Far longer than…": mucho más largo que.' },
      { answers: ['on', 'upon'], explanation: '"Be lost on someone": pasar desapercibido para alguien. "This insight has not been lost on businesses" = las empresas se han dado cuenta.' },
      { answers: ['so'], explanation: '"So that": para que. Expresa finalidad.' },
      { answers: ['as', 'so'], explanation: '"As long as": siempre que, con tal de que.' },
      { answers: ['That', 'This'], explanation: '"That is why…": por eso. Retoma la idea anterior.' },
      { answers: ['more'], explanation: 'Comparativa doble: "The more uncertain…, the more anxious…".' },
      { answers: ['other'], explanation: '"In other words": dicho de otro modo.' },
    ],
  },
  {
    id: 'c2-uoe2-04',
    kind: 'open-cloze',
    title: 'Silent films',
    focus: 'Inversión y relativos',
    text: `When sound arrived in cinema in the late 1920s, few people mourned the passing of the silent film. Audiences flocked to the new "talkies", and within a few years silent films had all {1} disappeared. Many of them were simply thrown away; {2} is estimated that around three quarters of all silent films ever made have been lost for ever.

{3} then, the silent era has enjoyed a remarkable revival. Restored films are shown in packed cinemas, often accompanied by live orchestras, and audiences are frequently surprised by how sophisticated they are. Far {4} being primitive, the best silent films developed a visual language of extraordinary subtlety. Deprived of dialogue, directors had to tell their stories through faces, gestures and composition, a discipline {5} which, some critics argue, modern cinema could learn a great deal.

Not {6} did silent films travel easily across borders, since the intertitles could simply be translated, but they also gave rise {7} a generation of performers whose expressive power has rarely been matched. Charlie Chaplin, for one, resisted sound for years, convinced that the Tramp would lose his universal appeal {8} he ever spoke.`,
    gaps: [
      { answers: ['but'], explanation: '"All but": casi. "Had all but disappeared" = prácticamente habían desaparecido.' },
      { answers: ['it'], explanation: 'Pasiva impersonal: "It is estimated that…".' },
      { answers: ['Since'], explanation: '"Since then" + present perfect: desde entonces.' },
      { answers: ['from'], explanation: '"Far from + -ing": lejos de ser, en absoluto.' },
      { answers: ['from'], explanation: '"Learn from something": aprender de algo. Con la preposición delante del relativo: "a discipline from which… modern cinema could learn".' },
      { answers: ['only'], explanation: '"Not only… but also" con inversión: "Not only did silent films travel easily…".' },
      { answers: ['to'], explanation: '"Give rise to": dar lugar a.' },
      { answers: ['if', 'once', 'should', 'were'], explanation: '"If he ever spoke": si alguna vez hablaba. También "once" (en cuanto).' },
    ],
  },
  {
    id: 'c2-uoe2-05',
    kind: 'open-cloze',
    title: 'The power of habit',
    focus: 'Gramática mixta',
    text: `Much of what we do each day is not the result of conscious decisions {1} of habits we are barely aware of. Researchers estimate that as {2} as forty per cent of our daily actions are performed more or less automatically, from brushing our teeth to checking our phones.

Habits form because the brain is constantly looking for ways to save effort. Once a behaviour has been repeated often enough in the same context, it becomes linked to a cue, and the cue alone is enough to set it {3} motion. This is why it is so hard to break a bad habit by willpower alone: by the time we notice what we are doing, we have usually already done it.

The good news is that the same mechanism can be put to good {4}. Rather {5} relying on motivation, which tends to fade, experts recommend changing the environment so {6} the desired behaviour becomes the easiest option. Someone hoping to read more might leave a book on their pillow; someone trying to eat less sugar might simply stop buying it. Small changes like these may seem trivial, but {7} time they can transform a life. As one psychologist put it, we are what we repeatedly do, {8} or not we realise it.`,
    gaps: [
      { answers: ['but'], explanation: '"Not X but Y": no es X, sino Y.' },
      { answers: ['many', 'much'], explanation: '"As many as + número": nada menos que. Con porcentajes también se oye "as much as".' },
      { answers: ['in'], explanation: '"Set something in motion": poner algo en marcha.' },
      { answers: ['use'], explanation: '"Put something to good use": darle un buen uso a algo.' },
      { answers: ['than'], explanation: '"Rather than + -ing": en lugar de.' },
      { answers: ['that'], explanation: '"So that": de modo que.' },
      { answers: ['over', 'in', 'with'], explanation: '"Over time": con el tiempo. También "in time" o "with time".' },
      { answers: ['whether'], explanation: '"Whether or not": tanto si… como si no.' },
    ],
  },
  {
    id: 'c2-uoe2-06',
    kind: 'open-cloze',
    title: 'A language on the brink',
    focus: 'Expresiones fijas y concesión',
    text: `Of the roughly seven thousand languages spoken in the world today, as many as half may have disappeared {1} the end of the century. Most are spoken by small communities, and when the last fluent speakers die, a unique way of seeing the world dies {2} them.

Linguists working to document endangered languages face a race against time. In many cases, the youngest speakers are already in their seventies, and their children and grandchildren have grown up speaking a more dominant language. {3} is not that parents deliberately abandon their mother tongue; rather, they often believe, rightly or wrongly, that a global language will give their children a better chance in life.

Yet there are grounds for hope. Welsh, Hebrew and Maori, to name {4} a few, have all been revived after periods of decline, thanks to schools, broadcasting and sheer determination. Technology, {5} often blamed for the spread of English, can also help: smartphone apps and online dictionaries now exist for languages with only a few hundred speakers. No amount of effort, however, can save a language {6} its community wants to keep speaking it. {7} the end of the day, a language lives only for {8} long as people choose to use it.`,
    gaps: [
      { answers: ['by'], explanation: '"By the end of the century" con futuro perfecto: para finales de siglo.' },
      { answers: ['with'], explanation: '"Die with them": muere con ellos.' },
      { answers: ['It'], explanation: '"It is not that…; rather…": no es que…, sino que… Estructura con "it" anticipatorio.' },
      { answers: ['but', 'just', 'only'], explanation: '"To name but a few": por nombrar solo algunos. También "just" u "only".' },
      { answers: ['so'], explanation: '"So often blamed for…": tantas veces acusada de…' },
      { answers: ['unless'], explanation: '"Unless": a menos que. Ningún esfuerzo salva una lengua si la comunidad no quiere hablarla.' },
      { answers: ['At'], explanation: '"At the end of the day": al fin y al cabo.' },
      { answers: ['as', 'so'], explanation: '"For as long as": mientras, durante todo el tiempo que.' },
    ],
  },
]
