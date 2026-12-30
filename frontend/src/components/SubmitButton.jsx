export default function SubmitButton({ loading, children, ...props }) {
  return (
    <button
      type="submit"
      disabled={loading}
      aria-busy={loading}
      className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#3d2142] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#3d2142]/20 transition hover:-translate-y-0.5 hover:bg-[#4e2b54] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 dark:bg-violet-600 dark:shadow-violet-900/40 dark:hover:bg-violet-500 dark:focus-visible:ring-offset-slate-900"
      {...props}
    >
      {loading && (
        <span
          aria-hidden="true"
          className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
        />
      )}
      {loading ? 'Please wait...' : children}
    </button>
  )
}
