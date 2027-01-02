import { useMemo, useState } from 'react'
import {
  CloseIcon,
  SearchIcon,
  TranscriptIcon,
} from '../Icons.jsx'
import {
  formatTimestamp,
  SAMPLE_TRANSCRIPT,
} from '../../utils/transcript.js'

function HighlightText({ text, query }) {
  const trimmed = query.trim()
  if (!trimmed) return text

  const escaped = trimmed.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'))

  return parts.map((part, index) =>
    part.toLowerCase() === trimmed.toLowerCase() ? (
      <mark
        key={index}
        className="rounded bg-amber-200 px-0.5 text-[#3d2142] dark:bg-amber-400/35 dark:text-amber-100"
      >
        {part}
      </mark>
    ) : (
      part
    ),
  )
}

export default function TranscriptPanel({
  title = 'Timestamps',
  subtitle,
  lines,
  sourceLabel,
  currentTime,
  onSeek,
  onSetTranscript,
}) {
  const [searchQuery, setSearchQuery] = useState('')

  const trimmedQuery = searchQuery.trim().toLowerCase()

  const filteredLines = useMemo(() => {
    if (!trimmedQuery) return lines
    return lines.filter((line) => line.text.toLowerCase().includes(trimmedQuery))
  }, [lines, trimmedQuery])

  const activeLineId = useMemo(() => {
    if (!lines.length) return null
    const matched = lines.find(
      (line) => currentTime >= line.start && currentTime < (line.end ?? line.start + 5),
    )
    return matched?.id || null
  }, [currentTime, lines])

  return (
    <aside className="flex h-full min-h-[380px] flex-col overflow-hidden rounded-3xl border border-white/80 bg-white/80 shadow-lg shadow-purple-200/35 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/75 dark:shadow-black/35">
      {/* Header */}
      <div className="flex items-center justify-between gap-2 border-b border-[#3d2142]/10 px-4 py-3.5 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300">
            <TranscriptIcon className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-sm font-bold leading-tight">{title}</h3>
            <p className="text-[11px] text-neutral-500 dark:text-neutral-400">
              {sourceLabel || subtitle || 'Synced with video playback'}
            </p>
          </div>
        </div>
      </div>

      {/* Search inside panel */}
      <div className="border-b border-[#3d2142]/10 px-4 py-2.5 dark:border-slate-800">
        <div className="relative">
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-neutral-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Search inside ${title.toLowerCase()}...`}
            aria-label={`Search inside ${title.toLowerCase()}`}
            disabled={!lines.length}
            className="h-9 w-full rounded-xl border border-[#3d2142]/15 bg-[#f7f2fa] pl-8 pr-8 text-xs text-[#3d2142] placeholder:text-neutral-400 focus:border-violet-500 focus:bg-white focus:outline-none disabled:cursor-not-allowed disabled:opacity-60 [&::-webkit-search-cancel-button]:hidden dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-violet-400 dark:focus:bg-slate-900"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer rounded p-0.5 text-neutral-400 hover:text-[#3d2142] dark:hover:text-white"
            >
              <CloseIcon className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
        {trimmedQuery && lines.length > 0 && (
          <p className="mt-1.5 text-[11px] font-medium text-neutral-500 dark:text-neutral-400">
            {filteredLines.length} {filteredLines.length === 1 ? 'match' : 'matches'} found
          </p>
        )}
      </div>

      {/* Synced timestamped lines */}
      <div className="flex-1 overflow-y-auto px-3 py-3">
        {lines.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center px-4 py-8 text-center">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300">
              <TranscriptIcon className="h-5 w-5" />
            </span>
            <p className="mt-3 text-sm font-semibold">No transcript loaded yet</p>
            <p className="mt-1 max-w-[260px] text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
              Connect Faster-Whisper to auto-transcribe, or load a sample preview.
            </p>
            <button
              type="button"
              onClick={() => onSetTranscript(SAMPLE_TRANSCRIPT, 'Sample preview')}
              className="mt-4 cursor-pointer rounded-full bg-[#3d2142] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#522d58] dark:bg-violet-600 dark:hover:bg-violet-500"
            >
              Load sample preview
            </button>
          </div>
        ) : filteredLines.length === 0 ? (
          <p className="py-10 text-center text-xs text-neutral-500 dark:text-neutral-400">
            No lines match &ldquo;{searchQuery}&rdquo;.
          </p>
        ) : (
          <ul className="space-y-1.5">
            {filteredLines.map((line) => {
              const isActive = line.id === activeLineId
              return (
                <li key={line.id}>
                  <button
                    type="button"
                    onClick={() => onSeek(line.start)}
                    className={`group flex w-full cursor-pointer items-start gap-2.5 rounded-xl px-2.5 py-2 text-left transition ${
                      isActive
                        ? 'bg-violet-100 text-[#3d2142] ring-1 ring-violet-300 dark:bg-violet-500/20 dark:text-white dark:ring-violet-400/40'
                        : 'hover:bg-[#f5eff8] dark:hover:bg-white/5'
                    }`}
                  >
                    <span
                      className={`mt-0.5 shrink-0 rounded-md px-1.5 py-0.5 font-mono text-[11px] font-semibold ${
                        isActive
                          ? 'bg-violet-600 text-white'
                          : 'bg-[#3d2142]/8 text-violet-700 group-hover:bg-violet-600 group-hover:text-white dark:bg-white/10 dark:text-violet-300'
                      }`}
                    >
                      {formatTimestamp(line.start)}
                    </span>
                    <span className="text-xs leading-relaxed sm:text-[13px]">
                      <HighlightText text={line.text} query={searchQuery} />
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </aside>
  )
}
