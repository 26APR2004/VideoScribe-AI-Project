import { motion } from 'motion/react'
import HeroMedia from './HeroMedia.jsx'
import Navbar from './Navbar.jsx'

export default function AuthLayout({ title, subtitle, children }) {
  return (
    <main className="min-h-screen bg-gradient-to-br from-fuchsia-100 via-white to-amber-50 px-6 py-6 text-[#3d2142] sm:px-12">
      <div className="mx-auto max-w-6xl">
        <Navbar />
        <div className="mt-10 grid items-center gap-12 lg:grid-cols-2">
          <motion.section key={title} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }} className="mx-auto w-full max-w-md">
            <h1 className="text-4xl font-bold sm:text-5xl">{title}</h1>
            <p className="mb-8 mt-3 text-lg text-neutral-600">{subtitle}</p>
            {children}
          </motion.section>
          <div className="hidden lg:block"><HeroMedia /></div>
        </div>
      </div>
    </main>
  )
}
