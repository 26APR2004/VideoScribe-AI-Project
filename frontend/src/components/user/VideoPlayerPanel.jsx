import { useRef, useState } from 'react'
import {
  AlertCircleIcon,
  CloseIcon,
  FilmIcon,
  LinkIcon,
  UploadIcon,
} from '../Icons.jsx'
import YouTubePlayer from './YouTubePlayer.jsx'

function parseVideoUrl(rawUrl) {
  const trimmed = rawUrl.trim()
  if (!trimmed) {
    return { error: 'Paste a video URL first.' }
  }

  let parsed
  try {
    parsed = new URL(trimmed)
  } catch {
    return { error: 'Enter a valid URL starting with https:// or http://' }
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return { error: 'Only http:// and https:// video links are supported.' }
  }

  const host = parsed.hostname.replace(/^www\./, '').toLowerCase()

  let youtubeId = ''
  if (host === 'youtu.be') {
    youtubeId = parsed.pathname.slice(1).split('/')[0]
  } else if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
    if (parsed.pathname === '/watch') {
      youtubeId = parsed.searchParams.get('v') || ''
    } else if (parsed.pathname.startsWith('/embed/') || parsed.pathname.startsWith('/shorts/')) {
      youtubeId = parsed.pathname.split('/')[2] || ''
    }
  }

  if (youtubeId) {
    return {
      embedType: 'youtube',
      youtubeId,
      src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtubeId)}`,
      title: `YouTube Video (${youtubeId})`,
      sourceLabel: 'YouTube Link',
    }
  }

  const fileName = parsed.pathname.split('/').filter(Boolean).pop()
  return {
    embedType: 'video',
    src: parsed.href,
    title: fileName ? decodeURIComponent(fileName) : parsed.hostname,
    sourceLabel: 'Video Link',
  }
}

export function VideoSourceBar({ onLoadUpload, onLoadLink }) {
  const fileInputRef = useRef(null)
  const [inputMode, setInputMode] = useState('upload')
  const [urlInput, setUrlInput] = useState('')
  const [error, setError] = useState('')
  const [dragging, setDragging] = useState(false)

  const handleFile = (file) => {
    setError('')
    if (!file) return
    if (!file.type.startsWith('video/')) {
      setError('Please choose a valid video file (MP4, WebM, MOV, MKV, etc.).')
      return
    }
    onLoadUpload(file)
  }

  const handleLinkSubmit = (e) => {
    e.preventDefault()
    setError('')
    const result = parseVideoUrl(urlInput)
    if (result.error) {
      setError(result.error)
      return
    }
    onLoadLink(result)
    setUrlInput('')
  }

  return (
    <section
      onDragOver={(e) => {
        e.preventDefault()
        setDragging(true)
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault()
        setDragging(false)
        handleFile(e.dataTransfer.files?.[0])
      }}
      className={`rounded-3xl border bg-white/80 p-4 shadow-lg shadow-purple-200/35 backdrop-blur-md transition sm:p-5 dark:bg-slate-900/75 dark:shadow-black/35 ${
        dragging
          ? 'border-violet-500 ring-2 ring-violet-400/30'
          : 'border-white/80 dark:border-slate-800'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Video source options"
          className="inline-flex rounded-full border border-[#3d2142]/15 bg-[#f5f0f8] p-1 dark:border-slate-700 dark:bg-slate-800"
        >
          <button
            type="button"
            role="tab"
            aria-selected={inputMode === 'upload'}
            onClick={() => {
              setInputMode('upload')
              setError('')
            }}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
              inputMode === 'upload'
                ? 'bg-[#3d2142] text-white shadow-sm dark:bg-violet-600'
                : 'text-[#3d2142]/75 hover:text-[#3d2142] dark:text-neutral-300 dark:hover:text-white'
            }`}
          >
            <UploadIcon className="h-3.5 w-3.5" />
            Upload
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={inputMode === 'link'}
            onClick={() => {
              setInputMode('link')
              setError('')
            }}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
              inputMode === 'link'
                ? 'bg-[#3d2142] text-white shadow-sm dark:bg-violet-600'
                : 'text-[#3d2142]/75 hover:text-[#3d2142] dark:text-neutral-300 dark:hover:text-white'
            }`}
          >
            <LinkIcon className="h-3.5 w-3.5" />
            Link
          </button>
        </div>

        <div className="min-w-0 flex-1">
          {inputMode === 'upload' ? (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-dashed border-violet-300 bg-violet-50/50 px-4 py-2.5 dark:border-violet-500/30 dark:bg-violet-500/5">
              <input
                ref={fileInputRef}
                type="file"
                accept="video/*,.mp4,.webm,.mov,.mkv,.ogg"
                onChange={(e) => {
                  handleFile(e.target.files?.[0])
                  e.target.value = ''
                }}
                className="sr-only"
                aria-label="Choose video file"
              />
              <p className="text-xs text-neutral-600 sm:text-sm dark:text-neutral-300">
                Drop a video file here (MP4, WebM, MOV, MKV, OGG)
              </p>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#3d2142] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#522d58] dark:bg-violet-600 dark:hover:bg-violet-500"
              >
                <UploadIcon className="h-3.5 w-3.5" />
                Select video
              </button>
            </div>
          ) : (
            <form onSubmit={handleLinkSubmit} noValidate className="flex flex-col gap-2 sm:flex-row">
              <div className="relative flex-1">
                <LinkIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                <input
                  type="url"
                  value={urlInput}
                  onChange={(e) => {
                    setUrlInput(e.target.value)
                    if (error) setError('')
                  }}
                  placeholder="https://example.com/video.mp4 or YouTube URL"
                  aria-label="Video URL"
                  className="h-10 w-full rounded-xl border border-[#3d2142]/20 bg-white pl-10 pr-4 text-sm text-[#3d2142] placeholder:text-neutral-400 transition focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-violet-400"
                />
              </div>
              <button
                type="submit"
                className="h-10 cursor-pointer rounded-xl bg-[#3d2142] px-5 text-xs font-semibold text-white transition hover:bg-[#522d58] sm:text-sm dark:bg-violet-600 dark:hover:bg-violet-500"
              >
                Load video
              </button>
            </form>
          )}
        </div>
      </div>

      {error && (
        <p
          role="alert"
          className="mt-3 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-medium text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300"
        >
          <AlertCircleIcon className="h-4 w-4 shrink-0" />
          {error}
        </p>
      )}
    </section>
  )
}

export default function VideoPlayerPanel({
  activeVideo,
  videoRef,
  youtubeSeek,
  onTimeUpdate,
  onClearVideo,
}) {
  return (
    <section className="flex h-full flex-col overflow-hidden rounded-3xl border border-white/80 bg-white/80 shadow-lg shadow-purple-200/35 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/75 dark:shadow-black/35">
      {activeVideo ? (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#3d2142]/10 px-5 py-3.5 dark:border-slate-800">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300">
                <FilmIcon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold">{activeVideo.title}</p>
                <p className="text-[11px] text-neutral-500 dark:text-neutral-400">
                  {activeVideo.sourceLabel}
                  {activeVideo.sizeLabel ? ` · ${activeVideo.sizeLabel}` : ''}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClearVideo}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#3d2142]/15 px-3 py-1 text-xs font-semibold text-neutral-600 transition hover:bg-rose-50 hover:text-rose-600 dark:border-slate-700 dark:text-neutral-300 dark:hover:bg-rose-500/15 dark:hover:text-rose-300"
            >
              <CloseIcon className="h-3.5 w-3.5" />
              Clear
            </button>
          </div>

          <div className="flex flex-1 items-center bg-black">
            {activeVideo.embedType === 'youtube' ? (
              <YouTubePlayer
                key={activeVideo.youtubeId || activeVideo.src}
                videoId={activeVideo.youtubeId}
                src={activeVideo.src}
                title={activeVideo.title}
                seekRequest={youtubeSeek}
                onTimeUpdate={onTimeUpdate}
              />
            ) : (
              <div className="aspect-video w-full">
                <video
                  ref={videoRef}
                  key={activeVideo.src}
                  src={activeVideo.src}
                  controls
                  onTimeUpdate={(e) => onTimeUpdate?.(e.currentTarget.currentTime)}
                  className="h-full w-full"
                >
                  Your browser does not support video playback.
                </video>
              </div>
            )}
          </div>
        </>
      ) : (
        <div className="flex min-h-[380px] flex-1 flex-col items-center justify-center px-6 text-center">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300">
            <FilmIcon className="h-7 w-7" />
          </span>
          <p className="mt-4 text-sm font-semibold">No video loaded yet</p>
          <p className="mt-1 max-w-sm text-xs text-neutral-500 dark:text-neutral-400">
            Upload a file from your device or paste a video link above to start watching.
          </p>
        </div>
      )}
    </section>
  )
}
