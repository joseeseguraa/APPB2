import { storageKey } from './level'
// Progreso guardado en el navegador (localStorage).
// Más adelante (fase Progreso) se ampliará con estadísticas y repaso de fallos.

const key = () => storageKey('progress.v1')

export interface AttemptRecord {
  /** aciertos en el último intento */
  score: number
  total: number
  /** mejor puntuación conseguida */
  best: number
  attempts: number
  /** fecha ISO del último intento */
  lastAt: string
  /** índices (0-based) de las preguntas falladas en el último intento */
  wrong: number[]
}

export type ProgressMap = Record<string, AttemptRecord>

export function loadProgress(): ProgressMap {
  try {
    const raw = localStorage.getItem(key())
    return raw ? (JSON.parse(raw) as ProgressMap) : {}
  } catch {
    return {}
  }
}

export function saveAttempt(exerciseId: string, score: number, total: number, wrong: number[]): void {
  try {
    const all = loadProgress()
    const prev = all[exerciseId]
    all[exerciseId] = {
      score,
      total,
      best: Math.max(score, prev?.best ?? 0),
      attempts: (prev?.attempts ?? 0) + 1,
      lastAt: new Date().toISOString(),
      wrong,
    }
    localStorage.setItem(key(), JSON.stringify(all))
    logHistory(exerciseId, score, total)
    logActivity()
  } catch {
    // almacenamiento no disponible: la app sigue funcionando sin guardar
  }
}

/* ---------- Días de actividad y racha ---------- */

const daysKey = () => storageKey('days.v1')

function today(d = new Date()): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export function loadDays(): string[] {
  try {
    return JSON.parse(localStorage.getItem(daysKey()) ?? '[]') as string[]
  } catch {
    return []
  }
}

export function logActivity(): void {
  try {
    const days = new Set(loadDays())
    days.add(today())
    localStorage.setItem(daysKey(), JSON.stringify([...days].sort()))
  } catch {
    /* sin almacenamiento */
  }
}

/** Días seguidos practicando, contando hasta hoy (o hasta ayer si hoy aún no has practicado). */
export function streak(days: string[], now = new Date()): number {
  const set = new Set(days)
  const d = new Date(now)
  if (!set.has(today(d))) d.setDate(d.getDate() - 1)
  let n = 0
  while (set.has(today(d))) {
    n++
    d.setDate(d.getDate() - 1)
  }
  return n
}

/* ---------- Copia de seguridad ---------- */

const PREFIX = 'appb2.'

export function exportData(): string {
  const out: Record<string, unknown> = { app: 'appb2', exportedAt: new Date().toISOString() }
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i)
    if (!k?.startsWith(PREFIX)) continue
    const raw = localStorage.getItem(k) ?? 'null'
    try {
      out[k] = JSON.parse(raw)
    } catch {
      out[k] = raw // valores guardados como texto plano (p. ej. el tema)
    }
  }
  return JSON.stringify(out, null, 2)
}

export function importData(json: string): boolean {
  try {
    const data = JSON.parse(json) as Record<string, unknown>
    if (data.app !== 'appb2') return false
    for (const [k, v] of Object.entries(data)) {
      if (k.startsWith(PREFIX)) localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v))
    }
    return true
  } catch {
    return false
  }
}

export function resetAll(): void {
  const keys: string[] = []
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i)
    if (k?.startsWith(PREFIX)) keys.push(k)
  }
  keys.forEach((k) => localStorage.removeItem(k))
}

/* ---------- Historial de intentos (para la gráfica de evolución) ---------- */

const historyKey = () => storageKey('history.v1')
const HISTORY_MAX = 3000

export interface HistoryEntry {
  /** fecha ISO */
  d: string
  id: string
  s: number
  t: number
}

export function loadHistory(): HistoryEntry[] {
  try {
    return JSON.parse(localStorage.getItem(historyKey()) ?? '[]') as HistoryEntry[]
  } catch {
    return []
  }
}

function logHistory(id: string, s: number, t: number) {
  try {
    const h = loadHistory()
    h.push({ d: new Date().toISOString(), id, s, t })
    localStorage.setItem(historyKey(), JSON.stringify(h.slice(-HISTORY_MAX)))
  } catch {
    /* sin almacenamiento */
  }
}

/** Destreza de un ejercicio según el prefijo de su id. */
export function skillOf(rawId: string): 'use-of-english' | 'reading' | 'grammar' | 'vocabulary' | 'writing' | null {
  // los ids de B1 y C1 llevan delante el nivel (b1-, c1-)
  const id = rawId.replace(/^(b1|c1|c2)-/, '')
  if (id.startsWith('uoe')) return 'use-of-english'
  if (id.startsWith('rd')) return 'reading'
  if (id.startsWith('gr')) return 'grammar'
  if (id.startsWith('vo')) return 'vocabulary'
  if (id.startsWith('wr')) return 'writing'
  return null
}

/** Lunes (00:00) de la semana de una fecha. */
export function weekStart(d: Date): Date {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate())
  const day = (x.getDay() + 6) % 7 // lunes = 0
  x.setDate(x.getDate() - day)
  return x
}

/** Aciertos por semana (últimas `weeks` semanas) para una destreza. null = semana sin práctica. */
export function weeklyAccuracy(history: HistoryEntry[], skill: string, weeks = 8, now = new Date()) {
  const start = weekStart(now)
  const buckets = Array.from({ length: weeks }, (_, i) => {
    const w = new Date(start)
    w.setDate(w.getDate() - 7 * (weeks - 1 - i))
    return { week: w, s: 0, t: 0 }
  })
  for (const e of history) {
    if (skillOf(e.id) !== skill) continue
    const ws = weekStart(new Date(e.d)).getTime()
    const b = buckets.find((x) => x.week.getTime() === ws)
    if (b) {
      b.s += e.s
      b.t += e.t
    }
  }
  return buckets.map((b) => ({ week: b.week, score: b.s, total: b.t, pct: b.t ? Math.round((b.s / b.t) * 100) : null }))
}
