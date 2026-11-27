// Nivel activo (B1 Preliminary, B2 First, C1 Advanced o C2 Proficiency). Cada nivel guarda su propio progreso.
export type Level = 'b1' | 'b2' | 'c1' | 'c2'

const KEY = 'appb2.level.v1'

export function hasChosenLevel(): boolean {
  try {
    return localStorage.getItem(KEY) !== null
  } catch {
    return true
  }
}

export function getLevel(): Level {
  try {
    const raw = (localStorage.getItem(KEY) ?? '').replace(/"/g, '')
    return raw === 'c1' || raw === 'b1' || raw === 'c2' ? raw : 'b2'
  } catch {
    return 'b2'
  }
}

export function setLevel(level: Level): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(level))
  } catch {
    /* sin almacenamiento */
  }
}

/** Clave de localStorage para el nivel activo. B2 conserva las claves de siempre. */
export function storageKey(name: string): string {
  const level = getLevel()
  return level === 'b2' ? `appb2.${name}` : `appb2.${level}.${name}`
}

export interface LevelInfo {
  level: Level
  code: string
  exam: string
  /** Palabras de cada texto de Writing */
  words: [number, number]
  /** Palabras en la Part 4 (Key word transformation) */
  kwtWords: [number, number]
  readingMinutes: number
  writingMinutes: number
  /** Puntuación para aprobar en la escala de Cambridge */
  pass: number
}

export const LEVELS: Record<Level, LevelInfo> = {
  b1: { level: 'b1', code: 'B1', exam: 'B1 Preliminary', words: [100, 120], kwtWords: [2, 5], readingMinutes: 45, writingMinutes: 45, pass: 140 },
  b2: { level: 'b2', code: 'B2', exam: 'B2 First', words: [140, 190], kwtWords: [2, 5], readingMinutes: 75, writingMinutes: 80, pass: 160 },
  c1: { level: 'c1', code: 'C1', exam: 'C1 Advanced', words: [220, 260], kwtWords: [3, 6], readingMinutes: 90, writingMinutes: 90, pass: 180 },
  c2: { level: 'c2', code: 'C2', exam: 'C2 Proficiency', words: [280, 320], kwtWords: [3, 8], readingMinutes: 90, writingMinutes: 90, pass: 200 },
}

export function levelInfo(): LevelInfo {
  return LEVELS[getLevel()]
}

/** Palabras de un tipo de Writing: las suyas propias (C2 essay) o las del nivel. */
export function partWords(part?: { words?: [number, number] }): [number, number] {
  return part?.words ?? levelInfo().words
}
