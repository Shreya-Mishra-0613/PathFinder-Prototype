'use client';

import React, { useState } from 'react';
import { X, CheckCircle, ThumbsUp, ThumbsDown, AlertCircle, FastForward } from 'lucide-react';
import { LearningResource } from '@/lib/types';

interface ResourceFeedbackModalProps {
  resource: LearningResource | null;
  onClose: () => void;
  onSubmitFeedback: (resourceId: string, feedbackType: string, comment?: string) => Promise<void>;
}

export const ResourceFeedbackModal: React.FC<ResourceFeedbackModalProps> = ({
  resource,
  onClose,
  onSubmitFeedback
}) => {
  const [selectedType, setSelectedType] = useState<string>('completed');
  const [comment, setComment] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  if (!resource) return null;

  const options = [
    {
      id: 'completed',
      label: 'Mark as Completed',
      icon: CheckCircle,
      color: 'text-emerald-700 bg-emerald-50 border-emerald-300',
      desc: 'Update your roadmap progress and unlock downstream milestones'
    },
    {
      id: 'helpful',
      label: 'Helpful Resource',
      icon: ThumbsUp,
      color: 'text-blue-700 bg-blue-50 border-blue-300',
      desc: 'Signals strong format and difficulty alignment for future recommendations'
    },
    {
      id: 'too_difficult',
      label: 'Too Difficult / Missing Prerequisites',
      icon: AlertCircle,
      color: 'text-amber-700 bg-amber-50 border-amber-300',
      desc: 'Suggests inserting easier stepping-stone practice'
    },
    {
      id: 'too_easy',
      label: 'Too Easy / Already Mastered',
      icon: ThumbsDown,
      color: 'text-stone-700 bg-stone-100 border-stone-300',
      desc: 'Accelerates roadmap by skipping basic exercises'
    },
    {
      id: 'skip',
      label: 'Skip This Resource',
      icon: FastForward,
      color: 'text-rose-700 bg-rose-50 border-rose-300',
      desc: 'Removes from active sequence and finds alternative material'
    }
  ];

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await onSubmitFeedback(resource.id, selectedType, comment);
      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-start justify-between pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-lg font-bold text-slate-900 leading-tight">
              Log Activity & Feedback
            </h3>
            <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">{resource.title}</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-2">
          {options.map((opt) => {
            const Icon = opt.icon;
            const isSelected = selectedType === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSelectedType(opt.id)}
                className={`w-full flex items-start gap-3 rounded-xl p-3 text-left border transition-all ${
                  isSelected
                    ? `${opt.color} ring-1 ring-indigo-500/20 shadow-2xs font-semibold`
                    : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800'
                }`}
              >
                <Icon className="h-4 w-4 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-semibold">{opt.label}</p>
                  <p className="text-[11px] text-slate-500 font-normal mt-0.5">{opt.desc}</p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-4">
          <label className="block text-xs font-medium text-slate-700 mb-1">
            Optional Notes or Reflections:
          </label>
          <textarea
            rows={2}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="e.g., Felt comfortable with syntax, but want more practice on outer joins..."
            className="w-full rounded-xl border border-slate-200 p-2.5 text-xs text-slate-800 focus:border-indigo-600 focus:outline-none"
          />
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-3.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors shadow-2xs"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={handleSubmit}
            className="rounded-xl bg-indigo-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-50 transition-colors shadow-2xs"
          >
            {loading ? 'Submitting...' : 'Save Feedback'}
          </button>
        </div>
      </div>
    </div>
  );
};
