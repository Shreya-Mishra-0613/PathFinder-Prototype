import { NextRequest, NextResponse } from 'next/server';
import { appStateStore } from '@/lib/engine/stateStore';
import { calculateSkillGaps } from '@/lib/engine/skillGap';
import { rankRecommendations } from '@/lib/engine/recommender';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const limit = parseInt(searchParams.get('limit') || '10', 10);

    const profile = appStateStore.getProfile();
    const gaps = calculateSkillGaps(profile);
    const recommendations = rankRecommendations(profile, gaps, undefined, limit);

    return NextResponse.json({
      recommendations,
      total: recommendations.length,
      weightsUsed: {
        goal_relevance: 0.20,
        skill_gap_match: 0.25,
        prerequisite_fit: 0.15,
        difficulty_fit: 0.10,
        learning_preference: 0.10,
        feedback_history: 0.05,
        semantic_similarity: 0.15
      }
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
