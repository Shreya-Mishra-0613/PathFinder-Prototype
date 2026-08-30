'use client';

import React, { useState } from 'react';
import {
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ArrowRight,
  RotateCcw,
  BookOpen,
  Zap,
  Layers,
  HelpCircle
} from 'lucide-react';
import { AssessmentDefinition, AssessmentSubmissionResult, LearnerProfile } from '@/lib/types';
import { ASSESSMENTS_DATA } from '@/lib/data/seedData';

interface AssessmentsViewProps {
  profile: LearnerProfile | null;
  onSubmitAssessment: (assessmentId: string, answers: Record<string, string>) => Promise<AssessmentSubmissionResult>;
  onNavigateRoadmap: () => void;
}

export const AssessmentsView: React.FC<AssessmentsViewProps> = ({
  profile,
  onSubmitAssessment,
  onNavigateRoadmap
}) => {
  const activeAssessment = ASSESSMENTS_DATA[0]; // SQL Diagnostic Assessment
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [result, setResult] = useState<AssessmentSubmissionResult | null>(
    profile?.assessment_results?.[0] || null
  );

  const handleSelectOption = (questionId: string, optionId: string) => {
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionId }));
  };

  // Preset 1: Simulate Alex failing JOINs and Subqueries (demonstrates dynamic adaptation)
  const handleLoadWeakSqlScenario = () => {
    setSelectedAnswers({
      'q-sql-1': 'b', // Correct: SELECT WHERE
      'q-sql-2': 'a', // INCORRECT: JOINs (selects full outer join instead of INNER JOIN)
      'q-sql-3': 'b', // INCORRECT: JOINs (selects cross join logic)
      'q-sql-4': 'c', // Correct: Aggregation HAVING
      'q-sql-5': 'a', // INCORRECT: Subqueries (confuses IN with correlated subquery)
      'q-sql-6': 'a', // INCORRECT: CTEs (confuses RECURSIVE syntax)
      'q-sql-7': 'a'  // INCORRECT: Window functions
    });
  };

  // Preset 2: Mastered
  const handleLoadMasteredScenario = () => {
    setSelectedAnswers({
      'q-sql-1': 'b',
      'q-sql-2': 'c',
      'q-sql-3': 'a',
      'q-sql-4': 'c',
      'q-sql-5': 'b',
      'q-sql-6': 'b',
      'q-sql-7': 'c'
    });
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const res = await onSubmitAssessment(activeAssessment.id, selectedAnswers);
      setResult(res);
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetQuiz = () => {
    setSelectedAnswers({});
    setResult(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-2xl bg-white p-6 shadow-xs border border-slate-200">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700 border border-indigo-200">
                Diagnostic & Adaptive Evaluation
              </span>
              <span className="text-xs text-slate-500">• 7 Questions • ~10 mins</span>
            </div>
            <h1 className="mt-1 text-2xl font-bold text-slate-900">
              {activeAssessment.title}
            </h1>
            <p className="mt-1 text-xs text-slate-600 max-w-2xl leading-relaxed">
              {activeAssessment.description}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {!result && (
              <>
                <button
                  id="btn-scenario-weak-joins"
                  onClick={handleLoadWeakSqlScenario}
                  title="Prefill answers demonstrating weak JOINs & Subqueries to trigger roadmap adaptation"
                  className="rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 transition-colors shadow-2xs"
                >
                  ⚡ Simulate Weak JOINs Scenario
                </button>
                <button
                  onClick={handleLoadMasteredScenario}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors"
                >
                  Prefill All Correct
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Results Card if already evaluated */}
      {result && (
        <div className="rounded-2xl bg-white p-6 shadow-xs border border-slate-200 space-y-6 animate-in fade-in zoom-in-95 duration-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <span
                className={`rounded-md px-3 py-1 text-xs font-bold border ${
                  result.passed
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-amber-50 text-amber-800 border-amber-200'
                }`}
              >
                Diagnostic Complete: {result.overallScore}% Overall Score
              </span>
              <h2 className="text-xl font-bold text-slate-900 mt-2">
                Sub-Skill Diagnostic Breakdown
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleResetQuiz}
                className="flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 shadow-2xs"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Retake Quiz</span>
              </button>
              <button
                onClick={onNavigateRoadmap}
                className="flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 shadow-2xs"
              >
                <span>View Adapted Roadmap</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* AI Pedagogical Feedback Advice */}
          <div className="rounded-xl bg-slate-50 p-4 border border-slate-200 text-xs text-slate-800 leading-relaxed">
            <span className="font-bold text-slate-900">Diagnostic Summary:</span>{' '}
            {result.feedbackAdvice}
          </div>

          {/* Sub-skill scores list */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {result.subSkillScores.map((sub, idx) => (
              <div
                key={idx}
                className={`rounded-xl p-4 border ${
                  sub.status === 'weak'
                    ? 'bg-rose-50/80 border-rose-200'
                    : sub.status === 'mastered'
                    ? 'bg-emerald-50/80 border-emerald-200'
                    : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-xs text-slate-900">
                    {sub.subSkill}
                  </span>
                  <span
                    className={`font-bold text-xs ${
                      sub.status === 'weak'
                        ? 'text-rose-700'
                        : sub.status === 'mastered'
                        ? 'text-emerald-700'
                        : 'text-amber-700'
                    }`}
                  >
                    {sub.percentage}% ({sub.correct}/{sub.total} correct)
                  </span>
                </div>

                <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className={`h-full ${
                      sub.status === 'weak'
                        ? 'bg-rose-500'
                        : sub.status === 'mastered'
                        ? 'bg-emerald-500'
                        : 'bg-amber-500'
                    }`}
                    style={{ width: `${sub.percentage}%` }}
                  />
                </div>

                <p className="text-[11px] text-slate-500 mt-2">
                  Status:{' '}
                  <span className="font-semibold uppercase tracking-wider text-slate-800">
                    {sub.status}
                  </span>
                  {sub.status === 'weak' && ' — Remedial drill inserted into active roadmap'}
                </p>
              </div>
            ))}
          </div>

          {/* Skill Delta Updates Table */}
          <div className="rounded-xl bg-slate-50 p-4 border border-slate-200">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
              Proficiency Deltas Applied (40% prior + 60% assessment formula)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              {result.skillDeltas.map((d) => (
                <div key={d.skillId} className="rounded-lg bg-white p-3 border border-slate-200 shadow-2xs">
                  <p className="font-semibold text-slate-900 line-clamp-1">{d.skillName}</p>
                  <div className="mt-1 flex items-center justify-between text-[11px]">
                    <span className="text-slate-500">{Math.round(d.previousLevel * 100)}% → {Math.round(d.newLevel * 100)}%</span>
                    <span className={`font-bold ${d.delta >= 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                      {d.delta >= 0 ? `+${Math.round(d.delta * 100)}%` : `${Math.round(d.delta * 100)}%`}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Quiz Questions Form */}
      {!result && (
        <div className="space-y-4">
          {activeAssessment.questions.map((q, qIndex) => {
            const selectedOpt = selectedAnswers[q.id];

            return (
              <div
                key={q.id}
                className="rounded-2xl bg-white p-6 shadow-xs border border-slate-200 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-slate-900 text-white text-xs font-bold">
                      {qIndex + 1}
                    </span>
                    <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-200">
                      {q.subSkill}
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-400 capitalize">{q.difficulty}</span>
                </div>

                <h3 className="text-sm md:text-base font-bold text-slate-900 leading-snug">
                  {q.question}
                </h3>

                {q.codeSnippet && (
                  <pre className="rounded-xl bg-slate-900 text-indigo-200 p-3.5 text-xs overflow-x-auto font-mono">
                    <code>{q.codeSnippet}</code>
                  </pre>
                )}

                <div className="space-y-2 pt-2">
                  {q.options.map((opt) => {
                    const isSelected = selectedOpt === opt.id;

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleSelectOption(q.id, opt.id)}
                        className={`w-full flex items-start gap-3 rounded-xl p-3.5 text-left border transition-all text-xs ${
                          isSelected
                            ? 'bg-indigo-50 border-indigo-500 text-slate-900 shadow-2xs ring-1 ring-indigo-500/20'
                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <span
                          className={`flex h-5 w-5 items-center justify-center rounded-md text-[11px] font-bold shrink-0 mt-0.5 ${
                            isSelected
                              ? 'bg-indigo-600 text-white'
                              : 'bg-slate-200 text-slate-600'
                          }`}
                        >
                          {opt.id.toUpperCase()}
                        </span>
                        <span className="leading-relaxed">{opt.text}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}

          <div className="sticky bottom-4 z-20 flex justify-end">
            <button
              id="btn-submit-assessment"
              type="button"
              disabled={submitting || Object.keys(selectedAnswers).length < activeAssessment.questions.length}
              onClick={handleSubmit}
              className="flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-xs font-bold text-white shadow-lg hover:bg-indigo-700 disabled:opacity-50 transition-all"
            >
              {submitting ? (
                <span>Grading & Adapting Roadmap...</span>
              ) : (
                <>
                  <span>Submit Diagnostic & Update Path ({Object.keys(selectedAnswers).length}/{activeAssessment.questions.length})</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
