'use client';

import React, { useState } from 'react';
import {
  BookOpen,
  Sparkles,
  CheckCircle2,
  Lock,
  Clock,
  ExternalLink,
  RotateCcw,
  Target,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  Zap,
  Award
} from 'lucide-react';
import { RecommendedResource, Roadmap, RoadmapPhase } from '@/lib/types';

interface RoadmapViewProps {
  roadmap: Roadmap | null;
  onOpenBreakdown: (item: RecommendedResource) => void;
  onOpenFeedback: (resource: any) => void;
  onReplanRoadmap: () => Promise<void>;
}

export const RoadmapView: React.FC<RoadmapViewProps> = ({
  roadmap,
  onOpenBreakdown,
  onOpenFeedback,
  onReplanRoadmap
}) => {
  const [replanning, setReplanning] = useState<boolean>(false);
  const [expandedPhases, setExpandedPhases] = useState<Record<string, boolean>>({
    'phase-da-1': true,
    'phase-da-2': true,
    'phase-da-3': true,
    'phase-da-4': true,
    'phase-da-5': true
  });

  if (!roadmap) {
    return (
      <div className="flex h-96 items-center justify-center text-xs text-stone-500">
        No roadmap generated. Use the Goal setup or reset demo.
      </div>
    );
  }

  const togglePhase = (id: string) => {
    setExpandedPhases((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleReplan = async () => {
    setReplanning(true);
    try {
      await onReplanRoadmap();
    } finally {
      setReplanning(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Replan Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-white p-6 shadow-xs border border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-900">
              Personalized Learning Roadmap
            </h1>
            {roadmap.adaptationCount > 0 && (
              <span className="inline-flex items-center gap-1 rounded-md bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700 border border-indigo-200">
                <Sparkles className="h-3 w-3" />
                Adapted {roadmap.adaptationCount}x
              </span>
            )}
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Target Role: <span className="font-semibold text-slate-800">{roadmap.targetRole}</span> • Total Estimated Effort:{' '}
            <span className="font-semibold text-slate-800">{roadmap.totalHours} hours (~{roadmap.estimatedDurationWeeks} weeks)</span>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleReplan}
            disabled={replanning}
            className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 hover:border-slate-300 disabled:opacity-50 transition-colors shadow-2xs"
          >
            <RotateCcw className={`h-3.5 w-3.5 ${replanning ? 'animate-spin' : ''}`} />
            <span>{replanning ? 'Recalculating...' : 'Re-rank & Replan'}</span>
          </button>
        </div>
      </div>

      {/* Dynamic Adaptation History Log (if any) */}
      {roadmap.adaptationHistory && roadmap.adaptationHistory.length > 0 && (
        <div className="rounded-xl bg-indigo-50/70 p-4 border border-indigo-200 text-xs">
          <div className="flex items-center gap-2 font-semibold text-indigo-950 mb-1">
            <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
            <span>Dynamic Adaptation Log ({roadmap.adaptationHistory.length} events)</span>
          </div>
          <div className="space-y-1.5 text-indigo-900 mt-2">
            {roadmap.adaptationHistory.slice(0, 2).map((item, idx) => (
              <div key={idx} className="rounded-lg bg-white p-2.5 border border-indigo-100 shadow-2xs">
                <p className="font-medium text-slate-900">{item.reason}</p>
                <ul className="list-disc list-inside text-[11px] text-slate-600 mt-1 space-y-0.5">
                  {item.changes.map((c, cIdx) => (
                    <li key={cIdx}>{c}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Phases Timeline */}
      <div className="space-y-6">
        {roadmap.phases.map((phase) => {
          const isExpanded = expandedPhases[phase.id] ?? true;
          const isCompleted = phase.status === 'completed';
          const isInProgress = phase.status === 'in_progress';
          const isLocked = phase.status === 'locked';

          return (
            <div
              key={phase.id}
              className={`rounded-2xl border transition-all ${
                isInProgress
                  ? 'border-indigo-500 bg-white shadow-xs ring-1 ring-indigo-500/20'
                  : isCompleted
                  ? 'border-emerald-200 bg-slate-50/60'
                  : 'border-slate-200 bg-white'
              }`}
            >
              {/* Phase Header */}
              <div
                onClick={() => togglePhase(phase.id)}
                className="flex items-center justify-between p-6 cursor-pointer select-none"
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold shrink-0 ${
                      isCompleted
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : isInProgress
                        ? 'bg-indigo-600 text-white shadow-2xs'
                        : 'bg-slate-100 text-slate-500 border border-slate-200'
                    }`}
                  >
                    {isCompleted ? <CheckCircle2 className="h-5 w-5" /> : phase.phaseNumber}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-lg font-bold text-slate-900">
                        {phase.title}
                      </h2>
                      <span
                        className={`rounded-md px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                          isCompleted
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : isInProgress
                            ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                            : 'bg-slate-100 text-slate-600 border border-slate-200'
                        }`}
                      >
                        {phase.status.replace('_', ' ')}
                      </span>
                    </div>

                    <p className="mt-1 text-xs text-slate-600 leading-relaxed max-w-2xl">
                      {phase.objective}
                    </p>

                    <div className="mt-2 flex flex-wrap items-center gap-1.5">
                      {phase.skills.map((s, idx) => (
                        <span
                          key={idx}
                          className="rounded-md bg-slate-100 border border-slate-200 px-2 py-0.5 text-[11px] font-medium text-slate-700"
                        >
                          {s}
                        </span>
                      ))}
                      <span className="text-[11px] text-slate-400 ml-2">
                        • {phase.estimatedHours} hrs
                      </span>
                    </div>
                  </div>
                </div>

                <button className="text-slate-400 hover:text-slate-700 p-2">
                  {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                </button>
              </div>

              {/* Phase Content (Expanded) */}
              {isExpanded && (
                <div className="border-t border-slate-100 p-6 pt-4 space-y-4">
                  {/* Milestone Card */}
                  <div className="flex items-center justify-between rounded-xl bg-slate-50 p-4 border border-slate-200">
                    <div className="flex items-center gap-3">
                      <Award className="h-5 w-5 text-indigo-600 shrink-0" />
                      <div>
                        <span className="text-xs font-bold text-slate-900">
                          Milestone: {phase.milestone.title}
                        </span>
                        <p className="text-[11px] text-slate-600 mt-0.5">
                          {phase.milestone.description}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`text-xs font-semibold ${
                        phase.milestone.completed ? 'text-emerald-700' : 'text-slate-500'
                      }`}
                    >
                      {phase.milestone.completed ? 'Verified ✓' : 'In Progress'}
                    </span>
                  </div>

                  {/* Resource Cards */}
                  <div className="space-y-3">
                    {phase.resources.map((rec) => {
                      const isRemedial = rec.status === 'remedial' || rec.resource.tags.includes('remedial');
                      const isRecDone = rec.status === 'completed';

                      return (
                        <div
                          key={rec.resource.id}
                          className={`rounded-xl p-4 transition-all border ${
                            isRemedial
                              ? 'bg-rose-50/70 border-rose-200 shadow-2xs'
                              : isRecDone
                              ? 'bg-slate-50 border-slate-200 text-slate-600'
                              : 'bg-white border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                            <div className="space-y-1">
                              <div className="flex flex-wrap items-center gap-2">
                                {isRemedial && (
                                  <span className="inline-flex items-center gap-1 rounded-md bg-rose-100 border border-rose-200 px-2 py-0.5 text-[10px] font-bold text-rose-800 animate-pulse">
                                    <Zap className="h-3 w-3" />
                                    Dynamic Remedial Drill
                                  </span>
                                )}
                                <span className="rounded-md bg-slate-100 border border-slate-200 px-2 py-0.5 text-[10px] font-medium text-slate-700 uppercase">
                                  {rec.resource.type}
                                </span>
                                <span className="text-[11px] text-slate-500">
                                  • {rec.resource.estimated_minutes} min
                                </span>
                                <span className="text-[11px] text-slate-500">
                                  • {rec.resource.difficulty}
                                </span>
                                {rec.resource.provider && (
                                  <span className="text-[11px] text-slate-400">
                                    via {rec.resource.provider}
                                  </span>
                                )}
                              </div>

                              <h3
                                className={`text-sm font-bold ${
                                  isRecDone ? 'line-through text-slate-500' : 'text-slate-900'
                                }`}
                              >
                                {rec.resource.title}
                              </h3>
                              <p className="text-xs text-slate-600 line-clamp-2 max-w-2xl">
                                {rec.resource.description}
                              </p>
                            </div>

                            {/* Actions */}
                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                onClick={() => onOpenBreakdown(rec)}
                                className="flex items-center gap-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 border border-indigo-100 px-2.5 py-1.5 text-xs font-semibold text-indigo-700 transition-colors"
                              >
                                <Sparkles className="h-3 w-3 text-indigo-600" />
                                <span>{Math.round(rec.score * 100)}% Match</span>
                              </button>

                              <a
                                href={rec.resource.external_url}
                                target="_blank"
                                rel="noreferrer"
                                className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-50"
                                title="Open Resource External URL"
                              >
                                <ExternalLink className="h-3.5 w-3.5" />
                              </a>

                              <button
                                onClick={() => onOpenFeedback(rec.resource)}
                                className={`flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                                  isRecDone
                                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                    : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-2xs'
                                }`}
                              >
                                <CheckCircle2 className="h-3 w-3" />
                                <span>{isRecDone ? 'Done' : 'Action / Done'}</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
