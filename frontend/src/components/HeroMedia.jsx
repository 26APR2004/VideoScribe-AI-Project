import { useState } from 'react'
import { motion } from 'motion/react'

const cards = [
  { icon: '🎬', text: 'Upload your video', place: 'right-0 top-10' },
  { icon: '🎧', text: 'Extract the audio', place: 'right-0 top-[70%]' },
  { icon: '📝', text: 'Get the transcript', place: 'bottom-8 left-0' },
]

// If public/hero.mp4 exists, your video plays inside the white circle.
export default function HeroMedia() {
  const [ready, setReady] = useState(false)

  return (
    <div className="relative mx-auto h-[520px] w-full max-w-md">
      <div className="absolute inset-y-0 left-10 right-8 rounded-3xl bg-gradient-to-br from-violet-400 via-fuchsia-300 to-purple-400 shadow-2xl shadow-purple-300/50" />
      <div className="absolute bottom-10 left-2 top-32 w-2/3 rounded-3xl bg-gradient-to-b from-fuchsia-200 to-white" />

      <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-4 border-white bg-white shadow-xl">
        <div className="flex h-full flex-col items-center justify-center gap-6">
          <span className="grid h-20 w-20 place-items-center rounded-full bg-violet-500 pl-1 text-3xl text-white">▶</span>
          <div className="flex h-12 items-center gap-1.5">
            {Array.from({ length: 15 }, (_, i) => (
              <motion.span key={i} className="h-full w-1.5 rounded-full bg-fuchsia-300"
                animate={{ scaleY: [0.25, 1, 0.25] }}
                transition={{ duration: 1.1, repeat: Infinity, delay: ((i * 7) % 11) / 10 }} />
            ))}
          </div>
        </div>
        <video src="/hero.mp4" autoPlay muted loop playsInline onCanPlay={() => setReady(true)}
          className={`absolute inset-0 h-full w-full object-cover ${ready ? 'opacity-100' : 'opacity-0'}`} />
      </div>

      {cards.map((card, i) => (
        <motion.div key={card.text} animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, delay: i * 0.7, ease: 'easeInOut' }}
          className={`absolute ${card.place} flex items-center gap-3 rounded-xl bg-white px-4 py-3 text-sm font-medium shadow-xl`}>
          <span className="text-2xl">{card.icon}</span>{card.text}
        </motion.div>
      ))}
    </div>
  )
}
