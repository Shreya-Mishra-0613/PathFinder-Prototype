import { NextResponse } from 'next/server';
import { appStateStore } from '@/lib/engine/stateStore';

export async function GET() {
  try {
    const profile = appStateStore.getProfile();
    return NextResponse.json({
      roadmap: profile.roadmap || null
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
