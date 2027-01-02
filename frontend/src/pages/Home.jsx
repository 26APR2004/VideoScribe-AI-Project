import { motion, useScroll, useSpring } from 'motion/react'
import { Link } from 'react-router-dom'
import HeroMedia from '../components/HeroMedia.jsx'
import {
  ArrowRightIcon,
  ChatIcon,
  FilmIcon,
  GlobeIcon,
  SparklesIcon,
  TranscriptIcon,
  UploadIcon,
  WaveformIcon,
} from '../components/Icons.jsx'
import Navbar from '../components/Navbar.jsx'

const facts = [
  ['MP3 · WAV', 'Audio formats'],
  ['TXT · SRT', 'Transcript files'],
  ['EN · HI · MR', 'Translation'],
]

const steps = [
  {
    number: '01',
    title: 'Upload a video',
    description: 'Drop in lectures, meetings, podcasts, or tutorials in MP4, MOV, MKV, or WebM format.',
    Icon: UploadIcon,
  },
  {
    number: '02',
    title: 'Extract crisp audio',
    description: 'FFmpeg separates clean speech audio tracks ready for MP3 or WAV download.',
    Icon: WaveformIcon,
  },
  {
    number: '03',
    title: 'Read & ask AI',
    description: 'Faster-Whisper builds timestamped text while Gemini creates summaries, keywords, and answers.',
    Icon: SparklesIcon,
  },
]

const features = [
  {
    title: 'Synced Video Player',
    description: 'Click any timestamped line in your transcript to jump straight to that exact moment.',
    Icon: FilmIcon,
    accent: 'bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300',
  },
  {
    title: 'Audio Extraction',
    description: 'Separate high-quality audio from any video and export as MP3 or WAV files.',
    Icon: WaveformIcon,
    accent: 'bg-fuchsia-100 text-fuchsia-700 dark:bg-fuchsia-500/20 dark:text-fuchsia-300',
  },
  {
    title: 'Complete Transcripts',
    description: 'Accurate speech-to-text with start/end timestamps ready to export as TXT or SRT.',
    Icon: TranscriptIcon,
    accent: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300',
  },
  {
    title: 'Summaries & Keywords',
    description: 'Get concise overviews, key takeaways, and searchable topic tags generated with AI.',
    Icon: SparklesIcon,
    accent: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300',
  },
  {
    title: 'Translation Support',
    description: 'Switch transcript views across English, Hindi, and Marathi with one click.',
    Icon: GlobeIcon,
    accent: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300',
  },
  {
    title: 'Ask About Your Video',
    description: 'Query the transcript naturally to find explanations, quotes, and specific moments.',
    Icon: ChatIcon,
    accent: 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300',
  },
]

const heroContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
}

const heroItem = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

const gridContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09 },
  },
}

const cardItem = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function Home() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <div id="top" className="relative min-h-screen overflow-x-clip bg-gradient-to-br from-fuchsia-100 via-white to-amber-50 text-[#3d2142] dark:from-slate-950 dark:via-slate-900 dark:to-purple-950 dark:text-white">
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-violet-600 via-fuchsia-500 to-amber-400"
      />

      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -18, 0], x: [0, 10, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-violet-300/30 blur-3xl dark:bg-violet-700/20"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 20, 0], x: [0, -12, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute left-0 top-96 h-80 w-80 rounded-full bg-fuchsia-300/25 blur-3xl dark:bg-fuchsia-800/15"
      />

      <Navbar />

      <main className="relative mx-auto max-w-6xl px-5 pb-6 pt-2 sm:px-10">
        <section className="mt-8 grid items-center gap-12 pb-16 lg:mt-12 lg:grid-cols-2 lg:pb-24">
          <motion.div
            variants={heroContainer}
            initial="hidden"
            animate="show"
          >
            <motion.span
              variants={heroItem}
              className="inline-flex items-center gap-2 rounded-full border border-violet-300/70 bg-white/75 px-3.5 py-1.5 text-xs font-semibold text-violet-700 shadow-sm backdrop-blur-sm dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-300"
            >
              <SparklesIcon className="h-3.5 w-3.5" />
              Powered by Faster-Whisper &amp; Gemini AI
            </motion.span>

            <motion.h1
              variants={heroItem}
              className="mt-6 text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl"
            >
              Your partner for <br />
              every{' '}
              <span className="bg-gradient-to-r from-violet-600 to-fuchsia-500 bg-clip-text font-semibold text-transparent dark:from-violet-400 dark:to-fuchsia-400">
                video transcript
              </span>
            </motion.h1>

            <motion.p
              variants={heroItem}
              className="mt-5 max-w-md text-lg leading-relaxed text-neutral-600 dark:text-neutral-300"
            >
              Turn videos into clean audio, timestamped transcripts, summaries, translations, and answers in one workspace.
            </motion.p>

            <motion.div variants={heroItem} className="mt-9 flex flex-wrap items-center gap-3.5">
              <motion.div whileHover={{ y: -2, scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 rounded-full bg-[#3d2142] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#3d2142]/20 transition hover:bg-[#4e2b54] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:bg-violet-600 dark:shadow-violet-900/40 dark:hover:bg-violet-500 dark:focus-visible:ring-offset-slate-950"
                >
                  Get started
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </motion.div>
              <motion.a
                href="#how-it-works"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 rounded-full border border-[#3d2142]/25 bg-white/80 px-6 py-3 text-sm font-semibold text-[#3d2142] shadow-sm transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:border-white/25 dark:bg-slate-800/70 dark:text-white dark:hover:bg-slate-800"
              >
                How it works
              </motion.a>
            </motion.div>

            <motion.dl
              variants={heroItem}
              className="mt-14 flex flex-wrap gap-y-4 divide-x divide-[#3d2142]/15 dark:divide-slate-700"
            >
              {facts.map(([value, label]) => (
                <div key={label} className="px-5 first:pl-0">
                  <dt className="text-lg font-bold sm:text-xl">{value}</dt>
                  <dd className="text-xs text-neutral-600 sm:text-sm dark:text-neutral-400">{label}</dd>
                </div>
              ))}
            </motion.dl>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: 'easeOut' }}
          >
            <HeroMedia />
          </motion.div>
        </section>

        <section id="how-it-works" className="scroll-mt-24 border-t border-[#3d2142]/10 py-16 dark:border-white/10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="mx-auto max-w-xl text-center"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
              How it works
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              From raw video to searchable notes
            </h2>
          </motion.div>

          <motion.div
            variants={gridContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-12 grid gap-6 md:grid-cols-3"
          >
            {steps.map(({ number, title, description, Icon }) => (
              <motion.div
                key={number}
                variants={cardItem}
                whileHover={{ y: -6, transition: { type: 'spring', stiffness: 320, damping: 20 } }}
                className="rounded-3xl border border-white/80 bg-white/75 p-6 shadow-lg shadow-purple-100/60 backdrop-blur-sm transition-shadow hover:shadow-xl hover:shadow-purple-200/60 dark:border-slate-800 dark:bg-slate-900/70 dark:shadow-black/30 dark:hover:border-violet-500/40"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white shadow-md shadow-violet-500/25">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-3xl font-bold text-[#3d2142]/15 dark:text-white/15">
                    {number}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                  {description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        <section id="features" className="scroll-mt-24 py-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="mx-auto max-w-xl text-center"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
              Capabilities
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Everything built into one flow
            </h2>
          </motion.div>

          <motion.div
            variants={gridContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {features.map(({ title, description, Icon, accent }) => (
              <motion.article
                key={title}
                variants={cardItem}
                whileHover={{ y: -5, scale: 1.01, transition: { type: 'spring', stiffness: 320, damping: 22 } }}
                className="rounded-2xl border border-white/80 bg-white/70 p-6 shadow-sm backdrop-blur-sm transition-colors hover:border-violet-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-violet-500/40"
              >
                <span className={`grid h-10 w-10 place-items-center rounded-xl ${accent}`}>
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-bold">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                  {description}
                </p>
              </motion.article>
            ))}
          </motion.div>
        </section>
      </main>

      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5 }}
        className="border-t border-[#3d2142]/10 py-8 dark:border-white/10"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 text-sm text-neutral-600 sm:px-10 dark:text-neutral-400">
          <p className="font-semibold text-[#3d2142] dark:text-white">
            VideoScribe <span className="text-violet-600 dark:text-violet-400">AI</span>
          </p>
          <div className="flex items-center gap-5">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault()
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              className="transition hover:text-violet-600 dark:hover:text-violet-400"
            >
              Home
            </a>
            <a href="#how-it-works" className="transition hover:text-violet-600 dark:hover:text-violet-400">
              How it works
            </a>
            <Link to="/login" className="transition hover:text-violet-600 dark:hover:text-violet-400">
              Log in
            </Link>
            <Link to="/register" className="transition hover:text-violet-600 dark:hover:text-violet-400">
              Sign up
            </Link>
          </div>
        </div>
      </motion.footer>
    </div>
  )
}
