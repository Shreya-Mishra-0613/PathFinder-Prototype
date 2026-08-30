export type LearningStyle = 'project-based' | 'visual' | 'reading' | 'interactive' | 'theory-first';
export type ResourceType = 'course' | 'project' | 'assessment' | 'practice' | 'article' | 'video';
export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced';
export type DomainRole = 'Data Analyst' | 'ML Engineer' | 'GenAI Engineer' | 'Software Developer';

export interface SkillNode {
  id: string;
  name: string;
  category: string;
  description: string;
  difficulty: DifficultyLevel;
  prerequisites: string[]; // skill IDs
  related_skills: string[]; // skill IDs
  importanceByRole?: Record<string, number>; // 0 to 1
}

export interface SkillProficiency {
  level: number; // 0.0 to 1.0
  confidence: number; // 0.0 to 1.0
  source: 'user-confirmed' | 'ai-inferred' | 'assessment-verified';
  lastUpdated: string;
}

export interface SkillGapItem {
  skillId: string;
  skillName: string;
  category: string;
  currentLevel: number;
  requiredLevel: number;
  gap: number; // clamped to [0, 1]
  importance: number; // 0 to 1
  priorityScore: number;
  isBlocker: boolean;
  blockedBy: string[]; // skill names
  prerequisitesMet: boolean;
}

export interface SkillGapAnalysisResult {
  targetRole: string;
  strongSkills: { skillId: string; skillName: string; level: number }[];
  moderateSkills: { skillId: string; skillName: string; level: number }[];
  skillGaps: SkillGapItem[];
  highPriorityGaps: SkillGapItem[];
  prerequisiteBlockers: { skillId: string; skillName: string; blocks: string[] }[];
  overallReadiness: number; // 0.0 to 1.0
}

export interface LearningResource {
  id: string;
  title: string;
  type: ResourceType;
  description: string;
  domain: DomainRole | 'Foundational';
  skills: string[]; // skill IDs
  prerequisites: string[]; // skill IDs
  difficulty: DifficultyLevel;
  estimated_minutes: number;
  learning_style: LearningStyle[];
  tags: string[];
  external_url: string;
  rating: number; // 1 to 5
  isDemoResource: boolean;
  provider?: string;
}

export interface RecommendationScoreBreakdown {
  goal_relevance: number; // 0.20 weight
  skill_gap_match: number; // 0.25 weight
  prerequisite_fit: number; // 0.15 weight
  difficulty_fit: number; // 0.10 weight
  learning_preference_match: number; // 0.10 weight
  feedback_score: number; // 0.05 weight
  semantic_similarity: number; // 0.15 weight
  total_score: number;
}

export interface RecommendedResource {
  resource: LearningResource;
  score: number;
  breakdown: RecommendationScoreBreakdown;
  reason: string;
  targetSkillGap: string;
  status?: 'pending' | 'in_progress' | 'completed' | 'skipped' | 'remedial';
}

export interface RoadmapMilestone {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  unlockedAtProgress: number;
}

export interface RoadmapPhase {
  id: string;
  phaseNumber: number;
  title: string;
  objective: string;
  skills: string[]; // skill names or IDs
  resources: RecommendedResource[];
  milestone: RoadmapMilestone;
  estimatedHours: number;
  status: 'completed' | 'in_progress' | 'upcoming' | 'locked';
  isRemedialPhase?: boolean;
}

export interface Roadmap {
  id: string;
  learnerId: string;
  goal: string;
  targetRole: string;
  estimatedDurationWeeks: number;
  totalHours: number;
  phases: RoadmapPhase[];
  createdAt: string;
  updatedAt: string;
  adaptationCount: number;
  adaptationHistory: {
    timestamp: string;
    reason: string;
    changes: string[];
  }[];
}

export interface AssessmentQuestion {
  id: string;
  subSkill: string;
  question: string;
  codeSnippet?: string;
  options: {
    id: string;
    text: string;
  }[];
  correctOptionId: string;
  explanation: string;
  difficulty: DifficultyLevel;
}

export interface AssessmentDefinition {
  id: string;
  title: string;
  domain: DomainRole;
  targetSkills: string[];
  description: string;
  estimatedMinutes: number;
  questions: AssessmentQuestion[];
}

export interface AssessmentSubSkillScore {
  subSkill: string;
  skillId: string;
  correct: number;
  total: number;
  percentage: number;
  status: 'mastered' | 'proficient' | 'weak';
}

export interface AssessmentSubmissionResult {
  assessmentId: string;
  assessmentTitle: string;
  overallScore: number; // 0 to 100
  passed: boolean;
  subSkillScores: AssessmentSubSkillScore[];
  weakAreas: string[];
  skillDeltas: {
    skillId: string;
    skillName: string;
    previousLevel: number;
    newLevel: number;
    delta: number;
  }[];
  adaptationTriggered: boolean;
  adaptationSummary?: string;
  feedbackAdvice: string;
}

export interface ResourceFeedback {
  id: string;
  resourceId: string;
  feedbackType: 'helpful' | 'not_helpful' | 'too_easy' | 'too_difficult' | 'skip' | 'completed';
  comment?: string;
  createdAt: string;
}

export interface LearnerProfile {
  learner_id: string;
  name: string;
  goal: string;
  target_role: DomainRole;
  experience_level: 'beginner' | 'beginner-intermediate' | 'intermediate' | 'advanced';
  interests: string[];
  learning_style: LearningStyle;
  preferred_content_type: ResourceType[];
  daily_available_minutes: number;
  completed_resources: string[]; // resource IDs
  current_skill_levels: Record<string, SkillProficiency>;
  assessment_results: AssessmentSubmissionResult[];
  feedback_history: ResourceFeedback[];
  roadmap?: Roadmap;
  overall_progress: number; // 0 to 100
  isDemoLearner?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  quickReplies?: string[];
  suggestedActions?: {
    label: string;
    actionType: 'navigate_roadmap' | 'start_assessment' | 'view_gaps' | 'replan';
    payload?: any;
  }[];
  groundedResourceIds?: string[];
}

export interface DashboardData {
  profile: LearnerProfile;
  overallReadiness: number;
  currentPhase: RoadmapPhase | null;
  nextBestAction: RecommendedResource | null;
  skillGaps: SkillGapAnalysisResult;
  recentActivity: {
    id: string;
    type: 'assessment' | 'resource_completed' | 'roadmap_adapted' | 'feedback';
    title: string;
    timestamp: string;
    meta?: string;
  }[];
  recentAdaptiveChange: {
    timestamp: string;
    reason: string;
    changes: string[];
  } | null;
}
