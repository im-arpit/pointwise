import { Link } from 'react-router-dom'

export default function LearnStoryPointsPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-10 sm:px-8">
      <div className="space-y-6 rounded-3xl border border-slate-800 bg-slate-950/90 p-10 shadow-xl">
        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">Learn story points</p>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">Understanding 1, 2, 3, and 5 point stories</h1>
          <p className="max-w-3xl text-base leading-7 text-slate-400">
            Use story points to represent relative effort, uncertainty, and size. These examples help teams decide when a story is small enough to finish in a sprint and when it should be split.
          </p>
        </div>

        <section className="space-y-4 rounded-3xl border border-slate-800 bg-slate-900/80 p-8">
          <h2 className="text-2xl font-semibold text-white">Why story points matter</h2>
          <p className="text-sm leading-7 text-slate-400">
            Story points are a planning tool, not a precise measurement. They capture relative effort across requirements, complexity, risk, and team familiarity so planning remains consistent without overfitting to hours.
          </p>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl border border-slate-800 bg-slate-900/80 p-8">
            <h3 className="text-xl font-semibold text-white">1 point: tiny and well-understood</h3>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              A 1-point story is a small change that the team can complete with minimal uncertainty in one work session.
            </p>
            <ul className="mt-5 space-y-3 text-sm text-slate-300">
              <li>Fix a single UI text or label.</li>
              <li>Update an existing validation message.</li>
              <li>Change a small configuration value.</li>
            </ul>
          </article>

          <article className="rounded-3xl border border-slate-800 bg-slate-900/80 p-8">
            <h3 className="text-xl font-semibold text-white">2 points: small with some coordination</h3>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              A 2-point story has a little more implementation or testing overhead, but the team still understands the changes clearly.
            </p>
            <ul className="mt-5 space-y-3 text-sm text-slate-300">
              <li>Add a simple API flag and one small UI control.</li>
              <li>Improve a search filter with a couple of edge cases.</li>
              <li>Add one new validation rule to an existing flow.</li>
            </ul>
          </article>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl border border-slate-800 bg-slate-900/80 p-8">
            <h3 className="text-xl font-semibold text-white">3 points: moderate complexity</h3>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              A 3-point story requires multiple changes across UI, backend, or data, but remains small enough to be completed without substantial discovery.
            </p>
            <ul className="mt-5 space-y-3 text-sm text-slate-300">
              <li>Build a new settings page that saves data to an existing API.</li>
              <li>Implement a simple integration with one third-party service.</li>
              <li>Extend an API endpoint and update a few UI screens.</li>
            </ul>
          </article>

          <article className="rounded-3xl border border-slate-800 bg-slate-900/80 p-8">
            <h3 className="text-xl font-semibold text-white">5 points: higher effort or uncertainty</h3>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              A 5-point story often spans more than one area, involves integration risk, or has enough ambiguity that the team should plan more intentionally.
            </p>
            <ul className="mt-5 space-y-3 text-sm text-slate-300">
              <li>Create a feature with new frontend flows and backend validation.</li>
              <li>Implement a non-trivial integration with data transformation and error handling.</li>
              <li>Build a new workflow that affects existing data models and user permissions.</li>
            </ul>
          </article>
        </section>

        <section className="space-y-4 rounded-3xl border border-slate-800 bg-slate-900/80 p-8">
          <h2 className="text-2xl font-semibold text-white">When to split a story</h2>
          <p className="text-sm leading-7 text-slate-400">
            If a story is larger than 5 points, it should usually be split. Large stories are harder to estimate, harder to deliver predictably, and often hide unknowns.
          </p>
          <ul className="mt-5 space-y-3 text-sm text-slate-300">
            <li>Split by user outcome: keep each child story focused on a single user-facing result.</li>
            <li>Split by technical layer: separate backend schema/API work from frontend UI work.</li>
            <li>Split by risk: isolate discovery, integration, or validation work into smaller stories.</li>
          </ul>
        </section>

        <section className="rounded-3xl border border-slate-800 bg-slate-950/90 p-8 text-sm leading-7 text-slate-300">
          <h2 className="text-xl font-semibold text-white">Example split patterns</h2>
          <div className="mt-4 space-y-4">
            <div>
              <p className="font-semibold text-white">Example 1:</p>
              <p>Split a large feature into 3 + 2, where one story implements the backend API and the other adds the frontend flow.</p>
            </div>
            <div>
              <p className="font-semibold text-white">Example 2:</p>
              <p>Split by uncertainty into 2 + 3, with the first story proving the integration and the second delivering the complete user experience.</p>
            </div>
            <div>
              <p className="font-semibold text-white">Example 3:</p>
              <p>Break a 8-point story into 3 + 5, keeping the smaller piece focused and the larger piece scoped for the next planning session.</p>
            </div>
          </div>
        </section>

        <div className="flex flex-col items-start gap-3 border-t border-slate-800 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <Link
            to="/story-point-estimator"
            className="rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
          >
            Back to estimator
          </Link>
          <Link
            to="/"
            className="text-sm font-medium text-slate-300 transition hover:text-white"
          >
            Return home
          </Link>
        </div>
      </div>
    </div>
  )
}
