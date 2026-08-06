import { Link } from 'react-router-dom'

export default function HomePage() {
  return (
    <section className="flex flex-1 flex-col items-center justify-center text-center">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">PointWise</h1>
      <p className="mt-4 max-w-2xl text-lg text-slate-300 sm:text-xl">
        Smarter Agile estimation for software teams.
      </p>
      <Link
        to="/story-point-estimator"
        className="mt-8 rounded-lg bg-cyan-500 px-6 py-3 font-medium text-slate-950 transition hover:bg-cyan-400"
      >
        Open Story Point Estimator
      </Link>
    </section>
  )
}
