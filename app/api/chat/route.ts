import { NextRequest, NextResponse } from 'next/server';
import { appStateStore } from '@/lib/engine/stateStore';
import { calculateSkillGaps } from '@/lib/engine/skillGap';
import { rankRecommendations } from '@/lib/engine/recommender';
import { askLearningAssistantAI } from '@/lib/ai/geminiClient';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { message } = body;

    if (!message || typeof message !== 'string') {
      return NextResponse.json({ error: 'Message string is required' }, { status: 400 });
    }

    const profile = appStateStore.getProfile();
    const skillGaps = calculateSkillGaps(profile);
    const activePhase = profile.roadmap?.phases.find((p) => p.status === 'in_progress') || profile.roadmap?.phases[0] || null;
    const recommendations = rankRecommendations(profile, skillGaps);
    const nextAction = recommendations[0] || null;

    const reply = await askLearningAssistantAI(message, profile, skillGaps, activePhase, nextAction);

    return NextResponse.json({
      reply,
      timestamp: new Date().toISOString(),
      activePhaseId: activePhase?.id,
      overallReadiness: skillGaps.overallReadiness
    });
  } catch (error: any) {
    console.error('Chat API error:', error);
    return NextResponse.json({ error: error.message || 'Internal server error' }, { status: 500 });
  }
}
