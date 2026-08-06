export interface EstimationFactors {
  backendWork: string
  frontendWork: string
  databaseChanges: string
  apiChanges: string
  thirdPartyIntegrations: string
  testingEffort: string
  unknowns: string
  dependencies: string
  familiarity: string
  risk: string
}

export interface EstimationResult {
  storyPoints: number
  confidence: number
  totalScore: number
  reasons: string[]
  recommendations: string[]
}
