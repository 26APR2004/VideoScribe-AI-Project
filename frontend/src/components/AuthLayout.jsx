import { motion } from 'motion/react'
import HeroMedia from './HeroMedia.jsx'
import Navbar from './Navbar.jsx'

export default function AuthLayout({ title, subtitle, children }) {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-gradient-to-br from-fuchsia-100 via-white to-amber-50 px-5 py-5 text-[#3d2142] sm:px-10 sm:py-6 dark:from-slate-950 dark:via-slate-900 dark:to-purple-950 dark:text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-violet-300/30 blur-3xl dark:bg-violet-700/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-fuchsia-300/25 blur-3xl dark:bg-fuchsia-800/15"
      />

      <div className="relative mx-auto flex min-h-[calc(100vh-3rem)] max-w-6xl flex-col">
        <Navbar />
        <div className="my-auto grid items-center gap-12 py-10 lg:grid-cols-2">
          <motion.section
            key={title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="mx-auto w-full max-w-md rounded-3xl border border-white/80 bg-white/80 p-7 shadow-xl shadow-purple-200/40 backdrop-blur-md sm:p-9 dark:border-slate-800 dark:bg-slate-900/75 dark:shadow-black/40"
          >
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
            <p className="mb-7 mt-2 text-base text-neutral-600 dark:text-neutral-300">{subtitle}</p>
            {children}
          </motion.section>
          <div className="hidden lg:block">
            <HeroMedia />
          </div>
        </div>
      </div>
    </main>
  )
}
