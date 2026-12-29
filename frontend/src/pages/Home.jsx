import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import HeroMedia from '../components/HeroMedia.jsx'
import Navbar from '../components/Navbar.jsx'

const facts = [
  ['MP3 · WAV', 'Audio formats'],
  ['TXT · SRT', 'Transcript files'],
  ['EN · HI · MR', 'Translation'],
]

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-fuchsia-100 via-white to-amber-50 px-6 py-6 text-[#3d2142] sm:px-12">
      <div className="mx-auto max-w-6xl">
        <Navbar />
        <div className="mt-10 grid items-center gap-12 lg:grid-cols-2">
          <motion.section initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
              Your Partner for <br />every <span className="font-normal">video transcript</span>
            </h1>
            <p className="mt-5 max-w-md text-lg text-neutral-600">
              Turn your videos into audio and full text with AI.
            </p>
            <Link to="/register" className="mt-10 inline-block rounded-full bg-[#3d2142] px-6 py-3 font-semibold text-white shadow-lg transition hover:-translate-y-0.5">
              Get started →
            </Link>
            <dl className="mt-16 flex flex-wrap divide-x divide-neutral-200">
              {facts.map(([value, label]) => (
                <div key={label} className="px-5 text-center first:pl-0">
                  <dt className="text-xl font-bold">{value}</dt>
                  <dd className="text-sm text-neutral-500">{label}</dd>
                </div>
              ))}
            </dl>
          </motion.section>
          <HeroMedia />
        </div>
      </div>
    </main>
  )
}
