export type AppView =
  | 'home'
  | 'mission-1'
  | 'mission-2'
  | 'mission-3'
  | 'mission-4'
  | 'mission-5'
  | 'mission-6'
  | 'mission-7'
  | 'celebration';

export type SentenceRole = 'topic' | 'detail' | 'closing';

export type SupportMode = 'guided' | 'standard' | 'challenge';

export interface AnimalOption {
  id: string;
  name: string;
  arabicName: string;
  habitatHint: string;
  shortDesc: string;
  imagePath?: string;
  accentBg: string;
}

export interface ModelSentence {
  id: number;
  text: string;
  role: SentenceRole;
  detailCategory?: string;
  correctFeedback: string;
  wrongHints: Record<SentenceRole, string>;
  arabicHint: string;
}

export interface GoodParagraphQuality {
  id: string;
  title: string;
  arabicTitle: string;
  evidence: string;
  highlightSentenceIds: number[];
}

export interface DetectiveQuestion {
  id: string;
  animal: string;
  sentence: string;
  correctRole: SentenceRole;
  explanation: string;
  hint1: string;
  hint2: string;
  arabicHint: string;
}

export interface OrderSentenceItem {
  id: string;
  text: string;
  role: SentenceRole;
  orderReason: string;
}

export interface ParagraphOrderChallenge {
  id: string;
  title: string;
  animalId: string;
  animalName: string;
  arabicTitle: string;
  difficulty: 'core' | 'challenge';
  sentences: OrderSentenceItem[];
  initialShuffleIds: string[];
  whyItWorks: string;
  arabicWhyItWorks: string;
}

export interface VocabItem {
  word: string;
  arabic: string;
  category: 'appearance' | 'behaviour' | 'habitat' | 'food' | 'linking';
  example?: string;
}

export interface PlanData {
  animal: string;
  topicSentence: string;
  appearance: string;
  habitat: string;
  food: string;
  behaviour: string;
  specialFact: string;
  feeling: string;
  selectedVocab: string[];
}

export interface ChecklistItem {
  id: string;
  group: 'content' | 'organization' | 'language';
  label: string;
  arabicLabel: string;
}

export interface Mission2State {
  tagged: Record<number, SentenceRole>;
  discoveredQualities: string[];
  comparisonChoice: 'a' | 'b' | null;
  exploredHotspots: string[];
  exploredOceanItems: string[];
  oceanQuizSolved: Record<string, boolean>;
  mysteryUnlocked: string[];
}

export interface DolphinHotspot {
  id: string;
  label: string;
  arabicLabel: string;
  vocabWord: string;
  exampleSentence: string;
  description: string;
  arabicDesc: string;
  position: [number, number, number];
  cameraOffset: [number, number, number];
}

export interface OceanDiscoveryItem {
  id: 'ocean' | 'fish' | 'dolphin' | 'coral';
  title: string;
  arabicTitle: string;
  category: string;
  description: string;
  arabicDesc: string;
  exampleSentence: string;
  keywords: string[];
}

export interface OceanQuizQuestion {
  id: string;
  question: string;
  arabicQuestion: string;
  options: Array<{ id: string; text: string; isCorrect: boolean }>;
  explanation: string;
  arabicExplanation: string;
}

export interface MysteryChallenge {
  id: string;
  title: string;
  prompt: string;
  arabicPrompt: string;
  options: Array<{ id: string; text: string; isCorrect: boolean }>;
  hint: string;
  rewardType: 'Descriptive Word' | 'Sentence Starter' | 'Animal Fact';
  rewardTitle: string;
  rewardDetail: string;
  rewardArabic: string;
  vocabToSave?: string;
}

export interface CoachSuggestion {
  id: string;
  category: 'topic' | 'details' | 'vocabulary' | 'closing' | 'offtopic' | 'praise';
  title: string;
  message: string;
  arabicMessage: string;
  starterHint?: string;
  suggestedWords?: string[];
}

export interface Mission3Answer {
  selected?: SentenceRole;
  attempts: number;
  solved: boolean;
}

export interface Mission4State {
  orders: Record<string, string[]>;
  solved: Record<string, boolean>;
}

export interface RubricCriterionResult {
  key: 'content' | 'organization' | 'vocabulary' | 'accuracy';
  title: string;
  arabicTitle: string;
  score: 1 | 2 | 3 | 4;
  levelLabel: 'Excellent' | 'Good' | 'Developing' | 'Needs Support';
  observation: string;
  suggestion?: string;
}

export interface RubricEvaluation {
  criteria: RubricCriterionResult[];
  overallScore: number;
  strengthSummary: string;
  improvements: string[];
  actionableTip: string;
  wordCount: number;
  sentenceCount: number;
  descriptiveWordsFound: string[];
  linkingWordsFound: string[];
  challengeAchieved: boolean;
}

export interface LabState {
  currentView: AppView;
  arabicSupport: boolean;
  supportMode: SupportMode;
  soundMuted: boolean;
  completedMissions: Record<number, boolean>;
  selectedAnimalId: string;
  customAnimalName: string;
  mission2: Mission2State;
  mission3: Record<string, Mission3Answer>;
  mission4: Mission4State;
  plan: PlanData;
  draft: string;
  firstDraftSnapshot: string;
  revisionCount: number;
  checklist: Record<string, boolean>;
  studentName: string;
  completedAt: string | null;
  lastSavedAt: string | null;
}

export interface MissionMeta {
  number: number;
  view: AppView;
  title: string;
  arabicTitle: string;
  stage: string;
  shortDesc: string;
  estimatedMinutes: string;
  badgeName: string;
}
