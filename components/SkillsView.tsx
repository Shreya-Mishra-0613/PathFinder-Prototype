'use client';

import React, { useState } from 'react';
import { Layers, AlertTriangle, CheckCircle2, Target, ArrowRight, RefreshCw, Sliders } from 'lucide-react';
import { LearnerProfile, SkillGapAnalysisResult, SkillNode } from '@/lib/types';
import { SKILLS_DATA } from '@/lib/data/seedData';

interface SkillsViewProps {
  profile: LearnerProfile | null;
  skillGaps: SkillGapAnalysisResult | null;
  onUpdateSkillLevel: (skillId: string, newLevel: number) => Promise<void>;
}

export const SkillsView: React.FC<SkillsViewProps> = ({
  profile,
  skillGaps,
  onUpdateSkillLevel
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [updatingSkillId, setUpdatingSkillId] = useState<string | null>(null);

  if (!profile || !skillGaps) {
    return <div className="p-8 text-center text-xs text-stone-500">Loading skill graph...</div>;
  }

  const categories = ['All', 'Data Fundamentals', 'Data Management', 'Data Analysis', 'Mathematics', 'Visualization', 'Analytics'];

  const filteredSkills = SKILLS_DATA.filter((s) => {
    if (selectedCategory === 'All') return true;
    return s.category === selectedCategory;
  });

  const handleSliderChange = async (skillId: string, val: number) => {
    setUpdatingSkillId(skillId);
    try {
      await onUpdateSkillLevel(skillId, val);
    } finally {
      setUpdatingSkillId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-2xl bg-white p-6 shadow-xs border border-slate-200">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Skill Knowledge Graph & Gap Analysis
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              DAG Prerequisite Graph for <span className="font-semibold text-slate-800">{profile.target_role}</span> • Overall Competency:{' '}
              <span className="font-semibold text-slate-900">{Math.round(skillGaps.overallReadiness * 100)}%</span>
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              <span className="text-slate-600 font-medium">Mastered (≥70%)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
              <span className="text-slate-600 font-medium">Moderate</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
              <span className="text-slate-600 font-medium">Skill Gap</span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Prerequisite DAG Graph Visualizer */}
      <div className="rounded-2xl bg-white p-6 shadow-xs border border-slate-200">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-indigo-600" />
            <h2 className="text-base font-bold text-slate-900">
              Curriculum Prerequisite Knowledge Tree
            </h2>
          </div>
          <span className="text-xs text-slate-500 font-medium">
            Directed Acyclic Graph (DAG) Traversal
          </span>
        </div>

        {/* Visual Graph Layout */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
          {/* Level 1: Foundations */}
          <div className="space-y-3">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-200 pb-1">
              Tier 1: Foundations
            </div>
            {['skill-excel', 'skill-python', 'skill-statistics'].map((sid) => (
              <SkillGraphNodeCard
                key={sid}
                skillId={sid}
                profile={profile}
                skillGaps={skillGaps}
              />
            ))}
          </div>

          {/* Level 2: Core Data Tools */}
          <div className="space-y-3">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-200 pb-1">
              Tier 2: Relational Querying
            </div>
            {['skill-sql', 'skill-pandas', 'skill-probability'].map((sid) => (
              <SkillGraphNodeCard
                key={sid}
                skillId={sid}
                profile={profile}
                skillGaps={skillGaps}
              />
            ))}
          </div>

          {/* Level 3: Intermediate Analytics */}
          <div className="space-y-3">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-200 pb-1">
              Tier 3: Advanced Methods
            </div>
            {['skill-sql-joins', 'skill-sql-aggregations', 'skill-eda', 'skill-visualization'].map((sid) => (
              <SkillGraphNodeCard
                key={sid}
                skillId={sid}
                profile={profile}
                skillGaps={skillGaps}
              />
            ))}
          </div>

          {/* Level 4: Specialization & Capstone */}
          <div className="space-y-3">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-200 pb-1">
              Tier 4: BI & Capstone
            </div>
            {['skill-sql-subqueries', 'skill-tableau', 'skill-ab-testing', 'skill-data-analysis'].map((sid) => (
              <SkillGraphNodeCard
                key={sid}
                skillId={sid}
                profile={profile}
                skillGaps={skillGaps}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Competency Matrix & Gap Simulator */}
      <div className="rounded-2xl bg-white p-6 shadow-xs border border-slate-200">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Interactive Competency Matrix & Simulator
            </h2>
            <p className="text-xs text-slate-500">
              Adjust sliders to simulate live skill updates and watch the deterministic gap engine adapt.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-1">
            {categories.slice(0, 5).map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                  selectedCategory === cat
                    ? 'bg-indigo-600 text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 border border-slate-200/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-800">
            <thead className="bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500 border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Skill</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Prerequisites</th>
                <th className="py-3 px-4">Current Level</th>
                <th className="py-3 px-4">Target Level</th>
                <th className="py-3 px-4">Gap</th>
                <th className="py-3 px-4">Simulate Proficiency</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredSkills.map((skill) => {
                const currentProf = profile.current_skill_levels[skill.id]?.level || 0;
                const gapObj = skillGaps.skillGaps.find((g) => g.skillId === skill.id);
                const reqLevel = gapObj ? gapObj.requiredLevel : 0.70;
                const gapVal = gapObj ? gapObj.gap : Math.max(0, reqLevel - currentProf);

                const currentPct = Math.round(currentProf * 100);
                const targetPct = Math.round(reqLevel * 100);

                return (
                  <tr key={skill.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-4 font-semibold text-slate-900">
                      {skill.name}
                      {gapObj?.isBlocker && (
                        <span className="ml-2 inline-flex items-center rounded-sm bg-rose-50 border border-rose-200 px-1.5 py-0.5 text-[10px] font-semibold text-rose-700">
                          Blocker
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-slate-500">{skill.category}</td>
                    <td className="py-3 px-4 text-slate-500">
                      {skill.prerequisites.length > 0
                        ? skill.prerequisites.map((p) => SKILLS_DATA.find((s) => s.id === p)?.name || p).join(', ')
                        : 'None (Root)'}
                    </td>
                    <td className="py-3 px-4 font-medium">
                      <span className={currentPct >= 70 ? 'text-emerald-700 font-bold' : currentPct >= 40 ? 'text-amber-700 font-semibold' : 'text-rose-700 font-semibold'}>
                        {currentPct}%
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-600">{targetPct}%</td>
                    <td className="py-3 px-4 font-bold text-rose-600">
                      {Math.round(gapVal * 100)}%
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={currentPct}
                          onChange={(e) => handleSliderChange(skill.id, parseInt(e.target.value, 10) / 100)}
                          className="h-1.5 w-24 cursor-pointer accent-indigo-600"
                        />
                        <span className="text-[11px] text-slate-400 w-8">{currentPct}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

function SkillGraphNodeCard({
  skillId,
  profile,
  skillGaps
}: {
  skillId: string;
  profile: LearnerProfile;
  skillGaps: SkillGapAnalysisResult;
}) {
  const skill = SKILLS_DATA.find((s) => s.id === skillId);
  if (!skill) return null;

  const currentProf = profile.current_skill_levels[skillId]?.level || 0;
  const currentPct = Math.round(currentProf * 100);
  const gapObj = skillGaps.skillGaps.find((g) => g.skillId === skillId);

  const statusColor =
    currentPct >= 70
      ? 'border-emerald-200 bg-emerald-50/90 text-emerald-950'
      : currentPct >= 40
      ? 'border-amber-200 bg-amber-50/90 text-amber-950'
      : 'border-rose-200 bg-rose-50/90 text-rose-950';

  return (
    <div className={`rounded-xl p-2.5 border text-xs transition-all shadow-2xs ${statusColor}`}>
      <div className="flex items-center justify-between font-semibold">
        <span className="line-clamp-1">{skill.name}</span>
        <span className="text-[11px] font-bold">{currentPct}%</span>
      </div>
      <div className="mt-1 flex items-center justify-between text-[10px] text-slate-500">
        <span>{skill.category}</span>
        {gapObj && (
          <span className="font-semibold text-rose-700">
            Gap: {Math.round(gapObj.gap * 100)}%
          </span>
        )}
      </div>
    </div>
  );
}
