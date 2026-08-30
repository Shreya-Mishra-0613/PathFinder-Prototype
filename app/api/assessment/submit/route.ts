import { NextRequest, NextResponse } from 'next/server';
import { appStateStore } from '@/lib/engine/stateStore';
import { evaluateAssessment } from '@/lib/engine/assessmentEngine';
import { replanRoadmapFromAssessment } from '@/lib/engine/adaptiveReplanner';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { assessmentId, answers } = body;

    if (!assessmentId || !answers) {
      return NextResponse.json({ error: 'assessmentId and answers map required' }, { status: 400 });
    }

    const currentProfile = appStateStore.getProfile();
    const assessmentResult = evaluateAssessment(assessmentId, answers, currentProfile);

    // Apply adaptive replanning if weak areas exist or skill levels changed
    const adaptation = replanRoadmapFromAssessment(currentProfile, assessmentResult);

    // Persist changes in store
    appStateStore.updateProfile(adaptation.updatedProfile);
    appStateStore.setRoadmap(adaptation.updatedRoadmap);

    return NextResponse.json({
      assessmentResult,
      adaptationNotice: adaptation.adaptationNotice,
      updatedProfile: appStateStore.getProfile(),
      updatedRoadmap: adaptation.updatedRoadmap
    });
  } catch (error: any) {
    console.error('Assessment submit error:', error);
    return NextResponse.json({ error: error.message || 'Internal server error' }, { status: 500 });
  }
}
