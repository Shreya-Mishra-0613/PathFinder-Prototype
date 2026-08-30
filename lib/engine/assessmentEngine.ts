import { ASSESSMENTS_DATA } from '../data/seedData';
import {
  AssessmentDefinition,
  AssessmentSubmissionResult,
  AssessmentSubSkillScore,
  LearnerProfile
} from '../types';
import { skillGraph } from './graph';

export interface UserAssessmentAnswer {
  questionId: string;
  selectedOptionId: string;
}

export function evaluateAssessment(
  assessmentId: string,
  answers: Record<string, string>, // questionId -> selectedOptionId
  profile: LearnerProfile
): AssessmentSubmissionResult {
  const assessment = ASSESSMENTS_DATA.find((a) => a.id === assessmentId);
  if (!assessment) {
    throw new Error(`Assessment ${assessmentId} not found`);
  }

  const subSkillGroups = new Map<string, { correct: number; total: number; skillId: string }>();

  let totalCorrect = 0;
  const totalQuestions = assessment.questions.length;

  for (const q of assessment.questions) {
    const selected = answers[q.id];
    const isCorrect = selected === q.correctOptionId;
    if (isCorrect) totalCorrect++;

    // Map subskill to target skill
    const skillId = assessment.targetSkills.find((s) => {
      const skillName = skillGraph.getSkill(s)?.name.toLowerCase() || '';
      return q.subSkill.toLowerCase().includes(skillName) || q.subSkill.toLowerCase().includes('join') && s.includes('join');
    }) || assessment.targetSkills[0];

    const currentGroup = subSkillGroups.get(q.subSkill) || { correct: 0, total: 0, skillId };
    currentGroup.total += 1;
    if (isCorrect) currentGroup.correct += 1;
    subSkillGroups.set(q.subSkill, currentGroup);
  }

  const subSkillScores: AssessmentSubSkillScore[] = [];
  const weakAreas: string[] = [];
  const skillDeltas: {
    skillId: string;
    skillName: string;
    previousLevel: number;
    newLevel: number;
    delta: number;
  }[] = [];

  const overallScore = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

  subSkillGroups.forEach((stats, subSkill) => {
    const percentage = Math.round((stats.correct / stats.total) * 100);
    const status = percentage >= 80 ? 'mastered' : percentage >= 60 ? 'proficient' : 'weak';

    if (status === 'weak') {
      weakAreas.push(subSkill);
    }

    subSkillScores.push({
      subSkill,
      skillId: stats.skillId,
      correct: stats.correct,
      total: stats.total,
      percentage,
      status
    });

    // Calculate skill delta update: 40% prior weight, 60% new assessment weight
    const prevProf = profile.current_skill_levels[stats.skillId]?.level || 0.20;
    const scoreFactor = percentage / 100;
    const updatedLevel = Math.round((prevProf * 0.40 + scoreFactor * 0.60) * 100) / 100;
    const delta = Math.round((updatedLevel - prevProf) * 100) / 100;

    const skillNode = skillGraph.getSkill(stats.skillId);
    skillDeltas.push({
      skillId: stats.skillId,
      skillName: skillNode?.name || stats.skillId,
      previousLevel: prevProf,
      newLevel: updatedLevel,
      delta
    });
  });

  const adaptationTriggered = weakAreas.length > 0;
  const feedbackAdvice =
    weakAreas.length > 0
      ? `Assessment complete: You scored ${overallScore}%. Diagnostic breakdown shows solid foundations, but revealed specific knowledge gaps in ${weakAreas.join(' & ')}. SkillRoute is inserting targeted remedial practice before you proceed.`
      : `Outstanding performance! You scored ${overallScore}% across all sub-skills. Your verified proficiency has been updated and your roadmap is accelerated.`;

  return {
    assessmentId: assessment.id,
    assessmentTitle: assessment.title,
    overallScore,
    passed: overallScore >= 70,
    subSkillScores,
    weakAreas,
    skillDeltas,
    adaptationTriggered,
    adaptationSummary: adaptationTriggered
      ? `Detected ${weakAreas.length} weak prerequisite area(s) in ${weakAreas.join(', ')}.`
      : undefined,
    feedbackAdvice
  };
}
