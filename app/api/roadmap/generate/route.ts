import { NextResponse } from 'next/server';
import { appStateStore } from '@/lib/engine/stateStore';
import { calculateSkillGaps } from '@/lib/engine/skillGap';
import { generatePersonalizedRoadmap } from '@/lib/engine/roadmapGenerator';

export async function POST() {
  try {
    const profile = appStateStore.getProfile();
    const gaps = calculateSkillGaps(profile);
    const roadmap = generatePersonalizedRoadmap(profile, gaps);
    appStateStore.setRoadmap(roadmap);

    return NextResponse.json({
      roadmap,
      message: 'Personalized roadmap successfully generated.'
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
