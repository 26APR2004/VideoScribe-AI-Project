import { useEffect, useRef, useState } from 'react'
import {
  MaximizeIcon,
  MinimizeIcon,
  PauseIcon,
  PlayIcon,
  VolumeIcon,
  VolumeMuteIcon,
} from '../Icons.jsx'

const PLAYBACK_RATES = [0.75, 1, 1.25, 1.5, 2]

let ytApiPromise = null

function loadYouTubeIframeApi() {
  if (window.YT?.Player) {
    return Promise.resolve(window.YT)
  }
  if (ytApiPromise) {
    return ytApiPromise
  }

  ytApiPromise = new Promise((resolve) => {
    const previousReady = window.onYouTubeIframeAPIReady
    window.onYouTubeIframeAPIReady = () => {
      if (typeof previousReady === 'function') {
        previousReady()
      }
      resolve(window.YT)
    }

    const existingScript = document.querySelector(
      'script[src="https://www.youtube.com/iframe_api"]',
    )
    if (!existingScript) {
      const script = document.createElement('script')
      script.src = 'https://www.youtube.com/iframe_api'
      script.async = true
      document.head.appendChild(script)
    }
  })

  return ytApiPromise
}

function disableCaptions(player) {
  if (!player) return
  try {
    player.unloadModule?.('captions')
    player.unloadModule?.('cc')
    player.setOption?.('captions', 'track', {})
  } catch {
    // Video may not expose caption modules yet.
  }
}

function extractYoutubeId(src) {
  if (!src) return ''
  try {
    const parsed = new URL(src)
    if (parsed.pathname.startsWith('/embed/')) {
      return decodeURIComponent(parsed.pathname.split('/')[2] || '')
    }
    return parsed.searchParams.get('v') || ''
  } catch {
    return ''
  }
}

function formatTime(seconds) {
  const safe = Number.isFinite(seconds) && seconds > 0 ? Math.floor(seconds) : 0
  const hrs = Math.floor(safe / 3600)
  const mins = Math.floor((safe % 3600) / 60)
  const secs = safe % 60
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
  }
  return `${mins}:${String(secs).padStart(2, '0')}`
}

export default function YouTubePlayer({
  videoId,
  src,
  title,
  seekRequest,
  onTimeUpdate,
}) {
  const resolvedId = videoId || extractYoutubeId(src)
  const wrapperRef = useRef(null)
  const mountContainerRef = useRef(null)
  const playerRef = useRef(null)
  const onTimeUpdateRef = useRef(onTimeUpdate)
  const pendingSeekRef = useRef(null)

  const [ready, setReady] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isEnded, setIsEnded] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(100)
  const [muted, setMuted] = useState(false)
  const [playbackRate, setPlaybackRate] = useState(1)
  const [isFullscreen, setIsFullscreen] = useState(false)

  useEffect(() => {
    onTimeUpdateRef.current = onTimeUpdate
  }, [onTimeUpdate])

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(document.fullscreenElement === wrapperRef.current)
    }
    document.addEventListener('fullscreenchange', handleFullscreenChange)
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange)
  }, [])

  useEffect(() => {
    if (!resolvedId) return undefined
    let cancelled = false
    const container = mountContainerRef.current

    loadYouTubeIframeApi().then((YT) => {
      if (cancelled || !container) return

      // Create an imperative mount node so YT.Player replacing it with <iframe>
      // does not conflict with React's DOM reconciliation.
      container.innerHTML = ''
      const mountNode = document.createElement('div')
      mountNode.style.width = '100%'
      mountNode.style.height = '100%'
      container.appendChild(mountNode)

      playerRef.current = new YT.Player(mountNode, {
        width: '100%',
        height: '100%',
        host: 'https://www.youtube-nocookie.com',
        videoId: resolvedId,
        playerVars: {
          controls: 0,
          rel: 0,
          cc_load_policy: 0,
          iv_load_policy: 3,
          disablekb: 1,
          fs: 0,
          playsinline: 1,
          origin: window.location.origin,
        },
        events: {
          onReady: (event) => {
            if (cancelled) return
            const player = event.target
            disableCaptions(player)
            setDuration(player.getDuration?.() || 0)
            setVolume(player.getVolume?.() ?? 100)
            setMuted(Boolean(player.isMuted?.()))
            setPlaybackRate(player.getPlaybackRate?.() || 1)
            setReady(true)

            if (pendingSeekRef.current != null) {
              const target = pendingSeekRef.current
              pendingSeekRef.current = null
              player.seekTo?.(target, true)
              player.playVideo?.()
            }
          },
          onApiChange: (event) => {
            disableCaptions(event.target)
          },
          onStateChange: (event) => {
            if (cancelled) return
            const player = event.target
            const state = event.data
            const stateEnum = YT.PlayerState

            if (
              state === stateEnum.PLAYING ||
              state === stateEnum.BUFFERING ||
              state === stateEnum.CUED
            ) {
              disableCaptions(player)
            }

            if (state === stateEnum.PLAYING) {
              setIsPlaying(true)
              setIsEnded(false)
              setCurrentTime(player.getCurrentTime?.() || 0)
              setDuration(player.getDuration?.() || 0)
            } else if (state === stateEnum.PAUSED) {
              setIsPlaying(false)
              setIsEnded(false)
              const t = player.getCurrentTime?.() || 0
              setCurrentTime(t)
              onTimeUpdateRef.current?.(t)
            } else if (state === stateEnum.ENDED) {
              setIsPlaying(false)
              setIsEnded(true)
            }
          },
        },
      })
    })

    return () => {
      cancelled = true
      if (playerRef.current) {
        try {
          playerRef.current.destroy?.()
        } catch {
          // Ignore teardown errors from unloaded iframe.
        }
        playerRef.current = null
      }
      if (container) {
        container.innerHTML = ''
      }
    }
  }, [resolvedId])

  useEffect(() => {
    if (!seekRequest) return
    const target = Math.max(0, Number(seekRequest.seconds) || 0)
    const player = playerRef.current
    if (ready && player?.seekTo) {
      player.seekTo(target, true)
      player.playVideo?.()
      disableCaptions(player)
      onTimeUpdateRef.current?.(target)
    } else {
      pendingSeekRef.current = target
    }
  }, [seekRequest, ready])

  useEffect(() => {
    if (!ready || !isPlaying) return undefined
    const timer = window.setInterval(() => {
      const player = playerRef.current
      if (!player?.getCurrentTime) return
      const t = player.getCurrentTime() || 0
      setCurrentTime(t)
      onTimeUpdateRef.current?.(t)
      if (!duration) {
        const d = player.getDuration?.() || 0
        if (d > 0) setDuration(d)
      }
    }, 250)
    return () => window.clearInterval(timer)
  }, [ready, isPlaying, duration])

  const handleTogglePlay = () => {
    const player = playerRef.current
    if (!ready || !player) return
    if (isEnded) {
      player.seekTo?.(0, true)
      player.playVideo?.()
      setIsEnded(false)
      return
    }
    if (isPlaying) {
      player.pauseVideo?.()
    } else {
      disableCaptions(player)
      player.playVideo?.()
    }
  }

  const handleSeekBar = (e) => {
    const value = Number(e.target.value)
    setCurrentTime(value)
    onTimeUpdateRef.current?.(value)
    const player = playerRef.current
    if (ready && player?.seekTo) {
      player.seekTo(value, true)
      if (isEnded) setIsEnded(false)
    }
  }

  const handleToggleMute = () => {
    const player = playerRef.current
    if (!ready || !player) return
    if (muted) {
      player.unMute?.()
      setMuted(false)
      if (volume === 0) {
        player.setVolume?.(100)
        setVolume(100)
      }
    } else {
      player.mute?.()
      setMuted(true)
    }
  }

  const handleVolumeChange = (e) => {
    const next = Number(e.target.value)
    setVolume(next)
    const player = playerRef.current
    if (!ready || !player) return
    player.setVolume?.(next)
    if (next === 0) {
      player.mute?.()
      setMuted(true)
    } else if (muted) {
      player.unMute?.()
      setMuted(false)
    }
  }

  const handleCycleSpeed = () => {
    const currentIndex = PLAYBACK_RATES.indexOf(playbackRate)
    const nextRate = PLAYBACK_RATES[(currentIndex + 1) % PLAYBACK_RATES.length]
    setPlaybackRate(nextRate)
    playerRef.current?.setPlaybackRate?.(nextRate)
  }

  const handleToggleFullscreen = () => {
    const el = wrapperRef.current
    if (!el) return
    if (document.fullscreenElement === el) {
      document.exitFullscreen?.().catch(() => {})
    } else {
      el.requestFullscreen?.().catch(() => {})
    }
  }

  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0

  return (
    <div
      ref={wrapperRef}
      className={`flex w-full flex-col bg-black ${isFullscreen ? 'h-screen' : ''}`}
    >
      <div
        className={`relative w-full overflow-hidden bg-black ${
          isFullscreen ? 'flex-1' : 'aspect-video'
        }`}
      >
        {/* pointer-events-none prevents hover from triggering YouTube's Share / Watch Later / More Videos pills */}
        <div
          ref={mountContainerRef}
          aria-label={title}
          className="pointer-events-none h-full w-full [&_iframe]:h-full [&_iframe]:w-full [&_iframe]:border-0"
        />

        {/* Transparent overlay handles play/pause and fullscreen without exposing iframe hover UI */}
        <button
          type="button"
          onClick={handleTogglePlay}
          onDoubleClick={handleToggleFullscreen}
          aria-label={isPlaying ? 'Pause video' : 'Play video'}
          className="absolute inset-0 cursor-pointer bg-transparent focus:outline-none"
        />

        {isEnded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/80 text-white">
            <p className="text-sm font-medium text-white/90">Video ended</p>
            <button
              type="button"
              onClick={handleTogglePlay}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-violet-600 px-5 py-2 text-xs font-semibold text-white shadow-lg transition hover:bg-violet-500"
            >
              <PlayIcon className="h-3.5 w-3.5" />
              Replay
            </button>
          </div>
        )}
      </div>

      {/* Custom control bar without CC/caption, Share, Watch Later, or More Videos buttons */}
      <div className="flex items-center gap-2.5 border-t border-white/10 bg-[#120b17] px-3 py-2 text-white sm:gap-3 sm:px-4">
        <button
          type="button"
          onClick={handleTogglePlay}
          disabled={!ready}
          aria-label={isPlaying ? 'Pause' : 'Play'}
          className="grid h-8 w-8 shrink-0 cursor-pointer place-items-center rounded-full bg-violet-600 text-white transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPlaying ? <PauseIcon className="h-3.5 w-3.5" /> : <PlayIcon className="h-3.5 w-3.5" />}
        </button>

        <span className="shrink-0 font-mono text-[11px] tabular-nums text-white/80">
          {formatTime(currentTime)}
        </span>

        <input
          type="range"
          min={0}
          max={duration || 0}
          step={0.5}
          value={Math.min(currentTime, duration || 0)}
          onChange={handleSeekBar}
          disabled={!ready || !duration}
          aria-label="Seek video"
          style={{
            background: `linear-gradient(to right, #8b5cf6 ${progressPercent}%, rgba(255,255,255,0.22) ${progressPercent}%)`,
          }}
          className="h-1.5 min-w-0 flex-1 cursor-pointer appearance-none rounded-full accent-violet-400 disabled:cursor-not-allowed disabled:opacity-50"
        />

        <span className="shrink-0 font-mono text-[11px] tabular-nums text-white/60">
          {formatTime(duration)}
        </span>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleToggleMute}
            disabled={!ready}
            aria-label={muted ? 'Unmute' : 'Mute'}
            className="grid h-7 w-7 cursor-pointer place-items-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white disabled:opacity-50"
          >
            {muted || volume === 0 ? (
              <VolumeMuteIcon className="h-4 w-4" />
            ) : (
              <VolumeIcon className="h-4 w-4" />
            )}
          </button>

          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={muted ? 0 : volume}
            onChange={handleVolumeChange}
            disabled={!ready}
            aria-label="Volume"
            className="hidden h-1 w-16 cursor-pointer appearance-none rounded-full bg-white/25 accent-violet-400 sm:block"
          />
        </div>

        <button
          type="button"
          onClick={handleCycleSpeed}
          disabled={!ready}
          aria-label="Playback speed"
          title="Change playback speed"
          className="h-7 min-w-[2.75rem] shrink-0 cursor-pointer rounded-md border border-white/15 px-1.5 font-mono text-[11px] font-semibold text-white/85 transition hover:bg-white/10 hover:text-white disabled:opacity-50"
        >
          {playbackRate}x
        </button>

        <button
          type="button"
          onClick={handleToggleFullscreen}
          aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
          className="grid h-7 w-7 shrink-0 cursor-pointer place-items-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white"
        >
          {isFullscreen ? (
            <MinimizeIcon className="h-4 w-4" />
          ) : (
            <MaximizeIcon className="h-4 w-4" />
          )}
        </button>
      </div>
    </div>
  )
}
