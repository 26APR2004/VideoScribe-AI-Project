import {
  ChatIcon,
  CloseIcon,
  FolderIcon,
  GlobeIcon,
  HomeIcon,
  PlayIcon,
  TranscriptIcon,
  WaveformIcon,
} from '../Icons.jsx'

const MAIN_ITEMS = [
  { id: 'home', label: 'Home', Icon: HomeIcon },
  { id: 'recents', label: 'Recents', Icon: FolderIcon },
]

const TOOL_ITEMS = [
  { id: 'audio', label: 'Audio Extractor', Icon: WaveformIcon },
  { id: 'transcripts', label: 'Transcript', Icon: TranscriptIcon },
  { id: 'translations', label: 'Translations', Icon: GlobeIcon },
  { id: 'qa', label: 'AI Q&A', Icon: ChatIcon },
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

export default function UserSidebar({
  activeSection,
  onSelect,
  mobileOpen,
  onCloseMobile,
}) {
  const content = (
    <div className="flex h-full flex-col gap-6 p-4">
      <div className="flex items-center justify-between px-1">
        <button
          type="button"
          onClick={() => onSelect('home')}
          className="flex cursor-pointer items-center gap-2.5 rounded-lg text-base font-bold tracking-tight text-[#3d2142] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:text-white"
        >
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white shadow-md shadow-violet-500/30">
            <PlayIcon className="h-3.5 w-3.5 translate-x-[0.5px]" />
          </span>
          <span>
            VideoScribe <span className="text-violet-600 dark:text-violet-400">AI</span>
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

      <nav aria-label="Workspace menu" className="space-y-6">
        <div className="space-y-1">
          {MAIN_ITEMS.map((item) => (
            <SidebarItem
              key={item.id}
              item={item}
              active={activeSection === item.id}
              onClick={() => onSelect(item.id)}
            />
          ))}
        </div>

        <div>
          <p className="mb-1.5 px-3 text-[11px] font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
            Tools
          </p>
          <div className="space-y-1">
            {TOOL_ITEMS.map((item) => (
              <SidebarItem
                key={item.id}
                item={item}
                active={activeSection === item.id}
                onClick={() => onSelect(item.id)}
              />
            ))}
          </div>
        </div>
      </nav>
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
