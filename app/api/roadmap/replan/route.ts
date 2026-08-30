import { NextRequest, NextResponse } from 'next/server';
import { appStateStore } from '@/lib/engine/stateStore';
import { calculateSkillGaps } from '@/lib/engine/skillGap';
import { generatePersonalizedRoadmap } from '@/lib/engine/roadmapGenerator';

export async function POST(req: NextRequest) {
  try {
    const profile = appStateStore.getProfile();
    const skillGaps = calculateSkillGaps(profile);
    const newRoadmap = generatePersonalizedRoadmap(profile, skillGaps);

    newRoadmap.adaptationCount = (profile.roadmap?.adaptationCount || 0) + 1;
    newRoadmap.adaptationHistory = [
      {
        timestamp: new Date().toISOString(),
        reason: 'Manual replan requested by learner.',
        changes: ['Re-ranked all roadmap phases using updated feedback and preference signals.']
      },
      ...(profile.roadmap?.adaptationHistory || [])
    ];

    appStateStore.setRoadmap(newRoadmap);

    return NextResponse.json({
      roadmap: newRoadmap,
      message: 'Roadmap successfully re-ranked and recalculated.'
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
