import { useEffect, useState, type FormEvent } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Icon, type IconName } from './ui'
import { dateKey, dueKeys, loadDaily } from '../lib/review'
import { loadUser } from '../lib/user'
import Welcome from './Welcome'
import { loadTheme, saveTheme, type ThemePref } from '../lib/theme'
import LevelPicker from './LevelPicker'
import { getLevel, hasChosenLevel, levelInfo } from '../lib/level'
import { currentSections } from '../data/sections'

/* ---------- Estructura de navegación ----------
   Cuatro bloques con un propósito claro:
   Practicar (contenido por destreza), Repasar (lo que vuelve cada día),
   Examen (medirse y conocer el formato) y Mi progreso. */

interface NavItem {
  to: string
  label: string
  icon: IconName
  soon?: boolean
}

const GROUPS: { title?: string; items: NavItem[] }[] = [
  { items: [{ to: '/', label: 'Inicio', icon: 'home' }] },
  {
    title: 'Practicar',
    items: [
      { to: '/s/use-of-english', label: 'Use of English', icon: 'uoe' },
      { to: '/s/reading', label: 'Reading', icon: 'reading' },
      { to: '/s/writing', label: 'Writing', icon: 'writing' },
      { to: '/s/grammar', label: 'Grammar', icon: 'grammar' },
      { to: '/s/vocabulary', label: 'Vocabulary', icon: 'vocabulary' },
      { to: '/listening', label: 'Listening', icon: 'listening', soon: true },
      { to: '/speaking', label: 'Speaking', icon: 'speaking', soon: true },
    ],
  },
  {
    title: 'Repasar',
    items: [
      { to: '/reto', label: 'Reto diario', icon: 'daily' },
      { to: '/repaso', label: 'Mis errores', icon: 'review' },
      { to: '/tarjetas', label: 'Tarjetas', icon: 'cards' },
      { to: '/practica', label: 'Práctica a medida', icon: 'target' },
    ],
  },
  {
    title: 'Examen',
    items: [
      { to: '/simulacro', label: 'Simulacros', icon: 'mock' },
      { to: '/examen', label: 'Formato y partes', icon: 'exam' },
      { to: '/estrategia', label: 'Estrategia', icon: 'tips' },
    ],
  },
  { items: [{ to: '/progreso', label: 'Mi progreso', icon: 'progress' }] },
]

function isActive(pathname: string, to: string) {
  return to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(to + '/')
}

/** Secciones que no existen en el nivel activo (B1 no tiene Use of English) */
function isHidden(it: NavItem) {
  return it.to.startsWith('/s/') && !currentSections().some((s) => `/s/${s.slug}` === it.to)
}

function isSoon(it: NavItem) {
  if (it.soon) return true
  if (getLevel() !== 'c1' && getLevel() !== 'c2') return false
  if (it.to.startsWith('/s/')) return !currentSections().find((s) => `/s/${s.slug}` === it.to)?.available
  return false
}

/* ---------- Piezas ---------- */

function Wordmark() {
  return (
    <Link to="/" className="flex items-center gap-2.5 shrink-0" aria-label="Inicio">
      <span className="grid place-items-center w-9 h-9 rounded-[10px] bg-print text-on-ink">
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M5 5.5h9.5a3 3 0 0 1 0 6H5zM5 11.5h10.5a3.5 3.5 0 0 1 0 7H5z" />
          <path d="M5 5.5v13" />
        </svg>
      </span>
      <span className="font-display font-bold text-[1.08rem] tracking-[-0.02em] text-ink">
        Exam<span className="text-print">Prep</span>
      </span>
    </Link>
  )
}

function ThemeButton() {
  const [pref, setPref] = useState<ThemePref>(loadTheme)
  const order: ThemePref[] = ['light', 'dark', 'system']
  const label: Record<ThemePref, string> = { light: 'Tema claro', dark: 'Tema oscuro', system: 'Tema del sistema' }
  const icon: Record<ThemePref, IconName> = { light: 'sun', dark: 'moon', system: 'monitor' }
  const next = order[(order.indexOf(pref) + 1) % order.length]
  return (
    <button
      onClick={() => {
        setPref(next)
        saveTheme(next)
      }}
      className="grid place-items-center w-10 h-10 rounded-lg text-ink-2 hover:text-ink hover:bg-line/60 transition-colors"
      aria-label={`${label[pref]}. Cambiar a ${label[next].toLowerCase()}`}
      title={label[pref]}
    >
      <Icon name={icon[pref]} className="w-5 h-5" />
    </button>
  )
}

function LevelButton({ onOpen, compact = false }: { onOpen: () => void; compact?: boolean }) {
  const info = levelInfo()
  return (
    <button
      onClick={onOpen}
      className="flex items-center gap-2 h-10 pl-1.5 pr-2.5 rounded-lg border border-line bg-paper hover:border-line-strong transition-colors"
      aria-label={`Examen: ${info.exam}. Cambiar de examen`}
    >
      <span className="grid place-items-center h-7 min-w-8 px-1.5 rounded-md bg-hl text-on-hl figure text-[0.78rem]">{info.code}</span>
      {!compact && <span className="text-sm font-semibold">{info.exam}</span>}
      <svg viewBox="0 0 24 24" className="w-4 h-4 text-ink-3" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
        <path d="m7 10 5 5 5-5" />
      </svg>
    </button>
  )
}

function SearchBox() {
  const navigate = useNavigate()
  const [q, setQ] = useState('')
  const submit = (e: FormEvent) => {
    e.preventDefault()
    navigate(q.trim() ? `/buscar?q=${encodeURIComponent(q.trim())}` : '/buscar')
    setQ('')
  }
  return (
    <form onSubmit={submit} role="search" className="relative w-full max-w-md">
      <Icon name="search" className="absolute left-3 top-1/2 -translate-y-1/2 w-[1.1rem] h-[1.1rem] text-ink-3 pointer-events-none" />
      <input
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Buscar teoría, guías y tarjetas"
        aria-label="Buscar en la teoría, las guías y las tarjetas"
        className="w-full h-10 pl-10 pr-3 rounded-lg border border-line bg-bg/70 text-[0.92rem] placeholder:text-ink-3 hover:border-line-strong"
      />
    </form>
  )
}

function Avatar() {
  const name = loadUser().name.trim()
  return (
    <Link
      to="/progreso"
      className="grid place-items-center w-10 h-10 rounded-full bg-print-soft text-print font-display font-bold hover:ring-2 hover:ring-print/30 transition-shadow"
      aria-label={name ? `${name}, mi progreso` : 'Mi progreso'}
      title={name || 'Mi progreso'}
    >
      {name ? name[0].toUpperCase() : <Icon name="progress" className="w-5 h-5" />}
    </Link>
  )
}

function SideNav({ onNavigate }: { onNavigate?: () => void }) {
  const { pathname } = useLocation()
  const due = dueKeys().length
  const dailyDone = Boolean(loadDaily()[dateKey()])
  return (
    <nav aria-label="Secciones" className="flex flex-col gap-5">
      {GROUPS.map((g, gi) => {
        const items = g.items.filter((it) => !isHidden(it))
        return (
          <div key={gi}>
            {g.title && <p className="px-3 mb-1 text-[0.75rem] font-semibold text-ink-3">{g.title}</p>}
            <ul className="grid gap-px">
              {items.map((it) => {
                if (isSoon(it))
                  return (
                    <li key={it.to}>
                      <span className="flex items-center gap-3 h-9 px-3 rounded-lg text-ink-3 cursor-default">
                        <Icon name={it.icon} className="w-[1.1rem] h-[1.1rem] opacity-70" />
                        <span className="flex-1 text-[0.92rem]">{it.label}</span>
                        <span className="text-[0.68rem] font-semibold bg-bg rounded-full px-2 py-0.5">Pronto</span>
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
                      className={`flex items-center gap-3 h-9 px-3 rounded-lg text-[0.92rem] transition-colors ${
                        active ? 'bg-print-soft text-print font-semibold' : 'text-ink-2 hover:text-ink hover:bg-bg'
                      }`}
                    >
                      <Icon name={it.icon} className="w-[1.1rem] h-[1.1rem]" />
                      <span className="flex-1">{it.label}</span>
                      {it.to === '/repaso' && due > 0 && (
                        <span className="min-w-[1.35rem] h-[1.35rem] px-1.5 grid place-items-center rounded-full bg-print text-on-ink text-[0.68rem] font-bold tabular-nums">
                          {due}
                        </span>
                      )}
                      {it.to === '/reto' && !dailyDone && (
                        <span className="text-[0.68rem] font-semibold text-on-hl bg-hl rounded-full px-2 py-0.5">Hoy</span>
                      )}
                    </NavLink>
                  </li>
                )
              })}
            </ul>
          </div>
        )
      })}
    </nav>
  )
}

/* ---------- Barra inferior (móvil) ---------- */

const BOTTOM: { to: string; label: string; icon: IconName; match: (p: string) => boolean }[] = [
  { to: '/', label: 'Inicio', icon: 'home', match: (p) => p === '/' },
  { to: '/practicar', label: 'Practicar', icon: 'practice', match: (p) => p === '/practicar' || p.startsWith('/s/') },
  {
    to: '/repasar',
    label: 'Repasar',
    icon: 'review',
    match: (p) => ['/repasar', '/reto', '/repaso', '/practica'].includes(p) || p.startsWith('/tarjetas'),
  },
  { to: '/simulacro', label: 'Examen', icon: 'mock', match: (p) => p.startsWith('/simulacro') || p === '/examen' || p === '/estrategia' },
  { to: '/progreso', label: 'Progreso', icon: 'progress', match: (p) => p === '/progreso' },
]

/* ---------- Plantilla ---------- */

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

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[15.5rem_1fr]">
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:bg-paper focus:px-4 focus:py-2 focus:rounded-lg">
        Saltar al contenido
      </a>

      {/* Menú lateral (escritorio) */}
      <div className="hidden lg:block bg-paper border-r border-line">
        <aside className="flex flex-col sticky top-0 h-screen overflow-y-auto">
          <div className="h-16 shrink-0 flex items-center px-5 border-b border-line">
            <Wordmark />
          </div>
          <div className="px-3 py-5 flex-1">
            <SideNav />
          </div>
          <p className="px-5 pb-5 text-[0.72rem] leading-relaxed text-ink-3">
            Material de práctica original. No es contenido oficial de Cambridge English.
          </p>
        </aside>
      </div>

      <div className="min-w-0 flex flex-col min-h-screen">
        {/* Barra superior */}
        <header className="sticky top-0 z-30 h-16 bg-paper/90 backdrop-blur-md border-b border-line">
          <div className="h-full px-4 sm:px-6 lg:px-8 flex items-center gap-3">
            <button
              onClick={() => setOpen(true)}
              className="lg:hidden grid place-items-center w-10 h-10 -ml-2 rounded-lg text-ink hover:bg-bg"
              aria-label="Abrir el menú"
              aria-expanded={open}
            >
              <Icon name="menu" className="w-6 h-6" />
            </button>
            <div className="lg:hidden">
              <Wordmark />
            </div>
            <div className="hidden md:block flex-1">
              <SearchBox />
            </div>
            <div className="flex-1 md:hidden" />
            <Link to="/buscar" className="md:hidden grid place-items-center w-10 h-10 rounded-lg text-ink-2 hover:bg-bg" aria-label="Buscar">
              <Icon name="search" className="w-5 h-5" />
            </Link>
            <div className="hidden sm:block">
              <LevelButton onOpen={() => setPicker(true)} />
            </div>
            <div className="sm:hidden">
              <LevelButton compact onOpen={() => setPicker(true)} />
            </div>
            <div className="hidden sm:block">
              <ThemeButton />
            </div>
            <div className="hidden sm:block">
              <Avatar />
            </div>
          </div>
        </header>

        <main id="contenido" className="flex-1 w-full max-w-[76rem] mx-auto px-4 sm:px-6 lg:px-10 pt-6 sm:pt-8 lg:pt-10 pb-28 lg:pb-16">
          <div key={pathname} className="page-in">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Menú desplegable (móvil y tablet) */}
      <div className={`lg:hidden fixed inset-0 z-50 ${open ? '' : 'pointer-events-none'}`} aria-hidden={!open}>
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/40 transition-opacity duration-200 ${open ? 'opacity-100' : 'opacity-0'}`}
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menú"
          className={`absolute inset-y-0 left-0 w-[84%] max-w-xs bg-paper shadow-2xl flex flex-col transition-transform duration-200 ease-out ${
            open ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="h-16 shrink-0 flex items-center justify-between px-4 border-b border-line">
            <Wordmark />
            <button onClick={() => setOpen(false)} className="grid place-items-center w-10 h-10 -mr-2 rounded-lg hover:bg-bg" aria-label="Cerrar el menú">
              <Icon name="close" className="w-5 h-5" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-3 py-5">
            <SideNav onNavigate={() => setOpen(false)} />
          </div>
          <div className="border-t border-line px-4 py-3 flex items-center justify-between">
            <span className="text-sm text-ink-2">Tema</span>
            <ThemeButton />
          </div>
        </div>
      </div>

      {welcome && <Welcome onDone={() => setWelcome(false)} />}
      {(picker || mustPick) && <LevelPicker current={mustPick ? undefined : getLevel()} onClose={mustPick ? undefined : () => setPicker(false)} />}

      {/* Barra inferior (móvil) */}
      <nav
        className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-paper/95 backdrop-blur-md border-t border-line grid grid-cols-5 pb-[env(safe-area-inset-bottom)]"
        aria-label="Accesos rápidos"
      >
        {BOTTOM.map((l) => {
          const active = l.match(pathname)
          return (
            <NavLink
              key={l.to}
              to={l.to}
              aria-current={active ? 'page' : undefined}
              className={`flex flex-col items-center gap-1 pt-2 pb-1.5 text-[0.68rem] font-semibold ${active ? 'text-print' : 'text-ink-3'}`}
            >
              <span className={`grid place-items-center w-12 h-7 rounded-full transition-colors ${active ? 'bg-print-soft' : ''}`}>
                <Icon name={l.icon} className="w-[1.25rem] h-[1.25rem]" />
              </span>
              {l.label}
            </NavLink>
          )
        })}
      </nav>
    </div>
  )
}

/** Enlace para volver al nivel anterior. */
export function BackLink({ to, label }: { to: string; label: string }) {
  return (
    <Link
      to={to}
      className="inline-flex items-center gap-1.5 h-8 pl-1.5 pr-3 -ml-1.5 mb-4 rounded-full text-sm font-medium text-ink-2 hover:text-ink hover:bg-line/60 transition-colors"
    >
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
