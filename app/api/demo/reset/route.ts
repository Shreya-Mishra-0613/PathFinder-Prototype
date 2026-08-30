import { NextResponse } from 'next/server';
import { appStateStore } from '@/lib/engine/stateStore';

export async function POST() {
  try {
    const freshProfile = appStateStore.resetToDemo();
    return NextResponse.json({
      success: true,
      message: 'Reset to demo learner Alex (Data Analyst path) successfully.',
      profile: freshProfile
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
