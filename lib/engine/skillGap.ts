import { ROLE_TARGET_PROFILES, SKILLS_DATA } from '../data/seedData';
import { DomainRole, LearnerProfile, SkillGapAnalysisResult, SkillGapItem } from '../types';
import { skillGraph } from './graph';

export function calculateSkillGaps(
  profile: Pick<LearnerProfile, 'target_role' | 'current_skill_levels'>
): SkillGapAnalysisResult {
  const targetRole = profile.target_role as DomainRole;
  const roleTargets = ROLE_TARGET_PROFILES[targetRole] || ROLE_TARGET_PROFILES['Data Analyst'];

  const strongSkills: { skillId: string; skillName: string; level: number }[] = [];
  const moderateSkills: { skillId: string; skillName: string; level: number }[] = [];
  const skillGaps: SkillGapItem[] = [];
  const blockersMap = new Map<string, { skillName: string; blocks: string[] }>();

  let totalWeight = 0;
  let weightedProgress = 0;

  for (const [skillId, requiredLevel] of Object.entries(roleTargets)) {
    const skillNode = skillGraph.getSkill(skillId) || SKILLS_DATA.find((s) => s.id === skillId);
    const skillName = skillNode ? skillNode.name : skillId;
    const category = skillNode ? skillNode.category : 'General';
    const currentProf = profile.current_skill_levels[skillId]?.level || 0;

    // Gap formula: clamp(required - current, 0, 1)
    const rawGap = requiredLevel - currentProf;
    const gap = Math.max(0, Math.min(1, Math.round(rawGap * 100) / 100));

    const importance = skillNode?.importanceByRole?.[targetRole] ?? 0.70;
    totalWeight += importance;
    weightedProgress += Math.min(1, currentProf / (requiredLevel || 1)) * importance;

    const prereqCheck = skillGraph.arePrerequisitesMet(skillId, profile.current_skill_levels, 0.45);

    // Calculate priority score based on: gap size, role importance, and whether prereqs are ready
    const prereqMultiplier = prereqCheck.met ? 1.2 : 0.7;
    const priorityScore = Math.round((gap * 0.5 + importance * 0.5) * prereqMultiplier * 100) / 100;

    const isBlocker = (skillGraph.getDependents(skillId) || []).length > 0 && currentProf < 0.40;

    if (isBlocker) {
      const dependentNames = skillGraph.getDependents(skillId).map((d) => d.name);
      blockersMap.set(skillId, { skillName, blocks: dependentNames });
    }

    const gapItem: SkillGapItem = {
      skillId,
      skillName,
      category,
      currentLevel: Math.round(currentProf * 100) / 100,
      requiredLevel: Math.round(requiredLevel * 100) / 100,
      gap,
      importance,
      priorityScore,
      isBlocker,
      blockedBy: prereqCheck.missingPrereqs,
      prerequisitesMet: prereqCheck.met
    };

    if (currentProf >= 0.70) {
      strongSkills.push({ skillId, skillName, level: currentProf });
    } else if (currentProf >= 0.40) {
      moderateSkills.push({ skillId, skillName, level: currentProf });
    }

    if (gap > 0.05) {
      skillGaps.push(gapItem);
    }
  }

  // Sort skill gaps by priority
  skillGaps.sort((a, b) => b.priorityScore - a.priorityScore);

  // High priority gaps are those with high gap size and whose prerequisites are either met or are root nodes
  const highPriorityGaps = skillGaps.filter(
    (item) => (item.gap >= 0.35 && item.prerequisitesMet) || (item.isBlocker && item.gap >= 0.30)
  );

  const prerequisiteBlockers = Array.from(blockersMap.entries()).map(([skillId, data]) => ({
    skillId,
    skillName: data.skillName,
    blocks: data.blocks
  }));

  const overallReadiness = totalWeight > 0
    ? Math.min(1, Math.max(0, Math.round((weightedProgress / totalWeight) * 100) / 100))
    : 0;

  return {
    targetRole,
    strongSkills,
    moderateSkills,
    skillGaps,
    highPriorityGaps,
    prerequisiteBlockers,
    overallReadiness
  };
}
