import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <header className="flex items-center justify-between gap-3">
      <Link to="/" className="flex items-center gap-2 font-bold text-violet-500">
        <span className="grid h-7 w-7 place-items-center rounded-md bg-violet-500 text-xs text-white">▶</span>
        VideoScribe
      </Link>
      <nav className="flex gap-3 text-sm font-semibold">
        <Link to="/register" className="rounded-full bg-[#3d2142] px-5 py-2.5 text-white shadow-lg transition hover:-translate-y-0.5">Sign up</Link>
        <Link to="/login" className="rounded-full border border-[#3d2142]/40 px-5 py-2.5 transition hover:bg-white">Log in</Link>
      </nav>
    </header>
  )
}
