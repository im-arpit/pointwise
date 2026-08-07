export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950/80">
      <div className="mx-auto flex flex-col gap-4 px-6 py-6 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-4">
          <a href="https://github.com" className="transition hover:text-white">GitHub</a>
          <a href="/learn-story-points" className="transition hover:text-white">Documentation</a>
          <span className="text-slate-500">Version 1.0.0</span>
        </div>
        <p>Made for software teams.</p>
      </div>
    </footer>
  )
}
