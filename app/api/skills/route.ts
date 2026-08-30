import { NextResponse } from 'next/server';
import { SKILLS_DATA, ROLE_TARGET_PROFILES } from '@/lib/data/seedData';
import { skillGraph } from '@/lib/engine/graph';

export async function GET() {
  try {
    const skills = skillGraph.getAllSkills();
    return NextResponse.json({
      skills,
      roleTargets: ROLE_TARGET_PROFILES,
      totalCount: skills.length
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
