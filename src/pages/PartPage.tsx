import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { findPart, findSection } from '../data/sections'
import { loadProgress } from '../lib/progress'
import { BackLink } from '../components/Layout'
import { btn, Icon, PageHeader, Panel, Tabs } from '../components/ui'
import { scoreTone } from '../lib/stats'
import { WritingModelView } from '../components/WritingModelView'
import { Guide, Theory } from '../components/TheoryView'
import NotFound from './NotFound'

type Tab = 'exercises' | 'guide' | 'model'

export default function PartPage() {
  const { section: sSlug, part: pSlug } = useParams()
  const section = findSection(sSlug)
  const part = findPart(sSlug, pSlug)
  const [tab, setTab] = useState<Tab>('exercises')
  if (!section || !part) return <NotFound />
  const progress = loadProgress()
  const isWriting = part.exercises[0]?.kind === 'writing'

  const tabs: { value: Tab; label: string }[] = [
    { value: 'exercises', label: isWriting ? `Tareas (${part.exercises.length})` : `Ejercicios (${part.exercises.length})` },
    { value: 'guide', label: part.theory ? 'Teoría' : 'Cómo funciona' },
  ]
  if (part.model) tabs.push({ value: 'model', label: 'Modelo comentado' })

  return (
    <div className="max-w-5xl">
      <BackLink to={`/s/${section.slug}`} label={section.name} />
      <PageHeader
        number={part.number}
        title={part.number ? part.name : part.name}
        lead={
          part.number ? (
            <>
              {part.nameEs}. {part.questions} preguntas, unos {part.suggestedMinutes} minutos en el examen.
            </>
          ) : (
            part.nameEs
          )
        }
      />

      <Tabs value={tab} onChange={setTab} items={tabs} />

      {tab === 'exercises' && (
        <>
          {!part.number && part.theory && (
            <p className="mb-4 text-sm text-ink-2">
              ¿Primera vez con este tema? Lee antes la{' '}
              <button onClick={() => setTab('guide')} className="font-semibold text-print underline underline-offset-2">
                teoría
              </button>
              .
            </p>
          )}
          <Panel className="overflow-hidden">
            <table className="w-full text-left">
              <thead className="hidden md:table-header-group">
                <tr className="text-xs text-ink-3 border-b border-line bg-bg/40">
                  <th className="font-semibold pl-5 pr-2 py-2.5 w-12">N.º</th>
                  <th className="font-semibold px-3 py-2.5">{isWriting ? 'Tarea' : 'Ejercicio'}</th>
                  <th className="font-semibold px-3 py-2.5 w-36">Estado</th>
                  <th className="font-semibold pl-3 pr-5 py-2.5 text-right">
                    <span className="sr-only">Acciones</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {part.exercises.map((ex, i) => {
                  const rec = progress[ex.id]
                  const base = `/s/${section.slug}/${part.slug}/${ex.id}`
                  const pct = rec ? Math.round((rec.best / rec.total) * 100) : null
                  const status = rec ? (
                    <span className={`inline-flex items-center gap-1.5 text-xs font-bold tabular-nums px-2.5 py-1 rounded-full ${isWriting ? 'bg-print-soft text-print' : scoreTone(pct)}`}>
                      {isWriting ? `Autoevaluado ${rec.best}/${rec.total}` : `Mejor ${rec.best}/${rec.total}`}
                    </span>
                  ) : (
                    <span className="inline-flex text-xs font-semibold px-2.5 py-1 rounded-full bg-bg text-ink-3">Sin hacer</span>
                  )
                  return (
                    <tr key={ex.id} className="group hover:bg-bg/50 transition-colors align-middle">
                      <td className="hidden md:table-cell pl-5 pr-2 py-4 text-ink-3 font-semibold tabular-nums">{i + 1}</td>
                      <td className="px-4 md:px-3 py-4">
                        <p className="font-semibold leading-snug">
                          <span className="md:hidden text-ink-3 tabular-nums mr-2">{i + 1}.</span>
                          {ex.title}
                        </p>
                        <p className="text-sm text-ink-2">{ex.focus}</p>
                        {rec && !isWriting && (
                          <p className="text-xs text-ink-3 mt-1 tabular-nums">
                            Último {rec.score}/{rec.total}, {rec.attempts} {rec.attempts === 1 ? 'intento' : 'intentos'}
                          </p>
                        )}
                        <div className="md:hidden mt-3 flex flex-wrap items-center gap-2">
                          {status}
                          <span className="flex-1" />
                          <Link to={`${base}?mode=practice`} className={btn(rec ? 'secondary' : 'primary', 'sm')}>
                            {rec ? 'Repetir' : isWriting ? 'Escribir' : 'Practicar'}
                          </Link>
                          <Link to={`${base}?mode=exam`} className={btn('quiet', 'sm')}>
                            <Icon name="clock" className="w-4 h-4" />
                            Con tiempo
                          </Link>
                        </div>
                      </td>
                      <td className="hidden md:table-cell px-3 py-4">{status}</td>
                      <td className="hidden md:table-cell pl-3 pr-5 py-4">
                        <div className="flex justify-end gap-2">
                          <Link to={`${base}?mode=exam`} className={btn('quiet', 'sm')} title={`Con el tiempo del examen (${part.suggestedMinutes} min)`}>
                            <Icon name="clock" className="w-4 h-4" />
                            Con tiempo
                          </Link>
                          <Link to={`${base}?mode=practice`} className={`${btn(rec ? 'secondary' : 'primary', 'sm')} min-w-[6.5rem]`}>
                            {rec ? 'Repetir' : isWriting ? 'Escribir' : 'Practicar'}
                          </Link>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </Panel>
        </>
      )}

      {tab === 'guide' && (part.theory ? <Theory blocks={part.theory} /> : part.guide && <Guide guide={part.guide} />)}

      {tab === 'model' && part.model && (
        <div className="max-w-3xl">
          <WritingModelView model={part.model} />
        </div>
      )}
    </div>
  )
}
