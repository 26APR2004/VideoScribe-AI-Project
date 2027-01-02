import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.js'
import { LogInIcon, LogOutIcon, PlayIcon, UserIcon } from './Icons.jsx'
import ThemeToggle from './ThemeToggle.jsx'

export default function Navbar() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const isHome = pathname === '/'
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    if (!isHome) return undefined
    const handleScroll = () => setScrolled(window.scrollY > 10)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isHome])

  const handleLogout = () => {
    logout()
    navigate('/', { replace: true })
  }

  const handleLogoClick = (e) => {
    if (user) {
      e.preventDefault()
      handleLogout()
      return
    }
    if (isHome) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const headerClass = isHome
    ? `sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/40 bg-white/45 backdrop-blur-md shadow-sm shadow-purple-200/20 dark:border-white/10 dark:bg-slate-950/45 dark:shadow-black/20'
          : 'border-b border-transparent bg-transparent'
      }`
    : 'py-2'

  const innerClass = isHome
    ? 'mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-10'
    : 'flex flex-wrap items-center justify-between gap-4'

  return (
    <header className={headerClass}>
      <div className={innerClass}>
        <Link
          to="/"
          onClick={handleLogoClick}
          className="flex items-center gap-2.5 rounded-lg text-lg font-bold tracking-tight text-[#3d2142] transition hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:text-white"
        >
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white shadow-md shadow-violet-500/30">
            <PlayIcon className="h-3.5 w-3.5 translate-x-[0.5px]" />
          </span>
          <span>
            VideoScribe <span className="text-violet-600 dark:text-violet-400">AI</span>
          </span>
        </Link>

        <div className="contents md:flex md:items-center md:gap-8 lg:gap-10">
          {isHome && (
            <nav
              aria-label="Page sections"
              className="order-3 flex w-full items-center justify-center gap-8 border-t border-[#3d2142]/10 pt-3 text-sm font-medium md:order-none md:w-auto md:gap-8 md:border-t-0 md:pt-0 lg:gap-10 dark:border-white/10"
            >
              <a
                href="#how-it-works"
                className="text-[#3d2142] transition hover:text-violet-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:text-neutral-200 dark:hover:text-violet-300"
              >
                How it works
              </a>
              <a
                href="#features"
                className="text-[#3d2142] transition hover:text-violet-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:text-neutral-200 dark:hover:text-violet-300"
              >
                Capabilities
              </a>
            </nav>
          )}

          <nav aria-label="Main navigation" className="flex items-center gap-2.5 text-sm font-medium sm:gap-3">
            {user ? (
              <>
                <span className="flex items-center gap-2 rounded-full border border-[#3d2142]/15 bg-white/80 py-1.5 pl-1.5 pr-3.5 text-sm text-[#3d2142] shadow-sm dark:border-white/15 dark:bg-slate-800/80 dark:text-white">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-xs font-bold uppercase text-white">
                    {user.name?.[0] || 'U'}
                  </span>
                  <span className="hidden max-w-[120px] truncate sm:inline">{user.name}</span>
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  aria-label="Log out"
                  title="Log out"
                  className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-[#3d2142]/30 bg-white/70 px-4 text-[#3d2142] transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:border-white/25 dark:bg-transparent dark:text-white dark:hover:bg-white/10"
                >
                  <LogOutIcon className="h-4 w-4" />
                  <span className="hidden sm:inline">Log out</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 rounded-full bg-[#3d2142] px-5 py-2.5 text-white shadow-md shadow-[#3d2142]/15 transition hover:-translate-y-0.5 hover:bg-[#4e2b54] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:bg-violet-600 dark:shadow-violet-900/35 dark:hover:bg-violet-500"
                >
                  <UserIcon className="h-4 w-4" />
                  <span>Sign up</span>
                </Link>
                <Link
                  to="/login"
                  className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
                    pathname === '/login'
                      ? 'border-violet-500 bg-white text-violet-700 dark:border-violet-400 dark:bg-violet-500/20 dark:text-violet-200'
                      : 'border-[#3d2142]/35 bg-white/70 text-[#3d2142] hover:bg-white dark:border-white/30 dark:bg-transparent dark:text-white dark:hover:bg-white/10'
                  }`}
                >
                  <LogInIcon className="h-4 w-4" />
                  <span>Log in</span>
                </Link>
              </>
            )}

            <ThemeToggle />
          </nav>
        </div>
      </div>
    </header>
  )
}
