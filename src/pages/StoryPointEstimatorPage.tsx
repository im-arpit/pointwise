import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react'
import { ActionFooter } from '../features/story-point-estimator/components/ActionFooter'
import { EmptyState } from '../features/story-point-estimator/components/EmptyState'
import { InfoCard } from '../features/story-point-estimator/components/InfoCard'
import { LoadingStep } from '../features/story-point-estimator/components/LoadingStep'
import { PageHeader } from '../features/story-point-estimator/components/PageHeader'
import { ProgressStepper } from '../features/story-point-estimator/components/ProgressStepper'
import { SectionTitle } from '../features/story-point-estimator/components/SectionTitle'
import { SegmentSelector } from '../features/story-point-estimator/components/SegmentSelector'
import { StepCard } from '../features/story-point-estimator/components/StepCard'
import { useLocalStorage } from '../features/story-point-estimator/hooks/useLocalStorage'
import { ESTIMATE_MESSAGES, ESTIMATOR_STORAGE_KEY } from '../features/story-point-estimator/constants'
import { estimateStory } from '../features/story-point-estimator/engine/rules'
import type { EstimationFactors } from '../features/story-point-estimator/engine/types'

const ResultView = lazy(() => import('../features/story-point-estimator/components/ResultView'))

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

type EstimatorState = {
  step: number
  storyTitle: string
  storyDescription: string
  storyType: string
  backend: string
  frontend: string
  database: string
  api: string
  integrations: string
  testing: string
  unknowns: string
  dependencies: string
  familiarity: string
  risk: string
  hasStarted: boolean
}

const defaultEstimatorState: EstimatorState = {
  step: 1,
  storyTitle: '',
  storyDescription: '',
  storyType: 'Feature',
  backend: 'None',
  frontend: 'None',
  database: 'None',
  api: 'None',
  integrations: 'None',
  testing: 'Minimal',
  unknowns: 'None',
  dependencies: 'None',
  familiarity: 'High',
  risk: 'Low',
  hasStarted: false,
}

export default function StoryPointEstimatorPage() {
  const [state, setState] = useLocalStorage<EstimatorState>(ESTIMATOR_STORAGE_KEY, defaultEstimatorState)
  const [estimating, setEstimating] = useState(false)
  const [estimateMessageIndex, setEstimateMessageIndex] = useState(0)
  const [touched, setTouched] = useState({ storyTitle: false, storyDescription: false })

  const setEstimatorState = useCallback(
    (next: Partial<EstimatorState>) => {
      setState((current) => ({ ...current, ...next }))
    },
    [setState],
  )

  const updateField = useCallback(
    <K extends keyof EstimatorState>(field: K, value: EstimatorState[K]) => {
      setEstimatorState({ [field]: value, hasStarted: true })
    },
    [setEstimatorState],
  )

  const updateStep = useCallback(
    (value: number) => {
      setEstimatorState({ step: value, hasStarted: true })
    },
    [setEstimatorState],
  )

  const {
    step,
    storyTitle,
    storyDescription,
    storyType,
    backend,
    frontend,
    database,
    api,
    integrations,
    testing,
    unknowns,
    dependencies,
    familiarity,
    risk,
    hasStarted,
  } = state

  const handleNext = useCallback(() => {
    updateStep(Math.min(4, step + 1))
  }, [step, updateStep])

  const handleBack = useCallback(() => {
    updateStep(Math.max(1, step - 1))
  }, [step, updateStep])

  const handleStart = useCallback(() => {
    setEstimatorState({ hasStarted: true })
  }, [setEstimatorState])

  const handleRestart = useCallback(() => {
    setState(defaultEstimatorState)
    setEstimating(false)
    setEstimateMessageIndex(0)
    setTouched({ storyTitle: false, storyDescription: false })
  }, [setState])

  const handleEstimate = useCallback(() => {
    setEstimating(true)
    setEstimateMessageIndex(0)
    setEstimatorState({ hasStarted: true })
  }, [setEstimatorState])

  useEffect(() => {
    if (!estimating) {
      return undefined
    }

    const interval = window.setInterval(() => {
      setEstimateMessageIndex((current) => (current + 1) % ESTIMATE_MESSAGES.length)
    }, 1000)

    const timeout = window.setTimeout(() => {
      setEstimating(false)
      setEstimatorState({ step: 4, hasStarted: true })
    }, 1700)

    return () => {
      window.clearInterval(interval)
      window.clearTimeout(timeout)
    }
  }, [estimating, setEstimatorState])

  const isTitleInvalid = touched.storyTitle && storyTitle.trim().length === 0
  const isDescriptionInvalid = touched.storyDescription && storyDescription.trim().length === 0
  const isStepOneValid = storyTitle.trim().length > 0 && storyDescription.trim().length > 0
  const isEmptyState = !hasStarted && step === 1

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
                <label htmlFor="story-title" className="text-sm font-medium text-slate-300">Story title</label>
                <input
                  id="story-title"
                  value={storyTitle}
                  onChange={(event) => {
                    updateField('storyTitle', event.target.value)
                    setTouched((current) => ({ ...current, storyTitle: true }))
                  }}
                  placeholder="Implement Google OAuth login with email verification"
                  aria-invalid={isTitleInvalid}
                  aria-describedby="story-title-error"
                  className={`w-full rounded-2xl border px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400 ${
                    isTitleInvalid ? 'border-rose-500 bg-rose-500/5' : 'border-slate-700 bg-slate-950/70'
                  }`}
                />
                {isTitleInvalid ? (
                  <p id="story-title-error" className="mt-2 text-sm text-rose-400">
                    Story title is required.
                  </p>
                ) : null}
              </div>

              <div className="space-y-2">
                <label htmlFor="story-description" className="text-sm font-medium text-slate-300">Description</label>
                <textarea
                  id="story-description"
                  value={storyDescription}
                  onChange={(event) => {
                    updateField('storyDescription', event.target.value)
                    setTouched((current) => ({ ...current, storyDescription: true }))
                  }}
                  placeholder="Describe the work, the expected outcome, and any constraints."
                  rows={6}
                  aria-invalid={isDescriptionInvalid}
                  aria-describedby="story-description-error"
                  className={`w-full rounded-2xl border px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400 ${
                    isDescriptionInvalid ? 'border-rose-500 bg-rose-500/5' : 'border-slate-700 bg-slate-950/70'
                  }`}
                />
                {isDescriptionInvalid ? (
                  <p id="story-description-error" className="mt-2 text-sm text-rose-400">
                    Description is required.
                  </p>
                ) : null}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Story Type</label>
                <select
                  value={storyType}
                  onChange={(event) => updateField('storyType', event.target.value)}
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
                    <SegmentSelector label="Scope" options={backendOptions} value={backend} onChange={(value) => updateField('backend', value)} />
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                  <SectionTitle title="Frontend Work" description="How much UI and interaction work is expected?" />
                  <div className="mt-4">
                    <SegmentSelector label="Scope" options={frontendOptions} value={frontend} onChange={(value) => updateField('frontend', value)} />
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                  <SectionTitle title="Database Changes" description="Will the story require data schema or migration work?" />
                  <div className="mt-4">
                    <SegmentSelector label="Scope" options={databaseOptions} value={database} onChange={(value) => updateField('database', value)} />
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                  <SectionTitle title="API Changes" description="Will the story touch existing APIs or introduce new ones?" />
                  <div className="mt-4">
                    <SegmentSelector label="Scope" options={apiOptions} value={api} onChange={(value) => updateField('api', value)} />
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                  <SectionTitle title="Third Party Integrations" description="How many external services or integrations are involved?" />
                  <div className="mt-4">
                    <SegmentSelector label="Scope" options={integrationOptions} value={integrations} onChange={(value) => updateField('integrations', value)} />
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                  <SectionTitle title="Testing Effort" description="How much validation and regression coverage is expected?" />
                  <div className="mt-4">
                    <SegmentSelector label="Scope" options={testingOptions} value={testing} onChange={(value) => updateField('testing', value)} />
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                  <SectionTitle title="Unknowns" description="How much ambiguity surrounds the implementation?" />
                  <div className="mt-4">
                    <SegmentSelector label="Scope" options={unknownOptions} value={unknowns} onChange={(value) => updateField('unknowns', value)} />
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                  <SectionTitle title="Dependencies" description="Will other teams or systems influence the work?" />
                  <div className="mt-4">
                    <SegmentSelector label="Scope" options={dependencyOptions} value={dependencies} onChange={(value) => updateField('dependencies', value)} />
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                  <SectionTitle title="Team Familiarity" description="How comfortable is the team with the implementation area?" />
                  <div className="mt-4">
                    <SegmentSelector label="Scope" options={familiarityOptions} value={familiarity} onChange={(value) => updateField('familiarity', value)} />
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                  <SectionTitle title="Risk" description="What level of uncertainty or delivery risk should be considered?" />
                  <div className="mt-4">
                    <SegmentSelector label="Scope" options={riskOptions} value={risk} onChange={(value) => updateField('risk', value)} />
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
        return (
          <Suspense fallback={<div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-10 text-center text-slate-400">Loading result...</div>}>
            <ResultView
              storyTitle={storyTitle}
              storyDescription={storyDescription}
              storyType={storyType}
              factors={currentFactors}
              estimationResult={estimationResult}
              onRestart={handleRestart}
              onBack={handleBack}
            />
          </Suspense>
        )
      }
      default:
        return null
    }
  }

  if (estimating) {
    return (
      <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-6">
          <PageHeader
            title="Estimate with clarity"
            description="A calm, structured experience for capturing the context behind a story before any estimation discussion begins."
          />

          <LoadingStep message={ESTIMATE_MESSAGES[estimateMessageIndex]} />
        </div>
      </div>
    )
  }

  if (isEmptyState) {
    return (
      <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-6">
          <PageHeader
            title="Estimate with clarity"
            description="A calm, structured experience for capturing the context behind a story before any estimation discussion begins."
          />
          <EmptyState onStart={handleStart} />
        </div>
      </div>
    )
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
          onBack={handleBack}
          onNext={handleNext}
          onSubmit={handleEstimate}
          disableNext={step === 1 && !isStepOneValid}
          disabled={step === 3 && !isStepOneValid}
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
