import type { ReactNode } from 'react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) {
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={ref}
      className={`${className} transform-gpu transition duration-700 ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      {children}
    </section>
  )
}

function FeatureCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="group rounded-[2rem] border border-slate-800 bg-slate-900/80 p-7 transition duration-300 hover:-translate-y-1 hover:border-cyan-500/30 hover:bg-slate-900">
      <h3 className="text-base font-semibold text-white">{title}</h3>
      <div className="mt-4 text-sm leading-7 text-slate-300">{children}</div>
    </article>
  )
}

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/80 px-6 py-5">
      <p className="text-sm uppercase tracking-[0.3em] text-slate-500">{label}</p>
      <p className="mt-4 text-3xl font-semibold text-white">{value}</p>
    </div>
  )
}

export default function HomePage() {
  return (
    <div className="space-y-28 pb-16">
      <Reveal className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_480px] lg:items-center">
        <div className="max-w-2xl">
          <p className="text-sm uppercase tracking-[0.4em] text-cyan-400">Story estimation, reimagined</p>
          <h1 className="mt-6 text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
            Estimate stories with confidence.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300 sm:text-xl">
            PointWise helps software teams estimate work consistently using structured engineering factors instead of guesswork.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              to="/story-point-estimator"
              className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-7 py-4 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400"
            >
              Estimate a Story
            </Link>
            <Link
              to="/learn-story-points"
              className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-900/70 px-7 py-4 text-sm font-semibold text-slate-100 transition hover:border-cyan-500 hover:text-white"
            >
              Learn Story Points
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <MetricCard label="Built for teams" value="Engineering-first" />
            <MetricCard label="Estimate quality" value="Explainable" />
          </div>
        </div>

        <div className="overflow-hidden rounded-[2rem] border border-slate-800 bg-slate-900/90 p-5 shadow-[0_30px_90px_rgba(0,0,0,0.22)]">
          <div className="text-slate-300">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">Ticket readiness checklist</p>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white">Good stories start simple.</h2>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              Use these pre-checks before work begins to make estimation faster, more accurate, and easier for the whole team.
            </p>
          </div>

          <div className="mt-6 space-y-3">
            {[
              {
                title: 'Clear acceptance criteria',
                description: 'Define expected behavior and success conditions so the team can estimate with confidence.',
              },
              {
                title: 'Scope is bounded',
                description: 'Keep the story focused on a single outcome and avoid hidden deliverables.',
              },
              {
                title: 'Dependencies identified',
                description: 'List external systems, teams, or APIs that must be ready before work starts.',
              },
              {
                title: 'Unknowns are surfaced',
                description: 'Capture assumptions, gaps, and open questions instead of leaving them implicit.',
              },
              {
                title: 'Testable by definition',
                description: 'Ensure the story can be validated with specific scenarios or sample data.',
              },
            ].map((item) => (
              <div key={item.title} className="rounded-3xl border border-slate-800 bg-slate-950/90 p-4 transition duration-300 hover:border-cyan-500/30 hover:bg-slate-900">
                <p className="text-sm font-semibold text-white">{item.title}</p>
                <p className="mt-1.5 text-sm leading-6 text-slate-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal className="grid gap-8 lg:grid-cols-2">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">The Problem</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Why Story Estimation Breaks Down
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate-400">
            Teams often default to guesswork instead of a consistent process, which makes planning unpredictable and delivery slower.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {[
            'Everyone estimates differently.',
            'Large stories hide multiple deliverables.',
            'Unknowns are ignored.',
            'Sprint planning becomes inconsistent.',
          ].map((text) => (
            <FeatureCard key={text} title={text}>
              <p className="mt-3 text-slate-400">PointWise replaces intuition with structured engineering context so teams can estimate with shared criteria.</p>
            </FeatureCard>
          ))}
        </div>
      </Reveal>

      <Reveal className="space-y-10">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">How PointWise Works</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">A modern estimation workflow</h2>
        </div>

        <div className="overflow-hidden rounded-[2rem] border border-slate-800 bg-slate-900/80 p-6">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-0">
            {[
              { step: '1', title: 'Describe the Story' },
              { step: '2', title: 'Evaluate Technical Factors' },
              { step: '3', title: 'Review Inputs' },
              { step: '4', title: 'Receive an Explainable Estimate' },
            ].map((item, index) => (
              <div key={item.step} className="flex flex-1 flex-col items-start gap-4 text-left sm:gap-5">
                <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-slate-950 text-lg font-semibold text-white ring-1 ring-slate-800">
                  {item.step}
                </div>
                <div>
                  <p className="text-base font-semibold text-white">{item.title}</p>
                </div>
                {index < 3 ? <div className="hidden lg:block h-[1px] w-full bg-slate-800" /> : null}
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal className="space-y-10">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">Understanding Story Points</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">PointWise encourages smaller, well-defined stories.</h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-400">
            Smaller stories are easier to estimate, develop, and deliver. PointWise helps teams keep work within a reliable planning boundary.
          </p>
        </div>

        <div className="grid gap-6 xl:grid-cols-4">
          {[
            {
              title: '1 Story Point',
              description: 'Tiny, well-understood work.',
              examples: ['UI text change', 'CSS fix', 'Small validation', 'Minor bug fix'],
              traits: ['Very low risk', 'No dependencies', 'Well understood'],
            },
            {
              title: '2 Story Points',
              description: 'Small enhancement.',
              examples: ['CRUD endpoint', 'Simple API change', 'Basic form', 'Email template', 'Small UI enhancement'],
              traits: ['Low complexity', 'Minimal testing', 'Limited impact'],
            },
            {
              title: '3 Story Points',
              description: 'Medium feature.',
              examples: ['Authentication enhancement', 'Dashboard widget', 'Report filters', 'One third-party integration'],
              traits: ['Multiple components', 'Moderate testing', 'Some uncertainty'],
            },
            {
              title: '5 Story Points',
              description: 'Complex feature.',
              examples: ['Payment gateway integration', 'Multi-step workflow', 'File upload with validation', 'Moderate database changes'],
              traits: ['Higher complexity', 'Cross-layer changes', 'Significant testing', 'Suitable upper limit for one story'],
            },
          ].map((card) => (
            <article key={card.title} className="rounded-[2rem] border border-slate-800 bg-slate-900/80 p-7 transition duration-300 hover:-translate-y-1 hover:border-cyan-500/30">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">{card.title}</p>
              <h3 className="mt-4 text-2xl font-semibold text-white">{card.description}</h3>
              <div className="mt-6 space-y-4 text-sm text-slate-300">
                <div>
                  <p className="text-slate-400">Typical examples</p>
                  <ul className="mt-3 space-y-2">
                    {card.examples.slice(0, 4).map((example) => (
                      <li key={example} className="list-disc pl-4 text-slate-300">{example}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-slate-400">Characteristics</p>
                  <ul className="mt-3 space-y-2">
                    {card.traits.map((trait) => (
                      <li key={trait} className="list-disc pl-4 text-slate-300">{trait}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="rounded-[2rem] border border-cyan-500/20 bg-slate-900/90 p-8">
          <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr] lg:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">Why PointWise Stops at 5 Story Points</p>
              <h3 className="mt-4 text-3xl font-semibold text-white">Smaller stories are more predictable to build.</h3>
              <p className="mt-4 text-base leading-7 text-slate-300">
                PointWise intentionally recommends keeping stories at 5 points or below. When work grows beyond 5 points, it often contains multiple deliverables, hidden dependencies, or excessive uncertainty.
              </p>
              <p className="mt-4 text-base leading-7 text-slate-300">
                Rather than recommending 8 or 13-point stories, PointWise encourages splitting work into smaller, independently deliverable stories.
              </p>
            </div>
            <div className="rounded-[1.75rem] border border-slate-800 bg-slate-950/80 p-6">
              <div className="space-y-6 text-center">
                <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5 text-slate-300">
                  <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Large Story</p>
                  <p className="mt-3 text-3xl font-semibold text-white">8 points</p>
                </div>
                <div className="mx-auto h-10 w-10 rounded-full bg-cyan-500/20 text-cyan-300 grid place-items-center text-xl">↓</div>
                <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5 text-slate-300">
                  <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Split</p>
                  <p className="mt-3 text-xl font-semibold text-white">Story A (3) + Story B (2)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal className="space-y-10">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">Why Teams Use PointWise</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">Engineering estimation that teams trust</h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            'Consistent Estimation',
            'Explainable Reasoning',
            'Confidence Score',
            'Engineering-first Analysis',
            'Actionable Recommendations',
            'Story Splitting Guidance',
          ].map((title) => (
            <div key={title} className="rounded-[2rem] border border-slate-800 bg-slate-900/80 p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-500/30">
              <p className="text-4xl text-cyan-300">✓</p>
              <h3 className="mt-5 text-lg font-semibold text-white">{title}</h3>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal className="grid gap-8 lg:grid-cols-[1fr_0.85fr]">
        <div className="rounded-[2rem] border border-slate-800 bg-slate-900/80 p-8">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">Example Estimate</p>
          <h2 className="mt-4 text-3xl font-semibold text-white">A polished result card</h2>
          <div className="mt-8 space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <MetricCard label="Story Points" value="5" />
              <MetricCard label="Confidence" value="89%" />
            </div>
            <div className="rounded-[1.75rem] border border-slate-800 bg-slate-950/90 p-6">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">Top Contributors</p>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                <li>Backend Complexity</li>
                <li>Database Changes</li>
                <li>Third-party Integration</li>
              </ul>
            </div>
            <div className="rounded-[1.75rem] border border-slate-800 bg-slate-950/90 p-6">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">Recommendation</p>
              <p className="mt-4 text-base leading-7 text-slate-300">Split authentication from profile creation.</p>
            </div>
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-800 bg-slate-900/80 p-10 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Roadmap</p>
          <div className="mt-8 space-y-6 text-left text-slate-300">
            {[
              ['v1.0', 'Story Point Estimator'],
              ['v1.1', 'Story Splitter'],
              ['v1.2', 'Sprint Capacity Planner'],
              ['v1.3', 'Velocity Insights'],
            ].map(([version, label]) => (
              <div key={version} className="rounded-3xl border border-slate-800 bg-slate-950/90 p-5">
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">{version}</p>
                <p className="mt-2 text-lg font-semibold text-white">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  )
}
