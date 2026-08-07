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

export interface FactorContribution {
  key: keyof EstimationFactors
  title: string
  explanation: string
  impactScore: number
  why: string
}

export interface SplitSuggestion {
  totalSize: number
  message: string
  why: string
  childStorySizes: number[]
}

export interface EstimationResult {
  storyPoints: number
  confidence: number
  totalScore: number
  reasons: string[]
  recommendations: string[]
  factorContributions: FactorContribution[]
  splitSuggestion?: SplitSuggestion | null
}
