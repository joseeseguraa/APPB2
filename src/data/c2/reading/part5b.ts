import type { ReadingMcExercise } from '../../../types'
import { rq } from '../../helpers'

// C2 Reading Part 5 (2.ª tanda).
export const c2Part5B: ReadingMcExercise[] = [
  {
    id: 'c2-rd5-04',
    kind: 'reading-mc',
    title: 'Translating silence',
    focus: 'Ensayo sobre la traducción',
    text: `People sometimes ask me what the hardest part of translating poetry is, and they generally expect me to say rhyme, or metre, or puns. These are difficult, certainly, but they are difficulties of a technical kind, and technical problems tend to yield, eventually, to ingenuity and stubbornness. What defeats me far more often is silence: the things a poem chooses not to say.

Every language has its own economy of omission. In some, it is perfectly natural to leave out the subject of a sentence, so that a line may hover between "I", "you" and "we" without committing to any of them. English, by contrast, is a stubbornly explicit language. It demands to know who is doing what to whom, and it becomes restless when denied that information. To translate an ambiguous line into English is therefore often to resolve an ambiguity the poet deliberately preserved, and in doing so to make the poem smaller.

Translators have developed various strategies for dealing with this problem, none of them entirely satisfactory. One can add a footnote, which preserves the information at the cost of the poem's spell. One can choose an English construction that is itself ambiguous, though such constructions often sound awkward or archaic. Or one can simply accept the loss and try to compensate elsewhere, smuggling a comparable uncertainty into a different line. This last approach is the one I favour, though I recognise that it requires a degree of licence that some readers find alarming.

The charge most often levelled at translators is that of betrayal, and there is an old Italian pun to that effect which every translator is tired of hearing. I have come to think the charge is both true and beside the point. Every translation betrays its original, just as every performance of a piece of music betrays the score by making choices the composer left open. The question is not whether to betray but how to do so intelligently, and with love.

What I resist is the idea, popular among some of my colleagues, that the translator should be invisible: a clear pane of glass through which the original can be seen undistorted. It is a modest and attractive ideal, but it is also, I think, a kind of evasion. The glass is never clear. Every word I choose is coloured by my own reading, my own ear, my own limitations. Better, surely, to acknowledge this openly than to pretend to a neutrality no translator has ever achieved.

None of this makes the work less absorbing. If anything, the impossibility of the task is what keeps me at it. A perfect translation would be a kind of death, the end of the conversation between two languages. As long as something remains untranslatable, there is still something to do.`,
    questions: [
      rq(
        'Why does the writer find rhyme and metre less troublesome than silence?',
        'Problems of that kind can usually be solved with enough effort.',
        ['They rarely occur in the poems she translates.', 'Readers do not notice when they are lost.', 'Other translators have already solved them.'],
        'Son dificultades técnicas que "tend to yield, eventually, to ingenuity and stubbornness": acaban resolviéndose con esfuerzo.',
      ),
      rq(
        'What does the writer suggest about English in the second paragraph?',
        'Its demand for clarity can reduce the richness of a translated poem.',
        ['It is better suited to poetry than most languages.', 'It allows more ambiguity than other languages.', 'It has a smaller vocabulary than many languages.'],
        'El inglés exige saber quién hace qué; traducir una ambigüedad obliga a resolverla "and in doing so to make the poem smaller".',
      ),
      rq(
        'What is the writer\'s attitude to the strategy she favours?',
        'She acknowledges that it may make some readers uneasy.',
        ['She believes it is the only acceptable option.', 'She uses it only when footnotes are not possible.', 'She regards it as a temporary solution.'],
        'Reconoce que requiere "a degree of licence that some readers find alarming".',
      ),
      rq(
        'What does the writer mean when she says the charge of betrayal is "both true and beside the point"?',
        'Betrayal is unavoidable, so what matters is the way it is done.',
        ['Translators should apologise for the changes they make.', 'The charge is based on a misunderstanding of a pun.', 'Musicians are guilty of greater betrayals than translators.'],
        'Toda traducción traiciona; "the question is not whether to betray but how to do so intelligently".',
      ),
      rq(
        'Why does the writer reject the ideal of the "invisible" translator?',
        'It denies the influence that every translator inevitably has.',
        ['It makes translations less attractive to readers.', 'It is too ambitious for most translators.', 'It encourages translators to be careless.'],
        '"The glass is never clear": cada palabra está teñida por la lectura del traductor. Prefiere reconocerlo.',
      ),
      rq(
        'In the final paragraph, the writer suggests that the impossibility of perfect translation is',
        'a source of continuing motivation.',
        ['a reason to stop translating poetry.', 'something translators should hide.', 'a problem technology may soon solve.'],
        '"The impossibility of the task is what keeps me at it."',
      ),
    ],
  },
  {
    id: 'c2-rd5-05',
    kind: 'reading-mc',
    title: 'My father\'s workshop',
    focus: 'Memorias',
    text: `My father's workshop occupied a damp shed at the bottom of the garden, and for most of my childhood it was the one place I was absolutely forbidden to enter. The prohibition only made it more fascinating. Through the cobwebbed window I could see racks of chisels arranged by size, jars of screws sorted with a precision he applied to nothing else in his life, and, on the bench, whatever unfinished object currently absorbed him.

He was not a professional craftsman. By day he worked in an insurance office, a job he never once spoke about with enthusiasm, and I suspect the workshop was where he went to be the person the office did not require him to be. He made chairs, mostly, and the occasional cabinet, none of which he ever sold. Our house slowly filled with them, until my mother, with a patience I appreciated only later, began quietly giving them away to neighbours.

When I was twelve, the prohibition was lifted, without explanation, and I was invited in. I remember being disappointed. The place that had seemed so mysterious from outside turned out to be cramped and cold and smelled of linseed oil. My father, too, was different in there: quieter, almost shy, as though he had admitted me to a part of himself he was not sure I would like. He showed me how to sharpen a chisel, and I did it badly, and he did not correct me, which I found more unsettling than criticism would have been.

I went back, though, week after week, and gradually the silences between us stopped feeling awkward. We rarely talked about anything that mattered. Most of our conversations concerned the grain of a particular piece of wood or the merits of different glues. But I have come to think that those afternoons taught me more about my father than any conversation could have done. You learn a great deal about someone by watching what they do with their hands when they believe no one is judging them.

He died when I was in my thirties, and the task of clearing the shed fell to me. I had expected it to be painful, and it was, but not in the way I had imagined. What undid me was not the tools or the unfinished chair on the bench, but a small box I found on a high shelf. Inside, carefully labelled, were all the clumsy things I had made as a boy: a lopsided stool, a box whose lid did not quite fit, a spoon so badly carved it could not have held soup. He had kept every one.

I have a workshop of my own now, though I am a far worse craftsman than he was. My children are not allowed in. I tell them it is because of the sharp tools, and that is partly true.`,
    questions: [
      rq(
        'What does the writer imply about the jars of screws in the first paragraph?',
        'His father\'s orderliness in the workshop contrasted with the rest of his life.',
        ['His father was obsessed with tidiness in everything he did.', 'The workshop was the only tidy place in the house.', 'His father kept them as a hobby rather than for use.'],
        'Estaban ordenados "with a precision he applied to nothing else in his life": un orden que no tenía en el resto de su vida.',
      ),
      rq(
        'What does the writer suggest about his father\'s reasons for working in the shed?',
        'It allowed him to express a side of himself his job did not.',
        ['He hoped to earn extra money by selling furniture.', 'He wanted to escape from his wife and son.', 'He was preparing to become a professional craftsman.'],
        'Iba al taller "to be the person the office did not require him to be". Nunca vendió nada.',
      ),
      rq(
        'Why did the writer find his father\'s failure to correct him unsettling?',
        'It was unexpected and hard to interpret.',
        ['It suggested his father did not care about his progress.', 'It made him feel his father was angry with him.', 'It showed that his father was a poor teacher.'],
        'Dice que le inquietó más que una crítica: no sabía cómo interpretarlo, en un momento en que su padre estaba distinto, casi tímido.',
      ),
      rq(
        'What does the writer believe he gained from the afternoons in the workshop?',
        'An understanding of his father that words could not have given him.',
        ['A set of practical skills he later used professionally.', 'The ability to talk openly about his feelings.', 'A detailed knowledge of different types of wood.'],
        '"Those afternoons taught me more about my father than any conversation could have done."',
      ),
      rq(
        'Why did the box on the shelf affect the writer so deeply?',
        'It revealed how much his father had valued his efforts.',
        ['It reminded him how badly he had made things as a boy.', 'It contained his father\'s final unfinished work.', 'It showed that his father had planned to give it to him.'],
        'Su padre había guardado todas sus torpes creaciones de niño, cuidadosamente etiquetadas: mostraba cuánto las había valorado.',
      ),
      rq(
        'What does the final sentence of the text suggest?',
        'The writer is repeating his father\'s behaviour for more than practical reasons.',
        ['The writer\'s children are not interested in woodwork.', 'The writer regrets having had his own workshop.', 'The writer believes the tools are too dangerous for children.'],
        '"That is partly true": la seguridad no es el único motivo. Como su padre, protege un espacio propio y quizá el misterio que lo hizo tan especial.',
      ),
    ],
  },
  {
    id: 'c2-rd5-06',
    kind: 'reading-mc',
    title: 'The expert problem',
    focus: 'Artículo de divulgación',
    text: `It has become something of a cliché to observe that we live in an age of distrust in experts. Polls regularly show declining confidence in scientists, economists and public officials, and politicians have discovered that attacking "so-called experts" can be a reliable way of winning applause. The usual explanation is that this distrust is irrational, the product of misinformation and a growing hostility to knowledge. That explanation is not wrong, but it is incomplete.

Experts, after all, have not always covered themselves in glory. The economists who failed to foresee the financial crisis of 2008, the nutritionists who spent decades warning against dietary fat while saying little about sugar, the forecasters whose confident predictions turned out to be wildly off the mark: none of these episodes was invented by conspiracy theorists. A degree of scepticism towards expert pronouncements is not a symptom of ignorance. It is, in many cases, a reasonable response to experience.

The difficulty is that scepticism, once acquired, is hard to calibrate. Having learned that experts can be wrong, many people seem to have concluded that expert opinion is no more reliable than anybody else's. This is a little like deciding, after a bad meal, that a professional chef is no better at cooking than a random stranger. Experts are fallible, but they are not uniformly fallible, and the fact that they sometimes get things wrong tells us very little about how often they get things right.

Part of the problem lies in the way expertise is communicated. Scientists, in particular, have often been reluctant to admit uncertainty in public, for fear that any hint of doubt will be seized upon by opponents. The result is a style of communication that sounds more confident than the underlying evidence justifies. When the advice then changes, as advice based on evolving evidence inevitably does, the public feels misled, and trust erodes further.

There is a strong case, therefore, for a different approach, one in which experts are more open about what they do not know. Research suggests that people are more forgiving of uncertainty than is often assumed, provided it is explained honestly. A doctor who says "we are not sure, but on balance we think this is your best option" may command more lasting trust than one who promises certainty and fails to deliver it.

None of this will satisfy those for whom distrust of experts is less a conclusion than an identity. But for the much larger number of people who are simply confused, a little more candour might go a long way. Trust, like expertise itself, is not something that can be demanded; it has to be earned, and it can be lost far more quickly than it is gained.`,
    questions: [
      rq(
        'What is the writer\'s view of the usual explanation for distrust in experts?',
        'It is accurate as far as it goes but leaves something out.',
        ['It is entirely mistaken.', 'It is a conspiracy theory in itself.', 'It is supported by most experts.'],
        '"That explanation is not wrong, but it is incomplete."',
      ),
      rq(
        'Why does the writer mention the financial crisis and dietary advice?',
        'To show that some public scepticism has a basis in real events.',
        ['To argue that economists are less reliable than scientists.', 'To prove that experts are usually wrong.', 'To criticise conspiracy theorists for exaggerating.'],
        'Son errores reales: el escepticismo "is, in many cases, a reasonable response to experience".',
      ),
      rq(
        'What point does the writer make with the comparison to a chef?',
        'Occasional mistakes do not mean that expertise is worthless.',
        ['Experts should be judged on their worst performances.', 'People are unable to recognise genuine skill.', 'Professional chefs are often overrated.'],
        'Una mala comida no significa que un chef cocine igual que cualquiera: los errores ocasionales no anulan la pericia.',
      ),
      rq(
        'According to the fourth paragraph, why do scientists often sound overconfident?',
        'They worry that admitting doubt will be used against them.',
        ['They do not understand the limits of their research.', 'They are pressured by politicians to give clear answers.', 'They want to attract more funding for their work.'],
        'Por miedo a que "any hint of doubt will be seized upon by opponents".',
      ),
      rq(
        'What does the writer suggest about the doctor in the fifth paragraph?',
        'Honesty about uncertainty can build more durable trust.',
        ['Doctors should avoid expressing any doubts to patients.', 'Patients prefer doctors who make firm promises.', 'Doctors are more trusted than other experts.'],
        'Un médico que admite la incertidumbre "may command more lasting trust" que uno que promete certezas.',
      ),
      rq(
        'What does the writer imply about people for whom distrust is "an identity"?',
        'They are unlikely to be persuaded by greater openness.',
        ['They are the majority of those who distrust experts.', 'They have good reasons for their views.', 'They will eventually change their minds.'],
        'Dice que nada de esto les satisfará; la propuesta es para la mayoría que está simplemente confundida.',
      ),
    ],
  },
]
