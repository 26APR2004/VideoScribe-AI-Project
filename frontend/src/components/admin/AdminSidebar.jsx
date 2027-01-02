import { Link } from 'react-router-dom'
import {
  ActivityIcon,
  ArrowRightIcon,
  CloseIcon,
  FilmIcon,
  PlayIcon,
  SettingsIcon,
  ShieldIcon,
  UsersIcon,
} from '../Icons.jsx'

const ADMIN_NAV_ITEMS = [
  { id: 'overview', label: 'Overview', Icon: ActivityIcon },
  { id: 'users', label: 'Users', Icon: UsersIcon },
  { id: 'videos', label: 'Videos & Jobs', Icon: FilmIcon },
  { id: 'settings', label: 'System Settings', Icon: SettingsIcon },
]

function SidebarItem({ item, active, onClick }) {
  const { Icon, label } = item
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
      className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
        active
          ? 'bg-violet-600 text-white shadow-sm shadow-violet-500/25 dark:bg-violet-500/25 dark:text-violet-100'
          : 'text-[#3d2142]/80 hover:bg-[#3d2142]/5 hover:text-[#3d2142] dark:text-neutral-300 dark:hover:bg-white/10 dark:hover:text-white'
      }`}
    >
      <Icon className="h-4 w-4 shrink-0" />
      <span className="truncate">{label}</span>
    </button>
  )
}

export default function AdminSidebar({
  activeSection,
  onSelect,
  mobileOpen,
  onCloseMobile,
}) {
  const content = (
    <div className="flex h-full flex-col justify-between gap-6 p-4">
      <div className="space-y-6">
        <div className="flex items-center justify-between px-1">
          <button
            type="button"
            onClick={() => onSelect('overview')}
            className="flex cursor-pointer items-center gap-2.5 rounded-lg text-base font-bold tracking-tight text-[#3d2142] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:text-white"
          >
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white shadow-md shadow-violet-500/30">
              <PlayIcon className="h-3.5 w-3.5 translate-x-[0.5px]" />
            </span>
            <span className="flex items-center gap-1.5">
              VideoScribe
              <span className="inline-flex items-center gap-1 rounded-full bg-violet-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-violet-700 dark:bg-violet-500/20 dark:text-violet-300">
                <ShieldIcon className="h-3 w-3" />
                Admin
              </span>
            </span>
          </button>

          {mobileOpen && (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close menu"
              className="grid h-8 w-8 cursor-pointer place-items-center rounded-lg text-neutral-500 hover:bg-black/5 lg:hidden dark:text-neutral-400 dark:hover:bg-white/10"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          )}
        </div>

        <nav aria-label="Admin menu" className="space-y-1">
          <p className="mb-1.5 px-3 text-[11px] font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
            Management
          </p>
          {ADMIN_NAV_ITEMS.map((item) => (
            <SidebarItem
              key={item.id}
              item={item}
              active={activeSection === item.id}
              onClick={() => onSelect(item.id)}
            />
          ))}
        </nav>
      </div>

      <div className="border-t border-[#3d2142]/10 pt-4 dark:border-slate-800">
        <Link
          to="/user"
          onClick={onCloseMobile}
          className="flex w-full items-center justify-between rounded-xl border border-[#3d2142]/15 bg-white/70 px-3 py-2 text-xs font-semibold text-[#3d2142] transition hover:bg-white dark:border-slate-700 dark:bg-slate-800/70 dark:text-neutral-200 dark:hover:bg-slate-800"
        >
          <span>User Workspace</span>
          <ArrowRightIcon className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  )

  return (
    <>
      <aside className="hidden w-60 shrink-0 border-r border-[#3d2142]/10 bg-white/75 backdrop-blur-md lg:sticky lg:top-0 lg:block lg:h-screen lg:overflow-y-auto dark:border-slate-800 dark:bg-slate-900/80">
        {content}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <button
            type="button"
            aria-label="Close menu backdrop"
            onClick={onCloseMobile}
            className="fixed inset-0 bg-black/50 backdrop-blur-[1px]"
          />
          <aside className="relative z-10 h-full w-64 max-w-[82vw] overflow-y-auto border-r border-[#3d2142]/10 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            {content}
          </aside>
        </div>
      )}
    </>
  )
}
