import { Navigate } from 'react-router-dom'
import { UploadIcon } from '../components/Icons.jsx'
import Navbar from '../components/Navbar.jsx'
import { useAuth } from '../hooks/useAuth.js'

export default function UserPage() {
  const { user } = useAuth()

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-fuchsia-100 via-white to-amber-50 px-5 py-5 text-[#3d2142] sm:px-10 sm:py-6 dark:from-slate-950 dark:via-slate-900 dark:to-purple-950 dark:text-white">
      <div className="mx-auto max-w-6xl">
        <Navbar />

        <section className="mt-10 rounded-3xl border border-white/80 bg-white/80 p-7 shadow-xl shadow-purple-200/40 backdrop-blur-md sm:p-9 dark:border-slate-800 dark:bg-slate-900/75 dark:shadow-black/40">
          <div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Welcome, {user.name}
            </h1>
            <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-300">
              Signed in as {user.email} · Role: <span className="font-semibold capitalize">{user.role}</span>
            </p>
          </div>

          <div className="mt-8 rounded-2xl border-2 border-dashed border-violet-300 bg-violet-50/50 p-10 text-center dark:border-violet-500/30 dark:bg-violet-500/5">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300">
              <UploadIcon className="h-6 w-6" />
            </span>
            <h2 className="mt-4 text-lg font-bold">Your VideoScribe workspace</h2>
            <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
              Add your video upload, audio extraction, and transcript components here.
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}
