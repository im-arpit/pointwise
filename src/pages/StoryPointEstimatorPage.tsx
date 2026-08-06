import { useMemo, useState } from 'react'
import { ActionFooter } from '../features/story-point-estimator/components/ActionFooter'
import { InfoCard } from '../features/story-point-estimator/components/InfoCard'
import { PageHeader } from '../features/story-point-estimator/components/PageHeader'
import { ProgressStepper } from '../features/story-point-estimator/components/ProgressStepper'
import { SectionTitle } from '../features/story-point-estimator/components/SectionTitle'
import { SegmentSelector } from '../features/story-point-estimator/components/SegmentSelector'
import { StepCard } from '../features/story-point-estimator/components/StepCard'
import { estimateStory } from '../features/story-point-estimator/engine/rules'
import type { EstimationFactors } from '../features/story-point-estimator/engine/types'

const storyTypes = ['Feature', 'Bug', 'Enhancement', 'Spike', 'Refactor', 'Technical Debt']

const backendOptions = ['None', 'Minor', 'Moderate', 'Major']
const frontendOptions = ['None', 'Minor', 'Moderate', 'Major']
const databaseOptions = ['None', 'Schema', 'Migration']
const apiOptions = ['None', 'Existing', 'New', 'Breaking']
const integrationOptions = ['None', 'One', 'Multiple']
const testingOptions = ['Minimal', 'Moderate', 'Extensive']
const unknownOptions = ['None', 'Some', 'Many']
const dependencyOptions = ['None', 'One Team', 'Multiple Teams']
const familiarityOptions = ['High', 'Medium', 'Low']
const riskOptions = ['Low', 'Medium', 'High']

export default function StoryPointEstimatorPage() {
  const [step, setStep] = useState(1)
  const [storyTitle, setStoryTitle] = useState('')
  const [storyDescription, setStoryDescription] = useState('')
  const [storyType, setStoryType] = useState('Feature')
  const [backend, setBackend] = useState('None')
  const [frontend, setFrontend] = useState('None')
  const [database, setDatabase] = useState('None')
  const [api, setApi] = useState('None')
  const [integrations, setIntegrations] = useState('None')
  const [testing, setTesting] = useState('Minimal')
  const [unknowns, setUnknowns] = useState('None')
  const [dependencies, setDependencies] = useState('None')
  const [familiarity, setFamiliarity] = useState('High')
  const [risk, setRisk] = useState('Low')

  const currentFactors: EstimationFactors = {
    backendWork: backend,
    frontendWork: frontend,
    databaseChanges: database,
    apiChanges: api,
    thirdPartyIntegrations: integrations,
    testingEffort: testing,
    unknowns,
    dependencies,
    familiarity,
    risk,
  }

  const estimationResult = useMemo(() => estimateStory(currentFactors), [currentFactors])

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <StepCard
            title="What are you estimating?"
            description="Capture the story context and the type of work so the rest of the experience feels structured and clear."
          >
            <div className="space-y-5">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Story title</label>
                <input
                  value={storyTitle}
                  onChange={(event) => setStoryTitle(event.target.value)}
                  placeholder="Implement Google OAuth login with email verification"
                  className="w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Description</label>
                <textarea
                  value={storyDescription}
                  onChange={(event) => setStoryDescription(event.target.value)}
                  placeholder="Describe the work, the expected outcome, and any constraints."
                  rows={6}
                  className="w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Story Type</label>
                <select
                  value={storyType}
                  onChange={(event) => setStoryType(event.target.value)}
                  className="w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
                >
                  {storyTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </StepCard>
        )
      case 2:
        return (
          <div className="space-y-5">
            <StepCard
              title="Technical Factors"
              description="Shape the context around implementation effort without introducing any calculation logic."
            >
              <div className="grid gap-4 lg:grid-cols-2">
                <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                  <SectionTitle title="Backend Work" description="How much server-side implementation is likely involved?" />
                  <div className="mt-4">
                    <SegmentSelector label="Scope" options={backendOptions} value={backend} onChange={setBackend} />
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                  <SectionTitle title="Frontend Work" description="How much UI and interaction work is expected?" />
                  <div className="mt-4">
                    <SegmentSelector label="Scope" options={frontendOptions} value={frontend} onChange={setFrontend} />
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                  <SectionTitle title="Database Changes" description="Will the story require data schema or migration work?" />
                  <div className="mt-4">
                    <SegmentSelector label="Scope" options={databaseOptions} value={database} onChange={setDatabase} />
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                  <SectionTitle title="API Changes" description="Will the story touch existing APIs or introduce new ones?" />
                  <div className="mt-4">
                    <SegmentSelector label="Scope" options={apiOptions} value={api} onChange={setApi} />
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                  <SectionTitle title="Third Party Integrations" description="How many external services or integrations are involved?" />
                  <div className="mt-4">
                    <SegmentSelector label="Scope" options={integrationOptions} value={integrations} onChange={setIntegrations} />
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                  <SectionTitle title="Testing Effort" description="How much validation and regression coverage is expected?" />
                  <div className="mt-4">
                    <SegmentSelector label="Scope" options={testingOptions} value={testing} onChange={setTesting} />
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                  <SectionTitle title="Unknowns" description="How much ambiguity surrounds the implementation?" />
                  <div className="mt-4">
                    <SegmentSelector label="Scope" options={unknownOptions} value={unknowns} onChange={setUnknowns} />
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                  <SectionTitle title="Dependencies" description="Will other teams or systems influence the work?" />
                  <div className="mt-4">
                    <SegmentSelector label="Scope" options={dependencyOptions} value={dependencies} onChange={setDependencies} />
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                  <SectionTitle title="Team Familiarity" description="How comfortable is the team with the implementation area?" />
                  <div className="mt-4">
                    <SegmentSelector label="Scope" options={familiarityOptions} value={familiarity} onChange={setFamiliarity} />
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                  <SectionTitle title="Risk" description="What level of uncertainty or delivery risk should be considered?" />
                  <div className="mt-4">
                    <SegmentSelector label="Scope" options={riskOptions} value={risk} onChange={setRisk} />
                  </div>
                </div>
              </div>
            </StepCard>
          </div>
        )
      case 3:
        return (
          <div className="space-y-4">
            <StepCard title="Review" description="Double-check the context and factors before you proceed to the next stage.">
              <div className="grid gap-4 lg:grid-cols-2">
                <InfoCard title="Story title" description={storyTitle || 'No title provided yet.'} />
                <InfoCard title="Story type" description={storyType} />
                <InfoCard title="Description" description={storyDescription || 'No description provided yet.'} />
                <InfoCard title="Backend work" description={backend} />
                <InfoCard title="Frontend work" description={frontend} />
                <InfoCard title="Database changes" description={database} />
                <InfoCard title="API changes" description={api} />
                <InfoCard title="Integrations" description={integrations} />
                <InfoCard title="Testing effort" description={testing} />
                <InfoCard title="Unknowns" description={unknowns} />
                <InfoCard title="Dependencies" description={dependencies} />
                <InfoCard title="Team familiarity" description={familiarity} />
                <InfoCard title="Risk" description={risk} />
              </div>
            </StepCard>
          </div>
        )
      case 4: {
        const complexityLabel = estimationResult.totalScore >= 16 ? 'High Complexity' : estimationResult.totalScore >= 8 ? 'Medium Complexity' : 'Low Complexity'

        const detailCards = [
          {
            title: 'Complexity',
            value: complexityLabel,
            description: 'Estimated implementation effort based on selected technical factors.',
          },
          {
            title: 'Confidence',
            value: `${estimationResult.confidence}%`,
            description: 'Stability of this estimate based on the current story context.',
          },
          {
            title: 'Total Score',
            value: `${estimationResult.totalScore}`,
            description: 'Combined score used to derive the final story point recommendation.',
          },
        ]

        const estimatedDelivery = estimationResult.storyPoints <= 3 ? '1–2 days' : estimationResult.storyPoints <= 5 ? '3–5 days' : '1–2 weeks'
        const sprintSuggestion = estimationResult.storyPoints <= 5 ? 'Current sprint' : 'Next sprint'
        const healthLabel = estimationResult.totalScore >= 16 ? 'High risk' : estimationResult.totalScore >= 8 ? 'Needs split' : 'Healthy'

        return (
          <div className="grid gap-8 w-full max-w-[1200px] px-6 py-8 mx-auto">
            <header className="space-y-3">
              <p className="text-sm uppercase tracking-widest text-cyan-400">Story point estimation result</p>
              <h1 className="text-4xl font-semibold text-white sm:text-5xl">Estimate summary for your story</h1>
              <p className="max-w-3xl text-base leading-7 text-slate-400">
                Review the recommended points, the confidence level, and the most important factors affecting this estimate.
              </p>
            </header>

            <section className="rounded-3xl border border-slate-800 bg-slate-950/90 p-10 text-center shadow-2xl">
              <div className="space-y-6">
                <div className="space-y-2">
                  <p className="text-sm uppercase tracking-widest text-cyan-400">Result</p>
                  <p className="text-7xl font-semibold leading-none text-white sm:text-8xl">{estimationResult.storyPoints}</p>
                </div>
                <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8">
                  <div className="rounded-3xl border border-slate-800 bg-slate-900/80 px-6 py-4">
                    <p className="text-sm text-slate-400">Story Points</p>
                    <p className="mt-2 text-3xl font-semibold text-white">{estimationResult.storyPoints}</p>
                  </div>
                  <div className="rounded-3xl border border-slate-800 bg-slate-900/80 px-6 py-4">
                    <p className="text-sm text-slate-400">Complexity</p>
                    <p className="mt-2 text-3xl font-semibold text-white">{complexityLabel}</p>
                  </div>
                  <div className="rounded-3xl border border-slate-800 bg-slate-900/80 px-6 py-4">
                    <p className="text-sm text-slate-400">Confidence</p>
                    <p className="mt-2 text-3xl font-semibold text-white">{estimationResult.confidence}%</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="grid gap-4 sm:grid-cols-3">
              {detailCards.map((card) => (
                <div key={card.title} className="rounded-3xl border border-slate-800 bg-slate-950/90 p-6 h-full">
                  <p className="text-sm uppercase tracking-wide text-slate-400">{card.title}</p>
                  <p className="mt-6 text-3xl font-semibold text-white">{card.value}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-400">{card.description}</p>
                </div>
              ))}
            </section>

            <section className="grid gap-4 xl:grid-cols-3">
              <div className="xl:col-span-2 rounded-3xl border border-slate-800 bg-slate-950/90 p-8">
                <p className="text-sm uppercase tracking-wide text-cyan-400">Why this estimate?</p>
                <div className="mt-6 space-y-5">
                  {estimationResult.reasons.map((reason) => (
                    <div key={reason} className="flex gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-300">✓</div>
                      <div className="min-w-0">
                        <p className="font-semibold text-white">{reason.split(':')[0] || 'Detail'}</p>
                        <p className="mt-1 text-sm leading-6 text-slate-400">{reason}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-slate-800 bg-slate-950/90 p-8">
                <p className="text-sm uppercase tracking-wide text-cyan-400">Recommendations</p>
                <div className="mt-6 space-y-4">
                  {estimationResult.recommendations.map((recommendation) => (
                    <div key={recommendation} className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
                      <p className="font-semibold text-white">{recommendation}</p>
                      <p className="mt-2 text-sm leading-6 text-slate-400">Use this recommendation to refine the story and improve planning confidence.</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="rounded-3xl border border-slate-800 bg-slate-950/90 p-8">
              <p className="text-sm uppercase tracking-wide text-cyan-400">Engineering summary</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <div className="rounded-3xl bg-slate-900/80 p-5">
                  <p className="text-sm text-slate-400">Estimated Delivery</p>
                  <p className="mt-3 text-xl font-semibold text-white">{estimatedDelivery}</p>
                </div>
                <div className="rounded-3xl bg-slate-900/80 p-5">
                  <p className="text-sm text-slate-400">Suggested Sprint</p>
                  <p className="mt-3 text-xl font-semibold text-white">{sprintSuggestion}</p>
                </div>
                <div className="rounded-3xl bg-slate-900/80 p-5">
                  <p className="text-sm text-slate-400">Story Health</p>
                  <p className="mt-3 text-xl font-semibold text-white">{healthLabel}</p>
                </div>
              </div>
            </section>

            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
              <button type="button" onClick={() => setStep(1)} className="rounded-full border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-white transition hover:border-slate-600">
                Estimate Another Story
              </button>
              <button type="button" onClick={() => setStep(3)} className="rounded-full border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-white transition hover:border-slate-600">
                Back
              </button>
              <button type="button" className="rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
                Copy Result
              </button>
              <button type="button" className="rounded-full bg-slate-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-600">
                Export JSON
              </button>
            </div>
          </div>
        )
      }
      default:
        return null
    }
  }

  if (step === 4) {
    return renderStepContent()
  }

  return (
    <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_320px]">
      <div className="space-y-6">
        <PageHeader
          title="Estimate with clarity"
          description="A calm, structured experience for capturing the context behind a story before any estimation discussion begins."
        />

        <ProgressStepper activeStep={step} />

        {renderStepContent()}

        <ActionFooter
          showBack={step > 1}
          showNext={step < 3}
          showSubmit={step === 3}
          onBack={() => setStep((current) => Math.max(1, current - 1))}
          onNext={() => setStep((current) => Math.min(4, current + 1))}
          onSubmit={() => setStep(4)}
          nextLabel="Next"
          submitLabel="Estimate Story"
        />
      </div>

      <aside className="space-y-4">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
          <h3 className="text-lg font-semibold text-white">Tips for better estimation</h3>
          <div className="mt-4 space-y-3 text-sm leading-6 text-slate-400">
            <p>Describe the scope in plain language so the team can align on outcomes instead of implementation details.</p>
            <p>Highlight uncertainty early, especially around integrations, unknowns, and delivery dependencies.</p>
            <p>Use the same criteria for each story to reduce bias and keep reviews consistent.</p>
          </div>
        </div>
      </aside>
    </div>
  )
}
