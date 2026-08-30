'use client';

import React from 'react';
import {
  Compass,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Clock,
  BookOpen,
  Layers,
  Flame,
  Info,
  TrendingUp,
  Target
} from 'lucide-react';
import { DashboardData, RecommendedResource } from '@/lib/types';

interface DashboardViewProps {
  data: DashboardData | null;
  onOpenBreakdown: (item: RecommendedResource) => void;
  onOpenFeedback: (resource: any) => void;
  onNavigateTab: (tab: string) => void;
  onStartAssessment: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  data,
  onOpenBreakdown,
  onOpenFeedback,
  onNavigateTab,
  onStartAssessment
}) => {
  if (!data) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="text-center text-stone-500 text-sm">
          Loading learning dashboard...
        </div>
      </div>
    );
  }

  const { profile, overallReadiness, currentPhase, nextBestAction, skillGaps, recentAdaptiveChange } = data;
  const readinessPct = Math.round(overallReadiness * 100);

  return (
    <div className="space-y-6">
      {/* Top Banner: Welcome & Goal Summary */}
      <div className="relative overflow-hidden rounded-2xl bg-slate-900 text-slate-100 p-6 md:p-8 shadow-xs border border-slate-800">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1 rounded-md bg-indigo-500/20 border border-indigo-400/30 px-2.5 py-0.5 text-xs font-semibold text-indigo-300">
                <Flame className="h-3.5 w-3.5 text-indigo-400" />
                Target: {profile.target_role}
              </span>
              <span className="text-xs text-slate-400">
                • {profile.daily_available_minutes} min/day • {profile.learning_style}
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
              Welcome back, {profile.name}.
            </h1>
            <p className="mt-2 text-xs md:text-sm text-slate-300 leading-relaxed font-sans">
              Goal: &ldquo;{profile.goal}&rdquo;
            </p>
          </div>

          {/* Readiness Gauge Widget */}
          <div className="flex items-center gap-4 bg-slate-800/90 rounded-xl p-4 border border-slate-700 shrink-0 shadow-xs">
            <div className="relative flex h-16 w-16 items-center justify-center">
              <svg className="h-full w-full -rotate-90 transform" viewBox="0 0 36 36">
                <path
                  className="text-slate-700"
                  strokeWidth="3.5"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-indigo-400 transition-all duration-1000 ease-out"
                  strokeDasharray={`${readinessPct}, 100`}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <span className="absolute text-base font-bold text-white">
                {readinessPct}%
              </span>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-200">Role Readiness</p>
              <p className="text-[11px] text-slate-400">
                {skillGaps.skillGaps.length} target skills tracked
              </p>
              <button
                onClick={() => onNavigateTab('skills')}
                className="mt-1 flex items-center gap-1 text-[11px] font-semibold text-indigo-400 hover:text-indigo-300"
              >
                <span>View Skill Gaps</span>
                <ArrowRight className="h-2.5 w-2.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Adaptive Change Notification Alert (if any) */}
      {recentAdaptiveChange && (
        <div className="flex items-start justify-between rounded-xl bg-indigo-50/90 p-4 border border-indigo-200 text-indigo-950">
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white shrink-0 shadow-2xs">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-indigo-900">
                  Dynamic Adaptation Active
                </span>
                <span className="text-[11px] text-indigo-700/80 font-medium">• Path Adjusted</span>
              </div>
              <p className="text-xs text-indigo-900/90 mt-0.5 leading-relaxed">
                {recentAdaptiveChange.reason}
              </p>
            </div>
          </div>
          <button
            onClick={() => onNavigateTab('roadmap')}
            className="hidden sm:flex items-center gap-1 text-xs font-semibold text-indigo-800 hover:underline shrink-0 pl-3"
          >
            <span>Inspect Roadmap</span>
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>
      )}

      {/* Primary Grid: Next Best Action & Current Focus */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Next Best Action Card (2 cols) */}
        <div className="lg:col-span-2 rounded-2xl bg-white p-6 shadow-xs border border-slate-200">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 border border-indigo-100">
                <Compass className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Next Recommended Action
                </h2>
                <p className="text-[11px] text-slate-500">
                  Calculated by 7-signal hybrid recommender
                </p>
              </div>
            </div>

            {nextBestAction && (
              <button
                id="btn-inspect-score"
                onClick={() => onOpenBreakdown(nextBestAction)}
                className="flex items-center gap-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 px-2.5 py-1 text-xs font-semibold text-indigo-700 border border-indigo-100 transition-colors"
              >
                <Sparkles className="h-3 w-3 text-indigo-600" />
                <span>Why this? ({Math.round(nextBestAction.score * 100)}% match)</span>
              </button>
            )}
          </div>

          {nextBestAction ? (
            <div className="mt-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`rounded-md px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${
                      nextBestAction.status === 'remedial'
                        ? 'bg-rose-50 text-rose-700 border border-rose-200'
                        : 'bg-slate-100 text-slate-700 border border-slate-200'
                    }`}>
                      {nextBestAction.status === 'remedial' ? '⚡ Remedial Reinforcement' : nextBestAction.resource.type}
                    </span>
                    <span className="text-xs text-slate-500">
                      • {nextBestAction.resource.estimated_minutes} mins
                    </span>
                    <span className="text-xs text-slate-500">
                      • {nextBestAction.resource.difficulty}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900">
                    {nextBestAction.resource.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed max-w-xl">
                    {nextBestAction.resource.description}
                  </p>
                </div>
              </div>

              {/* Rationale snippet */}
              <div className="rounded-xl bg-slate-50 p-3.5 border border-slate-200 text-xs text-slate-700">
                <span className="font-semibold text-slate-900">Pedagogical Rationale:</span>{' '}
                {nextBestAction.reason}
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={nextBestAction.resource.external_url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 transition-colors shadow-xs"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Launch Resource</span>
                </a>

                <button
                  onClick={() => onOpenFeedback(nextBestAction.resource)}
                  className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-2xs"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-slate-500" />
                  <span>Mark Done / Log Feedback</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-6 text-center py-8 text-xs text-slate-500">
              No pending action found. You have completed the roadmap!
            </div>
          )}
        </div>

        {/* Diagnostic Assessment Card (1 col) */}
        <div className="rounded-2xl bg-slate-900 text-white p-6 shadow-xs border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-white font-bold text-xs">
                <Target className="h-4 w-4" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
                Diagnostic Engine
              </span>
            </div>

            <h3 className="text-lg font-bold leading-snug">
              Verify & Accelerate Path
            </h3>
            <p className="mt-2 text-xs text-slate-300 leading-relaxed font-sans">
              Take the 5-minute SQL & Querying diagnostic assessment. SkillRoute analyzes your sub-skill error patterns and automatically adapts your learning roadmap.
            </p>

            {profile.assessment_results && profile.assessment_results.length > 0 && (
              <div className="mt-4 rounded-xl bg-slate-800 p-3 border border-slate-700 text-xs">
                <p className="font-semibold text-slate-200">Latest Result:</p>
                <p className="text-slate-400 mt-0.5">
                  {profile.assessment_results[0].assessmentTitle}:{' '}
                  <span className="text-indigo-400 font-bold">
                    {profile.assessment_results[0].overallScore}%
                  </span>
                </p>
              </div>
            )}
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800">
            <button
              id="btn-start-diagnostic"
              onClick={onStartAssessment}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-indigo-500 transition-colors shadow-xs"
            >
              <span>Take Diagnostic Assessment</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Second Row: Top Priority Skill Gaps & Prerequisite Blockers */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Priority Gaps */}
        <div className="lg:col-span-2 rounded-2xl bg-white p-6 shadow-xs border border-slate-200">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                High Priority Skill Gaps
              </h3>
              <p className="text-[11px] text-slate-500">
                Ranked by gap size, prerequisite readiness, and {profile.target_role} importance
              </p>
            </div>
            <button
              onClick={() => onNavigateTab('skills')}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
            >
              <span>Full Graph</span>
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>

          <div className="mt-4 space-y-3">
            {skillGaps.skillGaps.slice(0, 4).map((gap) => {
              const currentPct = Math.round(gap.currentLevel * 100);
              const targetPct = Math.round(gap.requiredLevel * 100);

              return (
                <div key={gap.skillId} className="rounded-xl bg-slate-50 p-3.5 border border-slate-200">
                  <div className="flex items-center justify-between mb-1.5">
                    <div>
                      <span className="font-semibold text-xs text-slate-900">{gap.skillName}</span>
                      <span className="text-[10px] text-slate-500 ml-2">({gap.category})</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-slate-500">Current: <b>{currentPct}%</b></span>
                      <span className="text-slate-400">/</span>
                      <span className="text-slate-900 font-semibold">Target: <b>{targetPct}%</b></span>
                    </div>
                  </div>

                  {/* Dual bar */}
                  <div className="relative h-2 w-full rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className="absolute top-0 left-0 h-full bg-slate-300 rounded-full"
                      style={{ width: `${targetPct}%` }}
                    />
                    <div
                      className="absolute top-0 left-0 h-full bg-indigo-600 rounded-full transition-all duration-500"
                      style={{ width: `${currentPct}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between mt-2 text-[11px]">
                    <span className="text-slate-500">
                      Gap: <b className="text-rose-600">{Math.round(gap.gap * 100)}%</b>
                    </span>
                    {gap.isBlocker && (
                      <span className="inline-flex items-center gap-1 text-amber-700 font-semibold">
                        <AlertTriangle className="h-3 w-3" />
                        Prerequisite Blocker
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Current Active Phase Summary */}
        <div className="rounded-2xl bg-white p-6 shadow-xs border border-slate-200 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
              <BookOpen className="h-4 w-4 text-indigo-600" />
              <h3 className="text-base font-bold text-slate-900">
                Active Roadmap Phase
              </h3>
            </div>

            {currentPhase ? (
              <div className="mt-4 space-y-3">
                <span className="inline-flex rounded-md bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                  {currentPhase.title}
                </span>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {currentPhase.objective}
                </p>

                <div className="rounded-xl bg-slate-50 p-3 border border-slate-200 text-xs">
                  <p className="font-semibold text-slate-800">Upcoming Milestone:</p>
                  <p className="text-slate-600 mt-0.5 text-[11px]">
                    {currentPhase.milestone.title}
                  </p>
                </div>

                <div className="text-[11px] text-slate-500">
                  Estimated duration: <b>{currentPhase.estimatedHours} study hours</b>
                </div>
              </div>
            ) : (
              <p className="mt-4 text-xs text-slate-500">No active phase.</p>
            )}
          </div>

          <button
            onClick={() => onNavigateTab('roadmap')}
            className="mt-6 w-full flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-100 hover:border-slate-300 transition-colors shadow-2xs"
          >
            <span>Open Full Roadmap</span>
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>
      </div>
    </div>
  );
};
