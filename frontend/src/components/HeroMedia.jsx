import { useState } from 'react'
import { motion } from 'motion/react'
import { PlayIcon, TranscriptIcon, UploadIcon, WaveformIcon } from './Icons.jsx'

const cards = [
  {
    Icon: UploadIcon,
    text: 'Upload your video',
    sub: 'MP4 · MKV · MOV',
    color: 'bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300',
    place: 'right-0 top-6 sm:top-10',
  },
  {
    Icon: WaveformIcon,
    text: 'Extract the audio',
    sub: 'MP3 · WAV via FFmpeg',
    color: 'bg-fuchsia-100 text-fuchsia-700 dark:bg-fuchsia-500/20 dark:text-fuchsia-300',
    place: 'right-0 top-[66%] sm:top-[68%]',
  },
  {
    Icon: TranscriptIcon,
    text: 'Get the transcript',
    sub: 'Timestamps & SRT',
    color: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300',
    place: 'bottom-4 left-0 sm:bottom-8',
  },
]

const barCount = 15

// If public/hero.mp4 exists, your video plays inside the center circle.
export default function HeroMedia() {
  const [ready, setReady] = useState(false)

  return (
    <div className="relative mx-auto h-[380px] w-full max-w-sm sm:h-[500px] sm:max-w-md">
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-8 right-6 rounded-3xl bg-gradient-to-br from-violet-400 via-fuchsia-300 to-purple-400 shadow-2xl shadow-purple-300/50 sm:left-10 sm:right-8 dark:from-violet-700/80 dark:via-fuchsia-700/60 dark:to-purple-900/90 dark:shadow-purple-950/60"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-8 left-2 top-24 w-2/3 rounded-3xl bg-gradient-to-b from-fuchsia-200/90 to-white/95 sm:bottom-10 sm:top-32 dark:from-fuchsia-950/60 dark:to-slate-900/90"
      />

      <div className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-4 border-white bg-white shadow-2xl sm:h-72 sm:w-72 dark:border-slate-700 dark:bg-slate-900">
        <div
          aria-hidden="true"
          className="flex h-full flex-col items-center justify-center gap-5 sm:gap-6"
        >
          <span className="grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 pl-0.5 text-white shadow-lg shadow-violet-500/30 sm:h-20 sm:w-20">
            <PlayIcon className="h-7 w-7 sm:h-8 sm:w-8" />
          </span>
          <div className="flex h-10 items-center gap-1 sm:h-12 sm:gap-1.5">
            {Array.from({ length: barCount }, (_, i) => (
              <motion.span
                key={i}
                className="h-full w-1.5 rounded-full bg-gradient-to-t from-violet-400 to-fuchsia-300 dark:from-violet-500 dark:to-fuchsia-400"
                animate={{ scaleY: [0.22, 1, 0.22] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: ((i * 7) % 11) / 10,
                }}
              />
            ))}
          </div>
        </div>
        <video
          src="/hero.mp4"
          autoPlay
          muted
          loop
          playsInline
          onCanPlay={() => setReady(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            ready ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>

      {cards.map((card, i) => {
        const Icon = card.Icon
        return (
          <motion.div
            key={card.text}
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, delay: i * 0.6, ease: 'easeInOut' }}
            className={`absolute ${card.place} flex items-center gap-3 rounded-2xl border border-white/70 bg-white/95 px-3.5 py-2.5 text-[#3d2142] shadow-xl shadow-purple-200/40 backdrop-blur-sm sm:px-4 sm:py-3 dark:border-slate-700/80 dark:bg-slate-800/95 dark:text-white dark:shadow-black/40`}
          >
            <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${card.color}`}>
              <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
            </span>
            <div className="leading-tight">
              <p className="text-xs font-semibold sm:text-sm">{card.text}</p>
              <p className="text-[11px] text-neutral-500 dark:text-neutral-400">{card.sub}</p>
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}
