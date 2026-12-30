import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.js'
import { LogOutIcon, PlayIcon } from './Icons.jsx'
import ThemeToggle from './ThemeToggle.jsx'

export default function Navbar() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const handleLogoClick = (e) => {
    if (user) {
      e.preventDefault()
      logout()
      navigate('/', { replace: true })
    }
  }

  return (
    <header className="flex flex-wrap items-center justify-between gap-3">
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

      <nav aria-label="Main navigation" className="flex items-center gap-2 text-sm font-semibold sm:gap-3">
        <ThemeToggle />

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
              onClick={logout}
              aria-label="Log out"
              title="Log out"
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-[#3d2142]/25 px-3.5 text-[#3d2142] transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 sm:px-4 dark:border-white/25 dark:text-white dark:hover:bg-white/10"
            >
              <LogOutIcon className="h-4 w-4" />
              <span className="hidden sm:inline">Log out</span>
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className={`rounded-full border px-4 py-2 transition sm:px-5 sm:py-2.5 ${
                pathname === '/login'
                  ? 'border-violet-500 bg-white text-violet-700 dark:border-violet-400 dark:bg-violet-500/20 dark:text-violet-200'
                  : 'border-[#3d2142]/30 text-[#3d2142] hover:bg-white dark:border-white/30 dark:text-white dark:hover:bg-white/10'
              }`}
            >
              Log in
            </Link>
            <Link
              to="/register"
              className="rounded-full bg-[#3d2142] px-4 py-2 text-white shadow-lg shadow-[#3d2142]/20 transition hover:-translate-y-0.5 hover:bg-[#4e2b54] sm:px-5 sm:py-2.5 dark:bg-violet-600 dark:shadow-violet-900/40 dark:hover:bg-violet-500"
            >
              Sign up
            </Link>
          </>
        )}
      </nav>
    </header>
  )
}
