import type { PartInfo } from '../../../types'
import { ch, er, g } from '../../helpers'

// B1 Vocabulary: temas (2).

export const b1Food: PartInfo = {
  slug: 'food-and-drink',
  name: 'Food & drink',
  nameEs: 'Comida y bebida',
  summary: 'recipe, boil, fry, order, the bill',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Cocinar',
      points: [
        'recipe (receta), ingredients, cook (cocinar; cocinero), cooker (la cocina, el aparato).',
        'boil (hervir), fry (freír), bake (hornear), roast (asar), grill, chop (picar), mix, slice (cortar en rodajas), heat up (calentar).',
        'Sabores: sweet, salty, sour (ácido), spicy (picante), bitter (amargo), tasty (sabroso), fresh, raw (crudo).',
      ],
      examples: [{ en: 'My brother is a great cook.' }, { en: 'My brother is a great cooker.', wrong: true, es: 'Cooker es el aparato.' }],
    },
    {
      title: 'En el restaurante',
      points: [
        'book a table, menu, starter, main course, dessert, order (pedir), waiter / waitress, the bill (la cuenta), tip (propina), take-away (comida para llevar).',
        'Pedir con educación: I\'d like…, Could I have…?, Can we have the bill, please?',
      ],
    },
  ],
  exercises: [
    {
      id: 'b1-vo-fd-1',
      kind: 'choice',
      title: 'Elige la palabra',
      focus: 'Cocina y restaurante',
      items: [
        ch('Could we have the ___ , please? We\'d like to pay.', 'bill', ['account', 'count'], 'La cuenta: the bill.'),
        ch('This curry is very ___ . I need some water!', 'spicy', ['sweet', 'raw'], 'Picante: spicy.'),
        ch('___ the potatoes in water for twenty minutes.', 'Boil', ['Bake', 'Fry'], 'En agua: boil (hervir).'),
        ch('My grandmother gave me her ___ for chocolate cake.', 'recipe', ['receipt', 'prescription'], 'Receta de cocina: recipe. "Receipt" es el tique de compra.'),
        ch('Are you ready to ___ ?', 'order', ['ask', 'command'], 'Pedir en un restaurante: order.'),
        ch('Sushi is made with ___ fish.', 'raw', ['fresh-cooked', 'bitter'], 'Crudo: raw.'),
      ],
    },
    {
      id: 'b1-vo-fd-2',
      kind: 'gap',
      title: 'Completa',
      focus: 'Comida',
      items: [
        g('I\'d ___ the chicken with salad, please.', ['like'], 'Pedir: I\'d like…'),
        g('For ___ , we had ice cream. (postre)', ['dessert'], 'Postre: dessert.'),
        g('She ___ a cake for my birthday. (hornear, pasado)', ['baked', 'made'], 'Hornear: bake → baked.'),
        g('Can you ___ the onions into small pieces? (picar)', ['chop', 'cut'], 'Picar: chop.'),
        g('We left a ___ because the waiter was very friendly. (propina)', ['tip'], 'Propina: tip.'),
        g('This soup is cold. Can you heat it ___ ?', ['up'], 'Heat up: calentar.'),
      ],
    },
    {
      id: 'b1-vo-fd-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('My dad is an excellent [cooker].', 'cook', 'La persona que cocina: cook.'),
        er('Can I have the [account], please?', 'bill', 'La cuenta: the bill.'),
        er('I [asked] a pizza and a salad.', 'ordered', 'Pedir comida: order.'),
        er('The vegetables are fresh from the market.', null, 'La frase es correcta.'),
        er('This lemon is very [acid].', 'sour', 'Ácido de sabor: sour.'),
      ],
    },
  ],
}

export const b1Shopping: PartInfo = {
  slug: 'shopping-and-money',
  name: 'Shopping & money',
  nameEs: 'Compras y dinero',
  summary: 'try on, fit, suit, receipt, cost, save',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'En la tienda',
      points: [
        'try on (probarse), changing room (probador), size (talla), fit (quedar bien de talla) / suit (favorecer) / match (combinar).',
        'receipt (tique), refund (devolución del dinero), take something back (devolver algo), sale (rebajas), discount, bargain (ganga), queue (cola).',
        'How much is it? / How much does it cost? / It costs £20.',
      ],
      examples: [{ en: 'These jeans don\'t fit me. They\'re too small.' }, { en: 'That colour really suits you.' }],
    },
    {
      title: 'Dinero',
      points: [
        'spend (gastar), save (ahorrar), waste (malgastar), earn (ganar trabajando), lend / borrow, owe (deber dinero), afford (poder permitirse).',
        'cash (efectivo), credit card, pay by card / pay in cash, change (cambio, vuelta), expensive / cheap, worth (que vale).',
      ],
    },
  ],
  exercises: [
    {
      id: 'b1-vo-sh-1',
      kind: 'choice',
      title: 'Elige la palabra',
      focus: 'Compras',
      items: [
        ch('Can I ___ these trousers on?', 'try', ['test', 'prove'], 'Probarse ropa: try on.'),
        ch('These shoes don\'t ___ me. They\'re too big.', 'fit', ['suit', 'match'], 'Talla: fit.'),
        ch('Keep the ___ in case you want to take it back.', 'receipt', ['recipe', 'ticket of buy'], 'Tique de compra: receipt.'),
        ch('I can\'t ___ a new car. I don\'t have enough money.', 'afford', ['spend', 'pay'], 'Poder permitirse: afford.'),
        ch('Can I pay ___ card?', 'by', ['with the', 'in'], 'Pagar con tarjeta: pay by card.'),
        ch('Only €5 for this jacket? What a ___ !', 'bargain', ['sale', 'discount'], 'Ganga: bargain.'),
      ],
    },
    {
      id: 'b1-vo-sh-2',
      kind: 'gap',
      title: 'Completa',
      focus: 'Dinero',
      items: [
        g('I\'m ___ money to buy a new laptop. (ahorrar)', ['saving'], 'Ahorrar: save.'),
        g('How much did you ___ on clothes this month? (gastar)', ['spend'], 'Gastar dinero en algo: spend on.'),
        g('That colour really ___ you. You look great! (favorecer)', ['suits'], 'Favorecer: suit.'),
        g('The shop gave me a ___ because the phone didn\'t work. (devolución del dinero)', ['refund'], 'Devolución: refund.'),
        g('Do you want to pay by card or in ___ ? (efectivo)', ['cash'], 'Efectivo: cash.'),
        g('There was a long ___ at the checkout. (cola)', ['queue', 'line'], 'Cola: queue.'),
      ],
    },
    {
      id: 'b1-vo-sh-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('How much [costs] this bag?', 'does this bag cost', 'Pregunta: How much does it cost? (o How much is it?)'),
        er('I want to [prove] this dress.', 'try on', 'Probarse ropa: try on.'),
        er('I [spent] my money because I bought things I didn\'t need.', 'wasted', 'Malgastar: waste.'),
        er('Can I take it back if it doesn\'t fit?', null, 'La frase es correcta.'),
        er('He [owes] me €20 last week, and he still hasn\'t paid me back.', 'lent', 'Me prestó: lent. "Owe" es deber dinero.'),
      ],
    },
  ],
}

export const b1Health: PartInfo = {
  slug: 'health-and-body',
  name: 'Health & body',
  nameEs: 'Salud y cuerpo',
  summary: 'have a headache, feel sick, hurt, prescription',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Problemas de salud',
      points: [
        'have a cold (estar constipado), have a headache / stomach ache / toothache / sore throat (dolor de garganta), have a temperature (tener fiebre), feel sick (tener náuseas), cough (tos).',
        'hurt (doler; hacerse daño): My back hurts. I hurt my knee. injury (lesión), break your leg.',
        'ill / sick (enfermo), get better (mejorar), recover.',
      ],
      examples: [{ en: 'I\'ve got a headache.' }, { en: 'I have pain of head.', wrong: true, es: 'Dolor de cabeza: headache.' }],
    },
    {
      title: 'En el médico y vida sana',
      points: [
        'make an appointment (pedir cita), doctor, chemist\'s (farmacia), prescription (receta médica), medicine, pill / tablet, take medicine.',
        'Vida sana: keep fit, do exercise, a balanced diet, go on a diet, put on / lose weight, get enough sleep.',
      ],
    },
  ],
  exercises: [
    {
      id: 'b1-vo-hl-1',
      kind: 'choice',
      title: 'Elige la palabra',
      focus: 'Salud',
      items: [
        ch('I\'ve got a sore ___ . It hurts when I swallow.', 'throat', ['neck', 'mouth'], 'Dolor de garganta: sore throat.'),
        ch('She ___ her ankle playing football.', 'hurt', ['damaged', 'wounded'], 'Hacerse daño: hurt.'),
        ch('You should make an ___ with the doctor.', 'appointment', ['date', 'meeting'], 'Cita con el médico: appointment.'),
        ch('The doctor gave me a ___ for some antibiotics.', 'prescription', ['recipe', 'receipt'], 'Receta médica: prescription.'),
        ch('I feel ___ . I think I\'m going to be sick.', 'sick', ['sickness', 'hurt'], 'Tener náuseas: feel sick.'),
        ch('He\'s been ill, but he\'s getting ___ now.', 'better', ['good', 'best'], 'Mejorar: get better.'),
      ],
    },
    {
      id: 'b1-vo-hl-2',
      kind: 'gap',
      title: 'Completa',
      focus: 'Salud y vida sana',
      items: [
        g('I\'ve got a ___ . Can you speak more quietly? (dolor de cabeza)', ['headache'], 'Dolor de cabeza: headache.'),
        g('He has a high ___ . His forehead is very hot. (fiebre)', ['temperature', 'fever'], 'Fiebre: temperature (o fever).'),
        g('Take two ___ a day after meals. (pastillas)', ['tablets', 'pills'], 'Pastillas: tablets o pills.'),
        g('I go to the gym to keep ___ . (en forma)', ['fit'], 'Mantenerse en forma: keep fit.'),
        g('My leg ___ a lot after the accident. (dolía)', ['hurt'], 'Doler: hurt (pasado igual).'),
        g('You can buy that medicine at the ___ . (farmacia)', ["chemist's", 'chemist', 'pharmacy'], 'Farmacia: chemist\'s (o pharmacy).'),
      ],
    },
    {
      id: 'b1-vo-hl-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('I [am constipated], so I can\'t go out. I\'ve got a runny nose.', 'have a cold', 'Constipado (resfriado): have a cold.'),
        er('My back [is hurting me] since yesterday.', 'has been hurting', 'Desde ayer: present perfect (continuous).'),
        er('I have [pain of stomach].', 'stomach ache', 'Dolor de estómago: stomach ache.'),
        er('You should get enough sleep.', null, 'La frase es correcta.'),
        er('He [put on] weight because he went on a diet.', 'lost', 'Si hace dieta, adelgaza: lose weight.'),
      ],
    },
  ],
}

export const b1Weather: PartInfo = {
  slug: 'weather-and-environment',
  name: 'Weather & environment',
  nameEs: 'El tiempo y el medio ambiente',
  summary: 'sunny, foggy, recycle, pollution, waste',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'El tiempo',
      points: [
        'Adjetivos: sunny, cloudy, windy, foggy, rainy, snowy, stormy, hot, warm, cool, cold, freezing (helador).',
        'Sustantivos y verbos: rain / it\'s raining, snow, storm, thunder (trueno), lightning (rayo), shower (chubasco), forecast (previsión), temperature, degrees.',
        'What\'s the weather like? It\'s sunny. (No "How is the weather like?").',
      ],
    },
    {
      title: 'Medio ambiente',
      points: [
        'pollution, climate change, global warming, the environment, rubbish (basura), waste (residuos, malgastar), plastic, energy.',
        'recycle, reuse, save energy / water, protect, endangered animals (en peligro), solar panels, public transport.',
      ],
      examples: [{ en: 'We should recycle more plastic.' }, { en: 'We should recicle more plastic.', wrong: true, es: 'Se escribe "recycle".' }],
    },
  ],
  exercises: [
    {
      id: 'b1-vo-we-1',
      kind: 'choice',
      title: 'Elige la palabra',
      focus: 'Tiempo y medio ambiente',
      items: [
        ch('It\'s very ___ today. I can\'t see the other side of the street.', 'foggy', ['windy', 'sunny'], 'Niebla: foggy.'),
        ch('What\'s the weather ___ in your country in winter?', 'like', ['as', 'how'], 'What\'s the weather like?'),
        ch('According to the weather ___ , it will snow tomorrow.', 'forecast', ['prediction', 'report out'], 'Previsión del tiempo: weather forecast.'),
        ch('Pandas are an ___ species.', 'endangered', ['dangerous', 'endanger'], 'En peligro de extinción: endangered.'),
        ch('Turn off the lights to ___ energy.', 'save', ['keep', 'spend'], 'Ahorrar energía: save energy.'),
        ch('Air ___ is a big problem in big cities.', 'pollution', ['polluted', 'rubbish'], 'Contaminación: pollution.'),
      ],
    },
    {
      id: 'b1-vo-we-2',
      kind: 'gap',
      title: 'Completa',
      focus: 'Tiempo y medio ambiente',
      items: [
        g('Put on your coat. It\'s ___ outside! (helador)', ['freezing', 'cold'], 'Helador: freezing.'),
        g('We ___ all our glass bottles. (reciclar)', ['recycle'], 'Reciclar: recycle.'),
        g('Did you hear the ___ last night? It was so loud! (trueno)', ['thunder', 'storm'], 'Trueno: thunder.'),
        g('Please put your ___ in the bin. (basura)', ['rubbish', 'litter'], 'Basura: rubbish (o litter).'),
        g('It\'s 30 ___ in Seville today. (grados)', ['degrees'], 'Grados: degrees.'),
        g('Don\'t ___ water. Turn off the tap. (malgastar)', ['waste'], 'Malgastar: waste.'),
      ],
    },
    {
      id: 'b1-vo-we-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('[How] is the weather like today?', 'What', 'What\'s the weather like?'),
        er('It\'s [raining] a lot here in winter, every year.', 'rains', 'Hábito general: present simple, it rains.'),
        er('There is a lot of [contamination] in the river.', 'pollution', 'Contaminación ambiental: pollution.'),
        er('It was cloudy and windy all day.', null, 'La frase es correcta.'),
        er('We should use [the] public transport more.', 'public transport', 'En general, sin artículo.'),
      ],
    },
  ],
}

export const b1Tech: PartInfo = {
  slug: 'technology-and-media',
  name: 'Technology & media',
  nameEs: 'Tecnología y medios',
  summary: 'download, charge, log in, post, the news',
  suggestedMinutes: 6,
  theory: [
    {
      title: 'Tecnología',
      points: [
        'download / upload, charge your phone (cargar), battery, screen, keyboard, laptop, app, password, log in / log out, click on, search for, delete (borrar), save a file, the internet, Wi-Fi, online.',
        'send a text / message, make a (video) call, switch on / off, turn up / down.',
      ],
      examples: [{ en: 'My phone\'s battery is dead. I need to charge it.' }, { en: 'I need to load my phone.', wrong: true, es: 'Cargar la batería: charge.' }],
    },
    {
      title: 'Medios',
      points: [
        'the news (las noticias, incontable: The news is on), newspaper, magazine, article, journalist, programme, channel, advert (anuncio), social media, post (publicar), follow, share, comment.',
      ],
    },
  ],
  exercises: [
    {
      id: 'b1-vo-te-1',
      kind: 'choice',
      title: 'Elige la palabra',
      focus: 'Tecnología y medios',
      items: [
        ch('My phone is dead. I forgot to ___ it.', 'charge', ['load', 'fill'], 'Cargar la batería: charge.'),
        ch('You need a ___ to log in.', 'password', ['keyword', 'passport'], 'Contraseña: password.'),
        ch('The ___ is on at nine o\'clock.', 'news', ['new', 'notice'], 'Las noticias: the news (singular).'),
        ch('She ___ a photo of her dog on social media.', 'posted', ['put up of', 'mailed'], 'Publicar en redes: post.'),
        ch('I ___ the app, but it doesn\'t work.', 'downloaded', ['discharged', 'unloaded'], 'Descargar: download.'),
        ch('What\'s your favourite TV ___ ?', 'programme', ['program of', 'emission'], 'Programa de televisión: programme (en inglés británico).'),
      ],
    },
    {
      id: 'b1-vo-te-2',
      kind: 'gap',
      title: 'Completa',
      focus: 'Tecnología y medios',
      items: [
        g('Don\'t forget to ___ out when you finish. (cerrar sesión)', ['log'], 'Log out: cerrar sesión.'),
        g('I accidentally ___ all my photos! (borrar)', ['deleted'], 'Borrar: delete.'),
        g('Can you ___ off your phone during the film? (apagar)', ['switch', 'turn'], 'Apagar: switch off o turn off.'),
        g('My sister is a ___ . She writes for a newspaper. (periodista)', ['journalist', 'reporter'], 'Periodista: journalist.'),
        g('There are too many ___ on TV. (anuncios)', ['adverts', 'ads', 'advertisements', 'commercials'], 'Anuncios: adverts (o ads).'),
        g('Click ___ this link to see the video.', ['on'], 'Click on: hacer clic en.'),
      ],
    },
    {
      id: 'b1-vo-te-3',
      kind: 'error',
      title: 'Encuentra el error',
      focus: 'Errores típicos',
      items: [
        er('The news [are] very bad today.', 'is', '"News" es singular.'),
        er('I need to [load] my laptop. The battery is low.', 'charge', 'Cargar la batería: charge.'),
        er('She [uploaded] a film from the internet to watch on the plane.', 'downloaded', 'Bajar de internet: download.'),
        er('I follow lots of artists on social media.', null, 'La frase es correcta.'),
        er('I read an interesting [new] in the paper.', 'article', 'Una noticia: a piece of news o an article.'),
      ],
    },
  ],
}
