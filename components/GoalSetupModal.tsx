'use client';

import React, { useState } from 'react';
import { X, Sparkles, Send, Compass, User, Clock, ArrowRight } from 'lucide-react';

interface GoalSetupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitGoal: (goalText: string, learnerName: string) => Promise<void>;
}

export const GoalSetupModal: React.FC<GoalSetupModalProps> = ({
  isOpen,
  onClose,
  onSubmitGoal
}) => {
  const [goalText, setGoalText] = useState<string>('');
  const [learnerName, setLearnerName] = useState<string>('Alex');
  const [loading, setLoading] = useState<boolean>(false);

  if (!isOpen) return null;

  const presets = [
    {
      title: 'Alex (Career Switcher to Data Analyst)',
      role: 'Data Analyst',
      prompt: "I want to transition into a Data Analyst role. I'm strong in Excel and have basic Python knowledge, but I don't know SQL and struggle with statistics. I prefer hands-on projects and have about 1 hour per day."
    },
    {
      title: 'Sarah (Frontend Developer to GenAI Engineer)',
      role: 'GenAI Engineer',
      prompt: "I am a frontend developer with 3 years of JavaScript experience and beginner Python. I want to become a GenAI Engineer building autonomous RAG systems, agents, and LLM applications. I have 90 minutes per day and prefer interactive labs."
    },
    {
      title: 'Marcus (Software Dev to Machine Learning Engineer)',
      role: 'ML Engineer',
      prompt: "I am a backend Python software engineer. I want to master machine learning, neural networks, PyTorch, and MLOps to transition to an ML Engineer. I have solid Python and SQL, but need deep linear algebra and model deployment."
    }
  ];

  const handleApplyPreset = (preset: typeof presets[0]) => {
    setGoalText(preset.prompt);
    setLearnerName(preset.title.split(' ')[0]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!goalText.trim()) return;

    setLoading(true);
    try {
      await onSubmitGoal(goalText, learnerName);
      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-start justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-200">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                AI Goal Onboarding & Profile Parser
              </h3>
              <p className="text-xs text-slate-500">
                Describe your background, target role, and study preferences in natural language.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Presets */}
        <div className="mt-4">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
            Or Click a Hackathon Scenario Preset:
          </label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            {presets.map((p, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleApplyPreset(p)}
                className="flex flex-col text-left rounded-xl p-3 border border-slate-200 bg-slate-50 hover:bg-indigo-50/60 hover:border-indigo-300 transition-all text-xs group"
              >
                <span className="font-semibold text-slate-900 group-hover:text-indigo-700 leading-tight">
                  {p.title}
                </span>
                <span className="text-[11px] text-slate-500 mt-1 line-clamp-2">
                  {p.prompt}
                </span>
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Learner Name</label>
              <div className="relative">
                <User className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={learnerName}
                  onChange={(e) => setLearnerName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-2 text-xs text-slate-800 focus:border-indigo-600 focus:outline-none"
                  placeholder="Your Name"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Your Learning Goal & Context:
            </label>
            <textarea
              rows={4}
              value={goalText}
              onChange={(e) => setGoalText(e.target.value)}
              placeholder="e.g., I want to become a Data Analyst. I know Excel and basic Python, but I have no SQL knowledge. I prefer hands-on practice for 60 minutes a day."
              className="w-full rounded-xl border border-slate-200 p-3 text-xs text-slate-800 focus:border-indigo-600 focus:outline-none leading-relaxed"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors shadow-2xs"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || !goalText.trim()}
              className="flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-50 transition-all shadow-2xs"
            >
              {loading ? (
                <span>Analyzing Goal & Generating Path...</span>
              ) : (
                <>
                  <span>Analyze & Generate Roadmap</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
