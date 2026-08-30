'use client';

import React from 'react';
import { X, Sparkles, Target, Zap, CheckCircle, Brain, Sliders, ThumbsUp } from 'lucide-react';
import { RecommendedResource } from '@/lib/types';

interface ScoreBreakdownModalProps {
  item: RecommendedResource | null;
  onClose: () => void;
}

export const ScoreBreakdownModal: React.FC<ScoreBreakdownModalProps> = ({ item, onClose }) => {
  if (!item) return null;

  const { breakdown, resource, score, reason, targetSkillGap } = item;

  const signals = [
    {
      label: 'Skill Gap Match',
      weight: '25%',
      value: breakdown.skill_gap_match,
      color: 'bg-rose-500',
      icon: Target,
      desc: 'Addresses identified proficiency deficits'
    },
    {
      label: 'Goal Relevance',
      weight: '20%',
      value: breakdown.goal_relevance,
      color: 'bg-amber-500',
      icon: Zap,
      desc: 'Aligned with target career roadmap'
    },
    {
      label: 'Prerequisite Fit',
      weight: '15%',
      value: breakdown.prerequisite_fit,
      color: 'bg-emerald-500',
      icon: CheckCircle,
      desc: 'Foundational prerequisites satisfied in DAG'
    },
    {
      label: 'Semantic Similarity',
      weight: '15%',
      value: breakdown.semantic_similarity,
      color: 'bg-blue-500',
      icon: Brain,
      desc: 'Content overlap with learner stated interests'
    },
    {
      label: 'Learning Preference Match',
      weight: '10%',
      value: breakdown.learning_preference_match,
      color: 'bg-purple-500',
      icon: Sliders,
      desc: 'Matches preferred format (project/interactive)'
    },
    {
      label: 'Difficulty Fit',
      weight: '10%',
      value: breakdown.difficulty_fit,
      color: 'bg-teal-500',
      icon: Zap,
      desc: 'Calibrated to current skill comfort zone'
    },
    {
      label: 'Feedback & History',
      weight: '5%',
      value: breakdown.feedback_score,
      color: 'bg-amber-700',
      icon: ThumbsUp,
      desc: 'Historical completion & ratings adjustment'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
      <div className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-xl border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-start justify-between pb-4 border-b border-slate-100">
          <div>
            <span className="inline-flex items-center gap-1 rounded-md bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700 border border-indigo-200">
              <Sparkles className="h-3 w-3" />
              Score Breakdown: {Math.round(score * 100)}% Match
            </span>
            <h3 className="mt-1 text-lg font-bold text-slate-900 leading-tight">
              {resource.title}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Target Competency: <span className="font-medium text-slate-800">{targetSkillGap}</span>
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Explainable Rationale */}
        <div className="mt-4 rounded-xl bg-slate-50 p-3.5 border border-slate-200">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
            Algorithm Rationale
          </p>
          <p className="text-xs text-slate-800 leading-relaxed">
            {reason}
          </p>
        </div>

        {/* Signals 7-tier breakdown */}
        <div className="mt-4 space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Weighted Score Contributions (Sum = 1.0)
          </p>
          {signals.map((sig) => {
            const Icon = sig.icon;
            const pct = Math.round(sig.value * 100);
            return (
              <div key={sig.label} className="text-xs">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-1.5 font-medium text-slate-800">
                    <Icon className="h-3.5 w-3.5 text-slate-500" />
                    <span>{sig.label}</span>
                    <span className="text-[10px] text-slate-400">({sig.weight} weight)</span>
                  </div>
                  <span className="font-semibold text-slate-900">{pct}%</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className={`h-full ${sig.color} transition-all duration-300`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 transition-colors shadow-2xs"
          >
            Close Breakdown
          </button>
        </div>
      </div>
    </div>
  );
};
