import type { GappedTextExercise } from '../../../types'
import { gapped } from '../../helpers'
import { c2Part6B } from './part6b'

// C2 Reading Part 6: 7 huecos y 8 párrafos (sobra el último de la lista). gapped() los baraja: sin letras en las explicaciones.
const c2Part6A: GappedTextExercise[] = [
  {
    id: 'c2-rd6-01',
    kind: 'gapped-text',
    unit: 'paragraph',
    title: 'The lighthouse keepers',
    focus: 'Historia: hilo cronológico',
    text: `For almost two centuries, the lighthouses that ring the coast of Britain were tended by keepers who lived in conditions of extraordinary isolation. Their job was simple to describe and exhausting to perform: to keep the light burning from dusk until dawn, whatever the weather, so that ships could find their way past the rocks.

{1}

Life on the most remote rock towers was particularly harsh. Keepers worked in teams of three, spending two months at a time on a structure no bigger than a large chimney, with no way of leaving until the relief boat arrived. In bad weather, that could mean weeks of delay.

{2}

Not surprisingly, the authorities paid close attention to the relationships between keepers. Men were assigned to stations with some thought as to whether their temperaments would suit one another, and anyone who showed signs of being unable to cope was quietly moved to a shore station.

{3}

Yet many former keepers remember the life with real affection. They speak of the beauty of storms seen from the safety of the lantern room, of seabirds and seals and the slow turning of the seasons. Several took up painting or writing during their long watches; one became an accomplished violinist.

{4}

All this began to change in the 1970s, when the lighthouse authorities started to replace keepers with automatic equipment. The new lamps could be monitored from a control centre hundreds of miles away, and they did not need relief boats, wages or pensions.

{5}

Opposition was fierce but short-lived. Fishermen and sailors argued that no machine could replace the trained eye of a keeper who might spot a vessel in trouble and raise the alarm. The authorities replied, with some justification, that modern navigation systems had made such interventions increasingly rare.

{6}

Today, many former lighthouse cottages have been converted into holiday homes, and visitors pay to experience a sanitised version of the solitude the keepers endured. Some of the rock towers are open to the public on calm summer days, when the crossing is safe.

{7}

Perhaps that is fitting. The keepers' greatest achievement, after all, was not anything they did but the disasters that never happened because they were there. Their legacy, like their work, is largely invisible.`,
    ...gapped(
      'c2-rd6-01',
      [
        'The task involved far more than lighting a lamp. The lenses had to be polished daily, the clockwork that turned them wound every few hours, and the fog signal sounded, sometimes for days on end. Keepers also recorded the weather and reported passing ships.',
        'Such delays were more than an inconvenience. Supplies could run dangerously low, and the strain of being confined with the same two companions for weeks on end tested even the most even-tempered of men. Arguments over trivial matters could escalate alarmingly.',
        'Even so, the records contain occasional hints of what isolation could do. Logbooks mention keepers who stopped speaking to their colleagues for weeks, and in one notorious case three men vanished from a Scottish station without trace, a mystery that has never been solved.',
        'These pursuits were not merely hobbies. For men who spent so many hours alone with their thoughts, they offered a way of filling the silence and keeping depression at bay. Several keepers have said that the job taught them to be comfortable in their own company in a way they have never lost.',
        'For the keepers themselves, the process was painful to watch. One by one, the stations were emptied, and men who had spent their working lives on the rocks found themselves redundant, often with skills that had no value anywhere else.',
        'By 1998, the last manned lighthouse in Britain had been automated. A way of life that had lasted for generations came to an end almost without public notice, marked only by a brief ceremony and a handful of newspaper articles.',
        'Few of those visitors, however, have much idea of what the keepers actually did. Information boards tend to focus on the engineering of the towers rather than the people who lived in them, and the keepers themselves, now elderly, are rarely asked to tell their stories.',
        'The keepers were also responsible for rescuing sailors, and many of them received medals for bravery. Their heroic exploits were celebrated in songs and newspaper stories throughout the nineteenth century.',
      ],
      [
        'Tras decir que el trabajo era sencillo de describir y agotador de hacer, este párrafo detalla las tareas ("far more than lighting a lamp").',
        '"Such delays" retoma la última frase anterior ("that could mean weeks of delay") y explica sus consecuencias, que conectan con la preocupación por las relaciones entre fareros del párrafo siguiente.',
        '"Even so": a pesar de las precauciones de las autoridades, hubo casos en que el aislamiento tuvo efectos graves. Después "Yet" introduce el contraste con los buenos recuerdos.',
        '"These pursuits" se refiere a pintar, escribir o tocar el violín, mencionados justo antes.',
        '"The process" es la automatización que acaba de describirse. El párrafo siguiente ("Opposition was fierce") sigue hablando de las reacciones.',
        'Tras la oposición "fierce but short-lived", este párrafo cierra el proceso: en 1998 se automatizó el último faro.',
        '"Those visitors" son los turistas del párrafo anterior. La idea de que nadie conoce su trabajo prepara la conclusión sobre un legado "largely invisible".',
      ],
    ),
  },
  {
    id: 'c2-rd6-02',
    kind: 'gapped-text',
    unit: 'paragraph',
    title: 'Learning to listen',
    focus: 'Experiencia personal: argumento',
    text: `For the first ten years of my career as a journalist, I believed that the key to a good interview was asking good questions. I prepared obsessively, arriving with pages of carefully worded queries designed to catch my subjects off guard. Some of my interviews were successful. Many more, I now realise, were not.

{1}

The person who finally showed me what I was doing wrong was an elderly fisherman I interviewed for a piece about a dying coastal village. I had my list, as always, and I worked through it methodically. He answered each question politely and briefly, and after forty minutes I had almost nothing I could use.

{2}

I did as he suggested, mostly out of desperation. For the next two hours he talked, and I listened, and the story that emerged was richer and stranger than anything I could have imagined. It was not the story I had come for, but it was a far better one.

{3}

It sounds obvious when put like that, but in practice it is remarkably difficult. Silence in a conversation creates a kind of pressure, and most of us rush to fill it. Journalists are particularly prone to this, partly from nerves and partly from a professional anxiety about wasting time.

{4}

Learning to resist that urge took years, and I am still not very good at it. But I began to notice that the most revealing moments in an interview often came after a pause, when the other person, sensing that I was not about to rescue them, decided to say something they had been holding back.

{5}

This is not to say that preparation is pointless. Knowing your subject thoroughly allows you to recognise when something important is being said, and to follow it up intelligently. The mistake I made was to treat my preparation as a script rather than a map.

{6}

Over time, I have also come to see that listening well is not a technique so much as an attitude. People can tell, very quickly, whether you are genuinely interested in what they have to say or simply waiting for your turn to speak. No amount of skill can disguise the latter.

{7}

The old fisherman died a few years after our conversation. I never told him how much he had taught me, and I regret that. But I think of him whenever I am tempted to interrupt, which is still, I am afraid, rather more often than I would like.`,
    ...gapped(
      'c2-rd6-02',
      [
        'The problem, though it took me a long time to see it, was that my questions were really about me. They demonstrated how much research I had done and how clever I was, but they left very little room for the people I was supposed to be listening to.',
        'Eventually, he put down his mug and looked at me with something like pity. "You\'ve come a long way," he said, "and you\'ve got a lot of questions. Why don\'t you put them away and let me tell you what actually happened here?"',
        'What I learned that afternoon was that the most important thing an interviewer can do is to stop talking. People will tell you extraordinary things if you give them the space to do so, but they will rarely volunteer them in response to a question.',
        'The result is that we often cut people off just as they are about to say something interesting. We finish their sentences, move on to the next question, or offer an opinion of our own, and the moment passes, usually without either party noticing.',
        'One woman, after a silence that seemed to go on for ever, told me about a family secret she had never shared with anyone, not even her husband. Afterwards, she said she had no idea why she had told me. I think she told me because I let her.',
        'A good map tells you where the interesting places are, but it does not dictate the route. I still prepare carefully, but I now try to hold my questions loosely, ready to abandon them the moment the conversation takes a more promising turn.',
        'This, I suspect, is why some of the best interviewers I know are not particularly brilliant people. What they share is a genuine curiosity about others, and a willingness to be surprised, which matters far more than intelligence or wit.',
        'Many of my colleagues agreed with this approach, and some of them had already been using it for years. We often discussed our methods in the pub after work, comparing notes on our most difficult interviews.',
      ],
      [
        'Tras admitir que muchas entrevistas no salieron bien, el párrafo explica "the problem": sus preguntas eran sobre él mismo.',
        'Después de cuarenta minutos sin nada útil, el pescador le propone guardar las preguntas. Así se entiende "I did as he suggested".',
        '"What I learned that afternoon" resume la lección de la escena anterior. Luego "It sounds obvious when put like that" se refiere a esa idea de dejar de hablar.',
        '"The result" es la consecuencia de rellenar los silencios por nervios, descrita justo antes. Después "that urge" retoma esa tendencia.',
        'Ejemplo concreto de un momento revelador tras una pausa, la idea del párrafo anterior.',
        '"A good map" retoma la metáfora "a script rather than a map" con la que acaba el párrafo anterior.',
        '"This… is why" conecta con la idea de que escuchar es una actitud, no una técnica, y la gente nota si te interesa o no.',
      ],
    ),
  },
  {
    id: 'c2-rd6-03',
    kind: 'gapped-text',
    unit: 'paragraph',
    title: 'The return of the night sky',
    focus: 'Divulgación: problema y solución',
    text: `Look up on a clear night from almost any town in Europe and you will see perhaps a few dozen stars. Our ancestors, gazing at the same sky, would have seen several thousand, along with the pale band of the Milky Way stretching from horizon to horizon. Most people alive today have never seen it at all.

{1}

The causes are not hard to identify. Street lamps, illuminated advertising, sports grounds and security lighting all pour light into the atmosphere, where it is scattered by dust and moisture to create a dull orange glow that can be seen from a hundred kilometres away.

{2}

For astronomers, the consequences are obvious, and observatories have long been forced to relocate to ever more remote mountaintops. But the effects extend far beyond the scientific community. Biologists have documented a wide range of ways in which artificial light disrupts the natural world.

{3}

Humans are not immune either. Our bodies have evolved to respond to the daily cycle of light and darkness, and exposure to bright light at night has been linked to poor sleep and a range of other health problems, although the evidence on some of these remains contested.

{4}

The encouraging news is that, unlike many environmental problems, light pollution is relatively easy to fix. Unlike carbon dioxide, light does not linger in the atmosphere. Switch off a lamp, or redirect it, and the effect is immediate.

{5}

Several towns have already shown what can be done. By replacing old street lamps with shielded fittings that direct light downwards, and by dimming or switching off lighting in the small hours, they have cut their light output dramatically without any measurable increase in crime or accidents.

{6}

There are signs, too, that public attitudes are changing. "Dark sky" parks, where lighting is strictly controlled, have become popular destinations, and stargazing holidays are a growing niche in the tourism industry.

{7}

It would be naive to imagine that we will ever return to the skies our ancestors knew. But it is not unrealistic to hope that, within a generation, children in many towns may once again be able to step outside on a winter evening and see the Milky Way for themselves.`,
    ...gapped(
      'c2-rd6-03',
      [
        'This loss has happened remarkably quickly. A century ago, even city dwellers could see a reasonable number of stars on a good night. The spread of electric lighting since then has been so rapid that the change has taken place within living memory.',
        'Much of this light is wasted. Poorly designed fittings send a large proportion of their output sideways or upwards, where it illuminates nothing except the underside of clouds. Estimates suggest that around a third of all outdoor lighting serves no useful purpose.',
        'Migrating birds, which navigate partly by the stars, are drawn off course by brightly lit buildings, sometimes with fatal results. Insects gather around street lamps in vast numbers, with knock-on effects for the animals that feed on them, and sea turtles hatching on lit beaches crawl inland instead of towards the sea.',
        'What is less disputed is that darkness has a value of its own. Many people describe the experience of seeing a truly dark sky for the first time as profoundly moving, a reminder of our place in a universe far larger than our everyday concerns.',
        'Moreover, the solutions often save money. Lighting accounts for a significant share of many councils\' electricity bills, and modern, well-directed lamps use far less energy than the fittings they replace. Reducing light pollution is one of the rare environmental measures that pays for itself.',
        'Such results have helped to overcome one of the main objections to reducing lighting: the fear that darker streets will be less safe. In practice, glare from badly designed lamps can actually make it harder to see, and there is little evidence that more light means less crime.',
        'These developments matter because they give darkness an economic value that local authorities can recognise. A sky full of stars, it turns out, can attract visitors and money in the same way as a beautiful coastline or a historic town.',
        'Astronomers have now developed telescopes that can see through light pollution, so the problem no longer affects their work. Many observatories have returned to sites near major cities.',
      ],
      [
        '"This loss" se refiere a que la mayoría nunca ha visto la Vía Láctea. Explica lo rápido que ha ocurrido, antes de hablar de las causas.',
        'Tras explicar las causas, el párrafo añade que gran parte de esa luz se desperdicia. Después se pasa a las consecuencias.',
        'Desarrolla "a wide range of ways in which artificial light disrupts the natural world" con ejemplos: aves, insectos, tortugas. Luego "Humans are not immune either" pasa a las personas.',
        '"What is less disputed" contrasta con "the evidence on some of these remains contested", al final del párrafo anterior.',
        '"Moreover" añade otra ventaja a lo fácil que es solucionarlo: además, ahorra dinero.',
        '"Such results" retoma lo conseguido por esas ciudades "without any measurable increase in crime".',
        '"These developments" son los parques "dark sky" y el turismo de estrellas mencionados justo antes.',
      ],
    ),
  },
]

export const c2Part6: GappedTextExercise[] = [...c2Part6A, ...c2Part6B]
