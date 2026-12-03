import { Link } from 'react-router-dom'
import { currentSections } from '../data/sections'
import { loadProgress } from '../lib/progress'
import { scoreTone, sectionProgress } from '../lib/stats'
import { Icon, Meter, SECTION_ICON } from './ui'

/** Orden en que se muestran las destrezas: primero las del examen, luego la base. */
export const SKILL_ORDER = ['use-of-english', 'reading', 'writing', 'grammar', 'vocabulary', 'listening', 'speaking']

/** Cuadrícula con todas las destrezas del nivel activo y su progreso. */
export default function SkillGrid({ compact = false }: { compact?: boolean }) {
  const progress = loadProgress()
  const sections = [...currentSections()].sort((a, b) => SKILL_ORDER.indexOf(a.slug) - SKILL_ORDER.indexOf(b.slug))
  return (
    <div className={`grid gap-3 sm:gap-4 sm:grid-cols-2 ${compact ? 'xl:grid-cols-3' : 'lg:grid-cols-3'}`}>
      {sections.map((s) => {
        const icon = SECTION_ICON[s.slug] ?? 'practice'
        if (!s.available)
          return (
            <div key={s.slug} className="flex items-center gap-4 p-5 rounded-[var(--radius-panel)] border border-dashed border-line-strong text-ink-3">
              <span className="grid place-items-center w-11 h-11 rounded-xl bg-bg">
                <Icon name={icon} className="w-[1.3rem] h-[1.3rem]" />
              </span>
              <div>
                <p className="font-semibold text-ink-2">{s.name}</p>
                <p className="text-sm">Próximamente</p>
              </div>
            </div>
          )
        const st = sectionProgress(s, progress)
        const isWriting = s.slug === 'writing'
        return (
          <Link
            key={s.slug}
            to={`/s/${s.slug}`}
            className="group flex flex-col p-5 rounded-[var(--radius-panel)] bg-paper border border-line shadow-[var(--shadow-panel)] hover:border-print/40 hover:shadow-[0_6px_20px_-8px_rgb(20_32_31/0.18)] transition-[border-color,box-shadow]"
          >
            <div className="flex items-start gap-4">
              <span className="grid place-items-center w-11 h-11 rounded-xl bg-print-soft text-print shrink-0">
                <Icon name={icon} className="w-[1.3rem] h-[1.3rem]" />
              </span>
              <div className="flex-1 min-w-0">
                <p className="font-display font-bold text-[1.12rem] leading-tight">{s.name}</p>
                <p className="text-sm text-ink-3 mt-0.5">
                  {s.parts.length} {s.parts.some((p) => p.number) ? 'partes' : isWriting ? 'tipos de texto' : 'temas'}, {st.total}{' '}
                  {isWriting ? 'tareas' : 'ejercicios'}
                </p>
              </div>
              {st.pct !== null && !isWriting && (
                <span className={`shrink-0 text-xs font-bold tabular-nums px-2 py-1 rounded-full ${scoreTone(st.pct)}`}>{st.pct}%</span>
              )}
            </div>
            {!compact && <p className="mt-3 text-sm text-ink-2 leading-relaxed line-clamp-2">{s.description}</p>}
            <div className="mt-auto pt-4">
              <div className="flex justify-between text-xs text-ink-3 mb-1.5 tabular-nums">
                <span>
                  {st.done} de {st.total} hechos
                </span>
                <span className="font-semibold text-print opacity-0 group-hover:opacity-100 transition-opacity">Abrir</span>
              </div>
              <Meter value={st.total ? (st.done / st.total) * 100 : 0} />
            </div>
          </Link>
        )
      })}
    </div>
  )
}
