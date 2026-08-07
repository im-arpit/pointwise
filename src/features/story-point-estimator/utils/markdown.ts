import type { EstimationFactors, EstimationResult } from '../engine/types'

export function buildMarkdownResult(
  storyTitle: string,
  storyDescription: string,
  storyType: string,
  _factors: EstimationFactors,
  result: EstimationResult,
) {
  const lines = [
    '# Story Point Estimate',
    '',
    'Story:',
    storyTitle || 'No title provided',
    '',
    'Description:',
    storyDescription || 'No description provided',
    '',
    'Story Type:',
    storyType,
    '',
    'Estimated Story Points:',
    `${result.storyPoints}`,
    '',
    'Confidence:',
    `${result.confidence}%`,
    '',
    'Reasons',
    '',
    ...result.reasons.map((reason) => `- ${reason}`),
    '',
    'Recommendations',
    '',
    ...result.recommendations.map((recommendation) => `- ${recommendation}`),
  ]

  return lines.join('\n')
}
