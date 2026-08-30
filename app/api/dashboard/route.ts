import { NextResponse } from 'next/server';
import { appStateStore } from '@/lib/engine/stateStore';
import { calculateSkillGaps } from '@/lib/engine/skillGap';
import { rankRecommendations } from '@/lib/engine/recommender';
import { DashboardData } from '@/lib/types';

export async function GET() {
  try {
    const profile = appStateStore.getProfile();
    const skillGaps = calculateSkillGaps(profile);

    // Current phase
    const currentPhase =
      profile.roadmap?.phases.find((p) => p.status === 'in_progress') ||
      profile.roadmap?.phases[0] ||
      null;

    // Next best action
    let nextBestAction = null;
    if (currentPhase) {
      nextBestAction =
        currentPhase.resources.find((r) => r.status === 'remedial' || r.status === 'in_progress' || r.status === 'pending') ||
        currentPhase.resources[0] ||
        null;
    }

    if (!nextBestAction) {
      const topRecs = rankRecommendations(profile, skillGaps, undefined, 1);
      nextBestAction = topRecs[0] || null;
    }

    // Recent activity list
    const recentActivity = [];
    if (profile.assessment_results && profile.assessment_results.length > 0) {
      const latestAss = profile.assessment_results[0];
      recentActivity.push({
        id: `act-ass-${Date.now()}`,
        type: 'assessment' as const,
        title: `Completed ${latestAss.assessmentTitle}`,
        timestamp: 'Just now',
        meta: `Score: ${latestAss.overallScore}% (${latestAss.weakAreas.length} weak areas found)`
      });
    }

    if (profile.roadmap?.adaptationHistory && profile.roadmap.adaptationHistory.length > 0) {
      const latestAdap = profile.roadmap.adaptationHistory[0];
      recentActivity.push({
        id: `act-adap-${Date.now()}`,
        type: 'roadmap_adapted' as const,
        title: 'Roadmap Dynamically Adapted',
        timestamp: 'Recent',
        meta: latestAdap.changes[0] || latestAdap.reason
      });
    }

    recentActivity.push({
      id: `act-res-1`,
      type: 'resource_completed' as const,
      title: 'Completed: Python for Data Analysis',
      timestamp: 'Yesterday',
      meta: '4 hours logged'
    });

    const recentAdaptiveChange =
      profile.roadmap?.adaptationHistory && profile.roadmap.adaptationHistory.length > 0
        ? profile.roadmap.adaptationHistory[0]
        : null;

    const data: DashboardData = {
      profile,
      overallReadiness: skillGaps.overallReadiness,
      currentPhase,
      nextBestAction,
      skillGaps,
      recentActivity,
      recentAdaptiveChange
    };

    return NextResponse.json(data);
  } catch (error: any) {
    console.error('Dashboard error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
