export const FACTOR_CONFIG = {
  backendWork: {
    None: 0,
    Minor: 1,
    Moderate: 2,
    Major: 3,
  },
  frontendWork: {
    None: 0,
    Minor: 1,
    Moderate: 2,
    Major: 3,
  },
  databaseChanges: {
    None: 0,
    Schema: 2,
    Migration: 3,
  },
  apiChanges: {
    None: 0,
    Existing: 1,
    New: 2,
    Breaking: 3,
  },
  thirdPartyIntegrations: {
    None: 0,
    One: 2,
    Multiple: 3,
  },
  testingEffort: {
    Minimal: 1,
    Moderate: 2,
    Extensive: 3,
  },
  unknowns: {
    None: 0,
    Some: 2,
    Many: 4,
  },
  dependencies: {
    None: 0,
    'One Team': 1,
    'Multiple Teams': 3,
  },
  familiarity: {
    High: 0,
    Medium: 1,
    Low: 3,
  },
  risk: {
    Low: 0,
    Medium: 2,
    High: 4,
  },
} as const

export const CONFIDENCE_CONFIG = {
  unknowns: {
    None: 0,
    Some: 5,
    Many: 12,
  },
  familiarity: {
    High: 0,
    Medium: 4,
    Low: 10,
  },
  risk: {
    Low: 0,
    Medium: 6,
    High: 12,
  },
  dependencies: {
    None: 0,
    'One Team': 4,
    'Multiple Teams': 8,
  },
} as const

export const STORY_POINT_BUCKETS = [
  { max: 4, points: 1 },
  { max: 7, points: 2 },
  { max: 11, points: 3 },
  { max: 15, points: 5 },
  { max: 20, points: 8 },
  { max: 25, points: 13 },
  { max: Number.POSITIVE_INFINITY, points: 21 },
] as const
