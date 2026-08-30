import { LEARNING_RESOURCES } from '../data/seedData';
import {
  LearnerProfile,
  LearningResource,
  RecommendationScoreBreakdown,
  RecommendedResource,
  SkillGapAnalysisResult
} from '../types';
import { skillGraph } from './graph';

export interface ScoredCandidate {
  resource: LearningResource;
  score: number;
  breakdown: RecommendationScoreBreakdown;
  reason: string;
  targetSkillGap: string;
}

export function rankRecommendations(
  profile: LearnerProfile,
  skillGapAnalysis: SkillGapAnalysisResult,
  candidatePool: LearningResource[] = LEARNING_RESOURCES,
  limit: number = 10
): RecommendedResource[] {
  const completedSet = new Set(profile.completed_resources || []);
  const feedbackMap = new Map<string, string>();
  for (const fb of profile.feedback_history || []) {
    feedbackMap.set(fb.resourceId, fb.feedbackType);
  }

  const scored: ScoredCandidate[] = [];

  for (const resource of candidatePool) {
    // 1. Hard filter: already completed
    if (completedSet.has(resource.id)) {
      continue;
    }

    // 2. Hard filter: skipped repeatedly
    if (feedbackMap.get(resource.id) === 'skip') {
      continue;
    }

    // 3. Prerequisite check on resource prerequisites
    let prereqsMet = true;
    let prereqScore = 1.0;
    if (resource.prerequisites && resource.prerequisites.length > 0) {
      for (const prereqSkillId of resource.prerequisites) {
        const currentLvl = profile.current_skill_levels[prereqSkillId]?.level || 0;
        if (currentLvl < 0.40) {
          prereqsMet = false;
          prereqScore = 0.2;
          break;
        } else if (currentLvl < 0.60) {
          prereqScore = 0.6;
        }
      }
    }

    // If prerequisites are clearly completely missing (e.g. 0.0), skip advanced courses
    if (!prereqsMet && resource.difficulty === 'advanced') {
      continue;
    }

    // --- Signal Calculations ---

    // 1. Goal Relevance (0.20 weight)
    const isTargetDomain = resource.domain === profile.target_role || resource.domain === 'Foundational';
    const goalRelevance = isTargetDomain ? 1.0 : 0.3;

    // 2. Skill Gap Match (0.25 weight)
    let maxGapForResource = 0;
    let primaryTargetSkill = '';
    for (const skillId of resource.skills) {
      const gapObj = skillGapAnalysis.skillGaps.find((g) => g.skillId === skillId);
      if (gapObj && gapObj.gap > maxGapForResource) {
        maxGapForResource = gapObj.gap;
        primaryTargetSkill = gapObj.skillName;
      }
    }
    const skillGapMatch = Math.min(1, maxGapForResource * 1.2);

    // 3. Prerequisite Fit (0.15 weight)
    const prerequisiteFit = prereqScore;

    // 4. Difficulty Fit (0.10 weight)
    let difficultyFit = 0.8;
    const avgSkillForResource =
      resource.skills.reduce((acc, sid) => acc + (profile.current_skill_levels[sid]?.level || 0), 0) /
      Math.max(1, resource.skills.length);

    if (resource.difficulty === 'beginner') {
      difficultyFit = avgSkillForResource < 0.45 ? 1.0 : 0.6;
    } else if (resource.difficulty === 'intermediate') {
      difficultyFit = avgSkillForResource >= 0.25 && avgSkillForResource <= 0.75 ? 1.0 : 0.7;
    } else if (resource.difficulty === 'advanced') {
      difficultyFit = avgSkillForResource >= 0.60 ? 1.0 : 0.4;
    }

    // 5. Learning Preference Match (0.10 weight)
    let preferenceMatch = 0.5;
    if (resource.learning_style && resource.learning_style.includes(profile.learning_style)) {
      preferenceMatch = 1.0;
    }
    if (profile.preferred_content_type && profile.preferred_content_type.includes(resource.type)) {
      preferenceMatch = Math.min(1.0, preferenceMatch + 0.3);
    }

    // 6. Feedback & History Score (0.05 weight)
    let feedbackScore = 0.7;
    const fb = feedbackMap.get(resource.id);
    if (fb === 'helpful') feedbackScore = 1.0;
    else if (fb === 'too_difficult') feedbackScore = 0.3;
    else if (fb === 'too_easy') feedbackScore = 0.4;
    else if (fb === 'not_helpful') feedbackScore = 0.2;

    // 7. Semantic Similarity (0.15 weight)
    // Deterministic cosine-like semantic keyword overlap with user goal and interests
    const queryTokens = new Set(
      `${profile.goal} ${profile.target_role} ${(profile.interests || []).join(' ')}`
        .toLowerCase()
        .split(/\W+/)
        .filter((t) => t.length > 2)
    );
    const resourceTokens = `${resource.title} ${resource.description} ${resource.tags.join(' ')}`
      .toLowerCase()
      .split(/\W+/)
      .filter((t) => t.length > 2);

    let matchCount = 0;
    for (const token of resourceTokens) {
      if (queryTokens.has(token)) {
        matchCount++;
      }
    }
    const semanticSimilarity = Math.min(1.0, Math.round((matchCount / Math.max(4, queryTokens.size)) * 100) / 100);

    // Weighted Combined Total Score
    const totalScore =
      0.20 * goalRelevance +
      0.25 * skillGapMatch +
      0.15 * prerequisiteFit +
      0.10 * difficultyFit +
      0.10 * preferenceMatch +
      0.05 * feedbackScore +
      0.15 * semanticSimilarity;

    const normalizedTotal = Math.round(totalScore * 100) / 100;

    const breakdown: RecommendationScoreBreakdown = {
      goal_relevance: Math.round(goalRelevance * 100) / 100,
      skill_gap_match: Math.round(skillGapMatch * 100) / 100,
      prerequisite_fit: Math.round(prerequisiteFit * 100) / 100,
      difficulty_fit: Math.round(difficultyFit * 100) / 100,
      learning_preference_match: Math.round(preferenceMatch * 100) / 100,
      feedback_score: Math.round(feedbackScore * 100) / 100,
      semantic_similarity: Math.round(semanticSimilarity * 100) / 100,
      total_score: normalizedTotal
    };

    const targetSkillName = primaryTargetSkill || (resource.skills[0] ? skillGraph.getSkill(resource.skills[0])?.name || resource.skills[0] : 'Core Competency');

    // Generate human-readable explanation
    const reason = generateExplanation(profile, resource, breakdown, targetSkillName, maxGapForResource);

    scored.push({
      resource,
      score: normalizedTotal,
      breakdown,
      reason,
      targetSkillGap: targetSkillName
    });
  }

  // Sort descending by total score
  scored.sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map((s) => ({
    resource: s.resource,
    score: s.score,
    breakdown: s.breakdown,
    reason: s.reason,
    targetSkillGap: s.targetSkillGap,
    status: 'pending'
  }));
}

function generateExplanation(
  profile: LearnerProfile,
  resource: LearningResource,
  breakdown: RecommendationScoreBreakdown,
  targetSkillName: string,
  maxGap: number
): string {
  const currentSkillPct = Math.round(((profile.current_skill_levels[resource.skills[0]]?.level || 0.25)) * 100);
  const targetSkillPct = Math.round((currentSkillPct + maxGap * 100));

  if (resource.tags.includes('remedial')) {
    return `Remedial recommendation: Diagnostic assessment indicated weakness in ${targetSkillName}. This targeted lab repairs conceptual gaps before unlocking advanced phases.`;
  }

  if (resource.type === 'project') {
    return `Recommended because you prefer ${profile.learning_style} learning and have a significant target gap in ${targetSkillName}. This portfolio project solidifies theoretical knowledge into measurable artifacts.`;
  }

  return `Recommended because your ${targetSkillName} proficiency is currently estimated at ${currentSkillPct}%, while the ${profile.target_role} target requires approximately ${targetSkillPct}%. This ${resource.type} directly addresses your highest priority gap (${Math.round(breakdown.skill_gap_match * 100)}% gap match) and aligns with your ${profile.learning_style} style.`;
}
