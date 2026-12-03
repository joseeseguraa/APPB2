// Cálculos de progreso compartidos por el inicio, Practicar y las páginas de sección.
import type { PartInfo, SectionInfo } from '../types'
import type { ProgressMap } from './progress'

export interface Stats {
  done: number
  total: number
  /** % de aciertos (null si no hay nada corregido) */
  pct: number | null
}

function fromParts(parts: PartInfo[], progress: ProgressMap): Stats {
  const ex = parts.flatMap((p) => p.exercises)
  const recs = ex.map((e) => progress[e.id]).filter(Boolean)
  const graded = ex.filter((e) => e.kind !== 'writing' && progress[e.id]).map((e) => progress[e.id])
  const s = graded.reduce((a, r) => a + r.score, 0)
  const t = graded.reduce((a, r) => a + r.total, 0)
  return { done: recs.length, total: ex.length, pct: t ? Math.round((s / t) * 100) : null }
}

export const partProgress = (p: PartInfo, progress: ProgressMap) => fromParts([p], progress)
export const sectionProgress = (s: SectionInfo, progress: ProgressMap) => fromParts(s.parts, progress)
export const allProgress = (sections: SectionInfo[], progress: ProgressMap) => fromParts(sections.flatMap((s) => s.parts), progress)

/** Color del resultado según el % de aciertos. */
export function scoreTone(pct: number | null): string {
  if (pct === null) return 'text-ink-2 bg-bg'
  return pct >= 75 ? 'text-ok bg-ok-soft' : pct >= 50 ? 'text-warn bg-warn-soft' : 'text-bad bg-bad-soft'
}
