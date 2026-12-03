import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Icon, type IconName } from './ui'
import { dateKey, dueKeys, loadDaily } from '../lib/review'
import { loadUser } from '../lib/user'
import Welcome from './Welcome'
import { loadTheme, saveTheme, type ThemePref } from '../lib/theme'
import LevelPicker from './LevelPicker'
import { getLevel, hasChosenLevel, levelInfo } from '../lib/level'
import { currentSections } from '../data/sections'

interface NavItem {
  to: string
  label: string
  icon: IconName
  soon?: boolean
}

const GROUPS: { title?: string; items: NavItem[] }[] = [
  { items: [{ to: '/', label: 'Inicio', icon: 'home' }] },
  {
    title: 'Cada día',
    items: [
      { to: '/reto', label: 'Reto diario', icon: 'daily' },
      { to: '/practica', label: 'Práctica a medida', icon: 'practice' },
      { to: '/repaso', label: 'Mis errores', icon: 'review' },
      { to: '/tarjetas', label: 'Tarjetas', icon: 'cards' },
    ],
  },
  {
    title: 'El examen',
    items: [
      { to: '/examen', label: 'Formato y partes', icon: 'exam' },
      { to: '/estrategia', label: 'Estrategia', icon: 'tips' },
      { to: '/s/use-of-english', label: 'Use of English', icon: 'uoe' },
      { to: '/s/reading', label: 'Reading', icon: 'reading' },
      { to: '/s/writing', label: 'Writing', icon: 'writing' },
      { to: '/listening', label: 'Listening', icon: 'listening', soon: true },
      { to: '/speaking', label: 'Speaking', icon: 'speaking', soon: true },
    ],
  },
  {
    title: 'Base',
    items: [
      { to: '/s/grammar', label: 'Grammar', icon: 'grammar' },
      { to: '/s/vocabulary', label: 'Vocabulary', icon: 'vocabulary' },
      { to: '/buscar', label: 'Buscar', icon: 'search' },
    ],
  },
  {
    title: 'Seguimiento',
    items: [
      { to: '/simulacro', label: 'Simulacros', icon: 'mock' },
      { to: '/progreso', label: 'Mi progreso', icon: 'progress' },
    ],
  },
]

function isActive(pathname: string, to: string) {
  return to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(to + '/')
}

function Wordmark({ dark = false }: { dark?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label={`${levelInfo().exam} práctica, inicio`}>
      <span className="grid place-items-center w-9 h-9 rounded-[10px] bg-hl text-on-hl figure text-[0.95rem] rotate-[-4deg] shadow-[0_2px_0_rgb(0_0_0/0.18)]">
        {levelInfo().code}
      </span>
      <span className="leading-none">
        <span className={`block font-display font-bold text-[1.1rem] tracking-[-0.02em] ${dark ? 'text-side-text' : 'text-ink'}`}>
          {levelInfo().exam.split(' ')[1]}
        </span>
        <span className={`block mt-1 text-[0.75rem] font-medium ${dark ? 'text-side-muted' : 'text-ink-3'}`}>Cambridge English, práctica</span>
      </span>
    </Link>
  )
}

function ThemeToggle() {
  const [pref, setPref] = useState<ThemePref>(loadTheme)
  const opts: { v: ThemePref; label: string }[] = [
    { v: 'light', label: 'Claro' },
    { v: 'dark', label: 'Oscuro' },
    { v: 'system', label: 'Auto' },
  ]
  return (
    <div className="px-1">
      <div role="radiogroup" aria-label="Tema de color" className="grid grid-cols-3 gap-0.5 p-1 rounded-lg bg-side-2">
        {opts.map((o) => (
          <button
            key={o.v}
            role="radio"
            aria-checked={pref === o.v}
            onClick={() => {
              setPref(o.v)
              saveTheme(o.v)
            }}
            className={`h-7 rounded-md text-xs font-semibold transition-colors ${pref === o.v ? 'bg-side-text text-side' : 'text-side-muted hover:text-side-text'}`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  )
}

/** Secciones que no existen en el nivel activo (B1 no tiene Use of English) */
function isHidden(it: NavItem) {
  return it.to.startsWith('/s/') && !currentSections().some((s) => `/s/${s.slug}` === it.to)
}

/** Páginas que todavía no existen en C1 */
const C1_SOON = new Set<string>([])

function isSoon(it: NavItem) {
  if (it.soon) return true
  if (getLevel() !== 'c1' && getLevel() !== 'c2') return false
  if (C1_SOON.has(it.to)) return true
  if (it.to.startsWith('/s/')) return !currentSections().find((s) => `/s/${s.slug}` === it.to)?.available
  return false
}

function LevelSwitch({ onOpen }: { onOpen: () => void }) {
  const info = levelInfo()
  return (
    <button
      onClick={onOpen}
      className="w-full flex items-center gap-3 rounded-xl bg-side-2 border border-side-line px-3.5 py-2.5 text-left hover:border-side-muted/50 transition-colors"
      aria-label={`Nivel: ${info.exam}. Cambiar de nivel`}
    >
      <span className="flex-1 min-w-0">
        <span className="block text-[0.72rem] text-side-muted">Preparando</span>
        <span className="block font-semibold text-[0.95rem] text-side-text">{info.exam}</span>
      </span>
      <span className="text-[0.8rem] font-semibold text-hl">Cambiar</span>
    </button>
  )
}

function SideNav({ onNavigate }: { onNavigate?: () => void }) {
  const { pathname } = useLocation()
  const due = dueKeys().length
  const dailyDone = Boolean(loadDaily()[dateKey()])
  return (
    <nav aria-label="Secciones" className="flex flex-col gap-4">
      {GROUPS.map((g, gi) => (
        <div key={gi}>
          {g.title && <p className="px-3 mb-1 text-[0.75rem] font-semibold text-side-muted">{g.title}</p>}
          <ul className="grid gap-0.5">
            {g.items.filter((it) => !isHidden(it)).map((it) => {
              if (isSoon(it))
                return (
                  <li key={it.to}>
                    <span className="flex items-center gap-3 h-9 px-3 rounded-lg text-side-muted/70 cursor-default">
                      <Icon name={it.icon} className="w-[1.1rem] h-[1.1rem]" />
                      <span className="flex-1 text-[0.92rem]">{it.label}</span>
                      <span className="text-[0.68rem] font-semibold border border-side-line rounded-full px-2 py-0.5">Pronto</span>
                    </span>
                  </li>
                )
              const active = isActive(pathname, it.to)
              return (
                <li key={it.to}>
                  <NavLink
                    to={it.to}
                    onClick={onNavigate}
                    aria-current={active ? 'page' : undefined}
                    className={`relative flex items-center gap-3 h-9 px-3 rounded-lg text-[0.92rem] transition-colors ${
                      active ? 'bg-side-2 text-side-text font-semibold' : 'text-side-text/80 hover:text-side-text hover:bg-side-2/60'
                    }`}
                  >
                    {active && <span className="absolute -left-4 top-1.5 bottom-1.5 w-1 rounded-r-full bg-hl" aria-hidden />}
                    <Icon name={it.icon} className={`w-[1.1rem] h-[1.1rem] ${active ? 'text-hl' : 'text-side-muted'}`} />
                    <span className="flex-1">{it.label}</span>
                    {it.to === '/repaso' && due > 0 && (
                      <span className="min-w-[1.4rem] h-[1.4rem] px-1.5 grid place-items-center rounded-full bg-hl text-on-hl text-[0.7rem] font-bold tabular-nums">
                        {due}
                      </span>
                    )}
                    {it.to === '/reto' && !dailyDone && <span className="w-2 h-2 rounded-full bg-hl" aria-label="Pendiente hoy" />}
                  </NavLink>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </nav>
  )
}

const BOTTOM: { to: string; label: string; icon: IconName }[] = [
  { to: '/', label: 'Inicio', icon: 'home' },
  { to: '/simulacro', label: 'Simulacro', icon: 'mock' },
  { to: '/progreso', label: 'Progreso', icon: 'progress' },
]

export default function Layout() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [welcome, setWelcome] = useState(() => !loadUser().onboarded)
  const [picker, setPicker] = useState(false)
  const mustPick = !welcome && !hasChosenLevel()

  useEffect(() => {
    window.scrollTo(0, 0)
    setOpen(false)
  }, [pathname])

  // Cerrar el menú con Escape y bloquear el scroll de fondo mientras está abierto
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const inPractice = pathname.startsWith('/s/') || pathname === '/examen' || pathname === '/estrategia'

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[17rem_1fr]">
      {/* Menú lateral (escritorio) */}
      <div className="hidden lg:block bg-side">
        <aside className="side-scroll flex flex-col sticky top-0 h-screen px-4 py-5 overflow-y-auto">
          <div className="px-2 mb-5">
            <Wordmark dark />
          </div>
          <div className="mb-5">
            <LevelSwitch onOpen={() => setPicker(true)} />
          </div>
          <SideNav />
          <div className="mt-auto pt-6">
            <ThemeToggle />
          </div>
          <p className="pt-4 px-2 text-[0.72rem] leading-relaxed text-side-muted/80">
            Material de práctica original. No es contenido oficial de Cambridge English.
          </p>
        </aside>
      </div>

      <div className="min-w-0 flex flex-col min-h-screen">
        {/* Cabecera (móvil y tablet) */}
        <header className="lg:hidden bg-paper/90 backdrop-blur-md border-b border-line sticky top-0 z-30">
          <div className="px-4 sm:px-6 h-16 flex items-center justify-between">
            <Wordmark />
            <button
              onClick={() => setOpen(true)}
              className="grid place-items-center w-10 h-10 -mr-2 rounded-lg text-ink hover:bg-bg"
              aria-label="Abrir el menú de secciones"
              aria-expanded={open}
            >
              <Icon name="menu" className="w-6 h-6" />
            </button>
          </div>
        </header>

        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-12 pt-7 sm:pt-10 lg:pt-12 pb-28 lg:pb-20">
          <div key={pathname} className="page-in">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Menú desplegable (móvil y tablet) */}
      <div className={`lg:hidden fixed inset-0 z-50 ${open ? '' : 'pointer-events-none'}`} aria-hidden={!open}>
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/50 transition-opacity duration-200 ${open ? 'opacity-100' : 'opacity-0'}`}
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Secciones"
          className={`bg-side side-scroll absolute inset-y-0 left-0 w-[84%] max-w-xs shadow-2xl px-4 py-5 overflow-y-auto transition-transform duration-200 ease-out ${
            open ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between px-2 mb-6">
            <Wordmark dark />
            <button onClick={() => setOpen(false)} className="grid place-items-center w-10 h-10 -mr-2 rounded-lg text-side-text hover:bg-side-2" aria-label="Cerrar el menú">
              <Icon name="close" className="w-5 h-5" />
            </button>
          </div>
          <div className="mb-6">
            <LevelSwitch onOpen={() => setPicker(true)} />
          </div>
          <SideNav onNavigate={() => setOpen(false)} />
          <div className="mt-8">
            <ThemeToggle />
          </div>
        </div>
      </div>

      {welcome && <Welcome onDone={() => setWelcome(false)} />}
      {(picker || mustPick) && <LevelPicker current={mustPick ? undefined : getLevel()} onClose={mustPick ? undefined : () => setPicker(false)} />}

      {/* Barra inferior (móvil) */}
      <nav
        className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-paper/95 backdrop-blur-md border-t border-line grid grid-cols-4 px-1 pb-[env(safe-area-inset-bottom)]"
        aria-label="Accesos rápidos"
      >
        {BOTTOM.slice(0, 1).map((l) => (
          <BottomLink key={l.to} {...l} active={pathname === '/'} />
        ))}
        <button
          onClick={() => setOpen(true)}
          className={`group flex flex-col items-center gap-1 pt-2 pb-1.5 text-[0.7rem] font-semibold ${inPractice ? 'text-print' : 'text-ink-3'}`}
        >
          <span className={`grid place-items-center w-12 h-7 rounded-full transition-colors ${inPractice ? 'bg-print-soft' : ''}`}>
            <Icon name="practice" className="w-[1.3rem] h-[1.3rem]" />
          </span>
          Practicar
        </button>
        {BOTTOM.slice(1).map((l) => (
          <BottomLink key={l.to} {...l} active={pathname.startsWith(l.to)} />
        ))}
      </nav>
    </div>
  )
}

function BottomLink({ to, label, icon, active }: { to: string; label: string; icon: IconName; active: boolean }) {
  return (
    <NavLink to={to} className={`flex flex-col items-center gap-1 pt-2 pb-1.5 text-[0.7rem] font-semibold ${active ? 'text-print' : 'text-ink-3'}`}>
      <span className={`grid place-items-center w-12 h-7 rounded-full transition-colors ${active ? 'bg-print-soft' : ''}`}>
        <Icon name={icon} className="w-[1.3rem] h-[1.3rem]" />
      </span>
      {label}
    </NavLink>
  )
}

/** Enlace para volver al nivel anterior. */
export function BackLink({ to, label }: { to: string; label: string }) {
  return (
    <Link to={to} className="inline-flex items-center gap-1.5 h-8 pl-1.5 pr-3 -ml-1.5 mb-5 rounded-full text-sm font-medium text-ink-2 hover:text-ink hover:bg-line/60 transition-colors">
      <Icon name="back" className="w-4 h-4" />
      {label}
    </Link>
  )
}

/** Compatibilidad con las páginas que pasan migas: se muestra solo la vuelta al nivel anterior. */
export function Breadcrumbs({ items }: { items: { label: string; to?: string }[] }) {
  const parent = [...items].reverse().find((i) => i.to)
  return parent ? <BackLink to={parent.to!} label={parent.label} /> : null
}
