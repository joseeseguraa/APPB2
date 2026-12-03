import { Link } from 'react-router-dom'
import { currentDecks } from '../data/flashcards'
import { deckStats } from '../lib/flashcards'
import { dateKey, dueKeys, loadDaily } from '../lib/review'
import { Icon, PageHeader, type IconName } from '../components/ui'

interface Tool {
  to: string
  icon: IconName
  title: string
  text: string
  status: string
  highlight?: boolean
}

/** Repasar: lo que vuelve cada día (reto, errores, tarjetas y práctica a medida). */
export default function ReviewHub() {
  const due = dueKeys().length
  const daily = loadDaily()[dateKey()]
  const cardsDue = currentDecks().reduce((a, d) => a + deckStats(d).due, 0)

  const tools: Tool[] = [
    {
      to: '/reto',
      icon: 'daily',
      title: 'Reto diario',
      text: '10 preguntas variadas, unos 5 minutos. Cambian cada día.',
      status: daily ? `Hecho hoy: ${daily.score}/${daily.total}` : 'Pendiente hoy',
      highlight: !daily,
    },
    {
      to: '/repaso',
      icon: 'review',
      title: 'Mis errores',
      text: 'Las preguntas que fallas vuelven a salir unos días después hasta que las domines.',
      status: due > 0 ? `${due} para repasar hoy` : 'Nada pendiente',
      highlight: due > 0,
    },
    {
      to: '/tarjetas',
      icon: 'cards',
      title: 'Tarjetas',
      text: 'Vocabulario clave con repaso espaciado: phrasal verbs, collocations, false friends y más.',
      status: cardsDue > 0 ? `${cardsDue} tarjetas para hoy` : 'Al día',
      highlight: cardsDue > 0,
    },
    {
      to: '/practica',
      icon: 'target',
      title: 'Práctica a medida',
      text: 'Elige partes y temas, cuántas preguntas y si quieres solo las que fallaste.',
      status: '10, 20 o 30 preguntas',
    },
  ]

  return (
    <div>
      <PageHeader title="Repasar" lead="Lo que conviene hacer un poco cada día para no olvidar lo aprendido." />
      <div className="grid gap-4 sm:grid-cols-2">
        {tools.map((t) => (
          <Link
            key={t.to}
            to={t.to}
            className="group flex gap-4 p-5 rounded-[var(--radius-panel)] bg-paper border border-line shadow-[var(--shadow-panel)] hover:border-print/40 transition-colors"
          >
            <span className="grid place-items-center w-11 h-11 rounded-xl bg-print-soft text-print shrink-0">
              <Icon name={t.icon} className="w-[1.3rem] h-[1.3rem]" />
            </span>
            <div className="flex-1 min-w-0">
              <p className="font-display font-bold text-[1.12rem] leading-tight">{t.title}</p>
              <p className="text-sm text-ink-2 mt-1 leading-relaxed">{t.text}</p>
              <span
                className={`inline-block mt-3 text-xs font-semibold px-2.5 py-1 rounded-full ${t.highlight ? 'bg-hl text-on-hl' : 'bg-bg text-ink-2'}`}
              >
                {t.status}
              </span>
            </div>
            <Icon name="chevron" className="w-5 h-5 text-ink-3 group-hover:text-print transition-colors self-center shrink-0" />
          </Link>
        ))}
      </div>
    </div>
  )
}
