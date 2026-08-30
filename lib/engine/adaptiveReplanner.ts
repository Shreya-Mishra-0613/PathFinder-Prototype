import { LEARNING_RESOURCES } from '../data/seedData';
import {
  AssessmentSubmissionResult,
  LearnerProfile,
  RecommendedResource,
  Roadmap,
  RoadmapPhase
} from '../types';
import { calculateSkillGaps } from './skillGap';
import { skillGraph } from './graph';

export interface AdaptationResult {
  updatedProfile: LearnerProfile;
  updatedRoadmap: Roadmap;
  adaptationNotice: {
    title: string;
    message: string;
    insertedResources: string[];
    weakAreasIdentified: string[];
  };
}

export function replanRoadmapFromAssessment(
  profile: LearnerProfile,
  assessmentResult: AssessmentSubmissionResult
): AdaptationResult {
  // 1. Create a deep clone of profile and roadmap
  const updatedProfile: LearnerProfile = JSON.parse(JSON.stringify(profile));
  let roadmap: Roadmap = updatedProfile.roadmap
    ? JSON.parse(JSON.stringify(updatedProfile.roadmap))
    : {
        id: `roadmap-${updatedProfile.learner_id}`,
        learnerId: updatedProfile.learner_id,
        goal: updatedProfile.goal,
        targetRole: updatedProfile.target_role,
        estimatedDurationWeeks: 6,
        totalHours: 42,
        phases: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        adaptationCount: 0,
        adaptationHistory: []
      };

  // 2. Apply Skill Deltas to Profile
  for (const delta of assessmentResult.skillDeltas) {
    const existing = updatedProfile.current_skill_levels[delta.skillId];
    updatedProfile.current_skill_levels[delta.skillId] = {
      level: delta.newLevel,
      confidence: 0.95, // Assessment gives high confidence
      source: 'assessment-verified',
      lastUpdated: new Date().toISOString()
    };
  }

  // 3. Add to profile assessment results history
  updatedProfile.assessment_results = [
    assessmentResult,
    ...(updatedProfile.assessment_results || []).filter((a) => a.assessmentId !== assessmentResult.assessmentId)
  ];

  // 4. If weak areas detected, find matching remedial resources to insert into the active phase
  const insertedResourceTitles: string[] = [];
  const insertedResources: RecommendedResource[] = [];

  if (assessmentResult.weakAreas.length > 0) {
    for (const weakArea of assessmentResult.weakAreas) {
      const lowerWeak = weakArea.toLowerCase();

      let remedialRes = null;
      if (lowerWeak.includes('join')) {
        remedialRes = LEARNING_RESOURCES.find((r) => r.id === 'res-remedial-sql-joins-drill');
      } else if (lowerWeak.includes('subquer') || lowerWeak.includes('cte') || lowerWeak.includes('window')) {
        remedialRes = LEARNING_RESOURCES.find((r) => r.id === 'res-remedial-sql-subquery-drill');
      } else {
        // Find by skill match
        const matchingDelta = assessmentResult.skillDeltas.find((d) =>
          weakArea.toLowerCase().includes(d.skillName.toLowerCase())
        );
        if (matchingDelta) {
          remedialRes = LEARNING_RESOURCES.find(
            (r) => r.skills.includes(matchingDelta.skillId) && r.tags.includes('remedial')
          );
        }
      }

      if (remedialRes) {
        insertedResourceTitles.push(remedialRes.title);
        insertedResources.push({
          resource: remedialRes,
          score: 0.98,
          breakdown: {
            goal_relevance: 1.0,
            skill_gap_match: 1.0,
            prerequisite_fit: 1.0,
            difficulty_fit: 1.0,
            learning_preference_match: 1.0,
            feedback_score: 1.0,
            semantic_similarity: 0.95,
            total_score: 0.98
          },
          reason: `Targeted remedial lab inserted automatically because diagnostic revealed weak ${weakArea} proficiency (${Math.min(
            ...assessmentResult.subSkillScores.filter((s) => s.subSkill === weakArea).map((s) => s.percentage)
          )}%).`,
          targetSkillGap: weakArea,
          status: 'remedial'
        });
      }
    }
  }

  // 5. Modify Phase 2 (SQL) in the roadmap
  const targetPhase = roadmap.phases.find((p) => p.phaseNumber === 2 || p.id === 'phase-da-2') || roadmap.phases[0];

  if (targetPhase && insertedResources.length > 0) {
    // Check if resources already present
    const existingIds = new Set(targetPhase.resources.map((r) => r.resource.id));
    const newToInsert = insertedResources.filter((r) => !existingIds.has(r.resource.id));

    if (newToInsert.length > 0) {
      // Mark SQL Fundamentals as completed or current
      const fund = targetPhase.resources.find((r) => r.resource.id === 'res-sql-fundamentals');
      if (fund) fund.status = 'completed';

      // Insert remedial items right after completed foundational items
      targetPhase.resources = [
        ...targetPhase.resources.filter((r) => r.status === 'completed'),
        ...newToInsert,
        ...targetPhase.resources.filter((r) => r.status !== 'completed' && !newToInsert.some((nr) => nr.resource.id === r.resource.id))
      ];

      // Update phase hours
      targetPhase.estimatedHours += newToInsert.reduce((sum, r) => sum + Math.round(r.resource.estimated_minutes / 60), 0);
    }
  }

  // 6. Log adaptation history
  const changeSummary = insertedResourceTitles.length > 0
    ? `Inserted ${insertedResourceTitles.length} targeted remedial module(s): ${insertedResourceTitles.join(', ')}`
    : `Re-evaluated skill levels based on ${assessmentResult.overallScore}% score.`;

  const adaptationRecord = {
    timestamp: new Date().toISOString(),
    reason: `Assessment "${assessmentResult.assessmentTitle}" revealed weak performance in: ${assessmentResult.weakAreas.join(', ')}.`,
    changes: [
      changeSummary,
      'Prioritized prerequisite remediation ahead of complex multi-table analytical dashboards.',
      'Updated next recommended learning action in active Phase.'
    ]
  };

  roadmap.adaptationCount = (roadmap.adaptationCount || 0) + 1;
  roadmap.adaptationHistory = [adaptationRecord, ...(roadmap.adaptationHistory || [])];
  roadmap.updatedAt = new Date().toISOString();

  updatedProfile.roadmap = roadmap;

  return {
    updatedProfile,
    updatedRoadmap: roadmap,
    adaptationNotice: {
      title: 'Your learning path was updated',
      message: `Diagnostic results indicated need for targeted reinforcement in ${assessmentResult.weakAreas.join(', ')}. We dynamically adjusted your sequence to ensure you master these before tackling advanced projects.`,
      insertedResources: insertedResourceTitles,
      weakAreasIdentified: assessmentResult.weakAreas
    }
  };
}
