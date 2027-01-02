import { useEffect, useMemo, useRef, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import {
  ChatIcon,
  CloseIcon,
  FilmIcon,
  GlobeIcon,
  LogOutIcon,
  MenuIcon,
  SearchIcon,
  TrashIcon,
  WaveformIcon,
} from '../components/Icons.jsx'
import ThemeToggle from '../components/ThemeToggle.jsx'
import StudyInsightsPanel from '../components/user/StudyInsightsPanel.jsx'
import TranscriptPanel from '../components/user/TranscriptPanel.jsx'
import UserSidebar from '../components/user/UserSidebar.jsx'
import VideoPlayerPanel, { VideoSourceBar } from '../components/user/VideoPlayerPanel.jsx'
import { useAuth } from '../hooks/useAuth.js'

const TOOL_DETAILS = {
  audio: {
    title: 'Audio Extractor',
    description: 'Extract clean MP3 or WAV audio from your loaded video using FFmpeg.',
    Icon: WaveformIcon,
  },
  translations: {
    title: 'Translations',
    description: 'Translate transcripts between English, Hindi, and Marathi with Gemini AI.',
    Icon: GlobeIcon,
  },
  qa: {
    title: 'AI Q&A',
    description: 'Ask questions about your video transcript and get instant answers with Gemini AI.',
    Icon: ChatIcon,
  },
}

function formatFileSize(bytes) {
  if (!bytes) return ''
  const mb = bytes / (1024 * 1024)
  if (mb >= 1) return `${mb.toFixed(1)} MB`
  return `${Math.max(1, Math.round(bytes / 1024))} KB`
}

export default function UserPage() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const objectUrlsRef = useRef([])
  const videoRef = useRef(null)
  const [loggingOut, setLoggingOut] = useState(false)

  const [activeSection, setActiveSection] = useState('home')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [videos, setVideos] = useState([])
  const [activeVideoId, setActiveVideoId] = useState(null)
  const [currentTime, setCurrentTime] = useState(0)
  const [youtubeSeek, setYoutubeSeek] = useState(null)
  const [transcriptsByVideo, setTranscriptsByVideo] = useState({})
  const [recentSearch, setRecentSearch] = useState('')
  const [recentSourceFilter, setRecentSourceFilter] = useState('all')
  const [recentSort, setRecentSort] = useState('newest')

  useEffect(() => {
    const urls = objectUrlsRef.current
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url))
    }
  }, [])

  const filteredRecents = useMemo(() => {
    const query = recentSearch.trim().toLowerCase()
    const matches = videos.filter((video) => {
      const sourceType = video.isObjectUrl ? 'upload' : 'link'
      if (recentSourceFilter !== 'all' && sourceType !== recentSourceFilter) return false
      if (!query) return true
      return (
        video.title.toLowerCase().includes(query) ||
        video.sourceLabel.toLowerCase().includes(query)
      )
    })

    return [...matches].sort((a, b) => {
      if (recentSort === 'oldest') return (a.addedTimestamp || 0) - (b.addedTimestamp || 0)
      if (recentSort === 'title') return a.title.localeCompare(b.title)
      return (b.addedTimestamp || 0) - (a.addedTimestamp || 0)
    })
  }, [recentSearch, recentSort, recentSourceFilter, videos])

  if (!user) {
    return loggingOut ? null : <Navigate to="/login" replace />
  }

  const handleLogout = () => {
    setLoggingOut(true)
    logout()
    navigate('/', { replace: true })
  }

  const activeVideo = videos.find((item) => item.id === activeVideoId) || null
  const activeTranscript = activeVideo
    ? transcriptsByVideo[activeVideo.id] || { lines: [], sourceLabel: '' }
    : { lines: [], sourceLabel: '' }

  const handleLoadUpload = (file) => {
    const objectUrl = URL.createObjectURL(file)
    objectUrlsRef.current.push(objectUrl)
    const entry = {
      id: `upload-${Date.now()}`,
      title: file.name,
      src: objectUrl,
      embedType: 'video',
      sourceLabel: 'Uploaded File',
      sizeLabel: formatFileSize(file.size),
      isObjectUrl: true,
      addedTimestamp: Date.now(),
      addedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
    setVideos((prev) => [entry, ...prev])
    setActiveVideoId(entry.id)
    setCurrentTime(0)
    setYoutubeSeek(null)
  }

  const handleLoadLink = (linkData) => {
    const entry = {
      id: `link-${Date.now()}`,
      title: linkData.title,
      src: linkData.src,
      youtubeId: linkData.youtubeId || '',
      embedType: linkData.embedType,
      sourceLabel: linkData.sourceLabel,
      sizeLabel: '',
      isObjectUrl: false,
      addedTimestamp: Date.now(),
      addedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
    setVideos((prev) => [entry, ...prev])
    setActiveVideoId(entry.id)
    setCurrentTime(0)
    setYoutubeSeek(null)
  }

  const handleDeleteVideo = (id) => {
    const target = videos.find((item) => item.id === id)
    if (target?.isObjectUrl) {
      URL.revokeObjectURL(target.src)
      objectUrlsRef.current = objectUrlsRef.current.filter((url) => url !== target.src)
    }
    setVideos((prev) => prev.filter((item) => item.id !== id))
    setTranscriptsByVideo((prev) => {
      if (!(id in prev)) return prev
      const next = { ...prev }
      delete next[id]
      return next
    })
    if (activeVideoId === id) {
      setActiveVideoId(null)
      setCurrentTime(0)
      setYoutubeSeek(null)
    }
  }

  const handleSeek = (seconds) => {
    if (!activeVideo) return
    setCurrentTime(seconds)
    if (activeVideo.embedType === 'youtube') {
      setYoutubeSeek({ seconds, nonce: Date.now() })
      return
    }
    const el = videoRef.current
    if (el) {
      el.currentTime = seconds
      el.play().catch(() => {
        // Ignore autoplay restrictions
      })
    }
  }

  const handleSetTranscript = (lines, sourceLabel) => {
    if (!activeVideo) return
    setTranscriptsByVideo((prev) => ({
      ...prev,
      [activeVideo.id]: { lines, sourceLabel },
    }))
  }

  const handleSelectSection = (sectionId) => {
    setActiveSection(sectionId)
    setMobileMenuOpen(false)
  }

  const tool = TOOL_DETAILS[activeSection]
  const ToolIcon = tool?.Icon

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-fuchsia-100 via-white to-amber-50 text-[#3d2142] dark:from-slate-950 dark:via-slate-900 dark:to-purple-950 dark:text-white">
      <UserSidebar
        activeSection={activeSection}
        onSelect={handleSelectSection}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between gap-3 border-b border-[#3d2142]/10 bg-white/70 px-4 backdrop-blur-md sm:px-8 dark:border-slate-800 dark:bg-slate-900/60">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="grid h-9 w-9 cursor-pointer place-items-center rounded-lg border border-[#3d2142]/15 text-[#3d2142] lg:hidden dark:border-slate-700 dark:text-white"
            >
              <MenuIcon className="h-5 w-5" />
            </button>
            <h1 className="truncate text-base font-bold sm:text-lg">
              Welcome, {user.name}
            </h1>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />
            <span
              title={`${user.name} (${user.email})`}
              className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-xs font-bold uppercase text-white"
            >
              {user.name?.[0] || 'U'}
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

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-8 sm:py-8">
          {activeSection === 'home' && (
            <div className="space-y-5">
              <VideoSourceBar
                onLoadUpload={handleLoadUpload}
                onLoadLink={handleLoadLink}
              />

              <div className="grid gap-5 md:grid-cols-[minmax(0,1.4fr)_minmax(300px,1fr)] md:items-stretch">
                <VideoPlayerPanel
                  activeVideo={activeVideo}
                  videoRef={videoRef}
                  youtubeSeek={youtubeSeek}
                  onTimeUpdate={setCurrentTime}
                  onClearVideo={() => {
                    setActiveVideoId(null)
                    setCurrentTime(0)
                    setYoutubeSeek(null)
                  }}
                />

                <TranscriptPanel
                  title="Timestamps"
                  subtitle="Click any timestamp to jump in the video"
                  lines={activeTranscript.lines}
                  sourceLabel={activeTranscript.sourceLabel}
                  currentTime={currentTime}
                  onSeek={handleSeek}
                  onSetTranscript={handleSetTranscript}
                />
              </div>

              <StudyInsightsPanel
                hasVideo={Boolean(activeVideo)}
                onSeek={handleSeek}
              />
            </div>
          )}

          {activeSection === 'transcripts' && (
            <div className="mx-auto max-w-4xl">
              <TranscriptPanel
                title="Transcript"
                subtitle={
                  activeVideo
                    ? `Full transcript for ${activeVideo.title}`
                    : 'Add a video on Home to sync playback'
                }
                lines={activeTranscript.lines}
                sourceLabel={activeTranscript.sourceLabel}
                currentTime={currentTime}
                onSeek={(seconds) => {
                  handleSeek(seconds)
                  setActiveSection('home')
                }}
                onSetTranscript={handleSetTranscript}
              />
            </div>
          )}

          {activeSection === 'recents' && (
            <section className="mx-auto max-w-5xl rounded-3xl border border-white/80 bg-white/80 p-6 shadow-lg shadow-purple-200/35 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/75 dark:shadow-black/35">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-bold tracking-tight">Recents</h2>
                  <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                    Videos you uploaded or loaded by link in this session.
                  </p>
                </div>
                {videos.length > 0 && (
                  <span className="rounded-full border border-[#3d2142]/15 bg-[#f7f2fa] px-3 py-1 text-xs font-semibold text-[#3d2142] dark:border-slate-700 dark:bg-slate-800 dark:text-neutral-200">
                    {filteredRecents.length} of {videos.length}
                  </span>
                )}
              </div>

              {videos.length > 0 && (
                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                  <div className="relative min-w-[220px] flex-1 sm:max-w-xs">
                    <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                    <input
                      type="search"
                      value={recentSearch}
                      onChange={(e) => setRecentSearch(e.target.value)}
                      placeholder="Search recents..."
                      aria-label="Search recent videos"
                      className="h-9 w-full rounded-xl border border-[#3d2142]/15 bg-[#f7f2fa] pl-9 pr-8 text-xs text-[#3d2142] placeholder:text-neutral-400 focus:border-violet-500 focus:bg-white focus:outline-none sm:text-sm [&::-webkit-search-cancel-button]:hidden dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-violet-400 dark:focus:bg-slate-900"
                    />
                    {recentSearch && (
                      <button
                        type="button"
                        onClick={() => setRecentSearch('')}
                        aria-label="Clear recent search"
                        className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer rounded p-0.5 text-neutral-400 hover:text-[#3d2142] dark:hover:text-white"
                      >
                        <CloseIcon className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <div
                      role="group"
                      aria-label="Filter recent videos by source"
                      className="inline-flex rounded-full border border-[#3d2142]/15 bg-[#f5f0f8] p-1 dark:border-slate-700 dark:bg-slate-800"
                    >
                      {[
                        { id: 'all', label: 'All' },
                        { id: 'upload', label: 'Uploaded' },
                        { id: 'link', label: 'Link' },
                      ].map((option) => (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => setRecentSourceFilter(option.id)}
                          aria-pressed={recentSourceFilter === option.id}
                          className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition ${
                            recentSourceFilter === option.id
                              ? 'bg-[#3d2142] text-white shadow-sm dark:bg-violet-600'
                              : 'text-[#3d2142]/75 hover:text-[#3d2142] dark:text-neutral-300 dark:hover:text-white'
                          }`}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>

                    <label className="sr-only" htmlFor="recent-sort">
                      Sort recent videos
                    </label>
                    <select
                      id="recent-sort"
                      value={recentSort}
                      onChange={(e) => setRecentSort(e.target.value)}
                      className="h-9 cursor-pointer rounded-xl border border-[#3d2142]/15 bg-white px-3 text-xs font-semibold text-[#3d2142] focus:border-violet-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    >
                      <option value="newest">Newest first</option>
                      <option value="oldest">Oldest first</option>
                      <option value="title">Title (A–Z)</option>
                    </select>
                  </div>
                </div>
              )}

              {videos.length === 0 ? (
                <div className="mt-6 rounded-2xl border-2 border-dashed border-violet-300/80 bg-violet-50/40 p-10 text-center dark:border-violet-500/30 dark:bg-violet-500/5">
                  <FilmIcon className="mx-auto h-7 w-7 text-violet-500 dark:text-violet-300" />
                  <p className="mt-3 text-sm font-semibold">No videos added yet</p>
                  <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                    Upload a video or paste a link from Home to see it here.
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveSection('home')}
                    className="mt-4 cursor-pointer rounded-full bg-[#3d2142] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#522d58] dark:bg-violet-600 dark:hover:bg-violet-500"
                  >
                    Go to Home
                  </button>
                </div>
              ) : filteredRecents.length === 0 ? (
                <div className="mt-6 rounded-2xl border-2 border-dashed border-[#3d2142]/15 bg-[#faf7fc]/60 p-8 text-center dark:border-slate-700 dark:bg-slate-950/40">
                  <p className="text-sm font-semibold">No matching videos found</p>
                  <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                    Try a different search term or reset your filters.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setRecentSearch('')
                      setRecentSourceFilter('all')
                      setRecentSort('newest')
                    }}
                    className="mt-4 cursor-pointer rounded-full border border-[#3d2142]/20 bg-white px-4 py-1.5 text-xs font-semibold text-[#3d2142] transition hover:border-violet-400 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  >
                    Clear filters
                  </button>
                </div>
              ) : (
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {filteredRecents.map((video) => (
                    <article
                      key={video.id}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-[#3d2142]/10 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-950/60"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300">
                          <FilmIcon className="h-5 w-5" />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold">{video.title}</p>
                          <p className="text-xs text-neutral-500 dark:text-neutral-400">
                            {video.sourceLabel} · {video.addedAt}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setActiveVideoId(video.id)
                            setCurrentTime(0)
                            setYoutubeSeek(null)
                            setActiveSection('home')
                          }}
                          className="cursor-pointer rounded-full bg-violet-600 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-violet-500"
                        >
                          Play
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteVideo(video.id)}
                          aria-label={`Delete ${video.title}`}
                          className="grid h-8 w-8 cursor-pointer place-items-center rounded-full text-neutral-400 transition hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/15 dark:hover:text-rose-300"
                        >
                          <TrashIcon className="h-4 w-4" />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          )}

          {tool && (
            <section className="mx-auto max-w-5xl rounded-3xl border border-white/80 bg-white/80 p-7 shadow-lg shadow-purple-200/35 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/75 dark:shadow-black/35">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300">
                <ToolIcon className="h-6 w-6" />
              </span>
              <h2 className="mt-4 text-xl font-bold tracking-tight">{tool.title}</h2>
              <p className="mt-1 max-w-xl text-sm text-neutral-600 dark:text-neutral-300">
                {tool.description}
              </p>

              <div className="mt-6 rounded-2xl border border-[#3d2142]/10 bg-[#f7f2fa] p-4 text-sm dark:border-slate-800 dark:bg-slate-950/60">
                {activeVideo ? (
                  <p>
                    Selected video: <span className="font-semibold">{activeVideo.title}</span>
                    <span className="ml-2 text-xs text-neutral-500 dark:text-neutral-400">
                      (Ready to connect to the FastAPI backend)
                    </span>
                  </p>
                ) : (
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-neutral-600 dark:text-neutral-400">
                      No video loaded yet. Add a video on Home first.
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveSection('home')}
                      className="cursor-pointer rounded-full bg-[#3d2142] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#522d58] dark:bg-violet-600 dark:hover:bg-violet-500"
                    >
                      Add video
                    </button>
                  </div>
                )}
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  )
}
