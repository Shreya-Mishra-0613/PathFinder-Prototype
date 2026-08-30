import { NextRequest, NextResponse } from 'next/server';
import { appStateStore } from '@/lib/engine/stateStore';
import { ResourceFeedback } from '@/lib/types';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { resourceId, feedbackType, comment } = body;

    if (!resourceId || !feedbackType) {
      return NextResponse.json({ error: 'resourceId and feedbackType required' }, { status: 400 });
    }

    const feedbackItem: ResourceFeedback = {
      id: `fb-${Date.now()}`,
      resourceId,
      feedbackType,
      comment,
      createdAt: new Date().toISOString()
    };

    appStateStore.addFeedback(feedbackItem);

    return NextResponse.json({
      success: true,
      feedback: feedbackItem,
      profile: appStateStore.getProfile()
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
