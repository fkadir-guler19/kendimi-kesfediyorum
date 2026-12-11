export type SectionId = 'ilgi' | 'beceri' | 'deger';

export type ActorRole = 'child' | 'parent';

export type AnswerValue = 1 | 2 | 3 | 4 | 5 | 'skipped';

export type AnswerMap = Record<string, AnswerValue>;

export type ScoreBand = 'yuksek' | 'orta' | 'yuksek_degil' | 'yetersiz_veri';

export interface DimensionMeta {
  id: string;
  section: SectionId;
  name: string;
  shortName: string;
  description: string;
  positiveExplorationNote: string;
  unexploredFraming: string;
  homeActivities: string[];
  colorHex: string;
}

export interface InventoryItem {
  id: string;
  section: SectionId;
  dimensionId: string;
  emoji: string;
  childText: string;
  parentText: string;
}

export interface SectionMeta {
  id: SectionId;
  sessionNumber: 1 | 2 | 3;
  title: string;
  childIntroTitle: string;
  childIntroText: string;
  parentIntroTitle: string;
  parentIntroText: string;
  accentColor: 'violet' | 'orange' | 'emerald';
}

export interface DimensionScore {
  dimension: DimensionMeta;
  totalItems: number;
  answeredCount: number;
  validCount: number;
  skippedCount: number;
  average: number | null;
  score: number | null; // 0 - 100
  band: ScoreBand;
  bandLabel: string;
}

export type ComparisonStatus =
  | 'uyumlu'
  | 'cocuk_daha_yuksek'
  | 'veli_daha_yuksek'
  | 'eksik_veri';

export interface DimensionComparison {
  dimension: DimensionMeta;
  child: DimensionScore;
  parent: DimensionScore;
  difference: number | null; // child - parent
  absDifference: number | null;
  status: ComparisonStatus;
  statusLabel: string;
  insightText: string;
  actionTip: string;
}

export interface ProfileSummary {
  profileTitle: string;
  profileSubtitle: string;
  topInterests: DimensionScore[];
  topSkills: DimensionScore[];
  topValues: DimensionScore[];
  growthCandidates: DimensionScore[];
  storyTitle: string;
  storyParagraphs: string[];
}

export interface AssessmentRecord {
  id: string;
  pin: string; // 4 haneli rakam (0000-9999)
  pinAcknowledged?: boolean;
  pinMigratedNotice?: boolean;
  createdAt: string;
  updatedAt: string;
  childAnswers: AnswerMap;
  parentAnswers: AnswerMap;
  childCurrentIndex: Record<SectionId, number>;
  parentCurrentDimIndex: Record<SectionId, number>;
  parentApproved: boolean;
  isDemo?: boolean;
}
