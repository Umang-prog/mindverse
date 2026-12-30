export type Language = 'en' | 'hi';

export interface LocalizedText {
  en: string;
  hi: string;
}

export type EpistemicStatus = 'established' | 'hypothesis' | 'debated' | 'expanding';

export type PillarId =
  | 'neural-substrate'
  | 'cognitive-architecture'
  | 'consciousness-inner'
  | 'behaviour-evolution';

export type LabId =
  | 'brain-explorer'
  | 'neuron-explorer'
  | 'memory-lab'
  | 'consciousness-explorer'
  | 'psychology-lab';

export type DiagramId =
  | 'cortical-layers'
  | 'action-potential'
  | 'working-memory'
  | 'sleep-architecture'
  | 'predictive-coding'
  | 'ltp-synapse';

export interface BookReference {
  title: string;
  authors: string;
  year: number;
  publisher?: string;
  note: LocalizedText;
}

export interface PaperReference {
  title: string;
  authors: string;
  journal: string;
  year: number;
  identifier?: string;
  summary: LocalizedText;
}

export interface CaseStudy {
  id: string;
  title: LocalizedText;
  subjectCode: string;
  yearOrPeriod: string;
  anatomicalFocus: LocalizedText;
  clinicalObservation: LocalizedText;
  scientificSignificance: LocalizedText;
}

export interface HistoricalDiscovery {
  year: string;
  investigator: string;
  title: LocalizedText;
  significance: LocalizedText;
}

export interface ScientificTheory {
  name: LocalizedText;
  proponents: string;
  year: string;
  status: EpistemicStatus;
  summary: LocalizedText;
  evidenceAndCritique: LocalizedText;
}

export interface ExperimentSummary {
  title: LocalizedText;
  paradigm: LocalizedText;
  finding: LocalizedText;
  linkedLab?: LabId;
}

export interface TopicAppendix {
  title: LocalizedText;
  level: LocalizedText;
  content: LocalizedText;
}

export interface TopicNode {
  id: string;
  levelLabel: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  status: EpistemicStatus;
  readingMinutes: number;
  sections: {
    heading: LocalizedText;
    body: LocalizedText;
  }[];
  keyTerms?: {
    term: string;
    hiTerm?: string;
    definition: LocalizedText;
  }[];
  diagram?: DiagramId;
  linkedLab?: LabId;
  appendices?: TopicAppendix[];
  citations?: PaperReference[];
  relatedTopicRefs?: { domainId: string; topicId: string; label: LocalizedText }[];
  children?: TopicNode[];
  isPlaceholderBranch?: boolean;
}

export interface Domain {
  id: string;
  number: string;
  pillar: PillarId;
  title: LocalizedText;
  subtitle: LocalizedText;
  overview: LocalizedText;
  epistemicNote: LocalizedText;
  featuredLab?: LabId;
  brainRegionFocus?: string;
  books: BookReference[];
  papers: PaperReference[];
  caseStudies: CaseStudy[];
  discoveries: HistoricalDiscovery[];
  theories: ScientificTheory[];
  experiments: ExperimentSummary[];
  topics: TopicNode[];
}

export interface PillarMeta {
  id: PillarId;
  numeral: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface LabMeta {
  id: LabId;
  number: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  scope: LocalizedText;
  epistemicNotice: LocalizedText;
}

export interface BookmarkItem {
  kind: 'domain' | 'topic' | 'lab';
  domainId?: string;
  topicId?: string;
  labId?: LabId;
  title: LocalizedText;
  subtitle: LocalizedText;
  savedAt: number;
}

export interface RecentItem {
  kind: 'domain' | 'topic' | 'lab';
  domainId?: string;
  topicId?: string;
  labId?: LabId;
  title: LocalizedText;
  subtitle: LocalizedText;
  visitedAt: number;
}

export type TextScale = 'sm' | 'md' | 'lg' | 'xl';
export type QualityTier = 'auto' | 'high' | 'balanced' | 'low';

export type AppRoute =
  | { view: 'home' }
  | { view: 'domain'; domainId: string }
  | { view: 'topic'; domainId: string; topicId: string }
  | { view: 'lab'; labId: LabId };
