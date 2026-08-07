import { useMemo, useState } from 'react'
import { buildMarkdownResult } from '../utils/markdown'
import { buildExportPayload, buildPrettyJson } from '../utils/exportJson'
import type { EstimationFactors, EstimationResult } from '../engine/types'

interface ResultViewProps {
  storyTitle: string
  storyDescription: string
  storyType: string
  factors: EstimationFactors
  estimationResult: EstimationResult
  onRestart: () => void
  onBack: () => void
}

export default function ResultView({
  storyTitle,
  storyDescription,
  storyType,
  factors,
  estimationResult,
  onRestart,
  onBack,
}: ResultViewProps) {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied'>('idle')

  const exportPayload = useMemo(
    () => buildExportPayload(storyTitle, storyDescription, storyType, factors, estimationResult),
    [storyTitle, storyDescription, storyType, factors, estimationResult],
  )

  const detailCards = useMemo(
    () => [
      {
        title: 'Complexity',
        value: estimationResult.totalScore >= 16 ? 'High Complexity' : estimationResult.totalScore >= 8 ? 'Medium Complexity' : 'Low Complexity',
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
    ],
    [estimationResult],
  )

  const topContributions = useMemo(() => estimationResult.factorContributions, [estimationResult.factorContributions])

  const splitSuggestion = useMemo(() => estimationResult.splitSuggestion, [estimationResult.splitSuggestion])

  const estimatedDelivery = useMemo(
    () => (estimationResult.storyPoints <= 3 ? '1–2 days' : estimationResult.storyPoints <= 5 ? '3–5 days' : '1–2 weeks'),
    [estimationResult.storyPoints],
  )

  const sprintSuggestion = useMemo(
    () => (estimationResult.storyPoints <= 5 ? 'Current sprint' : 'Next sprint'),
    [estimationResult.storyPoints],
  )

  const healthLabel = useMemo(
    () => (estimationResult.totalScore >= 16 ? 'High risk' : estimationResult.totalScore >= 8 ? 'Needs split' : 'Healthy'),
    [estimationResult.totalScore],
  )

  const handleCopy = async () => {
    const markdown = buildMarkdownResult(storyTitle, storyDescription, storyType, factors, estimationResult)
    await navigator.clipboard.writeText(markdown)
    setCopyStatus('copied')
    window.setTimeout(() => setCopyStatus('idle'), 1600)
  }

  const handleExport = () => {
    const jsonText = buildPrettyJson(exportPayload)
    const blob = new Blob([jsonText], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `pointwise-estimate-${new Date().toISOString().slice(0, 10)}.json`
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="grid gap-8 w-full max-w-[1200px] px-6 py-8 mx-auto transition-opacity duration-200 ease-out opacity-100">
      <header className="space-y-3">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">Story point estimation result</p>
        <h1 className="text-4xl font-semibold text-white sm:text-5xl">Estimate summary for your story</h1>
        <p className="max-w-3xl text-base leading-7 text-slate-400">
          Review the recommended points, confidence level, and the strongest factors driving this estimate.
        </p>
      </header>

      <section className="rounded-3xl border border-slate-800 bg-slate-950/90 p-10 text-center shadow-2xl transition-shadow duration-200 ease-out hover:shadow-[0_20px_60px_rgba(0,0,0,0.18)]">
        <div className="space-y-6">
          <div className="space-y-2">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">Result</p>
            <p className="text-7xl font-semibold leading-none text-white sm:text-8xl">{estimationResult.storyPoints}</p>
          </div>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8">
            <div className="rounded-3xl border border-slate-800 bg-slate-900/80 px-6 py-4">
              <p className="text-sm text-slate-400">Story Points</p>
              <p className="mt-2 text-3xl font-semibold text-white">{estimationResult.storyPoints}</p>
            </div>
            <div className="rounded-3xl border border-slate-800 bg-slate-900/80 px-6 py-4">
              <p className="text-sm text-slate-400">Complexity</p>
              <p className="mt-2 text-3xl font-semibold text-white">{detailCards[0].value}</p>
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
          <div key={card.title} className="rounded-3xl border border-slate-800 bg-slate-950/90 p-6 h-full transition-all duration-200 ease-out hover:border-cyan-500/20 hover:bg-slate-900/95">
            <p className="text-sm uppercase tracking-wide text-slate-400">{card.title}</p>
            <p className="mt-6 text-3xl font-semibold text-white">{card.value}</p>
            <p className="mt-3 text-sm leading-6 text-slate-400">{card.description}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-3">
        <div className="xl:col-span-2 rounded-3xl border border-slate-800 bg-slate-950/90 p-8 transition-all duration-200 ease-out hover:border-cyan-500/40">
          <p className="text-sm uppercase tracking-wide text-cyan-400">Top contributing factors</p>
          <div className="mt-6 space-y-5">
            {topContributions.map((factor) => (
              <div key={factor.key} className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-base font-semibold text-white">{factor.title}</p>
                  <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">
                    {factor.impactScore} pts
                  </span>
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-400">{factor.explanation}</p>
                <p className="mt-3 text-sm italic text-slate-500">Why it affects estimation: {factor.why}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-950/90 p-8 transition-all duration-200 ease-out hover:border-cyan-500/40">
          <p className="text-sm uppercase tracking-wide text-cyan-400">Recommendations</p>
          <div className="mt-6 space-y-4">
            {estimationResult.recommendations.map((recommendation) => (
              <div key={recommendation} className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 transition-colors duration-200 ease-out hover:border-cyan-500/20">
                <p className="font-semibold text-white">{recommendation}</p>
                <p className="mt-2 text-sm leading-6 text-slate-400">Use this recommendation to refine the story and improve planning confidence.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {splitSuggestion ? (
        <section className="rounded-3xl border border-rose-600/30 bg-rose-950/10 p-8">
          <p className="text-sm uppercase tracking-wide text-rose-400">Split guidance</p>
          <div className="mt-6 space-y-4">
            <p className="text-xl font-semibold text-white">{splitSuggestion.message}</p>
            <p className="text-sm leading-6 text-slate-400">{splitSuggestion.why}</p>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
              <p className="text-sm text-slate-400">Estimated total size</p>
              <p className="mt-2 text-3xl font-semibold text-white">{splitSuggestion.totalSize} points</p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
              <p className="text-sm text-slate-400">Suggested child story sizes</p>
              <p className="mt-2 text-3xl font-semibold text-white">{splitSuggestion.childStorySizes.join(' + ')}</p>
            </div>
          </div>
        </section>
      ) : null}

      <section className="rounded-3xl border border-slate-800 bg-slate-950/90 p-8 transition-all duration-200 ease-out hover:border-cyan-500/40">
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
        <button
          type="button"
          onClick={onRestart}
          className="rounded-full border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-white transition hover:border-slate-600"
        >
          Estimate Another Story
        </button>
        <button
          type="button"
          onClick={onBack}
          className="rounded-full border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-white transition hover:border-slate-600"
        >
          Back
        </button>
        <button
          type="button"
          onClick={handleCopy}
          className="rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
        >
          {copyStatus === 'copied' ? 'Copied!' : 'Copy Result'}
        </button>
        <button
          type="button"
          onClick={handleExport}
          className="rounded-full bg-slate-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-600"
        >
          Export JSON
        </button>
      </div>
    </div>
  )
}
