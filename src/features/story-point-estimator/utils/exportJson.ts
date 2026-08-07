import type { EstimationFactors, EstimationResult } from '../engine/types'
import { APP_VERSION, STORAGE_VERSION } from '../constants'

export function buildExportPayload(
  storyTitle: string,
  storyDescription: string,
  storyType: string,
  factors: EstimationFactors,
  result: EstimationResult,
) {
  return {
    version: APP_VERSION,
    exportedAt: new Date().toISOString(),
    storageVersion: STORAGE_VERSION,
    story: {
      title: storyTitle,
      description: storyDescription,
      type: storyType,
    },
    factors,
    result,
  }
}

export function buildPrettyJson(payload: unknown) {
  return JSON.stringify(payload, null, 2)
}
