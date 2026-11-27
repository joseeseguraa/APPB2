import type { Exercise, PartInfo, WritingTask } from '../types'
import { findPart, findSection } from './sections'
import { getLevel } from '../lib/level'

export const MOCK_COUNT = 6

export interface MockPart {
  label: string
  part: PartInfo
  ex: Exercise
  /** a qué componente cuenta en la nota */
  skill: 'reading' | 'useOfEnglish'
}

const C1_RUE_PARTS: [section: string, part: string, skill: MockPart['skill']][] = [
  ['use-of-english', 'part-1', 'reading'],
  ['use-of-english', 'part-2', 'useOfEnglish'],
  ['use-of-english', 'part-3', 'useOfEnglish'],
  ['use-of-english', 'part-4', 'useOfEnglish'],
  ['reading', 'part-5', 'reading'],
  ['reading', 'part-6', 'reading'],
  ['reading', 'part-7', 'reading'],
  ['reading', 'part-8', 'reading'],
]

/** B1 Preliminary: Reading de 6 partes, todas cuentan para Reading. */
const B1_READING_PARTS: [section: string, part: string, skill: MockPart['skill']][] = [1, 2, 3, 4, 5, 6].map((n) => ['reading', `part-${n}`, 'reading'])

const RUE_PARTS: [section: string, part: string, skill: MockPart['skill']][] = [
  ['use-of-english', 'part-1', 'reading'],
  ['use-of-english', 'part-2', 'useOfEnglish'],
  ['use-of-english', 'part-3', 'useOfEnglish'],
  ['use-of-english', 'part-4', 'useOfEnglish'],
  ['reading', 'part-5', 'reading'],
  ['reading', 'part-6', 'reading'],
  ['reading', 'part-7', 'reading'],
]

/** Reading & Use of English del simulacro n (1..3): un ejercicio de cada parte. */
export function mockRue(n: number): MockPart[] {
  const level = getLevel()
  // C2 tiene las mismas 7 partes que B2 (P1 y P5–7 Reading; P2–4 Use of English)
  return (level === 'c1' ? C1_RUE_PARTS : level === 'b1' ? B1_READING_PARTS : RUE_PARTS).map(([s, p, skill], i) => {
    const part = findPart(s, p)!
    return { label: `Part ${i + 1}`, part, ex: part.exercises[(n - 1) % part.exercises.length], skill }
  })
}

const PART2_TYPES: string[][] = [
  ['article', 'informal-email', 'review'],
  ['formal-letter', 'report', 'article'],
  ['review', 'formal-letter', 'report'],
]

const C1_PART2_TYPES: string[][] = [
  ['email-letter', 'proposal', 'review'],
  ['report', 'email-letter', 'proposal'],
  ['review', 'report', 'email-letter'],
  ['proposal', 'review', 'report'],
]

/** C2: Part 2 a elegir entre 3 de article, letter, report y review. */
const C2_PART2_TYPES: string[][] = [
  ['article', 'letter', 'review'],
  ['letter', 'report', 'review'],
  ['article', 'report', 'letter'],
  ['review', 'article', 'report'],
]

/** B1: Part 2 a elegir entre article y story. */
const B1_PART2_TYPES: string[][] = [['article', 'story']]

/** Writing del simulacro n: Part 1 obligatoria (essay en B2 y C1, email en B1) + opciones de Part 2. */
export function mockWriting(n: number): { essay: { part: PartInfo; task: WritingTask }; options: { part: PartInfo; task: WritingTask }[] } {
  const writing = findSection('writing')!
  const get = (slug: string) => {
    const part = writing.parts.find((p) => p.slug === slug)!
    return { part, task: part.exercises[(n - 1) % part.exercises.length] as WritingTask }
  }
  const level = getLevel()
  const types = level === 'c1' ? C1_PART2_TYPES : level === 'c2' ? C2_PART2_TYPES : level === 'b1' ? B1_PART2_TYPES : PART2_TYPES
  return { essay: get(level === 'b1' ? 'email' : 'essay'), options: types[(n - 1) % types.length].map(get) }
}
