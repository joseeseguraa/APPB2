import type { PartInfo } from '../../../types'
import { ch, er, g } from '../../helpers'

// C2 Vocabulary (3): temas.

export const c2Mind: PartInfo = {
  slug: 'mind-and-emotions',
  name: 'The mind & emotions',
  nameEs: 'La mente y las emociones',
  summary: 'ambivalent, apprehensive, elated, resilience, wallow in',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Emociones con matiz',
      points: [
        'ambivalent (con sentimientos encontrados) · apprehensive (inquieto ante algo futuro) · elated (eufórico) · disillusioned (desengañado) · indignant (indignado) · wistful (melancólico, nostálgico) · complacent (autocomplaciente, confiado en exceso) · exasperated.',
      ],
    },
    {
      title: 'Mente y conducta',
      points: [
        'resilience (resiliencia) · cognitive bias · wishful thinking (hacerse ilusiones) · a sense of foreboding (mal presentimiento) · cognitive dissonance.',
        'wallow in self-pity (regodearse en la autocompasión) · bottle up your feelings (reprimir) · keep a level head · be at your wits\' end (no saber qué más hacer) · come to terms with (asumir).',
      ],
      examples: [{ en: 'She felt ambivalent about moving abroad.' }, { en: 'It took him years to come to terms with the loss.' }],
    },
  ],
  exercises: [
    {
      id: 'c2-vo-mi-1',
      kind: 'choice',
      title: 'Elige la palabra',
      focus: 'Emociones',
      items: [
        ch('She was ___ when she heard she\'d won the scholarship.', 'elated', ['apprehensive', 'wistful'], 'Eufórica: elated.'),
        ch('I feel ___ about the job offer: excited but also unsure.', 'ambivalent', ['indignant', 'complacent'], 'Sentimientos encontrados: ambivalent.'),
        ch('After so many broken promises, voters are ___.', 'disillusioned', ['elated', 'relieved'], 'Desengañados: disillusioned.'),
        ch('Don\'t become ___ just because you\'re ahead. The match isn\'t over.', 'complacent', ['compliant', 'complicit'], 'Confiado en exceso: complacent.'),
        ch('She smiled ___, remembering her childhood.', 'wistfully', ['furiously', 'anxiously'], 'Con nostalgia: wistfully.'),
        ch('I\'m at my wits\' ___. I\'ve tried everything.', 'end', ['limit', 'edge'], '"At your wits\' end".'),
      ],
    },
    {
      id: 'c2-vo-mi-2',
      kind: 'gap',
      title: 'Completa',
      focus: 'Mente y conducta',
      items: [
        g('It\'s unhealthy to bottle ___ your emotions.', ['up'], '"Bottle up": reprimir.'),
        g('He spent weeks wallowing ___ self-pity.', ['in'], '"Wallow in".'),
        g('She has shown remarkable ___ after the accident. (resilient)', ['resilience'], 'Sustantivo: resilience.'),
        g('Hoping the problem will disappear is just wishful ___.', ['thinking'], '"Wishful thinking".'),
        g('It took her a long time to come to ___ with the diagnosis.', ['terms'], '"Come to terms with".'),
        g('I had a sense of ___ as we entered the house. (mal presentimiento)', ['foreboding', 'dread'], '"A sense of foreboding".'),
      ],
    },
    {
      id: 'c2-vo-mi-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('She felt [apprehended] about the interview.', 'apprehensive', 'Inquieta: apprehensive. "Apprehended" es detenido.'),
        er('He was [indignated] at the accusation.', 'indignant', 'Adjetivo: indignant.'),
        er('Try to keep a level head in a crisis.', null, 'La frase es correcta.'),
        er('Voters are [disillusionated] with politics.', 'disillusioned', 'Adjetivo: disillusioned.'),
        er('He was [exasperating] by the constant delays.', 'exasperated', 'Cómo se siente: exasperated.'),
      ],
    },
  ],
}

export const c2Science: PartInfo = {
  slug: 'science-and-technology',
  name: 'Science & technology',
  nameEs: 'Ciencia y tecnología',
  summary: 'breakthrough, peer review, cutting-edge, obsolete, replicate',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Investigación',
      points: [
        'a breakthrough (avance decisivo) · a hypothesis · empirical evidence · peer review (revisión por pares) · replicate a study (reproducir) · a sample · a control group · findings · a correlation / a causal link · inconclusive results.',
      ],
    },
    {
      title: 'Tecnología',
      points: [
        'cutting-edge / state-of-the-art (de vanguardia) · obsolete (obsoleto) · disruptive (que transforma un sector) · user-friendly · cybersecurity · data breach (fuga de datos) · artificial intelligence · automation · to roll out (lanzar, implantar).',
      ],
      examples: [{ en: 'Other scientists have failed to replicate the results.' }, { en: 'The company is rolling out the new system next month.' }],
    },
  ],
  exercises: [
    {
      id: 'c2-vo-sc-1',
      kind: 'choice',
      title: 'Elige la palabra',
      focus: 'Ciencia y tecnología',
      items: [
        ch('Scientists have made a major ___ in cancer research.', 'breakthrough', ['break-in', 'outbreak'], 'Avance decisivo: breakthrough.'),
        ch('The study has not yet been ___ by other researchers.', 'replicated', ['remade', 'retold'], 'Reproducir un estudio: replicate.'),
        ch('The results were ___, so more research is needed.', 'inconclusive', ['conclusive', 'concluded'], 'No concluyentes: inconclusive.'),
        ch('Typewriters became ___ with the arrival of computers.', 'obsolete', ['absolute', 'obscure'], 'Obsoletas: obsolete.'),
        ch('The hospital uses ___ equipment.', 'state-of-the-art', ['state-of-the-time', 'up-to-the-art'], '"State-of-the-art": de vanguardia.'),
        ch('There is a ___ between smoking and lung disease.', 'causal link', ['casual link', 'cause chain'], 'Relación causal: causal link (ojo: casual = informal).'),
      ],
    },
    {
      id: 'c2-vo-sc-2',
      kind: 'gap',
      title: 'Completa',
      focus: 'Ciencia y tecnología',
      items: [
        g('All articles are subject to ___ review before publication.', ['peer'], '"Peer review".'),
        g('The company suffered a data ___ affecting millions of customers.', ['breach', 'leak'], '"Data breach": fuga de datos.'),
        g('The app is very user-___.', ['friendly'], '"User-friendly".'),
        g('The new system will be rolled ___ nationwide next year.', ['out'], '"Roll out": implantar.'),
        g('Half the patients were placed in a ___ group.', ['control'], '"Control group".'),
        g('There is little ___ evidence to support the claim. (basada en datos)', ['empirical', 'scientific', 'hard'], '"Empirical evidence".'),
      ],
    },
    {
      id: 'c2-vo-sc-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('There is a [casual] link between diet and heart disease.', 'causal', 'Causal (de causa), no casual.'),
        er('The researchers published their [founds] last week.', 'findings', 'Resultados: findings.'),
        er('Streaming has been a disruptive force in the music industry.', null, 'La frase es correcta.'),
        er('This model is now [obsolet].', 'obsolete', 'Ortografía: obsolete.'),
        er('They tested the [hypothesises] carefully.', 'hypotheses', 'Plural irregular: hypotheses.'),
      ],
    },
  ],
}

export const c2Politics: PartInfo = {
  slug: 'politics-and-society',
  name: 'Politics & society',
  nameEs: 'Política y sociedad',
  summary: 'grassroots, polarised, accountability, a landslide, marginalised',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Política',
      points: [
        'a landslide (victoria aplastante) · a hung parliament (sin mayoría) · a coalition · a referendum · a manifesto · accountability (rendición de cuentas) · transparency · a U-turn (cambio radical de postura) · to lobby · grassroots (de base).',
      ],
    },
    {
      title: 'Sociedad',
      points: [
        'polarised (polarizado) · marginalised (marginado) · social cohesion · inequality · the welfare state · a safety net · social mobility · civil liberties · to disenfranchise (privar del voto o de derechos).',
      ],
      examples: [{ en: 'The party won by a landslide.' }, { en: 'The government made a U-turn on tuition fees.' }],
    },
  ],
  exercises: [
    {
      id: 'c2-vo-po-1',
      kind: 'choice',
      title: 'Elige la palabra',
      focus: 'Política y sociedad',
      items: [
        ch('The opposition won the election by a ___.', 'landslide', ['landmark', 'downfall'], 'Victoria aplastante: landslide.'),
        ch('After the protests, the government did a ___ and scrapped the tax.', 'U-turn', ['backflip', 'round trip'], 'Cambio radical: U-turn.'),
        ch('The campaign began as a ___ movement in small towns.', 'grassroots', ['groundwork', 'rootless'], 'De base: grassroots.'),
        ch('Public officials must be held to ___.', 'account', ['accountability', 'accounting'], '"Be held to account".'),
        ch('Society has become increasingly ___ on this issue.', 'polarised', ['polished', 'polluted'], 'Polarizada: polarised.'),
        ch('The election resulted in a ___ parliament, with no party in overall control.', 'hung', ['hanged', 'hanging'], '"A hung parliament".'),
      ],
    },
    {
      id: 'c2-vo-po-2',
      kind: 'gap',
      title: 'Completa',
      focus: 'Política y sociedad',
      items: [
        g('The two parties formed a ___ government.', ['coalition'], '"Coalition".'),
        g('Oil companies spent millions ___ against the law. (presionar)', ['lobbying'], '"Lobby": presionar.'),
        g('The welfare state provides a safety ___ for the poorest.', ['net'], '"Safety net".'),
        g('These communities feel ___ and ignored. (marginados)', ['marginalised', 'marginalized', 'excluded'], '"Marginalised".'),
        g('Social ___ has declined: it is harder for poor children to get ahead. (movilidad)', ['mobility'], '"Social mobility".'),
        g('The party published its ___ before the election. (programa)', ['manifesto'], '"Manifesto": programa electoral.'),
      ],
    },
    {
      id: 'c2-vo-po-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('The new law [disfranchises of] thousands of voters.', 'disenfranchises', '"Disenfranchise" + objeto directo.'),
        er('Citizens demand more [transparence] from politicians.', 'transparency', 'Sustantivo: transparency.'),
        er('Inequality threatens social cohesion.', null, 'La frase es correcta.'),
        er('The government did a [turn-U] on the policy.', 'U-turn', '"A U-turn".'),
        er('The president was elected with a [landslip] victory.', 'landslide', '"A landslide victory".'),
      ],
    },
  ],
}

export const c2Arts: PartInfo = {
  slug: 'arts-and-culture',
  name: 'Arts & culture',
  nameEs: 'Arte y cultura',
  summary: 'acclaimed, derivative, a tour de force, poignant, pretentious',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Valorar una obra',
      points: [
        'Positivo: acclaimed (aclamado) · poignant (conmovedor) · evocative · understated (sobrio) · a tour de force · a masterpiece · groundbreaking · compelling.',
        'Negativo: derivative (poco original) · pretentious · contrived (forzado) · self-indulgent · overblown · lacklustre (sin brillo) · formulaic (de fórmula).',
      ],
    },
    {
      title: 'El mundo del arte',
      points: [
        'a retrospective (exposición antológica) · a premiere · a sequel / a prequel · a cult following · to curate an exhibition · the critics panned it (lo destrozaron) · a sell-out (lleno total).',
      ],
      examples: [{ en: 'The film was panned by the critics but has a cult following.' }, { en: 'Her performance was a tour de force.' }],
    },
  ],
  exercises: [
    {
      id: 'c2-vo-ar-1',
      kind: 'choice',
      title: 'Elige la palabra',
      focus: 'Valoración',
      items: [
        ch('The ending was so ___ that half the audience was in tears.', 'poignant', ['pungent', 'pompous'], 'Conmovedor: poignant.'),
        ch('The plot felt ___: too many coincidences.', 'contrived', ['convincing', 'compelling'], 'Forzado: contrived.'),
        ch('Critics ___ the play, calling it dull and confused.', 'panned', ['praised', 'premiered'], '"Pan": destrozar una obra.'),
        ch('The band\'s new album is rather ___; it sounds like everything else.', 'derivative', ['groundbreaking', 'original'], 'Poco original: derivative.'),
        ch('The museum is holding a ___ of her life\'s work.', 'retrospective', ['prospective', 'sequel'], 'Exposición antológica: retrospective.'),
        ch('His ___ performance lacked energy and conviction.', 'lacklustre', ['lustrous', 'luminous'], 'Sin brillo: lacklustre.'),
      ],
    },
    {
      id: 'c2-vo-ar-2',
      kind: 'gap',
      title: 'Completa',
      focus: 'Arte y cultura',
      items: [
        g('The film flopped at first but now has a ___ following.', ['cult'], '"A cult following".'),
        g('Her performance as Lady Macbeth was a tour de ___.', ['force'], '"A tour de force".'),
        g('The exhibition was ___ by a young art historian. (organizada como comisaria)', ['curated'], '"Curate an exhibition".'),
        g('Tickets went fast; the concert was a ___ -out.', ['sell'], '"A sell-out".'),
        g('The acting was beautifully ___, never over the top. (sobrio)', ['understated', 'restrained', 'subtle'], '"Understated".'),
        g('The novel is ___: every chapter follows the same pattern. (de fórmula)', ['formulaic', 'predictable'], '"Formulaic".'),
      ],
    },
    {
      id: 'c2-vo-ar-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('The new exhibition was [acclamated] by critics.', 'acclaimed', 'Participio: acclaimed.'),
        er('The second film was a [pre-sequel], set before the first.', 'prequel', 'Anterior en la historia: prequel.'),
        er('The director\'s latest film is self-indulgent and far too long.', null, 'La frase es correcta.'),
        er('Her paintings are very [evocating] of the sea.', 'evocative', 'Adjetivo: evocative.'),
        er('The show was a complete [sell-off]; there wasn\'t a seat left.', 'sell-out', 'Lleno total: sell-out.'),
      ],
    },
  ],
}
