export default function SubmitButton({ loading, children }) {
  return (
    <button type="submit" disabled={loading}
      className="flex w-full items-center justify-center gap-2 rounded-full bg-[#3d2142] py-3 font-semibold text-white shadow-lg transition hover:-translate-y-0.5 disabled:opacity-60">
      {loading && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />}
      {loading ? 'Please wait...' : children}
    </button>
  )
}
