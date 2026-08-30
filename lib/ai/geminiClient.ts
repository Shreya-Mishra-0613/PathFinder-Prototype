import { GoogleGenAI, Type } from '@google/genai';
import { DomainRole, LearnerProfile, LearningStyle, RecommendedResource, RoadmapPhase, SkillGapAnalysisResult } from '../types';
import { LEARNING_RESOURCES, SKILLS_DATA } from '../data/seedData';

let aiClient: GoogleGenAI | null = null;

function getGenAI(): GoogleGenAI | null {
  if (!process.env.GEMINI_API_KEY) {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
  }
  return aiClient;
}

export interface GoalAnalysisResponse {
  goal: string;
  target_role: DomainRole;
  experience_level: 'beginner' | 'beginner-intermediate' | 'intermediate' | 'advanced';
  skills: Record<string, { level: number; confidence: number; source: 'user-confirmed' | 'ai-inferred' }>;
  preferences: {
    learning_style: LearningStyle;
    daily_minutes: number;
    interests: string[];
  };
  summary: string;
  inferred_fields: string[];
}

export async function analyzeLearnerGoalWithAI(goalText: string): Promise<GoalAnalysisResponse> {
  const genAI = getGenAI();

  if (!genAI) {
    return analyzeGoalOfflineFallback(goalText);
  }

  try {
    const prompt = `You are the Goal Analysis Engine for SkillRoute AI.
Analyze this learner goal statement:
"${goalText}"

Extract structured information into JSON:
- goal: concise target goal
- target_role: One of ["Data Analyst", "ML Engineer", "GenAI Engineer", "Software Developer"]
- experience_level: One of ["beginner", "beginner-intermediate", "intermediate", "advanced"]
- skills: An object mapping skill IDs (from: skill-excel, skill-python, skill-sql, skill-sql-joins, skill-sql-subqueries, skill-statistics, skill-tableau, skill-pandas, skill-machine-learning, skill-deep-learning, skill-rag, skill-llms, skill-git, skill-fastapi, skill-docker) to { level: number between 0 and 1, confidence: number between 0 and 1, source: "user-confirmed" or "ai-inferred" }
- preferences: { learning_style: "project-based" | "visual" | "reading" | "interactive" | "theory-first", daily_minutes: number, interests: string[] }
- summary: A clear 2-sentence summary of the extracted profile and learning intent.
- inferred_fields: Array of field names that were assumed/inferred rather than explicitly confirmed.

Do NOT invent unsupported user skills. If they mention knowing something well, assign 0.70-0.90. If basic/weak, assign 0.20-0.40. If not known, assign 0.10-0.20.`;

    const response = await genAI.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    const parsed = JSON.parse(response.text || '{}');
    if (parsed.target_role && parsed.skills) {
      return {
        goal: parsed.goal || 'Become a Data Analyst',
        target_role: parsed.target_role || 'Data Analyst',
        experience_level: parsed.experience_level || 'beginner-intermediate',
        skills: parsed.skills || {},
        preferences: {
          learning_style: parsed.preferences?.learning_style || 'project-based',
          daily_minutes: parsed.preferences?.daily_minutes || 60,
          interests: parsed.preferences?.interests || ['Data Analysis', 'SQL']
        },
        summary: parsed.summary || 'Extracted learner profile successfully.',
        inferred_fields: parsed.inferred_fields || []
      };
    }
  } catch (error) {
    console.warn('Gemini goal analysis fallback due to error:', error);
  }

  return analyzeGoalOfflineFallback(goalText);
}

export function analyzeGoalOfflineFallback(goalText: string): GoalAnalysisResponse {
  const lower = goalText.toLowerCase();

  let targetRole: DomainRole = 'Data Analyst';
  if (lower.includes('genai') || lower.includes('rag') || lower.includes('llm') || lower.includes('agent')) {
    targetRole = 'GenAI Engineer';
  } else if (lower.includes('ml') || lower.includes('machine learning') || lower.includes('deep learning')) {
    targetRole = 'ML Engineer';
  } else if (lower.includes('software') || lower.includes('full stack') || lower.includes('backend')) {
    targetRole = 'Software Developer';
  }

  const skills: Record<string, { level: number; confidence: number; source: 'user-confirmed' | 'ai-inferred' }> = {};

  // Pattern detection for demo story
  if (lower.includes('excel')) {
    skills['skill-excel'] = { level: 0.85, confidence: 0.90, source: 'user-confirmed' };
  }
  if (lower.includes('python')) {
    const isBasic = lower.includes('basic python') || lower.includes('beginner');
    skills['skill-python'] = { level: isBasic ? 0.65 : 0.80, confidence: 0.85, source: 'user-confirmed' };
  }
  if (lower.includes('sql')) {
    const isWeak = lower.includes('never') || lower.includes('no sql') || lower.includes("don't know") || lower.includes('weak');
    skills['skill-sql'] = { level: isWeak ? 0.20 : 0.70, confidence: 0.85, source: 'user-confirmed' };
    skills['skill-sql-joins'] = { level: isWeak ? 0.15 : 0.65, confidence: 0.70, source: 'ai-inferred' };
    skills['skill-sql-subqueries'] = { level: isWeak ? 0.10 : 0.60, confidence: 0.70, source: 'ai-inferred' };
  } else if (targetRole === 'Data Analyst') {
    skills['skill-sql'] = { level: 0.20, confidence: 0.70, source: 'ai-inferred' };
  }

  if (lower.includes('stat') || lower.includes('statistic')) {
    const isWeak = lower.includes('weak') || lower.includes('struggle') || lower.includes('basic');
    skills['skill-statistics'] = { level: isWeak ? 0.30 : 0.65, confidence: 0.85, source: 'user-confirmed' };
  }

  if (lower.includes('tableau') || lower.includes('powerbi') || lower.includes('viz')) {
    skills['skill-tableau'] = { level: 0.25, confidence: 0.75, source: 'user-confirmed' };
  }

  let learningStyle: LearningStyle = 'project-based';
  if (lower.includes('video') || lower.includes('watch')) learningStyle = 'visual';
  else if (lower.includes('read') || lower.includes('book')) learningStyle = 'reading';
  else if (lower.includes('interactive') || lower.includes('quiz')) learningStyle = 'interactive';
  else if (lower.includes('theory')) learningStyle = 'theory-first';

  let dailyMinutes = 60;
  const matchHours = lower.match(/(\d+)\s*(hour|hr)/);
  const matchMins = lower.match(/(\d+)\s*(min|minute)/);
  if (matchHours) dailyMinutes = parseInt(matchHours[1], 10) * 60;
  else if (matchMins) dailyMinutes = parseInt(matchMins[1], 10);

  return {
    goal: goalText.length > 80 ? `Become a ${targetRole}` : goalText,
    target_role: targetRole,
    experience_level: 'beginner-intermediate',
    skills,
    preferences: {
      learning_style: learningStyle,
      daily_minutes: dailyMinutes,
      interests: ['Business Analytics', 'SQL Querying', 'Data Visualization']
    },
    summary: `Identified target role as ${targetRole} with ${learningStyle} learning preference (${dailyMinutes} min/day). Extracted confirmed proficiency in ${Object.keys(skills).length} skills with identified gap priorities.`,
    inferred_fields: ['experience_level', 'skill-sql-joins', 'skill-sql-subqueries']
  };
}

export async function askLearningAssistantAI(
  userQuery: string,
  profile: LearnerProfile,
  skillGaps: SkillGapAnalysisResult,
  activePhase: RoadmapPhase | null,
  nextAction: RecommendedResource | null
): Promise<string> {
  const genAI = getGenAI();

  if (!genAI) {
    return generateCoachOfflineResponse(userQuery, profile, skillGaps, activePhase, nextAction);
  }

  try {
    const contextPrompt = `You are SkillRoute AI, a pedagogically rigorous, supportive AI Learning Coach.
Learner Context:
- Name: ${profile.name}
- Goal: ${profile.goal} (Target Role: ${profile.target_role})
- Daily Time Budget: ${profile.daily_available_minutes} minutes
- Learning Style: ${profile.learning_style}
- Overall Readiness: ${Math.round(skillGaps.overallReadiness * 100)}%
- Strong Skills: ${skillGaps.strongSkills.map((s) => `${s.skillName} (${Math.round(s.level * 100)}%)`).join(', ') || 'None'}
- Top Priority Skill Gaps: ${skillGaps.highPriorityGaps.map((g) => `${g.skillName} (Current: ${Math.round(g.currentLevel * 100)}%, Target: ${Math.round(g.requiredLevel * 100)}%)`).join(', ')}
- Active Roadmap Phase: ${activePhase ? `${activePhase.title} - ${activePhase.objective}` : 'None'}
- Next Best Action: ${nextAction ? `${nextAction.resource.title} (${nextAction.resource.type}, ${nextAction.resource.estimated_minutes} min)` : 'None'}
- Recent Assessments: ${profile.assessment_results.map((a) => `${a.assessmentTitle}: ${a.overallScore}% (Weak areas: ${a.weakAreas.join(', ') || 'None'})`).join('; ') || 'None taken yet'}

User question: "${userQuery}"

Provide a concise, direct, helpful, and grounded response (2-3 paragraphs max). Refer to specific skills, prerequisites, and roadmap phases from the context above. Avoid hallucinating external unverified course URLs.`;

    const response = await genAI.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: contextPrompt
    });

    if (response.text) {
      return response.text;
    }
  } catch (error) {
    console.warn('Gemini chat assistant fallback due to error:', error);
  }

  return generateCoachOfflineResponse(userQuery, profile, skillGaps, activePhase, nextAction);
}

function generateCoachOfflineResponse(
  userQuery: string,
  profile: LearnerProfile,
  skillGaps: SkillGapAnalysisResult,
  activePhase: RoadmapPhase | null,
  nextAction: RecommendedResource | null
): string {
  const queryLower = userQuery.toLowerCase();

  if (queryLower.includes('why') && (queryLower.includes('recommend') || queryLower.includes('this'))) {
    if (nextAction) {
      return `**Why "${nextAction.resource.title}" is recommended next:**\n\n1. **High Priority Gap:** Your proficiency in **${nextAction.targetSkillGap}** is currently estimated at ~${Math.round((profile.current_skill_levels[nextAction.resource.skills[0]]?.level || 0.25) * 100)}%, whereas the target role (**${profile.target_role}**) requires >= 75%.\n2. **Prerequisite Readiness:** All foundational prerequisites (like Python & Excel) are satisfied.\n3. **Format Alignment:** This ${nextAction.resource.type} matches your **${profile.learning_style}** preference and fits your ${profile.daily_available_minutes}-minute daily study budget.`;
    }
    return `Recommendations are derived by calculating skill gaps against the **${profile.target_role}** competency matrix, filtered through prerequisite DAG dependencies and weighted by your **${profile.learning_style}** preference.`;
  }

  if (queryLower.includes('skip')) {
    return `You can skip optional supplementary readings, but core prerequisite modules (such as **SQL Fundamentals** and **Multi-Table JOINs**) are strict blockers for Phase 4 (BI Dashboards) and the Capstone. If you already have proficiency, you can take a 5-minute **Diagnostic Assessment** to automatically verify your level and fast-track past the module!`;
  }

  if (queryLower.includes('struggling') || queryLower.includes('join') || queryLower.includes('hard') || queryLower.includes('difficult')) {
    return `Struggling with multi-table JOINs is common when transitioning to relational data. The key is understanding Venn logic and primary-foreign key relationships. SkillRoute has targeted remedial interactive drills (**JOIN Mastery & Visual Venn Diagnostics**) designed to build muscle memory before you proceed to Subqueries.`;
  }

  if (queryLower.includes('what should i learn next') || queryLower.includes('next')) {
    if (nextAction) {
      return `Your immediate **Next Best Action** is **${nextAction.resource.title}** (${nextAction.resource.type}, ~${nextAction.resource.estimated_minutes} min). Completing this directly addresses your **${nextAction.targetSkillGap}** gap in ${activePhase?.title || 'Phase 2'}.`;
    }
    return `Based on your prerequisite graph, start with the active items in **${activePhase?.title || 'Phase 1'}**.`;
  }

  if (queryLower.includes('project') || queryLower.includes('hands-on')) {
    return `In **Phase 4 & 5**, you have two major hands-on projects scheduled: the **Airbnb Market Dynamics EDA Project** and the **End-to-End E-Commerce Revenue & Retention Capstone**. These convert your SQL and Statistics skills into verifiable portfolio artifacts!`;
  }

  if (queryLower.includes('30 min') || queryLower.includes('time') || queryLower.includes('busy')) {
    return `With 30 minutes today, I recommend completing the **SQL Aggregations & GROUP BY Lab** (~30 min) or reviewing the **Logical SQL Execution Order** article. Bite-sized interactive practice keeps your streak active!`;
  }

  if (queryLower.includes('rag') || queryLower.includes('llm') || queryLower.includes('genai')) {
    return `To effectively master **RAG (Retrieval-Augmented Generation)**, our prerequisite knowledge graph requires: 1) **Python Programming**, 2) **Linear Algebra / Vector Spaces**, 3) **Embeddings & Cosine Similarity**, and 4) **Prompt Engineering Foundations**. This prevents common retrieval and hallucination debugging roadblocks.`;
  }

  return `I am your **SkillRoute AI Learning Coach**. I am tracking your progress toward becoming a **${profile.target_role}** (current readiness: ${Math.round(skillGaps.overallReadiness * 100)}%). Your active focus is in **${activePhase?.title || 'Phase 2'}**. Feel free to ask about prerequisites, request practice problems, or take an assessment to dynamically adapt your roadmap!`;
}
