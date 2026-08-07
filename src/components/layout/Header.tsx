import { Link } from 'react-router-dom'

export function Header() {
  return (
    <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="text-xl font-semibold tracking-tight">
          PointWise
        </Link>
        <nav className="flex gap-4 text-sm text-slate-300">
          <Link to="/" className="hover:text-white">
            Home
          </Link>
          <Link to="/story-point-estimator" className="hover:text-white">
            Estimator
          </Link>
          <Link to="/learn-story-points" className="hover:text-white">
            Learn
          </Link>
        </nav>
      </div>
    </header>
  )
}
