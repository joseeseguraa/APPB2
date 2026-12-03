import { Link } from 'react-router-dom'
import { currentSections } from '../data/sections'
import { loadDays, loadProgress, streak } from '../lib/progress'
import { btn, Icon, IconTile, Meter, Panel, SECTION_ICON, type IconName } from '../components/ui'
import type { Exercise, PartInfo, SectionInfo } from '../types'
import { partStats } from './ExamPage'
import { dateKey, dueKeys, loadDaily } from '../lib/review'
import { loadUser } from '../lib/user'
import { currentDecks } from '../data/flashcards'
import { deckStats } from '../lib/flashcards'
import { levelInfo } from '../lib/level'

interface Located {
  s: SectionInfo
  p: PartInfo
  e: Exercise
}

function locate(id: string): Located | null {
  for (const s of currentSections())
    for (const p of s.parts) {
      const e = p.exercises.find((x) => x.id === id)
      if (e) return { s, p, e }
    }
  return null
}

function partLabel(s: SectionInfo, p: PartInfo) {
  return p.number ? `${s.name}, Part ${p.number}` : `${s.name}, ${p.name}`
}

function greeting() {
  const h = new Date().getHours()
  return h < 6 ? 'Buenas noches' : h < 14 ? 'Buenos días' : h < 21 ? 'Buenas tardes' : 'Buenas noches'
}

function dayKey(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

interface Suggestion {
  icon: IconName
  title: string
  why: string
  to: string
}

export default function Home() {
  const progress = loadProgress()
  const days = loadDays()
  const st = streak(days)
  const done = Object.keys(progress).length
  const allEx = currentSections().flatMap((s) => s.parts.flatMap((p) => p.exercises))

  const recent = Object.entries(progress)
    .sort((a, b) => b[1].lastAt.localeCompare(a[1].lastAt))
    .map(([id, r]) => ({ loc: locate(id), r }))
    .filter((x): x is { loc: Located; r: (typeof progress)[string] } => x.loc !== null)
    .slice(0, 5)

  const graded = Object.entries(progress).filter(([id]) => locate(id)?.e.kind !== 'writing')
  const sc = graded.reduce((a, [, r]) => a + r.score, 0)
  const tt = graded.reduce((a, [, r]) => a + r.total, 0)
  const accuracy = tt ? Math.round((sc / tt) * 100) : null

  /* ---------- Sugerencias para hoy ---------- */
  const suggestions: Suggestion[] = []
  const due = dueKeys().length
  const daily = loadDaily()[dateKey()]
  if (!daily)
    suggestions.push({ icon: 'daily', title: 'Reto diario', why: '10 preguntas variadas, unos 5 minutos. Cambia cada día.', to: '/reto' })
  const cardsDue = currentDecks().reduce((a, d) => a + deckStats(d).due, 0)
  if (cardsDue > 0)
    suggestions.push({
      icon: 'cards',
      title: `Repasa ${cardsDue} ${cardsDue === 1 ? 'tarjeta' : 'tarjetas'} de vocabulario`,
      why: 'Tarjetas que te tocan hoy para no olvidarlas.',
      to: '/tarjetas',
    })
  if (due > 0)
    suggestions.push({
      icon: 'review',
      title: `Repasa ${due} ${due === 1 ? 'error' : 'errores'}`,
      why: 'Preguntas que fallaste y que toca volver a ver hoy.',
      to: '/repaso',
    })
  const examParts = currentSections()
    .filter((s) => s.slug === 'use-of-english' || s.slug === 'reading')
    .flatMap((s) => s.parts.map((p) => ({ s, p, st: partStats(p, progress) })))

  // 1. La parte del examen más floja (si hay datos)
  const weakest = examParts
    .filter((x) => x.st.pct !== null && x.st.pct < 75)
    .sort((a, b) => (a.st.pct ?? 0) - (b.st.pct ?? 0))[0]
  if (weakest) {
    const next = weakest.p.exercises.find((e) => !progress[e.id]) ?? weakest.p.exercises[0]
    suggestions.push({
      icon: SECTION_ICON[weakest.s.slug],
      title: `Refuerza ${partLabel(weakest.s, weakest.p)}`,
      why: `Llevas un ${weakest.st.pct}% de aciertos. Repasa la guía y haz "${next.title}".`,
      to: `/s/${weakest.s.slug}/${weakest.p.slug}/${next.id}?mode=practice`,
    })
  }

  // 2. Siguiente ejercicio sin hacer en el examen
  const pending = examParts.find((x) => x !== weakest && x.p.exercises.some((e) => !progress[e.id]))
  if (pending) {
    const next = pending.p.exercises.find((e) => !progress[e.id])!
    suggestions.push({
      icon: SECTION_ICON[pending.s.slug],
      title: `${partLabel(pending.s, pending.p)}: ${next.title}`,
      why:
        pending.st.done === 0
          ? 'Aún no has practicado esta parte del examen.'
          : `Te quedan ${pending.st.total - pending.st.done} ejercicios en esta parte.`,
      to: `/s/${pending.s.slug}/${pending.p.slug}/${next.id}?mode=practice`,
    })
  }

  // 3. Un tema de base sin empezar
  const base = currentSections()
    .filter((s) => s.slug === 'grammar' || s.slug === 'vocabulary')
    .flatMap((s) => s.parts.map((p) => ({ s, p })))
    .find(({ p }) => p.exercises.every((e) => !progress[e.id]))
  if (base) {
    suggestions.push({
      icon: SECTION_ICON[base.s.slug],
      title: `${base.s.name}: ${base.p.name}`,
      why: base.p.summary ?? base.p.nameEs,
      to: `/s/${base.s.slug}/${base.p.slug}`,
    })
  }

  // 4. Un writing si aún no hay ninguno
  const writing = currentSections().find((s) => s.slug === 'writing')
  if (writing && writing.parts.length > 0 && suggestions.length < 3 && !writing.parts.some((p) => p.exercises.some((e) => progress[e.id]))) {
    // la Part 1 obligatoria es la primera parte de Writing: essay en B2 y C1, email en B1
    const first = writing.parts[0]
    suggestions.push({
      icon: 'writing',
      title: `Writing: tu primer ${first.name.toLowerCase()}`,
      why: 'La Part 1 del Writing es obligatoria. Lee la estructura y escribe uno.',
      to: `/s/writing/${first.slug}`,
    })
  }

  /* ---------- Actividad de los últimos 14 días ---------- */
  const daySet = new Set(days)
  const last14 = Array.from({ length: 14 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (13 - i))
    return { d, active: daySet.has(dayKey(d)) }
  })

  const last = recent[0]
  const [lead, ...rest] = suggestions.slice(0, 4)
  const name = loadUser().name
  const today = new Date().toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })
  const info = levelInfo()

  return (
    <div className="max-w-5xl">
      <header className="mb-8 sm:mb-10">
        <p className="text-ink-3 font-medium first-letter:uppercase">{today}</p>
        <h1 className="mt-1 text-[2.2rem] sm:text-[3rem] leading-[1.02] text-balance">
          {greeting()}
          {name && `, ${name}`}
        </h1>
        <p className="mt-3 text-ink-2 text-[1.05rem] max-w-[60ch]">
          {done === 0
            ? `Vamos a por el ${info.exam}. Empieza por la primera propuesta: en unos minutos sabrás por dónde vas.`
            : 'Esto es lo que te conviene practicar hoy.'}
        </p>
      </header>

      <div className="grid gap-6 lg:gap-8 lg:grid-cols-[minmax(0,1fr)_19rem] items-start">
        <div className="grid gap-8 min-w-0">
          {lead && (
            <Link
              to={lead.to}
              className="group relative overflow-hidden rounded-[18px] bg-hero text-side-text p-6 sm:p-8 shadow-[0_10px_30px_-12px_rgb(13_43_47/0.55)]"
            >
              <BookletLines />
              <span className="relative inline-flex items-center gap-2 h-7 px-3 rounded-full bg-hl text-on-hl text-[0.8rem] font-bold">
                <Icon name={lead.icon} className="w-4 h-4" />
                Empieza por aquí
              </span>
              <h2 className="relative mt-5 text-[1.6rem] sm:text-[2rem] leading-[1.1] max-w-[22ch]">{lead.title}</h2>
              <p className="relative mt-2 text-side-text/75 max-w-[48ch]">{lead.why}</p>
              <span className="relative mt-6 inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-side-text text-hero font-semibold transition-transform group-hover:translate-x-0.5">
                Empezar
                <Icon name="chevron" className="w-4 h-4" />
              </span>
            </Link>
          )}

          {last && (
            <Panel className="p-5 flex flex-wrap items-center gap-4">
              <IconTile name={SECTION_ICON[last.loc.s.slug] ?? 'practice'} />
              <div className="flex-1 min-w-[12rem]">
                <p className="text-sm text-ink-3">Lo último que hiciste</p>
                <p className="font-semibold leading-snug">{last.loc.e.title}</p>
                <p className="text-sm text-ink-2">{partLabel(last.loc.s, last.loc.p)}</p>
              </div>
              <Link to={`/s/${last.loc.s.slug}/${last.loc.p.slug}/${last.loc.e.id}?mode=practice`} className={btn('secondary', 'sm')}>
                Repetir
              </Link>
            </Panel>
          )}

          {rest.length > 0 && (
            <section>
              <h2 className="text-xl mb-3">También para hoy</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {rest.map((sg) => (
                  <Link
                    key={sg.to}
                    to={sg.to}
                    className="group flex flex-col gap-3 p-5 rounded-[var(--radius-panel)] bg-paper border border-line shadow-[var(--shadow-panel)] hover:border-print/40 transition-colors"
                  >
                    <IconTile name={sg.icon} />
                    <div className="flex-1">
                      <p className="font-semibold leading-snug">{sg.title}</p>
                      <p className="text-sm text-ink-2 mt-1">{sg.why}</p>
                    </div>
                    <span className="text-sm font-semibold text-print inline-flex items-center gap-1">
                      Abrir
                      <Icon name="chevron" className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {recent.length > 0 && (
            <section>
              <h2 className="text-xl mb-3">Últimos ejercicios</h2>
              <Panel className="divide-y divide-line overflow-hidden">
                {recent.map(({ loc, r }) => {
                  const pct = Math.round((r.score / r.total) * 100)
                  const isW = loc.e.kind === 'writing'
                  return (
                    <Link
                      key={loc.e.id}
                      to={`/s/${loc.s.slug}/${loc.p.slug}/${loc.e.id}?mode=practice`}
                      className="flex items-center gap-4 px-4 sm:px-5 py-3.5 hover:bg-bg/60 transition-colors"
                    >
                      <Icon name={SECTION_ICON[loc.s.slug] ?? 'practice'} className="w-5 h-5 text-ink-3 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold truncate">{loc.e.title}</p>
                        <p className="text-xs text-ink-3 truncate">{partLabel(loc.s, loc.p)}</p>
                      </div>
                      <span
                        className={`text-sm font-bold tabular-nums px-2.5 py-1 rounded-full ${
                          isW ? 'text-ink-2 bg-bg' : pct >= 75 ? 'text-ok bg-ok-soft' : pct >= 50 ? 'text-warn bg-warn-soft' : 'text-bad bg-bad-soft'
                        }`}
                      >
                        {r.score}/{r.total}
                      </span>
                    </Link>
                  )
                })}
              </Panel>
            </section>
          )}
        </div>

        <aside className="grid gap-4">
          <Panel className="p-5">
            <div className="flex items-baseline gap-2">
              <span className="figure text-[2.6rem] leading-none">{st}</span>
              <span className="font-semibold">{st === 1 ? 'día seguido' : 'días seguidos'}</span>
            </div>
            <p className="text-sm text-ink-2 mt-1">{st > 0 ? 'Sigue así: practica hoy para no cortar la racha.' : 'Practica hoy para empezar tu racha.'}</p>
            <div className="mt-5 grid gap-1" style={{ gridTemplateColumns: 'repeat(14, minmax(0, 1fr))' }}>
              {last14.map(({ d, active }, i) => (
                <span
                  key={i}
                  title={d.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })}
                  className={`h-7 rounded-[4px] ${active ? 'bg-print' : 'bg-line'} ${i === 13 ? 'outline-2 outline-offset-1 outline-hl' : ''}`}
                />
              ))}
            </div>
            <div className="mt-2 flex justify-between text-xs text-ink-3">
              <span>Hace dos semanas</span>
              <span>Hoy</span>
            </div>
          </Panel>

          <Panel className="p-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="figure text-[1.9rem] leading-none">{done}</p>
                <p className="text-sm text-ink-2 mt-1.5">de {allEx.length} ejercicios</p>
              </div>
              <div>
                <p className="figure text-[1.9rem] leading-none">{accuracy === null ? '–' : `${accuracy}%`}</p>
                <p className="text-sm text-ink-2 mt-1.5">de aciertos</p>
              </div>
            </div>
            <Meter value={(done / allEx.length) * 100} className="mt-5" />
            <Link to="/progreso" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-print hover:underline underline-offset-4">
              Ver mi progreso
              <Icon name="chevron" className="w-4 h-4" />
            </Link>
          </Panel>

          <Panel className="p-5 !bg-hl-soft !border-hl/60">
            <div className="flex items-center gap-2 text-print">
              <Icon name="mock" className="w-5 h-5" />
              <p className="font-display font-bold text-lg text-ink">Simulacro completo</p>
            </div>
            <p className="text-ink-2 text-sm mt-1.5 leading-relaxed">
              Con el tiempo oficial del {info.exam} y una nota estimada en la escala de Cambridge.
            </p>
            <Link to="/simulacro" className={`${btn('primary', 'sm')} mt-4`}>
              Hacer un simulacro
            </Link>
          </Panel>
        </aside>
      </div>
    </div>
  )
}

/** Renglones de cuadernillo de examen, como fondo de la tarjeta principal. */
function BookletLines() {
  return (
    <svg aria-hidden className="absolute inset-0 w-full h-full text-side-text/[0.06]" preserveAspectRatio="none">
      <defs>
        <pattern id="booklet-lines" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M0 23.5H24" stroke="currentColor" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#booklet-lines)" />
      <line x1="56" y1="0" x2="56" y2="100%" stroke="#ffdd4a" strokeOpacity="0.25" />
    </svg>
  )
}
