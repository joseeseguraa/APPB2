import { Link, useParams } from 'react-router-dom'
import { findSection } from '../data/sections'
import { loadProgress, type ProgressMap } from '../lib/progress'
import { partProgress, scoreTone, sectionProgress } from '../lib/stats'
import { BackLink } from '../components/Layout'
import { Icon, Meter, PageHeader, Panel, SECTION_ICON } from '../components/ui'
import type { PartInfo, SectionInfo } from '../types'
import NotFound from './NotFound'

/** Tarjeta de una parte del examen (Use of English, Reading, Writing). */
function PartCard({ section, p, progress }: { section: SectionInfo; p: PartInfo; progress: ProgressMap }) {
  const st = partProgress(p, progress)
  const isWriting = section.slug === 'writing'
  return (
    <Link
      to={`/s/${section.slug}/${p.slug}`}
      className="group flex flex-col p-5 rounded-[var(--radius-panel)] bg-paper border border-line shadow-[var(--shadow-panel)] hover:border-print/40 hover:shadow-[0_6px_20px_-8px_rgb(20_32_31/0.18)] transition-[border-color,box-shadow]"
    >
      <div className="flex items-start gap-4">
        {p.number ? (
          <span className="grid place-items-center w-11 h-11 rounded-xl bg-print text-on-ink figure text-lg shrink-0">{p.number}</span>
        ) : (
          <span className="grid place-items-center w-11 h-11 rounded-xl bg-print-soft text-print shrink-0">
            <Icon name={SECTION_ICON[section.slug] ?? 'practice'} className="w-[1.3rem] h-[1.3rem]" />
          </span>
        )}
        <div className="flex-1 min-w-0">
          {p.number && <p className="text-xs font-semibold text-print">Part {p.number}</p>}
          <h3 className="font-display font-bold text-[1.1rem] leading-tight">{p.name}</h3>
          <p className="text-sm text-ink-2 mt-0.5">{p.number ? p.nameEs : p.summary ?? p.nameEs}</p>
        </div>
        {st.pct !== null && !isWriting && (
          <span className={`shrink-0 text-xs font-bold tabular-nums px-2 py-1 rounded-full ${scoreTone(st.pct)}`}>{st.pct}%</span>
        )}
      </div>
      {p.number && p.questions !== undefined && (
        <div className="mt-4 flex flex-wrap gap-2 text-xs text-ink-2">
          <span className="inline-flex items-center gap-1.5 bg-bg rounded-full px-2.5 py-1">
            <Icon name="check" className="w-3.5 h-3.5" />
            {p.questions} preguntas
          </span>
          {p.suggestedMinutes !== undefined && (
            <span className="inline-flex items-center gap-1.5 bg-bg rounded-full px-2.5 py-1">
              <Icon name="clock" className="w-3.5 h-3.5" />
              unos {p.suggestedMinutes} min
            </span>
          )}
        </div>
      )}
      <div className="mt-auto pt-4">
        <div className="flex justify-between text-xs text-ink-3 mb-1.5 tabular-nums">
          <span>
            {st.done} de {st.total} {isWriting ? 'tareas' : 'ejercicios'}
          </span>
          <span className="font-semibold text-print opacity-0 group-hover:opacity-100 transition-opacity">Abrir</span>
        </div>
        <Meter value={st.total ? (st.done / st.total) * 100 : 0} />
      </div>
    </Link>
  )
}

/** Fila de un tema de Grammar o Vocabulary. */
function TopicRow({ section, p, index, progress }: { section: SectionInfo; p: PartInfo; index: number; progress: ProgressMap }) {
  const st = partProgress(p, progress)
  const complete = st.total > 0 && st.done === st.total
  return (
    <Link to={`/s/${section.slug}/${p.slug}`} className="group flex items-center gap-4 px-4 sm:px-5 py-3.5 hover:bg-bg/70 transition-colors">
      <span
        className={`grid place-items-center w-8 h-8 rounded-lg text-sm font-semibold tabular-nums shrink-0 ${
          complete ? 'bg-ok text-on-ink' : 'bg-bg text-ink-3'
        }`}
      >
        {complete ? <Icon name="check" className="w-4 h-4" /> : index}
      </span>
      <div className="flex-1 min-w-0">
        <p className="font-semibold leading-snug group-hover:text-print transition-colors">{p.name}</p>
        <p className="text-sm text-ink-2 truncate">{p.summary ?? p.nameEs}</p>
      </div>
      <div className="hidden sm:block w-28 shrink-0">
        <p className="text-xs text-ink-3 tabular-nums mb-1.5 text-right">
          {st.done}/{st.total}
        </p>
        <Meter value={st.total ? (st.done / st.total) * 100 : 0} />
      </div>
      {st.pct !== null ? (
        <span className={`shrink-0 w-12 text-center text-xs font-bold tabular-nums py-1 rounded-full ${scoreTone(st.pct)}`}>{st.pct}%</span>
      ) : (
        <span className="shrink-0 w-12 text-center text-xs text-ink-3">Nuevo</span>
      )}
    </Link>
  )
}

export default function SectionPage() {
  const { section: slug } = useParams()
  const section = findSection(slug)
  if (!section || !section.available) return <NotFound />
  const progress = loadProgress()
  const isExam = section.parts.some((p) => p.number) || section.slug === 'writing'
  const st = sectionProgress(section, progress)

  // Agrupar los temas por bloque, manteniendo el orden
  const groups: { title?: string; parts: { p: PartInfo; index: number }[] }[] = []
  section.parts.forEach((p, i) => {
    const last = groups[groups.length - 1]
    if (last && last.title === p.group) last.parts.push({ p, index: i + 1 })
    else groups.push({ title: p.group, parts: [{ p, index: i + 1 }] })
  })

  return (
    <div>
      <BackLink to="/practicar" label="Practicar" />
      <PageHeader icon={SECTION_ICON[section.slug]} title={section.name} lead={section.description} />

      <div className="grid grid-cols-1 gap-6 lg:gap-8 xl:grid-cols-[minmax(0,1fr)_19rem] items-start">
        <div className="grid grid-cols-1 gap-8 min-w-0">
          {isExam ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {section.parts.map((p) => (
                <PartCard key={p.slug} section={section} p={p} progress={progress} />
              ))}
            </div>
          ) : (
            groups.map((g, gi) => (
              <section key={gi}>
                {g.title && <h2 className="text-[1.15rem] mb-3">{g.title}</h2>}
                <Panel className="divide-y divide-line overflow-hidden">
                  {g.parts.map(({ p, index }) => (
                    <TopicRow key={p.slug} section={section} p={p} index={index} progress={progress} />
                  ))}
                </Panel>
              </section>
            ))
          )}
        </div>

        <aside className="grid gap-4 xl:sticky xl:top-24">
          <Panel className="p-5">
            <p className="text-sm font-semibold text-ink-2">Tu progreso en {section.name}</p>
            <div className="mt-3 grid grid-cols-2 gap-4">
              <div>
                <p className="figure text-[1.8rem] leading-none">{st.done}</p>
                <p className="text-xs text-ink-3 mt-1">de {st.total} hechos</p>
              </div>
              <div>
                <p className="figure text-[1.8rem] leading-none">{st.pct === null || section.slug === 'writing' ? '–' : `${st.pct}%`}</p>
                <p className="text-xs text-ink-3 mt-1">de aciertos</p>
              </div>
            </div>
            <Meter value={st.total ? (st.done / st.total) * 100 : 0} className="mt-4" />
          </Panel>
          {section.intro && (
            <Panel className="p-5">
              <p className="text-sm font-semibold text-ink-2 mb-2">Cómo es esta prueba</p>
              <div className="space-y-2.5 text-sm leading-relaxed text-ink-2">
                {section.intro.map((t, i) => (
                  <p key={i}>{t}</p>
                ))}
              </div>
            </Panel>
          )}
        </aside>
      </div>
    </div>
  )
}
