import { NextRequest, NextResponse } from 'next/server';
import { analyzeLearnerGoalWithAI } from '@/lib/ai/geminiClient';
import { appStateStore } from '@/lib/engine/stateStore';
import { calculateSkillGaps } from '@/lib/engine/skillGap';
import { generatePersonalizedRoadmap } from '@/lib/engine/roadmapGenerator';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { goalText, learnerName = 'Alex' } = body;

    if (!goalText || typeof goalText !== 'string') {
      return NextResponse.json({ error: 'goalText is required' }, { status: 400 });
    }

    const analysis = await analyzeLearnerGoalWithAI(goalText);

    // Build or update profile
    const currentProf = appStateStore.getProfile();
    const updatedSkills = { ...currentProf.current_skill_levels };

    for (const [skillId, info] of Object.entries(analysis.skills)) {
      updatedSkills[skillId] = {
        level: info.level,
        confidence: info.confidence,
        source: info.source,
        lastUpdated: new Date().toISOString()
      };
    }

    const updatedProfile = appStateStore.updateProfile({
      name: learnerName,
      goal: analysis.goal,
      target_role: analysis.target_role,
      experience_level: analysis.experience_level,
      learning_style: analysis.preferences.learning_style,
      daily_available_minutes: analysis.preferences.daily_minutes,
      interests: analysis.preferences.interests,
      current_skill_levels: updatedSkills
    });

    const skillGaps = calculateSkillGaps(updatedProfile);
    const newRoadmap = generatePersonalizedRoadmap(updatedProfile, skillGaps);
    appStateStore.setRoadmap(newRoadmap);

    return NextResponse.json({
      analysis,
      profile: appStateStore.getProfile(),
      skillGaps,
      roadmap: newRoadmap
    });
  } catch (error: any) {
    console.error('Profile analyze error:', error);
    return NextResponse.json({ error: error.message || 'Internal server error' }, { status: 500 });
  }
}
