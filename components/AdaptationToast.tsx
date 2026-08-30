'use client';

import React from 'react';
import { Sparkles, X, ArrowRight, Layers } from 'lucide-react';

interface AdaptationToastProps {
  notice: {
    title: string;
    message: string;
    insertedResources: string[];
    weakAreasIdentified: string[];
  } | null;
  onClose: () => void;
  onViewRoadmap: () => void;
}

export const AdaptationToast: React.FC<AdaptationToastProps> = ({
  notice,
  onClose,
  onViewRoadmap
}) => {
  if (!notice) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-md animate-in slide-in-from-bottom-5 fade-in duration-300">
      <div className="rounded-2xl bg-slate-900 text-slate-100 p-4 shadow-2xl border border-slate-800">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500/20 text-indigo-400">
              <Sparkles className="h-4 w-4" />
            </span>
            <h4 className="text-sm font-bold text-white">
              {notice.title}
            </h4>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <p className="mt-2 text-xs text-slate-300 leading-relaxed">
          {notice.message}
        </p>

        {notice.insertedResources && notice.insertedResources.length > 0 && (
          <div className="mt-2.5 rounded-lg bg-slate-800/90 p-2 text-[11px] text-slate-300 border border-slate-700/60">
            <span className="font-semibold text-indigo-400">Inserted modules:</span>{' '}
            {notice.insertedResources.join(', ')}
          </div>
        )}

        <div className="mt-3 flex items-center justify-between pt-2 border-t border-slate-800">
          <span className="text-[11px] text-slate-400">SkillRoute Dynamic Graph</span>
          <button
            onClick={() => {
              onViewRoadmap();
              onClose();
            }}
            className="flex items-center gap-1 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
          >
            <span>View Updated Roadmap</span>
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>
      </div>
    </div>
  );
};
