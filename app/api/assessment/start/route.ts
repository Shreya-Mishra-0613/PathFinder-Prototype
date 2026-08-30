import { NextRequest, NextResponse } from 'next/server';
import { ASSESSMENTS_DATA } from '@/lib/data/seedData';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { assessmentId } = body;

    const assessment = ASSESSMENTS_DATA.find((a) => a.id === assessmentId) || ASSESSMENTS_DATA[0];

    // Strip out correctOptionId to prevent cheating in active session
    const safeQuestions = assessment.questions.map((q) => ({
      id: q.id,
      subSkill: q.subSkill,
      question: q.question,
      codeSnippet: q.codeSnippet,
      options: q.options,
      difficulty: q.difficulty
    }));

    return NextResponse.json({
      assessment: {
        id: assessment.id,
        title: assessment.title,
        domain: assessment.domain,
        targetSkills: assessment.targetSkills,
        description: assessment.description,
        estimatedMinutes: assessment.estimatedMinutes,
        questions: safeQuestions
      }
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
