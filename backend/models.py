from typing import List, Dict, Optional, Any
from pydantic import BaseModel, Field

class SkillProficiencyModel(BaseModel):
    level: float = Field(..., ge=0.0, le=1.0)
    confidence: float = Field(default=0.8, ge=0.0, le=1.0)
    source: str = "ai-inferred" # user-confirmed, ai-inferred, assessment-verified
    lastUpdated: Optional[str] = None

class SkillNodeModel(BaseModel):
    id: str
    name: str
    category: str
    description: str
    difficulty: str
    prerequisites: List[str] = []
    related_skills: List[str] = []
    importanceByRole: Optional[Dict[str, float]] = None

class SkillGapItemModel(BaseModel):
    skillId: str
    skillName: str
    category: str
    currentLevel: float
    requiredLevel: float
    gap: float
    importance: float
    priorityScore: float
    isBlocker: bool
    blockedBy: List[str] = []
    prerequisitesMet: bool

class SkillGapAnalysisModel(BaseModel):
    targetRole: str
    strongSkills: List[Dict[str, Any]] = []
    moderateSkills: List[Dict[str, Any]] = []
    skillGaps: List[SkillGapItemModel] = []
    highPriorityGaps: List[SkillGapItemModel] = []
    prerequisiteBlockers: List[Dict[str, Any]] = []
    overallReadiness: float

class LearningResourceModel(BaseModel):
    id: str
    title: str
    type: str
    description: str
    domain: str
    skills: List[str]
    prerequisites: List[str] = []
    difficulty: str
    estimated_minutes: int
    learning_style: List[str] = []
    tags: List[str] = []
    external_url: str
    rating: float = 4.8
    isDemoResource: bool = True
    provider: Optional[str] = None

class ScoreBreakdownModel(BaseModel):
    goal_relevance: float
    skill_gap_match: float
    prerequisite_fit: float
    difficulty_fit: float
    learning_preference_match: float
    feedback_score: float
    semantic_similarity: float
    total_score: float

class RecommendedResourceModel(BaseModel):
    resource: LearningResourceModel
    score: float
    breakdown: ScoreBreakdownModel
    reason: str
    targetSkillGap: str
    status: Optional[str] = "pending"

class RoadmapPhaseModel(BaseModel):
    id: str
    phaseNumber: int
    title: str
    objective: str
    skills: List[str]
    resources: List[RecommendedResourceModel]
    milestone: Dict[str, Any]
    estimatedHours: int
    status: str
    isRemedialPhase: Optional[bool] = False

class RoadmapModel(BaseModel):
    id: str
    learnerId: str
    goal: str
    targetRole: str
    estimatedDurationWeeks: int
    totalHours: int
    phases: List[RoadmapPhaseModel]
    createdAt: str
    updatedAt: str
    adaptationCount: int = 0
    adaptationHistory: List[Dict[str, Any]] = []

class LearnerProfileModel(BaseModel):
    learner_id: str
    name: str
    goal: str
    target_role: str
    experience_level: str
    interests: List[str] = []
    learning_style: str = "project-based"
    preferred_content_type: List[str] = ["project", "course", "practice"]
    daily_available_minutes: int = 60
    completed_resources: List[str] = []
    current_skill_levels: Dict[str, SkillProficiencyModel] = {}
    assessment_results: List[Dict[str, Any]] = []
    feedback_history: List[Dict[str, Any]] = []
    roadmap: Optional[RoadmapModel] = None
    overall_progress: float = 0.0
    isDemoLearner: bool = True

class GoalAnalyzeRequest(BaseModel):
    goalText: str
    learnerName: Optional[str] = "Alex"

class ChatRequest(BaseModel):
    message: str

class AssessmentSubmitRequest(BaseModel):
    assessmentId: str
    answers: Dict[str, str] # questionId -> optionId

class FeedbackRequest(BaseModel):
    resourceId: str
    feedbackType: str
    comment: Optional[str] = None
