import type { ReadingMcExercise } from '../../../types'
import { rq } from '../../helpers'
import { c2Part5B } from './part5b'

// C2 Reading Part 5: texto largo y 6 preguntas de 4 opciones (2 puntos cada una). Sin letras en las explicaciones.
const c2Part5A: ReadingMcExercise[] = [
  {
    id: 'c2-rd5-01',
    kind: 'reading-mc',
    title: 'In praise of the second-hand bookshop',
    focus: 'Ensayo personal',
    text: `There is a particular kind of silence that belongs only to second-hand bookshops. It is not the hushed reverence of a library, where silence is enforced, nor the anxious quiet of a waiting room. It is the silence of people absorbed, each lost in a private negotiation with the shelves. I have spent a good part of my life in such places, and I have come to believe that they offer something no algorithm can replicate.

When I buy a book online, I get what I asked for. That, of course, is precisely the problem. The recommendation engines that now shape so much of our reading are extraordinarily good at giving us more of what we already like, and extraordinarily bad at giving us what we did not know we wanted. A second-hand bookshop, by contrast, is a monument to accident. Its stock is determined not by market research but by the random tides of house clearances and deceased estates. You go in looking for a novel and come out with a treatise on beekeeping and a forgotten memoir by a Victorian governess.

I am aware that this sounds like the kind of nostalgia that is easy to mock, and I do not pretend that every such shop is a treasure house. Many are cramped, dusty and staffed by owners whose interest in customers is, at best, intermittent. One proprietor I knew used to sigh audibly whenever anyone asked for help, as though the request were a breach of some unwritten contract. Yet even he, once coaxed into conversation, would produce from behind the counter exactly the book you had not known how to ask for.

There is also the matter of the books themselves. A used book carries traces of its previous lives: a name on the flyleaf, a pencilled note in the margin, a bus ticket from 1974 marking a page. These are small things, but they remind us that reading is not a solitary act so much as a conversation stretching across time. I once found, inside a battered copy of a poetry anthology, a letter from a young man to his mother, written during the war. I never discovered what became of him, and I have never quite been able to throw the letter away.

It would be dishonest to claim that these shops are thriving. Rents rise, footfall falls, and every year a few more close their doors for good. Some survive by becoming cafés with books attached; others retreat online, where they are forced to compete on precisely the terms that make them pointless. I do not know how to save them, and I am suspicious of anyone who claims to. What I do know is that a town without one has lost something it will not easily recover: a place where it is still possible to be surprised.`,
    questions: [
      rq(
        'In the first paragraph, the writer contrasts the silence of second-hand bookshops with other kinds of silence in order to',
        'suggest that it reflects a distinctive kind of concentration.',
        ['argue that libraries are too strict about noise.', 'show that bookshop customers are often uneasy.', 'explain why he prefers to read in public places.'],
        'Dice que es "the silence of people absorbed, each lost in a private negotiation with the shelves": un tipo especial de concentración. No critica a las bibliotecas ni dice que los clientes estén incómodos (eso es la sala de espera).',
      ),
      rq(
        'What is the writer\'s main criticism of online recommendation systems?',
        'They rarely lead readers to anything unexpected.',
        ['They are often inaccurate about readers\' tastes.', 'They favour expensive books over cheap ones.', 'They are controlled by a few large companies.'],
        'Son "extraordinarily bad at giving us what we did not know we wanted": no nos llevan a lo inesperado. De hecho dice que aciertan mucho con nuestros gustos.',
      ),
      rq(
        'What does the writer suggest about the bookshop owner in the third paragraph?',
        'His unwelcoming manner concealed genuine expertise.',
        ['He deliberately hid his best books from customers.', 'He resented customers who did not buy anything.', 'He was typical of the owners the writer most admires.'],
        'Suspiraba cuando le pedían ayuda, pero, una vez en conversación, sacaba "exactly the book you had not known how to ask for": tras sus malos modos había un conocimiento real.',
      ),
      rq(
        'The writer mentions the letter he found in the poetry anthology to illustrate',
        'the sense of connection with earlier readers that used books provide.',
        ['how valuable old books can sometimes be.', 'his regret at not having researched its author.', 'the carelessness of people who sell their books.'],
        'Ilustra que leer es "a conversation stretching across time": las huellas de lectores anteriores. No habla de valor económico ni critica a quien vendió el libro.',
      ),
      rq(
        'In the final paragraph, what does the writer imply about bookshops that move online?',
        'They lose the very quality that makes them worth preserving.',
        ['They are more likely to survive than those that become cafés.', 'They offer customers a wider choice of books.', 'They are unfairly treated by internet retailers.'],
        'Compiten "on precisely the terms that make them pointless": pierden lo que las hace especiales, la sorpresa. No compara sus posibilidades con las de los cafés.',
      ),
      rq(
        'Which of the following best describes the writer\'s attitude throughout the text?',
        'Affectionate but realistic about the shops\' faults and prospects.',
        ['Angry at the public for abandoning bookshops.', 'Confident that bookshops will make a comeback.', 'Dismissive of people who prefer to read online.'],
        'Admite que muchas tiendas son incómodas y que están cerrando, y dice "I do not know how to save them", pero las defiende con cariño. No muestra enfado ni optimismo.',
      ),
    ],
  },
  {
    id: 'c2-rd5-02',
    kind: 'reading-mc',
    title: 'The reluctant mountaineer',
    focus: 'Narrativa de no ficción',
    text: `I have never understood the appeal of mountains. This is not a fashionable thing to admit, particularly to people who own expensive boots, and so for most of my adult life I have kept quiet about it. When friends returned from the Alps glowing with talk of ridges and summits, I nodded and asked appropriate questions, privately wondering why anyone would pay good money to be cold, tired and frightened in such spectacular surroundings.

It was, therefore, with some reluctance that I agreed to accompany my brother on what he described as "a gentle introduction" to Scottish hillwalking. My brother is a man for whom the word "gentle" has undergone a radical redefinition over the years. By the end of the first morning, having ascended what felt like several vertical miles through horizontal rain, I had concluded that he was either a sadist or a liar, and quite possibly both.

What I had not anticipated was the effect of exhaustion on my habitual cynicism. Somewhere around the third hour, my mind, which normally maintains a running commentary of complaint, simply fell silent. There was no room for anything except the next step, the next handhold, the next breath. I would not call it peace exactly; it was more like the absence of the need for peace. When, late in the afternoon, the cloud tore open and revealed the loch below us, glittering and impossibly far away, I found to my considerable embarrassment that I was close to tears.

My brother, to his credit, said nothing. He has the mountaineer's instinct for leaving people alone with their revelations, though I suspect he was quietly delighted. On the long descent, I tried to analyse what had happened and failed. It was not the view, beautiful as it was; I have seen better views from the window of a train. It had something to do with having earned it, with the sense that the landscape had been withheld and then, briefly, granted.

I should make it clear that I have not been converted. I still regard the purchase of specialist equipment with deep suspicion, and I continue to believe that anyone who describes sleeping in a tent as "fun" is either lying or has never slept in a bed. But I have stopped mocking my friends, at least out loud. And when my brother asked, a few weeks later, whether I might be interested in "something a bit more challenging", I was alarmed to hear myself say yes.`,
    questions: [
      rq(
        'Why had the writer kept quiet about his attitude to mountains?',
        'He felt it was socially awkward to admit.',
        ['He did not want to discourage his brother.', 'He was ashamed of being afraid of heights.', 'He had never been asked his opinion.'],
        '"This is not a fashionable thing to admit": le parecía socialmente incómodo reconocerlo ante gente entusiasta del monte.',
      ),
      rq(
        'What does the writer suggest about his brother\'s description of the walk as "a gentle introduction"?',
        'It reflected his brother\'s unusual standards rather than reality.',
        ['It was a deliberate attempt to trick him into coming.', 'It turned out to be accurate after the first morning.', 'It was intended as a joke the writer failed to understand.'],
        'Dice que para su hermano "gentle" ha sufrido "a radical redefinition": su idea de "suave" no es la normal. Lo de "sadist or a liar" es una exageración humorística, no una conclusión seria.',
      ),
      rq(
        'In the third paragraph, the writer describes how physical exhaustion',
        'temporarily silenced his usual negative thoughts.',
        ['made him feel deeply peaceful and content.', 'caused him to regret agreeing to the walk.', 'made him more aware of the beauty around him.'],
        '"My mind, which normally maintains a running commentary of complaint, simply fell silent." Aclara que no era exactamente paz.',
      ),
      rq(
        'Why was the writer embarrassed when the cloud cleared?',
        'His emotional reaction was out of character.',
        ['His brother noticed that he was crying.', 'The view was less impressive than he had expected.', 'He realised he had been wrong about his brother.'],
        'Estuvo a punto de llorar, algo impropio de alguien tan cínico como él. Su hermano no dijo nada.',
      ),
      rq(
        'What explanation does the writer offer for the strength of his reaction?',
        'The view felt like a reward for the effort he had made.',
        ['It was the most beautiful view he had ever seen.', 'He had been unable to see anything all day.', 'His brother had told him what to expect.'],
        '"It had something to do with having earned it": la sensación de haberse ganado la vista. Dice explícitamente que ha visto vistas mejores desde un tren.',
      ),
      rq(
        'How does the writer feel at the end of the text?',
        'Surprised to find his resistance weakening despite his reservations.',
        ['Determined to become a serious mountaineer.', 'Relieved that he will never have to go again.', 'Irritated that his friends were right all along.'],
        'Dice que no se ha convertido y mantiene sus reservas, pero se alarma al oírse aceptar un reto mayor: su resistencia flaquea.',
      ),
    ],
  },
  {
    id: 'c2-rd5-03',
    kind: 'reading-mc',
    title: 'The tyranny of choice',
    focus: 'Artículo de opinión',
    text: `A few years ago, I went into a supermarket to buy a jar of jam and came out, twenty minutes later, empty-handed. It was not that there was no jam. On the contrary, there were forty-seven varieties, arranged with a precision that suggested considerable thought on someone's part. I stood in front of them for a long time, weighing the merits of reduced sugar against those of "artisan" production, and eventually left in a state of mild despair.

I tell this story not because it is unusual but because it is so common. Most of us have had similar experiences, and psychologists have given the phenomenon a name: choice overload. The basic idea is that, beyond a certain point, more options do not make us happier. Instead, they make us anxious about choosing badly, more likely to regret the choice we make, and, as in my case, sometimes unable to choose at all.

This runs counter to a deeply held assumption of modern life, namely that freedom and choice are more or less the same thing, and that more of one must mean more of the other. Politicians promise us choice in schools and hospitals; companies boast of endless customisation. To suggest that people might be better off with fewer options is to sound paternalistic, even sinister. Who, after all, wants to be told what is good for them?

And yet the evidence is hard to ignore. In one well-known experiment, shoppers offered six kinds of jam were far more likely to buy one than those offered twenty-four. Similar effects have been found with pension plans, dating websites and even medical treatments. The pattern is consistent: when the stakes are high and the options numerous, people tend to delay, defer or default to whatever requires the least effort.

It would be wrong, however, to conclude that choice is simply bad. The research is more nuanced than the headlines suggest, and some later studies have failed to reproduce the original findings. What seems to matter is not the number of options in itself but how they are presented. Choices that are clearly organised, with sensible defaults and expert guidance, can be liberating rather than paralysing. The problem is not choice but choice without structure.

There is, perhaps, a broader lesson here. We tend to think of freedom as the absence of constraints, but a life with no constraints at all would be almost impossible to live. The art lies in choosing which choices to make, and in accepting that some decisions are better handed over to habit, tradition or trusted others. That is not a surrender of freedom. It may, on the contrary, be the condition for enjoying it. As for the jam, I now buy the same brand every time, and I have never been happier.`,
    questions: [
      rq(
        'Why does the writer begin with the story about the jam?',
        'To introduce a widespread experience with a personal example.',
        ['To show that supermarkets are badly organised.', 'To criticise the manufacturers of luxury products.', 'To suggest that he is unusually indecisive.'],
        'Dice que lo cuenta "not because it is unusual but because it is so common": es un ejemplo personal de algo que nos pasa a todos.',
      ),
      rq(
        'According to the second paragraph, what is one effect of having too many options?',
        'People become more inclined to feel dissatisfied with their decisions.',
        ['People spend more money than they intended.', 'People choose more carefully than before.', 'People rely more on the advice of experts.'],
        '"More likely to regret the choice we make": más probabilidad de arrepentirse de la decisión.',
      ),
      rq(
        'What point does the writer make in the third paragraph?',
        'Questioning the value of choice can seem disrespectful of personal freedom.',
        ['Politicians have reduced the choices available to people.', 'Companies offer less choice than they claim.', 'Most people prefer to be told what to do.'],
        'Sugerir menos opciones "is to sound paternalistic, even sinister": parece una falta de respeto a la libertad de cada uno.',
      ),
      rq(
        'What does the writer say about the research on choice overload?',
        'Its conclusions are less straightforward than is often reported.',
        ['It has been completely discredited by later studies.', 'It applies only to decisions about food.', 'It proves that people make better decisions with fewer options.'],
        '"The research is more nuanced than the headlines suggest": no es tan simple como se cuenta. Algunos estudios no la reprodujeron, pero no está "completely discredited".',
      ),
      rq(
        'In the fifth paragraph, the writer concludes that the key factor is',
        'the way in which options are organised and offered.',
        ['the total number of options available.', 'the importance of the decision being made.', 'the amount of time people have to decide.'],
        '"What seems to matter is not the number of options in itself but how they are presented."',
      ),
      rq(
        'What is the writer\'s view of freedom in the final paragraph?',
        'It depends partly on accepting some limits.',
        ['It is impossible to achieve in modern society.', 'It means being free from all constraints.', 'It is less important than happiness.'],
        'Dice que una vida sin límites sería invivible y que aceptar algunos "may be the condition for enjoying it".',
      ),
    ],
  },
]

export const c2Part5: ReadingMcExercise[] = [...c2Part5A, ...c2Part5B]
