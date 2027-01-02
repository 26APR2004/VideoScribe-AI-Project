import { useMemo, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import AdminSidebar from '../components/admin/AdminSidebar.jsx'
import {
  AlertCircleIcon,
  CheckIcon,
  DatabaseIcon,
  FilmIcon,
  LogOutIcon,
  MenuIcon,
  RefreshIcon,
  SearchIcon,
  ShieldIcon,
  TranscriptIcon,
  TrashIcon,
  UsersIcon,
} from '../components/Icons.jsx'
import ThemeToggle from '../components/ThemeToggle.jsx'
import { useAuth } from '../hooks/useAuth.js'

const INITIAL_USERS = [
  {
    id: 'u-1',
    name: 'Aarav Kulkarni',
    email: 'aarav.k@example.com',
    role: 'admin',
    status: 'active',
    videosCount: 24,
    lastActive: '2 min ago',
  },
  {
    id: 'u-2',
    name: 'Priya Sharma',
    email: 'priya.sharma@example.com',
    role: 'user',
    status: 'active',
    videosCount: 18,
    lastActive: '14 min ago',
  },
  {
    id: 'u-3',
    name: 'Rohan Deshmukh',
    email: 'rohan.d@example.com',
    role: 'user',
    status: 'active',
    videosCount: 9,
    lastActive: '1 hr ago',
  },
  {
    id: 'u-4',
    name: 'Sneha Patil',
    email: 'sneha.patil@example.com',
    role: 'user',
    status: 'suspended',
    videosCount: 5,
    lastActive: '3 days ago',
  },
  {
    id: 'u-5',
    name: 'Vikram Nair',
    email: 'vikram.nair@example.com',
    role: 'user',
    status: 'active',
    videosCount: 31,
    lastActive: '27 min ago',
  },
]

const INITIAL_VIDEOS = [
  {
    id: 'v-101',
    title: 'System Design Crash Course',
    owner: 'Priya Sharma',
    source: 'YouTube',
    duration: '42:18',
    sizeMb: 210,
    status: 'completed',
    updatedAt: '5 min ago',
  },
  {
    id: 'v-102',
    title: 'Machine Learning Lecture 04.mp4',
    owner: 'Vikram Nair',
    source: 'Upload',
    duration: '58:04',
    sizeMb: 485,
    status: 'processing',
    updatedAt: 'Just now',
  },
  {
    id: 'v-103',
    title: 'Quick React Hooks Tips',
    owner: 'Rohan Deshmukh',
    source: 'Instagram',
    duration: '01:12',
    sizeMb: 18,
    status: 'failed',
    updatedAt: '19 min ago',
  },
  {
    id: 'v-104',
    title: 'FastAPI Async Patterns',
    owner: 'Aarav Kulkarni',
    source: 'YouTube',
    duration: '29:45',
    sizeMb: 164,
    status: 'completed',
    updatedAt: '1 hr ago',
  },
  {
    id: 'v-105',
    title: 'Product Demo Walkthrough.webm',
    owner: 'Sneha Patil',
    source: 'Upload',
    duration: '12:30',
    sizeMb: 92,
    status: 'completed',
    updatedAt: '2 days ago',
  },
]

const SYSTEM_SERVICES = [
  { name: 'FastAPI Backend', detail: 'Pending connection', status: 'standby' },
  { name: 'FFmpeg Audio Engine', detail: 'MP3 / WAV pipeline', status: 'healthy' },
  { name: 'Gemini AI Service', detail: 'Summary, Translation & Q&A', status: 'healthy' },
  { name: 'yt-dlp Extractor', detail: 'Daily auto-update recommended', status: 'healthy' },
]

const INITIAL_SETTINGS = {
  allowYoutube: true,
  allowUpload: true,
  allowInstagram: false,
  allowFacebook: false,
  allowTiktok: false,
  maxUploadMb: 500,
  maxDurationMin: 120,
  ytdlpUpdateSchedule: 'daily',
  requireApproval: false,
  maintenanceMode: false,
}

const SECTION_META = {
  overview: {
    title: 'Admin Overview',
    subtitle: 'Monitor users, video jobs, and platform health.',
  },
  users: {
    title: 'User Management',
    subtitle: 'Search, filter, suspend, or change account roles.',
  },
  videos: {
    title: 'Videos & Processing Jobs',
    subtitle: 'Track transcription jobs across uploads and video links.',
  },
  settings: {
    title: 'System Settings',
    subtitle: 'Configure allowed video sources, limits, and update schedules.',
  },
}

function StatusBadge({ status }) {
  const styles = {
    active: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
    completed: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
    processing: 'bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300',
    suspended: 'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300',
    failed: 'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300',
  }
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
        styles[status] || 'bg-neutral-100 text-neutral-600 dark:bg-slate-800 dark:text-neutral-300'
      }`}
    >
      {status}
    </span>
  )
}

function ToggleRow({ label, description, checked, onChange }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 rounded-2xl border border-[#3d2142]/10 bg-white/70 px-4 py-3 transition hover:bg-white dark:border-slate-800 dark:bg-slate-950/50 dark:hover:bg-slate-950/80">
      <div className="min-w-0">
        <p className="text-sm font-semibold">{label}</p>
        {description && (
          <p className="text-xs text-neutral-500 dark:text-neutral-400">{description}</p>
        )}
      </div>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="sr-only"
      />
      <span
        aria-hidden="true"
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
          checked ? 'bg-violet-600' : 'bg-neutral-300 dark:bg-slate-700'
        }`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition ${
            checked ? 'left-[22px]' : 'left-0.5'
          }`}
        />
      </span>
    </label>
  )
}

function StatCard({ label, value, hint, Icon }) {
  return (
    <div className="rounded-3xl border border-white/80 bg-white/80 p-5 shadow-lg shadow-purple-200/35 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/75 dark:shadow-black/35">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
          {label}
        </p>
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300">
          <Icon className="h-4 w-4" />
        </span>
      </div>
      <p className="mt-3 text-2xl font-bold tracking-tight">{value}</p>
      <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">{hint}</p>
    </div>
  )
}

export default function AdminPage() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [loggingOut, setLoggingOut] = useState(false)

  const [activeSection, setActiveSection] = useState('overview')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const [users, setUsers] = useState(INITIAL_USERS)
  const [userSearch, setUserSearch] = useState('')
  const [userFilter, setUserFilter] = useState('all')

  const [videos, setVideos] = useState(INITIAL_VIDEOS)
  const [videoSearch, setVideoSearch] = useState('')
  const [videoFilter, setVideoFilter] = useState('all')

  const [settings, setSettings] = useState(INITIAL_SETTINGS)
  const [savedToast, setSavedToast] = useState(false)

  const filteredUsers = useMemo(() => {
    const query = userSearch.trim().toLowerCase()
    return users.filter((item) => {
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.email.toLowerCase().includes(query)
      const matchesFilter =
        userFilter === 'all' ||
        item.status === userFilter ||
        item.role === userFilter
      return matchesQuery && matchesFilter
    })
  }, [users, userSearch, userFilter])

  const filteredVideos = useMemo(() => {
    const query = videoSearch.trim().toLowerCase()
    return videos.filter((item) => {
      const matchesQuery =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.owner.toLowerCase().includes(query) ||
        item.source.toLowerCase().includes(query)
      const matchesFilter = videoFilter === 'all' || item.status === videoFilter
      return matchesQuery && matchesFilter
    })
  }, [videos, videoSearch, videoFilter])

  if (!user) {
    return loggingOut ? null : <Navigate to="/login" replace />
  }

  const handleLogout = () => {
    setLoggingOut(true)
    logout()
    navigate('/', { replace: true })
  }

  const totalStorageGb = (
    videos.reduce((sum, item) => sum + item.sizeMb, 0) / 1024
  ).toFixed(2)
  const activeUsersCount = users.filter((item) => item.status === 'active').length
  const completedCount = videos.filter((item) => item.status === 'completed').length
  const failedCount = videos.filter((item) => item.status === 'failed').length

  const handleToggleUserStatus = (id) => {
    setUsers((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: item.status === 'active' ? 'suspended' : 'active' }
          : item,
      ),
    )
  }

  const handleToggleUserRole = (id) => {
    setUsers((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, role: item.role === 'admin' ? 'user' : 'admin' }
          : item,
      ),
    )
  }

  const handleDeleteUser = (id) => {
    setUsers((prev) => prev.filter((item) => item.id !== id))
  }

  const handleRetryVideo = (id) => {
    setVideos((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: 'processing', updatedAt: 'Retrying now' }
          : item,
      ),
    )
  }

  const handleDeleteVideo = (id) => {
    setVideos((prev) => prev.filter((item) => item.id !== id))
  }

  const handleUpdateSetting = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }))
    setSavedToast(false)
  }

  const handleSaveSettings = (e) => {
    e.preventDefault()
    setSavedToast(true)
    window.setTimeout(() => setSavedToast(false), 3000)
  }

  const handleSelectSection = (sectionId) => {
    setActiveSection(sectionId)
    setMobileMenuOpen(false)
  }

  const meta = SECTION_META[activeSection]

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-fuchsia-100 via-white to-amber-50 text-[#3d2142] dark:from-slate-950 dark:via-slate-900 dark:to-purple-950 dark:text-white">
      <AdminSidebar
        activeSection={activeSection}
        onSelect={handleSelectSection}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between gap-3 border-b border-[#3d2142]/10 bg-white/70 px-4 backdrop-blur-md sm:px-8 dark:border-slate-800 dark:bg-slate-900/60">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-lg border border-[#3d2142]/15 text-[#3d2142] lg:hidden dark:border-slate-700 dark:text-white"
            >
              <MenuIcon className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <h1 className="truncate text-base font-bold sm:text-lg">{meta.title}</h1>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />
            <span
              title={`${user.name} (${user.email})`}
              className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-xs font-bold uppercase text-white"
            >
              {user.name?.[0] || 'A'}
            </span>
            <button
              type="button"
              onClick={handleLogout}
              aria-label="Log out"
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-[#3d2142]/20 px-3 text-xs font-semibold transition hover:bg-white sm:px-4 dark:border-white/20 dark:hover:bg-white/10"
            >
              <LogOutIcon className="h-4 w-4" />
              <span className="hidden sm:inline">Log out</span>
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 space-y-6 px-4 py-6 sm:px-8 sm:py-8">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-violet-200/80 bg-violet-50/70 px-4 py-2.5 text-xs text-violet-900 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-200">
            <p className="flex items-center gap-2 font-medium">
              <AlertCircleIcon className="h-4 w-4 shrink-0" />
              Preview mode with sample data — enforce <code className="font-mono">role === &apos;admin&apos;</code> and connect live data via your FastAPI backend.
            </p>
            <p className="text-[11px] opacity-80">{meta.subtitle}</p>
          </div>

          {activeSection === 'overview' && (
            <>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                  label="Total Users"
                  value={users.length}
                  hint={`${activeUsersCount} active right now`}
                  Icon={UsersIcon}
                />
                <StatCard
                  label="Videos & Jobs"
                  value={videos.length}
                  hint={`${failedCount} failed · ${videos.length - completedCount - failedCount} processing`}
                  Icon={FilmIcon}
                />
                <StatCard
                  label="Transcripts Ready"
                  value={completedCount}
                  hint="Synced with study insights"
                  Icon={TranscriptIcon}
                />
                <StatCard
                  label="Storage Used"
                  value={`${totalStorageGb} GB`}
                  hint="Across uploaded & cached clips"
                  Icon={DatabaseIcon}
                />
              </div>

              <div className="grid gap-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(280px,1fr)]">
                <section className="overflow-hidden rounded-3xl border border-white/80 bg-white/80 shadow-lg shadow-purple-200/35 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/75 dark:shadow-black/35">
                  <div className="flex items-center justify-between border-b border-[#3d2142]/10 px-5 py-4 dark:border-slate-800">
                    <h2 className="text-sm font-bold sm:text-base">Recent Video Jobs</h2>
                    <button
                      type="button"
                      onClick={() => setActiveSection('videos')}
                      className="cursor-pointer text-xs font-semibold text-violet-600 hover:underline dark:text-violet-400"
                    >
                      View all
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[520px] text-left text-sm">
                      <thead className="border-b border-[#3d2142]/10 text-[11px] uppercase tracking-wider text-neutral-500 dark:border-slate-800 dark:text-neutral-400">
                        <tr>
                          <th className="px-5 py-3 font-semibold">Video</th>
                          <th className="px-4 py-3 font-semibold">Source</th>
                          <th className="px-4 py-3 font-semibold">Owner</th>
                          <th className="px-4 py-3 font-semibold">Status</th>
                          <th className="px-5 py-3 text-right font-semibold">Updated</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#3d2142]/10 dark:divide-slate-800">
                        {videos.slice(0, 5).map((video) => (
                          <tr key={video.id} className="hover:bg-[#3d2142]/[0.02] dark:hover:bg-white/[0.02]">
                            <td className="px-5 py-3 font-medium">
                              <p className="max-w-[200px] truncate">{video.title}</p>
                            </td>
                            <td className="px-4 py-3 text-xs text-neutral-600 dark:text-neutral-300">
                              {video.source}
                            </td>
                            <td className="px-4 py-3 text-xs text-neutral-600 dark:text-neutral-300">
                              {video.owner}
                            </td>
                            <td className="px-4 py-3">
                              <StatusBadge status={video.status} />
                            </td>
                            <td className="px-5 py-3 text-right text-xs text-neutral-500 dark:text-neutral-400">
                              {video.updatedAt}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                <section className="rounded-3xl border border-white/80 bg-white/80 p-5 shadow-lg shadow-purple-200/35 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/75 dark:shadow-black/35">
                  <h2 className="text-sm font-bold sm:text-base">System Health</h2>
                  <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                    Core backend services for VideoScribe AI.
                  </p>
                  <div className="mt-4 space-y-2.5">
                    {SYSTEM_SERVICES.map((service) => (
                      <div
                        key={service.name}
                        className="flex items-center justify-between gap-3 rounded-2xl border border-[#3d2142]/10 bg-white/70 px-4 py-3 dark:border-slate-800 dark:bg-slate-950/50"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold">{service.name}</p>
                          <p className="truncate text-xs text-neutral-500 dark:text-neutral-400">
                            {service.detail}
                          </p>
                        </div>
                        <span
                          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            service.status === 'healthy'
                              ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300'
                              : 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300'
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              service.status === 'healthy' ? 'bg-emerald-500' : 'bg-amber-500'
                            }`}
                          />
                          {service.status === 'healthy' ? 'Ready' : 'Standby'}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </>
          )}

          {activeSection === 'users' && (
            <section className="overflow-hidden rounded-3xl border border-white/80 bg-white/80 shadow-lg shadow-purple-200/35 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/75 dark:shadow-black/35">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#3d2142]/10 p-5 dark:border-slate-800">
                <div className="relative w-full sm:w-72">
                  <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                  <input
                    type="search"
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    placeholder="Search name or email..."
                    aria-label="Search users"
                    className="h-9 w-full rounded-xl border border-[#3d2142]/20 bg-white pl-9 pr-3 text-sm text-[#3d2142] placeholder:text-neutral-400 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {['all', 'active', 'suspended', 'admin'].map((filter) => (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => setUserFilter(filter)}
                      className={`cursor-pointer rounded-full px-3.5 py-1 text-xs font-semibold capitalize transition ${
                        userFilter === filter
                          ? 'bg-[#3d2142] text-white dark:bg-violet-600'
                          : 'border border-[#3d2142]/15 text-neutral-600 hover:bg-[#3d2142]/5 dark:border-slate-700 dark:text-neutral-300 dark:hover:bg-white/10'
                      }`}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] text-left text-sm">
                  <thead className="border-b border-[#3d2142]/10 text-[11px] uppercase tracking-wider text-neutral-500 dark:border-slate-800 dark:text-neutral-400">
                    <tr>
                      <th className="px-5 py-3 font-semibold">User</th>
                      <th className="px-4 py-3 font-semibold">Role</th>
                      <th className="px-4 py-3 font-semibold">Videos</th>
                      <th className="px-4 py-3 font-semibold">Status</th>
                      <th className="px-4 py-3 font-semibold">Last Active</th>
                      <th className="px-5 py-3 text-right font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#3d2142]/10 dark:divide-slate-800">
                    {filteredUsers.map((item) => (
                      <tr key={item.id} className="hover:bg-[#3d2142]/[0.02] dark:hover:bg-white/[0.02]">
                        <td className="px-5 py-3">
                          <p className="font-semibold">{item.name}</p>
                          <p className="text-xs text-neutral-500 dark:text-neutral-400">
                            {item.email}
                          </p>
                        </td>
                        <td className="px-4 py-3">
                          <span className="inline-flex items-center gap-1 rounded-full bg-violet-100 px-2.5 py-0.5 text-[11px] font-semibold capitalize text-violet-700 dark:bg-violet-500/20 dark:text-violet-300">
                            {item.role === 'admin' && <ShieldIcon className="h-3 w-3" />}
                            {item.role}
                          </span>
                        </td>
                        <td className="px-4 py-3 font-mono text-xs">{item.videosCount}</td>
                        <td className="px-4 py-3">
                          <StatusBadge status={item.status} />
                        </td>
                        <td className="px-4 py-3 text-xs text-neutral-500 dark:text-neutral-400">
                          {item.lastActive}
                        </td>
                        <td className="px-5 py-3">
                          <div className="flex justify-end gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleToggleUserRole(item.id)}
                              className="cursor-pointer rounded-full border border-[#3d2142]/15 px-3 py-1 text-[11px] font-semibold transition hover:bg-[#3d2142]/5 dark:border-slate-700 dark:hover:bg-white/10"
                            >
                              {item.role === 'admin' ? 'Demote' : 'Make Admin'}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleToggleUserStatus(item.id)}
                              className="cursor-pointer rounded-full border border-[#3d2142]/15 px-3 py-1 text-[11px] font-semibold transition hover:bg-[#3d2142]/5 dark:border-slate-700 dark:hover:bg-white/10"
                            >
                              {item.status === 'active' ? 'Suspend' : 'Activate'}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteUser(item.id)}
                              aria-label={`Delete ${item.name}`}
                              className="grid h-7 w-7 cursor-pointer place-items-center rounded-full text-neutral-400 transition hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/15 dark:hover:text-rose-300"
                            >
                              <TrashIcon className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {filteredUsers.length === 0 && (
                      <tr>
                        <td
                          colSpan={6}
                          className="px-5 py-10 text-center text-sm text-neutral-500 dark:text-neutral-400"
                        >
                          No matching users found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {activeSection === 'videos' && (
            <section className="overflow-hidden rounded-3xl border border-white/80 bg-white/80 shadow-lg shadow-purple-200/35 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/75 dark:shadow-black/35">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#3d2142]/10 p-5 dark:border-slate-800">
                <div className="relative w-full sm:w-72">
                  <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                  <input
                    type="search"
                    value={videoSearch}
                    onChange={(e) => setVideoSearch(e.target.value)}
                    placeholder="Search title, owner, or source..."
                    aria-label="Search videos"
                    className="h-9 w-full rounded-xl border border-[#3d2142]/20 bg-white pl-9 pr-3 text-sm text-[#3d2142] placeholder:text-neutral-400 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {['all', 'completed', 'processing', 'failed'].map((filter) => (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => setVideoFilter(filter)}
                      className={`cursor-pointer rounded-full px-3.5 py-1 text-xs font-semibold capitalize transition ${
                        videoFilter === filter
                          ? 'bg-[#3d2142] text-white dark:bg-violet-600'
                          : 'border border-[#3d2142]/15 text-neutral-600 hover:bg-[#3d2142]/5 dark:border-slate-700 dark:text-neutral-300 dark:hover:bg-white/10'
                      }`}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[700px] text-left text-sm">
                  <thead className="border-b border-[#3d2142]/10 text-[11px] uppercase tracking-wider text-neutral-500 dark:border-slate-800 dark:text-neutral-400">
                    <tr>
                      <th className="px-5 py-3 font-semibold">Title</th>
                      <th className="px-4 py-3 font-semibold">Owner</th>
                      <th className="px-4 py-3 font-semibold">Source</th>
                      <th className="px-4 py-3 font-semibold">Duration</th>
                      <th className="px-4 py-3 font-semibold">Size</th>
                      <th className="px-4 py-3 font-semibold">Status</th>
                      <th className="px-5 py-3 text-right font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#3d2142]/10 dark:divide-slate-800">
                    {filteredVideos.map((video) => (
                      <tr key={video.id} className="hover:bg-[#3d2142]/[0.02] dark:hover:bg-white/[0.02]">
                        <td className="px-5 py-3">
                          <p className="max-w-[220px] truncate font-semibold">{video.title}</p>
                          <p className="text-[11px] text-neutral-500 dark:text-neutral-400">
                            Updated {video.updatedAt}
                          </p>
                        </td>
                        <td className="px-4 py-3 text-xs text-neutral-600 dark:text-neutral-300">
                          {video.owner}
                        </td>
                        <td className="px-4 py-3 text-xs font-medium">{video.source}</td>
                        <td className="px-4 py-3 font-mono text-xs">{video.duration}</td>
                        <td className="px-4 py-3 font-mono text-xs">{video.sizeMb} MB</td>
                        <td className="px-4 py-3">
                          <StatusBadge status={video.status} />
                        </td>
                        <td className="px-5 py-3">
                          <div className="flex justify-end gap-1.5">
                            {video.status === 'failed' && (
                              <button
                                type="button"
                                onClick={() => handleRetryVideo(video.id)}
                                className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-violet-600 px-3 py-1 text-[11px] font-semibold text-white transition hover:bg-violet-500"
                              >
                                <RefreshIcon className="h-3 w-3" />
                                Retry
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => handleDeleteVideo(video.id)}
                              aria-label={`Delete ${video.title}`}
                              className="grid h-7 w-7 cursor-pointer place-items-center rounded-full text-neutral-400 transition hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/15 dark:hover:text-rose-300"
                            >
                              <TrashIcon className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {filteredVideos.length === 0 && (
                      <tr>
                        <td
                          colSpan={7}
                          className="px-5 py-10 text-center text-sm text-neutral-500 dark:text-neutral-400"
                        >
                          No matching video jobs found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {activeSection === 'settings' && (
            <form
              onSubmit={handleSaveSettings}
              className="mx-auto max-w-3xl space-y-5 rounded-3xl border border-white/80 bg-white/80 p-6 shadow-lg shadow-purple-200/35 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/75 dark:shadow-black/35"
            >
              <div>
                <h2 className="text-base font-bold">Allowed Video Sources</h2>
                <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
                  Control which links and uploads users can submit in the workspace.
                </p>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  <ToggleRow
                    label="File Uploads"
                    description="MP4, WebM, MOV, MKV, OGG"
                    checked={settings.allowUpload}
                    onChange={(v) => handleUpdateSetting('allowUpload', v)}
                  />
                  <ToggleRow
                    label="YouTube Links"
                    description="Custom caption-free player"
                    checked={settings.allowYoutube}
                    onChange={(v) => handleUpdateSetting('allowYoutube', v)}
                  />
                  <ToggleRow
                    label="Instagram Links"
                    description="Requires yt-dlp backend"
                    checked={settings.allowInstagram}
                    onChange={(v) => handleUpdateSetting('allowInstagram', v)}
                  />
                  <ToggleRow
                    label="Facebook Links"
                    description="Requires yt-dlp backend"
                    checked={settings.allowFacebook}
                    onChange={(v) => handleUpdateSetting('allowFacebook', v)}
                  />
                  <ToggleRow
                    label="TikTok Links"
                    description="Requires yt-dlp backend"
                    checked={settings.allowTiktok}
                    onChange={(v) => handleUpdateSetting('allowTiktok', v)}
                  />
                </div>
              </div>

              <div className="grid gap-4 border-t border-[#3d2142]/10 pt-5 sm:grid-cols-3 dark:border-slate-800">
                <label className="space-y-1.5 text-xs font-semibold">
                  <span className="text-neutral-600 dark:text-neutral-300">Max Upload (MB)</span>
                  <input
                    type="number"
                    min={10}
                    max={5000}
                    value={settings.maxUploadMb}
                    onChange={(e) => handleUpdateSetting('maxUploadMb', Number(e.target.value))}
                    className="h-10 w-full rounded-xl border border-[#3d2142]/20 bg-white px-3 text-sm font-normal text-[#3d2142] focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </label>

                <label className="space-y-1.5 text-xs font-semibold">
                  <span className="text-neutral-600 dark:text-neutral-300">Max Duration (min)</span>
                  <input
                    type="number"
                    min={5}
                    max={600}
                    value={settings.maxDurationMin}
                    onChange={(e) => handleUpdateSetting('maxDurationMin', Number(e.target.value))}
                    className="h-10 w-full rounded-xl border border-[#3d2142]/20 bg-white px-3 text-sm font-normal text-[#3d2142] focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </label>

                <label className="space-y-1.5 text-xs font-semibold">
                  <span className="text-neutral-600 dark:text-neutral-300">yt-dlp Auto-Update</span>
                  <select
                    value={settings.ytdlpUpdateSchedule}
                    onChange={(e) => handleUpdateSetting('ytdlpUpdateSchedule', e.target.value)}
                    className="h-10 w-full rounded-xl border border-[#3d2142]/20 bg-white px-3 text-sm font-normal text-[#3d2142] focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  >
                    <option value="disabled">Disabled</option>
                    <option value="daily">Daily</option>
                    <option value="weekly">Weekly</option>
                  </select>
                </label>
              </div>

              <div className="space-y-2.5 border-t border-[#3d2142]/10 pt-5 dark:border-slate-800">
                <ToggleRow
                  label="Require approval for new accounts"
                  description="New registrations wait for admin approval before processing videos."
                  checked={settings.requireApproval}
                  onChange={(v) => handleUpdateSetting('requireApproval', v)}
                />
                <ToggleRow
                  label="Maintenance mode"
                  description="Temporarily pause new uploads and AI transcription jobs."
                  checked={settings.maintenanceMode}
                  onChange={(v) => handleUpdateSetting('maintenanceMode', v)}
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                {savedToast ? (
                  <p
                    role="status"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400"
                  >
                    <CheckIcon className="h-4 w-4" />
                    Settings saved locally (ready to persist in FastAPI).
                  </p>
                ) : (
                  <span />
                )}
                <button
                  type="submit"
                  className="cursor-pointer rounded-full bg-[#3d2142] px-6 py-2 text-xs font-semibold text-white transition hover:bg-[#522d58] sm:text-sm dark:bg-violet-600 dark:hover:bg-violet-500"
                >
                  Save changes
                </button>
              </div>
            </form>
          )}
        </main>
      </div>
    </div>
  )
}
