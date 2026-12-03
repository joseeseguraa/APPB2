import { Link } from 'react-router-dom'
import { currentSections } from '../data/sections'
import { loadDays, loadProgress, streak } from '../lib/progress'
import { btn, Icon, Meter, Panel, SECTION_ICON, type IconName } from '../components/ui'
import type { Exercise, PartInfo, SectionInfo } from '../types'
import { partStats } from './ExamPage'
import { dateKey, dueKeys, loadDaily } from '../lib/review'
import { loadUser } from '../lib/user'
import { currentDecks } from '../data/flashcards'
import { deckStats } from '../lib/flashcards'
import { levelInfo } from '../lib/level'
import { loadMocks } from '../lib/score'
import { scoreTone, sectionProgress } from '../lib/stats'
import SkillGrid, { SKILL_ORDER } from '../components/SkillGrid'
import type { ReactNode } from 'react'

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
  const name = loadUser().name.trim()
  const today = new Date().toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })
  const info = levelInfo()
  const sections = currentSections()
    .filter((s) => s.available)
    .sort((a, b) => SKILL_ORDER.indexOf(a.slug) - SKILL_ORDER.indexOf(b.slug))
  const plan = suggestions.slice(0, 4)
  const toReview = due + cardsDue
  const mocks = Object.values(loadMocks()).sort((a, b) => b.at.localeCompare(a.at))
  const lastMock = mocks[0]
  const lastMockScale = lastMock
    ? (() => {
        const v = Object.values(lastMock.scale).filter((x): x is number => typeof x === 'number')
        return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : null
      })()
    : null
  const cta = last
    ? { to: `/s/${last.loc.s.slug}/${last.loc.p.slug}/${last.loc.e.id}?mode=practice`, label: 'Repetir lo último' }
    : plan[0]
      ? { to: plan[0].to, label: 'Empezar' }
      : { to: '/practicar', label: 'Practicar' }

  return (
    <div className="grid grid-cols-1 gap-8 lg:gap-10">
      {/* Cabecera */}
      <header className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
        <div>
          <p className="text-ink-3 font-medium first-letter:uppercase">{today}</p>
          <h1 className="mt-1 text-[2rem] sm:text-[2.5rem] leading-[1.05]">{name ? `Hola, ${name}` : 'Hola'}</h1>
          <p className="mt-2 text-ink-2">
            Preparando el <span className="font-semibold text-ink">{info.exam}</span>
            {done === 0 ? '. Empieza por el plan de hoy.' : '. Este es tu resumen.'}
          </p>
        </div>
        <Link to={cta.to} className={btn('primary')}>
          {cta.label}
          <Icon name="chevron" className="w-4 h-4" />
        </Link>
      </header>

      {/* Métricas */}
      <section aria-label="Resumen" className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <Stat icon="flame" label={st === 1 ? 'día seguido' : 'días seguidos'} value={String(st)}>
          <div className="mt-3 grid gap-[3px]" style={{ gridTemplateColumns: 'repeat(14, minmax(0, 1fr))' }} aria-hidden>
            {last14.map(({ active }, i) => (
              <span key={i} className={`h-2 rounded-[2px] ${active ? 'bg-print' : 'bg-line'} ${i === 13 && !active ? 'bg-hl' : ''}`} />
            ))}
          </div>
        </Stat>
        <Stat icon="check" label={`de ${allEx.length} ejercicios`} value={String(done)}>
          <Meter value={(done / allEx.length) * 100} className="mt-3" />
        </Stat>
        <Stat icon="target" label="de aciertos" value={accuracy === null ? '–' : `${accuracy}%`}>
          <p className="mt-3 text-xs text-ink-3">Sin contar Writing</p>
        </Stat>
        <Stat icon="review" label="para repasar hoy" value={String(toReview)} to={toReview > 0 ? (due > 0 ? '/repaso' : '/tarjetas') : undefined}>
          <p className="mt-3 text-xs text-ink-3">
            {due} errores, {cardsDue} tarjetas
          </p>
        </Stat>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:gap-8 lg:grid-cols-[minmax(0,1fr)_21rem] items-start">
        {/* Plan de hoy */}
        <section>
          <SectionTitle title="Plan de hoy" />
          <Panel className="overflow-hidden">
            {plan.length === 0 ? (
              <p className="p-5 text-ink-2">Lo tienes todo al día. Puedes hacer un simulacro o practicar lo que quieras.</p>
            ) : (
              <ul className="divide-y divide-line">
                {plan.map((sg, i) => (
                  <li key={sg.to}>
                    <Link to={sg.to} className={`group flex items-center gap-4 px-4 sm:px-5 py-4 transition-colors ${i === 0 ? 'bg-print-soft/50 hover:bg-print-soft' : 'hover:bg-bg/70'}`}>
                      <span className={`grid place-items-center w-11 h-11 rounded-xl shrink-0 ${i === 0 ? 'bg-print text-on-ink' : 'bg-print-soft text-print'}`}>
                        <Icon name={sg.icon} className="w-[1.3rem] h-[1.3rem]" />
                      </span>
                      <div className="flex-1 min-w-0">
                        {i === 0 && <p className="text-xs font-semibold text-print mb-0.5">Empieza por aquí</p>}
                        <p className="font-semibold leading-snug">{sg.title}</p>
                        <p className="text-sm text-ink-2 mt-0.5">{sg.why}</p>
                      </div>
                      <Icon name="chevron" className="w-5 h-5 text-ink-3 group-hover:text-print transition-colors shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            {daily && (
              <div className="flex items-center gap-3 px-4 sm:px-5 py-3 border-t border-line bg-bg/50 text-sm text-ink-2">
                <span className="grid place-items-center w-6 h-6 rounded-full bg-ok text-on-ink">
                  <Icon name="check" className="w-3.5 h-3.5" />
                </span>
                Reto diario hecho: {daily.score}/{daily.total}
              </div>
            )}
          </Panel>
        </section>

        {/* Tu examen */}
        <section>
          <SectionTitle title="Tu examen" link={{ to: '/examen', label: 'Formato' }} />
          <Panel className="p-5">
            <ul className="grid gap-4">
              {sections.map((s) => {
                const ss = sectionProgress(s, progress)
                return (
                  <li key={s.slug}>
                    <Link to={`/s/${s.slug}`} className="group block">
                      <div className="flex items-center justify-between text-sm mb-1.5">
                        <span className="font-semibold group-hover:text-print transition-colors">{s.name}</span>
                        <span className="text-ink-3 tabular-nums text-xs">
                          {ss.done}/{ss.total}
                          {ss.pct !== null && s.slug !== 'writing' ? `, ${ss.pct}%` : ''}
                        </span>
                      </div>
                      <Meter value={ss.total ? (ss.done / ss.total) * 100 : 0} />
                    </Link>
                  </li>
                )
              })}
            </ul>
            <div className="mt-5 pt-5 border-t border-line">
              <div className="flex items-center gap-2">
                <Icon name="mock" className="w-5 h-5 text-print" />
                <p className="font-semibold">Simulacro completo</p>
              </div>
              <p className="text-sm text-ink-2 mt-1">
                {lastMockScale !== null
                  ? `Tu último resultado: ${lastMockScale} en la escala de Cambridge (aprobado desde ${info.pass}).`
                  : `Con el tiempo oficial y nota estimada en la escala de Cambridge (aprobado desde ${info.pass}).`}
              </p>
              <Link to="/simulacro" className={`${btn('secondary', 'sm')} mt-3 w-full`}>
                {mocks.length ? 'Hacer otro simulacro' : 'Hacer un simulacro'}
              </Link>
            </div>
          </Panel>
        </section>
      </div>

      {/* Destrezas */}
      <section>
        <SectionTitle title="Practica por destreza" link={{ to: '/practicar', label: 'Ver todo' }} />
        <SkillGrid compact />
      </section>

      {/* Actividad reciente */}
      {recent.length > 0 && (
        <section>
          <SectionTitle title="Actividad reciente" link={{ to: '/progreso', label: 'Mi progreso' }} />
          <Panel className="overflow-hidden">
            <table className="w-full text-left">
              <thead className="hidden sm:table-header-group">
                <tr className="text-xs text-ink-3 border-b border-line">
                  <th className="font-semibold px-5 py-2.5">Ejercicio</th>
                  <th className="font-semibold px-5 py-2.5">Parte</th>
                  <th className="font-semibold px-5 py-2.5 text-right">Resultado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {recent.map(({ loc, r }) => {
                  const pct = Math.round((r.score / r.total) * 100)
                  const isW = loc.e.kind === 'writing'
                  const to = `/s/${loc.s.slug}/${loc.p.slug}/${loc.e.id}?mode=practice`
                  return (
                    <tr key={loc.e.id} className="hover:bg-bg/60 transition-colors">
                      <td className="px-4 sm:px-5 py-3">
                        <Link to={to} className="flex items-center gap-3 font-semibold hover:text-print">
                          <Icon name={SECTION_ICON[loc.s.slug] ?? 'practice'} className="w-[1.1rem] h-[1.1rem] text-ink-3 shrink-0" />
                          <span className="truncate">{loc.e.title}</span>
                        </Link>
                        <p className="sm:hidden text-xs text-ink-3 mt-0.5 pl-[1.85rem]">{partLabel(loc.s, loc.p)}</p>
                      </td>
                      <td className="hidden sm:table-cell px-5 py-3 text-sm text-ink-2">{partLabel(loc.s, loc.p)}</td>
                      <td className="px-4 sm:px-5 py-3 text-right">
                        <span className={`text-xs font-bold tabular-nums px-2.5 py-1 rounded-full ${isW ? 'text-ink-2 bg-bg' : scoreTone(pct)}`}>
                          {r.score}/{r.total}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </Panel>
        </section>
      )}
    </div>
  )
}

function SectionTitle({ title, link }: { title: string; link?: { to: string; label: string } }) {
  return (
    <div className="flex items-baseline justify-between gap-4 mb-3">
      <h2 className="text-[1.25rem]">{title}</h2>
      {link && (
        <Link to={link.to} className="text-sm font-semibold text-print hover:underline underline-offset-4">
          {link.label}
        </Link>
      )}
    </div>
  )
}

function Stat({ icon, value, label, to, children }: { icon: IconName; value: string; label: string; to?: string; children?: ReactNode }) {
  const body = (
    <>
      <div className="flex items-center justify-between">
        <span className="figure text-[1.9rem] sm:text-[2.2rem] leading-none">{value}</span>
        <span className="grid place-items-center w-9 h-9 rounded-lg bg-bg text-ink-3">
          <Icon name={icon} className="w-[1.1rem] h-[1.1rem]" />
        </span>
      </div>
      <p className="text-sm text-ink-2 mt-1.5">{label}</p>
      {children}
    </>
  )
  const cls = 'block p-4 sm:p-5 rounded-[var(--radius-panel)] bg-paper border border-line shadow-[var(--shadow-panel)]'
  return to ? (
    <Link to={to} className={`${cls} hover:border-print/40 transition-colors`}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  )
}
