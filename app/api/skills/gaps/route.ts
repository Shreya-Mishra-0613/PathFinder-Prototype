import { NextResponse } from 'next/server';
import { appStateStore } from '@/lib/engine/stateStore';
import { calculateSkillGaps } from '@/lib/engine/skillGap';

export async function GET() {
  try {
    const profile = appStateStore.getProfile();
    const gaps = calculateSkillGaps(profile);
    return NextResponse.json({ gaps });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
