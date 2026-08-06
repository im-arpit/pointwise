import { CONFIDENCE_CONFIG, FACTOR_CONFIG, STORY_POINT_BUCKETS } from './constants'
import type { EstimationFactors, EstimationResult } from './types'

function getFactorScore(factors: EstimationFactors, factorName: keyof typeof FACTOR_CONFIG): number {
  const factorConfig = FACTOR_CONFIG[factorName]
  const factorValue = factors[factorName] as string

  return factorConfig[factorValue as keyof typeof factorConfig] ?? 0
}

/**
 * Sum the weighted factor scores into a total estimate score.
 */
export function calculateTotalScore(factors: EstimationFactors): number {
  return (Object.keys(FACTOR_CONFIG) as Array<keyof typeof FACTOR_CONFIG>).reduce<number>(
    (total, factorName) => total + getFactorScore(factors, factorName),
    0,
  )
}

/**
 * Convert a total score into a Fibonacci-style story point value.
 */
export function scoreToStoryPoints(totalScore: number): number {
  const bucket = STORY_POINT_BUCKETS.find((entry) => totalScore <= entry.max)
  return bucket?.points ?? 21
}

/**
 * Calculate a confidence estimate based on uncertainty and team context.
 */
export function calculateConfidence(factors: EstimationFactors): number {
  const unknownDeduction = CONFIDENCE_CONFIG.unknowns[factors.unknowns as keyof typeof CONFIDENCE_CONFIG.unknowns] ?? 0
  const familiarityDeduction =
    CONFIDENCE_CONFIG.familiarity[factors.familiarity as keyof typeof CONFIDENCE_CONFIG.familiarity] ?? 0
  const riskDeduction = CONFIDENCE_CONFIG.risk[factors.risk as keyof typeof CONFIDENCE_CONFIG.risk] ?? 0
  const dependencyDeduction =
    CONFIDENCE_CONFIG.dependencies[factors.dependencies as keyof typeof CONFIDENCE_CONFIG.dependencies] ?? 0

  const confidence = 100 - (unknownDeduction + familiarityDeduction + riskDeduction + dependencyDeduction)

  return Math.min(100, Math.max(40, confidence))
}

/**
 * Collect human-readable reasons based on notable factors.
 */
export function buildReasons(factors: EstimationFactors): string[] {
  const reasons: string[] = []

  if (factors.backendWork === 'Major') {
    reasons.push('Backend work is major.')
  }

  if (factors.databaseChanges === 'Migration') {
    reasons.push('Database migration increases implementation complexity.')
  }

  if (factors.thirdPartyIntegrations === 'Multiple') {
    reasons.push('Multiple external integrations introduce uncertainty.')
  }

  if (factors.testingEffort === 'Extensive') {
    reasons.push('High testing effort increases delivery complexity.')
  }

  if (factors.unknowns === 'Many') {
    reasons.push('A large number of unknowns reduces confidence in the estimate.')
  }

  if (factors.risk === 'High') {
    reasons.push('High delivery risk should be monitored closely during planning.')
  }

  if (factors.dependencies === 'Multiple Teams') {
    reasons.push('Cross-team dependencies may slow progress and add coordination overhead.')
  }

  if (reasons.length === 0) {
    reasons.push('The story appears relatively straightforward based on the selected factors.')
  }

  return reasons
}

/**
 * Produce planning-focused recommendations based on the selected factors.
 */
export function buildRecommendations(factors: EstimationFactors): string[] {
  const recommendations: string[] = []

  if (factors.unknowns === 'Many' || factors.unknowns === 'Some') {
    recommendations.push('Reduce unknowns before sprint planning.')
  }

  if (factors.thirdPartyIntegrations === 'Multiple' || factors.thirdPartyIntegrations === 'One') {
    recommendations.push('Prototype the third-party integration first.')
  }

  if (factors.apiChanges === 'New' || factors.apiChanges === 'Breaking') {
    recommendations.push('Review API design separately with the team.')
  }

  if (factors.dependencies === 'Multiple Teams' || factors.dependencies === 'One Team') {
    recommendations.push('Clarify ownership and dependencies early in the sprint.')
  }

  if (factors.backendWork === 'Major' || factors.frontendWork === 'Major') {
    recommendations.push('Split the story into smaller tasks for delivery.')
  }

  if (recommendations.length === 0) {
    recommendations.push('Keep the story scoped as-is and review it during planning discussions.')
  }

  return recommendations
}

/**
 * Generate a structured estimation result for the selected factors.
 */
export function estimateStory(factors: EstimationFactors): EstimationResult {
  const totalScore = calculateTotalScore(factors)

  return {
    storyPoints: scoreToStoryPoints(totalScore),
    confidence: calculateConfidence(factors),
    totalScore,
    reasons: buildReasons(factors),
    recommendations: buildRecommendations(factors),
  }
}
