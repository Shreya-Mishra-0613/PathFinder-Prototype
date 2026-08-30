import { NextRequest, NextResponse } from 'next/server';
import { appStateStore } from '@/lib/engine/stateStore';

export async function GET() {
  try {
    const profile = appStateStore.getProfile();
    return NextResponse.json({ profile });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const updated = appStateStore.updateProfile(body);
    return NextResponse.json({ profile: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
