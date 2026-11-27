import { getLevel, levelInfo, partWords } from '../lib/level'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { MOCK_COUNT, mockRue, mockWriting } from '../data/mocks'
import { checkAll, marksPerQuestion, questionCount } from '../lib/exercise'
import { saveAttempt } from '../lib/progress'
import { recordMistakes } from '../lib/review'
import { isReviewable } from '../lib/cards'
import { gradeFor, loadMocks, maxRaw, minScale, saveMock, scalePoints, toScale } from '../lib/score'
import { countWords, loadDraft, saveDraft } from '../lib/writing'
import { BackLink } from '../components/Layout'
import { TimerBadge, useCountdown } from '../components/Timer'
import { PromptBox, WordCounter, WritingArea } from '../components/WritingRunner'
import { btn, PageHeader, Panel } from '../components/ui'
import { ActionBar, ExerciseBody } from './ExercisePage'
import NotFound from './NotFound'

/* ---------- Página principal del simulacro ---------- */

/** Textos que cambian según el nivel. */
function paperInfo() {
  const level = getLevel()
  if (level === 'b1')
    return {
      rueName: 'Reading',
      rueTime: '45 min, 32 preguntas',
      writingTime: '45 min, 2 textos',
      part1: 'Email',
    }
  return {
    rueName: 'Reading & Use of English',
    rueTime: level === 'c1' ? '1 h 30 min, 56 preguntas' : level === 'c2' ? '1 h 30 min, 53 preguntas' : '1 h 15 min, 52 preguntas',
    writingTime: level === 'c1' || level === 'c2' ? '1 h 30 min, 2 textos' : '1 h 20 min, 2 textos',
    part1: 'Essay',
  }
}

export function MockHome() {
  const results = loadMocks()
  return (
    <div className="max-w-5xl">
      <PageHeader
        icon="mock"
        title="Simulacros"
        lead={`Dos pruebas del ${levelInfo().exam} con el tiempo oficial y una nota estimada en la escala de Cambridge.`}
      />

      <div className="grid gap-8 lg:grid-cols-[1fr_18rem] items-start">
        <Panel className="divide-y divide-line">
          {Array.from({ length: MOCK_COUNT }, (_, i) => i + 1).map((n) => {
            const rue = results[`${n}-rue`]
            const wr = results[`${n}-writing`]
            return (
              <div key={n} className="p-4 sm:p-5 grid sm:grid-cols-[8rem_1fr] gap-4">
                <div>
                  <h2 className="text-lg font-bold">Simulacro {n}</h2>
                  {(rue || wr) && <p className="text-xs text-ink-3 mt-0.5">Último resultado abajo</p>}
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <Link to={`/simulacro/${n}/rue`} className="block rounded-md border border-line p-4 hover:border-ink transition-colors">
                    <p className="font-bold">{paperInfo().rueName}</p>
                    <p className="text-sm text-ink-3">{paperInfo().rueTime}</p>
                    {rue && (
                      <p className="mt-2 text-sm tabular-nums">
                        Reading <b>{rue.scale.reading ?? `<${minScale()}`}</b>
                        {getLevel() !== 'b1' && (
                          <>
                            , Use of English <b>{rue.scale.useOfEnglish ?? `<${minScale()}`}</b>
                          </>
                        )}
                      </p>
                    )}
                  </Link>
                  <Link to={`/simulacro/${n}/writing`} className="block rounded-md border border-line p-4 hover:border-ink transition-colors">
                    <p className="font-bold">Writing</p>
                    <p className="text-sm text-ink-3">{paperInfo().writingTime}</p>
                    {wr && (
                      <p className="mt-2 text-sm tabular-nums">
                        Writing <b>{wr.scale.writing ?? `<${minScale()}`}</b>
                      </p>
                    )}
                  </Link>
                </div>
              </div>
            )
          })}
        </Panel>

        <aside className="text-[0.95rem] leading-relaxed text-ink-2 space-y-3">
          <h2 className="font-bold text-ink">Cómo se calcula la nota</h2>
          {getLevel() === 'b1' ? (
            <p>
              Usamos las tablas de conversión que publica Cambridge para B1 Preliminary. Por ejemplo, 23 de 32 puntos en Reading
              equivalen a 140, el mínimo para aprobar el B1.
            </p>
          ) : getLevel() === 'c2' ? (
            <p>
              Usamos las tablas de conversión que publica Cambridge para C2 Proficiency. Por ejemplo, 28 de 44 puntos en Reading
              equivalen a 200, el mínimo para aprobar el C2.
            </p>
          ) : getLevel() === 'c1' ? (
            <p>
              Usamos las tablas de conversión que publica Cambridge para C1 Advanced. Por ejemplo, 32 de 50 puntos en Reading equivalen
              a 180, el mínimo para aprobar el C1.
            </p>
          ) : (
            <p>
              Usamos las tablas de conversión que publica Cambridge para B2 First. Por ejemplo, 24 de 42 puntos en Reading equivalen
              a 160, el mínimo para aprobar el B2.
            </p>
          )}
          <p>Es una estimación: la nota real depende de cada convocatoria. En Writing sale de tu propia revisión.</p>
          <p className="text-sm text-ink-3">
            {getLevel() === 'b1'
              ? '120–139 nivel A2, 140–152 Grade C, 153–159 Grade B, 160–170 Grade A (B2).'
              : getLevel() === 'c2'
                ? '180–199 nivel C1, 200–212 Grade C, 213–219 Grade B, 220–230 Grade A.'
                : getLevel() === 'c1'
                ? '160–179 nivel B2, 180–192 Grade C, 193–199 Grade B, 200–210 Grade A (C2).'
                : '160–172 Grade C, 173–179 Grade B, 180–190 Grade A (C1).'}
          </p>
        </aside>
      </div>
    </div>
  )
}

/* ---------- Resultado con escala ---------- */

function ScaleCard({ title, raw, max, scale }: { title: string; raw: number; max: number; scale: number | null }) {
  const g = gradeFor(scale)
  const tone = g.tone === 'green' ? 'text-ok' : g.tone === 'amber' ? 'text-warn' : 'text-bad'
  return (
    <div className="p-5">
      <p className="text-sm text-ink-2">{title}</p>
      <p className={`text-[2.75rem] leading-none font-bold tabular-nums tracking-[-0.03em] mt-2 ${tone}`}>{scale ?? `<${minScale()}`}</p>
      <p className="text-sm mt-2">
        <b>{g.label}</b>
        {g.cefr !== '—' && `, nivel ${g.cefr}`}
        <span className="text-ink-3">. {raw} de {max} puntos</span>
      </p>
    </div>
  )
}

/* ---------- Reading & Use of English ---------- */

export function MockRue() {
  const n = Number(useParams().n)
  if (!(n >= 1 && n <= MOCK_COUNT)) return <NotFound />
  return <MockRueRunner key={n} n={n} />
}

function MockRueRunner({ n }: { n: number }) {
  const parts = mockRue(n)
  const [tab, setTab] = useState(0)
  const [answers, setAnswers] = useState<string[][]>(() => parts.map((p) => Array(questionCount(p.ex)).fill('')))
  const [results, setResults] = useState<boolean[][] | null>(null)
  const [confirming, setConfirming] = useState(false)
  const answersRef = useRef(answers)
  answersRef.current = answers
  const doneRef = useRef(false)

  const submit = useCallback(() => {
    if (doneRef.current) return
    doneRef.current = true
    const r = parts.map((p, i) => checkAll(p.ex, answersRef.current[i]))
    setResults(r)
    const raw = { reading: 0, useOfEnglish: 0 }
    parts.forEach((p, i) => {
      const ok = r[i].filter(Boolean).length
      raw[p.skill] += ok * marksPerQuestion(p.ex)
      saveAttempt(p.ex.id, ok, r[i].length, r[i].flatMap((x, j) => (x ? [] : [j])))
      if (isReviewable(p.ex)) recordMistakes(p.ex.id, r[i])
    })
    saveMock({
      id: `${n}-rue`,
      at: new Date().toISOString(),
      raw,
      scale: { reading: toScale(raw.reading, scalePoints().reading), useOfEnglish: toScale(raw.useOfEnglish, scalePoints().useOfEnglish) },
    })
    window.scrollTo(0, 0)
  }, [n, parts])

  const total = levelInfo().readingMinutes * 60
  const left = useCountdown(total, results === null, submit)
  const blanks = answers.reduce((a, arr) => a + arr.filter((x) => !x.trim()).length, 0)
  const cur = parts[tab]
  const go = (t: number) => {
    setTab(t)
    window.scrollTo(0, 0)
  }

  let summary = null
  if (results) {
    const raw = { reading: 0, useOfEnglish: 0 }
    parts.forEach((p, i) => (raw[p.skill] += results[i].filter(Boolean).length * marksPerQuestion(p.ex)))
    summary = (
      <section className="mb-10">
        <h2 className="text-xl font-bold mb-3">Resultado estimado</h2>
        {getLevel() === 'b1' ? (
          <Panel className="max-w-md">
            <ScaleCard title="Reading (Parts 1–6)" raw={raw.reading} max={maxRaw().reading} scale={toScale(raw.reading, scalePoints().reading)} />
          </Panel>
        ) : (
          <Panel className="grid sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-line">
            <ScaleCard title={getLevel() === 'c1' ? 'Reading (Parts 1, 5, 6, 7 y 8)' : 'Reading (Parts 1, 5, 6 y 7)'} raw={raw.reading} max={maxRaw().reading} scale={toScale(raw.reading, scalePoints().reading)} />
            <ScaleCard
              title="Use of English (Parts 2, 3 y 4)"
              raw={raw.useOfEnglish}
              max={maxRaw().useOfEnglish}
              scale={toScale(raw.useOfEnglish, scalePoints().useOfEnglish)}
            />
          </Panel>
        )}
        <Panel className="mt-3 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-ink-3">
                <th className="font-medium px-4 pt-3 pb-1.5">Parte</th>
                <th className="font-medium pt-3 pb-1.5 text-right">Aciertos</th>
                <th className="font-medium px-4 pt-3 pb-1.5 text-right">Puntos</th>
              </tr>
            </thead>
            <tbody>
              {parts.map((p, i) => (
                <tr key={i} className="border-t border-line">
                  <td className="px-4 py-2">
                    <button onClick={() => go(i)} className="text-left hover:underline underline-offset-2">
                      <b className="text-print">{p.label}</b> {p.part.name}
                    </button>
                  </td>
                  <td className="py-2 text-right tabular-nums">
                    {results[i].filter(Boolean).length}/{results[i].length}
                  </td>
                  <td className="px-4 py-2 text-right tabular-nums text-ink-2">{results[i].filter(Boolean).length * marksPerQuestion(p.ex)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
        <p className="mt-3 text-sm text-ink-3 max-w-3xl">
          {getLevel() === 'b1'
            ? 'Como en el examen, cada pregunta vale 1 punto (32 en total).'
            : `${
                getLevel() === 'c1'
                  ? 'Como en el examen, las Parts 1, 2, 3 y 8 valen 1 punto por pregunta y las Parts 4, 5, 6 y 7 valen 2.'
                  : 'Como en el examen, las Parts 1, 2, 3 y 7 valen 1 punto por pregunta y las Parts 4, 5 y 6 valen 2.'
              } En la Part 4 el examen real da 1 punto a las respuestas a medias; aquí cuenta entera o nada.`}{' '}
          Abajo puedes revisar cada parte con sus explicaciones.
        </p>
      </section>
    )
  }

  return (
    <div>
      <BackLink to="/simulacro" label="Simulacros" />
      <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-[1.75rem] sm:text-[2rem] leading-tight font-bold tracking-[-0.02em]">
          Simulacro {n}: {paperInfo().rueName}
        </h1>
        {!results && <TimerBadge left={left} total={total} />}
      </header>

      {summary}

      {/* Pestañas de partes */}
      <nav className="sticky top-14 lg:top-0 z-20 -mx-4 sm:-mx-6 lg:-mx-10 px-4 sm:px-6 lg:px-10 py-2 mb-6 bg-bg/95 backdrop-blur border-b border-line flex gap-1 overflow-x-auto" aria-label="Partes">
        {parts.map((_, i) => {
          const done = answers[i].filter((x) => x.trim()).length
          const r = results?.[i]
          return (
            <button
              key={i}
              onClick={() => go(i)}
              aria-current={tab === i}
              className={`shrink-0 h-10 rounded-md px-3 text-sm transition-colors ${tab === i ? 'bg-ink text-on-ink' : 'hover:bg-paper'}`}
            >
              <b>Part {i + 1}</b>{' '}
              <span className={`tabular-nums ${tab === i ? 'text-on-ink/70' : 'text-ink-3'}`}>
                {r ? `${r.filter(Boolean).length}/${r.length}` : `${done}/${answers[i].length}`}
              </span>
            </button>
          )
        })}
      </nav>

      <p className="text-sm text-ink-3">
        {cur.label}: {cur.part.name}
      </p>
      <h2 className="text-xl font-bold mb-4">{cur.ex.title}</h2>
      <ExerciseBody
        key={tab}
        ex={cur.ex}
        answers={answers[tab]}
        results={results?.[tab] ?? null}
        disabled={results !== null}
        onChange={(q, v) => setAnswers((a) => a.map((arr, i) => (i === tab ? arr.map((x, j) => (j === q ? v : x)) : arr)))}
      />

      <ActionBar>
        {tab > 0 && (
          <button onClick={() => go(tab - 1)} className={btn('secondary')}>
            Part {tab}
          </button>
        )}
        {tab < parts.length - 1 && (
          <button onClick={() => go(tab + 1)} className={btn('secondary')}>
            Part {tab + 2}
          </button>
        )}
        <span className="flex-1" />
        {!results &&
          (!confirming ? (
            <button onClick={() => (blanks > 0 ? setConfirming(true) : submit())} className={btn('primary')}>
              Entregar examen
            </button>
          ) : (
            <span className="flex flex-wrap items-center gap-2 text-sm">
              Quedan {blanks} preguntas sin responder.
              <button onClick={submit} className={btn('primary', 'sm')}>
                Entregar igualmente
              </button>
              <button onClick={() => setConfirming(false)} className={btn('quiet', 'sm')}>
                Seguir respondiendo
              </button>
            </span>
          ))}
        {results && (
          <Link to="/simulacro" className={btn('accent')}>
            Volver a simulacros
          </Link>
        )}
      </ActionBar>
    </div>
  )
}

/* ---------- Writing ---------- */

export function MockWriting() {
  const n = Number(useParams().n)
  if (!(n >= 1 && n <= MOCK_COUNT)) return <NotFound />
  return <MockWritingRunner key={n} n={n} />
}

const bands = (c: string) => [
  '0: no se entiende o no responde a la tarea',
  `1: muy por debajo de ${c}`,
  `2: cerca de ${c}, con problemas importantes`,
  `3: nivel ${c} adecuado`,
  '4: claramente por encima del mínimo',
  `5: excelente para un ${c}`,
]
const CRITERIA_SHORT = ['Content', 'Communicative Achievement', 'Organisation', 'Language']

function MockWritingRunner({ n }: { n: number }) {
  const { essay, options } = mockWriting(n)
  const [choice, setChoice] = useState<number | null>(null)
  const [t1, setT1] = useState(() => loadDraft(`mock${n}-w1`))
  const [t2, setT2] = useState(() => loadDraft(`mock${n}-w2`))
  const [phase, setPhase] = useState<'writing' | 'review' | 'done'>('writing')
  const [marks, setMarks] = useState<number[]>(Array(8).fill(3))

  useEffect(() => saveDraft(`mock${n}-w1`, t1), [n, t1])
  useEffect(() => saveDraft(`mock${n}-w2`, t2), [n, t2])

  const total = levelInfo().writingMinutes * 60
  const left = useCountdown(total, phase === 'writing', () => setPhase('review'))
  const raw = marks.reduce((a, b) => a + b, 0)
  const scale = toScale(raw, scalePoints().writing)

  const finish = () => {
    saveMock({ id: `${n}-writing`, at: new Date().toISOString(), raw: { writing: raw }, scale: { writing: scale } })
    setPhase('done')
    window.scrollTo(0, 0)
  }

  const chosen = choice !== null ? options[choice] : null

  return (
    <div>
      <BackLink to="/simulacro" label="Simulacros" />
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-[1.75rem] sm:text-[2rem] leading-tight font-bold tracking-[-0.02em]">Simulacro {n}: Writing</h1>
        {phase === 'writing' && <TimerBadge left={left} total={total} />}
      </header>

      {phase === 'done' && (
        <section className="mb-10 max-w-3xl">
          <Panel>
            <ScaleCard title="Writing, estimado a partir de tu revisión" raw={raw} max={maxRaw().writing} scale={scale} />
          </Panel>
          <p className="mt-3 text-ink-2">
            Compara tus textos con los modelos comentados de{' '}
            <Link to={`/s/writing/${essay.part.slug}`} className="font-semibold text-print underline underline-offset-2">
              {essay.part.name}
            </Link>
            {chosen && (
              <>
                {' '}y{' '}
                <Link to={`/s/writing/${chosen.part.slug}`} className="font-semibold text-print underline underline-offset-2">
                  {chosen.part.name}
                </Link>
              </>
            )}
            .
          </p>
        </section>
      )}

      <section className="max-w-4xl">
        <h2 className="text-lg font-bold mb-3">
          <span className="text-print">Part 1</span> {paperInfo().part1}, obligatorio
        </h2>
        <PromptBox task={essay.task} />
        <WritingArea
          value={t1}
          onChange={setT1}
          disabled={phase !== 'writing'}
          placeholder={`Write your ${paperInfo().part1.toLowerCase()} here`}
          className="mt-5 !min-h-[18rem]"
        />
        <div className="mt-2">
          <WordCounter words={countWords(t1)} min={partWords(essay.part)[0]} max={partWords(essay.part)[1]} />
        </div>
      </section>

      <section className="mt-12 max-w-4xl">
        <h2 className="text-lg font-bold mb-3">
          <span className="text-print">Part 2</span> Elige una tarea
        </h2>
        <div className={`grid gap-2 ${options.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'}`} role="radiogroup">
          {options.map((o, i) => (
            <button
              key={i}
              role="radio"
              aria-checked={choice === i}
              disabled={phase !== 'writing'}
              onClick={() => setChoice(i)}
              className={`rounded-md border p-4 text-left transition-colors ${choice === i ? 'border-ink bg-ink text-on-ink' : 'border-line bg-paper hover:border-ink'}`}
            >
              <b className="block">{o.part.name}</b>
              <span className={`text-sm ${choice === i ? 'text-on-ink/70' : 'text-ink-3'}`}>{o.task.title}</span>
            </button>
          ))}
        </div>
        {chosen && (
          <div className="mt-6">
            <PromptBox task={chosen.task} />
            <WritingArea value={t2} onChange={setT2} disabled={phase !== 'writing'} placeholder="Write your answer here" className="mt-5 !min-h-[18rem]" />
            <div className="mt-2">
              <WordCounter words={countWords(t2)} min={partWords(chosen?.part)[0]} max={partWords(chosen?.part)[1]} />
            </div>
          </div>
        )}
      </section>

      {phase === 'review' && (
        <section className="mt-12 max-w-3xl">
          <h2 className="text-xl font-bold">Revisa y puntúa tus textos</h2>
          <p className="text-ink-2 mt-1 mb-5">
            Puntúa cada texto de 0 a 5 en los cuatro criterios de Cambridge, siendo exigente. Si puedes, pide a otra persona que lo
            haga con estos mismos criterios.
          </p>
          {[`Part 1: ${paperInfo().part1}`, `Part 2: ${chosen?.part.name ?? 'sin elegir'}`].map((title, t) => (
            <Panel key={t} className="mb-4 p-4 sm:p-5">
              <p className="font-bold mb-3">{title}</p>
              <div className="grid sm:grid-cols-2 gap-3">
                {CRITERIA_SHORT.map((c, k) => {
                  const idx = t * 4 + k
                  return (
                    <label key={c} className="text-sm">
                      <span className="block font-semibold mb-1">{c}</span>
                      <select
                        value={marks[idx]}
                        onChange={(e) => setMarks((m) => m.map((x, j) => (j === idx ? Number(e.target.value) : x)))}
                        className="w-full h-10 rounded-md border border-line-strong bg-paper px-2"
                      >
                        {bands(levelInfo().code).map((b, v) => (
                          <option key={v} value={v}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </label>
                  )
                })}
              </div>
            </Panel>
          ))}
          <p className="mb-4 tabular-nums">
            Total <b>{raw} de 40</b>, que equivale a unos <b>{scale ?? `<${minScale()}`}</b> en la escala ({gradeFor(scale).label}).
          </p>
          <button onClick={finish} className={btn('primary')}>
            Guardar resultado
          </button>
        </section>
      )}

      {phase === 'writing' && (
        <ActionBar>
          <button onClick={() => setPhase('review')} disabled={!t1.trim()} className={btn('primary')}>
            He terminado, quiero puntuarlo
          </button>
        </ActionBar>
      )}
    </div>
  )
}
