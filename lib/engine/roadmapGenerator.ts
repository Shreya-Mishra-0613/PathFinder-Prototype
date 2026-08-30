import { LEARNING_RESOURCES } from '../data/seedData';
import {
  DomainRole,
  LearnerProfile,
  RecommendedResource,
  Roadmap,
  RoadmapPhase,
  SkillGapAnalysisResult
} from '../types';
import { rankRecommendations } from './recommender';
import { skillGraph } from './graph';

export function generatePersonalizedRoadmap(
  profile: LearnerProfile,
  skillGapAnalysis: SkillGapAnalysisResult
): Roadmap {
  const targetRole = profile.target_role as DomainRole;
  const completedIds = new Set(profile.completed_resources || []);

  const allRecommendations = rankRecommendations(profile, skillGapAnalysis, LEARNING_RESOURCES, 30);
  const recMap = new Map<string, RecommendedResource>();
  for (const rec of allRecommendations) {
    recMap.set(rec.resource.id, rec);
  }

  const phases: RoadmapPhase[] = [];

  if (targetRole === 'Data Analyst') {
    // Phase 1: Foundations (Spreadsheets & Python)
    const p1Resources: RecommendedResource[] = [
      getOrCreateRec('res-excel-mastery', recMap, 'skill-excel', completedIds.has('res-excel-mastery') ? 'completed' : 'pending'),
      getOrCreateRec('res-python-foundations', recMap, 'skill-python', completedIds.has('res-python-foundations') ? 'completed' : 'pending')
    ];
    const p1Completed = p1Resources.every((r) => r.status === 'completed');

    phases.push({
      id: 'phase-da-1',
      phaseNumber: 1,
      title: 'Phase 1: Analytical Foundations',
      objective: 'Master structured spreadsheet manipulation, baseline data cleanup, and Python syntax for data analysis.',
      skills: ['Excel & Spreadsheets', 'Python Programming', 'Data Cleaning'],
      resources: p1Resources,
      milestone: {
        id: 'ms-da-1',
        title: 'Foundation Certified',
        description: 'Demonstrated mastery over data entry, basic formulas, and Python scripting fundamentals.',
        completed: p1Completed,
        unlockedAtProgress: 20
      },
      estimatedHours: 7,
      status: p1Completed ? 'completed' : 'in_progress'
    });

    // Phase 2: Relational Databases & SQL Querying
    const p2Resources: RecommendedResource[] = [
      getOrCreateRec('res-sql-fundamentals', recMap, 'skill-sql', 'in_progress'),
      getOrCreateRec('res-sql-joins-practice', recMap, 'skill-sql-joins', 'pending'),
      getOrCreateRec('res-sql-aggregations-lab', recMap, 'skill-sql-aggregations', 'pending'),
      getOrCreateRec('res-sql-subqueries-cte', recMap, 'skill-sql-subqueries', 'pending')
    ];
    phases.push({
      id: 'phase-da-2',
      phaseNumber: 2,
      title: 'Phase 2: Relational Databases & SQL Querying',
      objective: 'Construct multi-table JOINs, subqueries, CTEs, and aggregation pipelines to extract analytical insights.',
      skills: ['SQL Fundamentals', 'SQL JOINs & Relationships', 'SQL Subqueries & CTEs', 'SQL Aggregations'],
      resources: p2Resources,
      milestone: {
        id: 'ms-da-2',
        title: 'SQL Practitioner Milestone',
        description: 'Able to query production relational schemas and formulate complex business metrics.',
        completed: false,
        unlockedAtProgress: 45
      },
      estimatedHours: 10,
      status: p1Completed ? 'in_progress' : 'upcoming'
    });

    // Phase 3: Statistics & Quantitative Reasoning
    const p3Resources: RecommendedResource[] = [
      getOrCreateRec('res-stats-fundamentals', recMap, 'skill-statistics', 'pending'),
      getOrCreateRec('res-stats-practice-lab', recMap, 'skill-statistics', 'pending'),
      getOrCreateRec('res-ab-testing-framework', recMap, 'skill-ab-testing', 'pending')
    ];
    phases.push({
      id: 'phase-da-3',
      phaseNumber: 3,
      title: 'Phase 3: Applied Statistics & Experimentation',
      objective: 'Apply hypothesis testing, probability distributions, confidence intervals, and A/B test evaluation.',
      skills: ['Descriptive & Inferential Statistics', 'Probability Distributions', 'A/B Testing'],
      resources: p3Resources,
      milestone: {
        id: 'ms-da-3',
        title: 'Statistical Analyst Milestone',
        description: 'Validate experimental lift and differentiate statistical noise from true signal.',
        completed: false,
        unlockedAtProgress: 70
      },
      estimatedHours: 8,
      status: 'upcoming'
    });

    // Phase 4: Exploratory Analysis & BI Visualization
    const p4Resources: RecommendedResource[] = [
      getOrCreateRec('res-pandas-numpy-deepdive', recMap, 'skill-pandas', 'pending'),
      getOrCreateRec('res-eda-airbnb-case', recMap, 'skill-eda', 'pending'),
      getOrCreateRec('res-tableau-storytelling', recMap, 'skill-tableau', 'pending')
    ];
    phases.push({
      id: 'phase-da-4',
      phaseNumber: 4,
      title: 'Phase 4: Advanced EDA & Executive Dashboards',
      objective: 'Synthesize data wrangling in Pandas with Tableau visualization for executive KPI reporting.',
      skills: ['Pandas & NumPy', 'Exploratory Data Analysis', 'Tableau & BI Dashboards'],
      resources: p4Resources,
      milestone: {
        id: 'ms-da-4',
        title: 'BI Storyteller Milestone',
        description: 'Ship interactive drill-down business intelligence dashboards.',
        completed: false,
        unlockedAtProgress: 88
      },
      estimatedHours: 11,
      status: 'locked'
    });

    // Phase 5: Capstone Project
    const p5Resources: RecommendedResource[] = [
      getOrCreateRec('res-capstone-ecommerce-analytics', recMap, 'skill-data-analysis', 'pending')
    ];
    phases.push({
      id: 'phase-da-5',
      phaseNumber: 5,
      title: 'Phase 5: Capstone Production Portfolio',
      objective: 'Deliver an end-to-end e-commerce revenue and retention pipeline with full documentation.',
      skills: ['End-to-End Business Analytics', 'SQL Modeling', 'Executive Reporting'],
      resources: p5Resources,
      milestone: {
        id: 'ms-da-5',
        title: 'Career Ready: Data Analyst',
        description: 'Complete verified capstone project showcasing end-to-end data analytics capability.',
        completed: false,
        unlockedAtProgress: 100
      },
      estimatedHours: 6,
      status: 'locked'
    });
  } else if (targetRole === 'GenAI Engineer') {
    // GenAI Roadmap
    phases.push({
      id: 'phase-genai-1',
      phaseNumber: 1,
      title: 'Phase 1: LLM Foundations & Prompt Engineering',
      objective: 'Structured output schemas, few-shot prompting, and evaluation harnesses.',
      skills: ['Python Programming', 'LLM Foundations & Prompt Engineering'],
      resources: [getOrCreateRec('res-prompt-engineering-llm', recMap, 'skill-llms', 'in_progress')],
      milestone: {
        id: 'ms-genai-1',
        title: 'Prompt Engineering Specialist',
        description: 'Build reliable LLM extraction pipelines.',
        completed: false,
        unlockedAtProgress: 25
      },
      estimatedHours: 6,
      status: 'in_progress'
    });
    phases.push({
      id: 'phase-genai-2',
      phaseNumber: 2,
      title: 'Phase 2: Vector Search & Embeddings',
      objective: 'Vector spaces, FAISS indexing, and semantic similarity search.',
      skills: ['Embeddings & Vector Spaces'],
      resources: [getOrCreateRec('res-vector-embeddings-faiss', recMap, 'skill-embeddings', 'pending')],
      milestone: {
        id: 'ms-genai-2',
        title: 'Vector Search Practitioner',
        description: 'Index dense vector representations efficiently.',
        completed: false,
        unlockedAtProgress: 50
      },
      estimatedHours: 7,
      status: 'upcoming'
    });
    phases.push({
      id: 'phase-genai-3',
      phaseNumber: 3,
      title: 'Phase 3: Production RAG Systems',
      objective: 'Hierarchical chunking, hybrid retrieval, and grounded answer synthesis.',
      skills: ['Retrieval-Augmented Generation (RAG)', 'LangChain'],
      resources: [getOrCreateRec('res-rag-production-systems', recMap, 'skill-rag', 'pending')],
      milestone: {
        id: 'ms-genai-3',
        title: 'RAG Architect',
        description: 'Deploy context-aware enterprise document question answering.',
        completed: false,
        unlockedAtProgress: 75
      },
      estimatedHours: 10,
      status: 'upcoming'
    });
    phases.push({
      id: 'phase-genai-4',
      phaseNumber: 4,
      title: 'Phase 4: Autonomous Agents & Tool Calling',
      objective: 'ReAct agent loops, function calling, stateful memory, and tool integration.',
      skills: ['Autonomous AI Agents', 'FastAPI & RESTful APIs'],
      resources: [getOrCreateRec('res-ai-agents-tool-calling', recMap, 'skill-ai-agents', 'pending')],
      milestone: {
        id: 'ms-genai-4',
        title: 'Agentic AI Engineer',
        description: 'Ship autonomous multi-step tool-using agents.',
        completed: false,
        unlockedAtProgress: 100
      },
      estimatedHours: 12,
      status: 'locked'
    });
  } else {
    // Generic fallback role builder
    const sortedSkills = skillGraph.topologicalSort(Object.keys(skillGapAnalysis.skillGaps.map((g) => g.skillId)));
    phases.push({
      id: 'phase-gen-1',
      phaseNumber: 1,
      title: `Phase 1: Core ${targetRole} Foundations`,
      objective: 'Establish foundational proficiency in critical prerequisite skills.',
      skills: sortedSkills.slice(0, 3).map((s) => skillGraph.getSkill(s)?.name || s),
      resources: allRecommendations.slice(0, 3),
      milestone: {
        id: 'ms-gen-1',
        title: 'Core Foundations Mastered',
        description: 'Baseline competencies verified.',
        completed: false,
        unlockedAtProgress: 50
      },
      estimatedHours: 10,
      status: 'in_progress'
    });
    phases.push({
      id: 'phase-gen-2',
      phaseNumber: 2,
      title: `Phase 2: Applied ${targetRole} Specialization`,
      objective: 'Deepen domain expertise and build production projects.',
      skills: sortedSkills.slice(3, 7).map((s) => skillGraph.getSkill(s)?.name || s),
      resources: allRecommendations.slice(3, 7),
      milestone: {
        id: 'ms-gen-2',
        title: `Career Ready: ${targetRole}`,
        description: 'Demonstrated complete portfolio readiness.',
        completed: false,
        unlockedAtProgress: 100
      },
      estimatedHours: 14,
      status: 'upcoming'
    });
  }

  const totalHours = phases.reduce((acc, p) => acc + p.estimatedHours, 0);
  const dailyHours = (profile.daily_available_minutes || 60) / 60;
  const estimatedWeeks = Math.max(2, Math.ceil(totalHours / (dailyHours * 6))); // 6 study days a week

  return {
    id: `roadmap-${profile.learner_id}-${Date.now()}`,
    learnerId: profile.learner_id,
    goal: profile.goal,
    targetRole,
    estimatedDurationWeeks: estimatedWeeks,
    totalHours,
    phases,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    adaptationCount: 0,
    adaptationHistory: []
  };
}

function getOrCreateRec(
  resourceId: string,
  recMap: Map<string, RecommendedResource>,
  targetSkillId: string,
  initialStatus: 'completed' | 'in_progress' | 'pending' | 'remedial'
): RecommendedResource {
  const existing = recMap.get(resourceId);
  if (existing) {
    return { ...existing, status: initialStatus };
  }

  const rawRes = LEARNING_RESOURCES.find((r) => r.id === resourceId);
  if (!rawRes) {
    throw new Error(`Resource ${resourceId} not found in catalog`);
  }

  const skillName = skillGraph.getSkill(targetSkillId)?.name || 'Core Skill';

  return {
    resource: rawRes,
    score: 0.85,
    breakdown: {
      goal_relevance: 1.0,
      skill_gap_match: 0.85,
      prerequisite_fit: 1.0,
      difficulty_fit: 0.9,
      learning_preference_match: 0.8,
      feedback_score: 0.7,
      semantic_similarity: 0.85,
      total_score: 0.85
    },
    reason: `Essential curriculum resource for ${skillName}.`,
    targetSkillGap: skillName,
    status: initialStatus
  };
}
