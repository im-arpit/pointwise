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

export const FACTOR_METADATA = {
  backendWork: {
    title: 'Backend work',
    explanation: 'Server-side effort shapes how much backend architecture, data handling, and service integration the story requires.',
    why: 'More backend effort increases the need for API changes, database touches, and operational validation.',
  },
  frontendWork: {
    title: 'Frontend work',
    explanation: 'User interface and interaction complexity affects design, validation, and cross-browser behavior.',
    why: 'Higher frontend scope requires more UI coordination, user feedback loops, and testing effort.',
  },
  databaseChanges: {
    title: 'Database changes',
    explanation: 'Schema or migration work demands careful data modeling, versioning, and deployment coordination.',
    why: 'Database work increases risk because it often affects existing records and requires rollback planning.',
  },
  apiChanges: {
    title: 'API changes',
    explanation: 'API work defines how services communicate and whether new contracts are introduced.',
    why: 'New or breaking APIs create dependency and coordination cost across clients and backend teams.',
  },
  thirdPartyIntegrations: {
    title: 'Third-party integrations',
    explanation: 'External services add integration complexity, authentication, and dependency on external behavior.',
    why: 'More integrations increase unknowns and coordination because the team depends on outside systems.',
  },
  testingEffort: {
    title: 'Testing effort',
    explanation: 'The level of validation required defines how much regression coverage and edge case handling are needed.',
    why: 'Higher testing effort extends delivery time through additional QA, automation, and review cycles.',
  },
  unknowns: {
    title: 'Unknowns',
    explanation: 'Ambiguity in requirements or implementation increases the chance of rework and planning changes.',
    why: 'Unknowns reduce confidence and often lead to more discovery work before reliable delivery.',
  },
  dependencies: {
    title: 'Dependencies',
    explanation: 'Coordination with other teams or systems can delay delivery and add scheduling overhead.',
    why: 'More dependencies increase waiting time and reduce the ability to complete the story independently.',
  },
  familiarity: {
    title: 'Team familiarity',
    explanation: 'How well the team understands the domain and technology affects how quickly they can deliver.',
    why: 'Lower familiarity increases the chance of unknown implementation details and longer feedback loops.',
  },
  risk: {
    title: 'Risk',
    explanation: 'Delivery risk reflects potential blockers, uncertainty, or impact if the story is incorrect.',
    why: 'Higher risk means more discovery, validation, and mitigation work before the story can be completed safely.',
  },
} as const
