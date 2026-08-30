'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from '@/components/Navbar';
import { DashboardView } from '@/components/DashboardView';
import { RoadmapView } from '@/components/RoadmapView';
import { SkillsView } from '@/components/SkillsView';
import { AssessmentsView } from '@/components/AssessmentsView';
import { CoachView } from '@/components/CoachView';
import { GoalSetupModal } from '@/components/GoalSetupModal';
import { ScoreBreakdownModal } from '@/components/ScoreBreakdownModal';
import { ResourceFeedbackModal } from '@/components/ResourceFeedbackModal';
import { AdaptationToast } from '@/components/AdaptationToast';
import {
  AssessmentSubmissionResult,
  DashboardData,
  LearnerProfile,
  LearningResource,
  RecommendedResource,
  Roadmap,
  SkillGapAnalysisResult
} from '@/lib/types';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // Modals & Popups State
  const [isGoalModalOpen, setIsGoalModalOpen] = useState<boolean>(false);
  const [breakdownItem, setBreakdownItem] = useState<RecommendedResource | null>(null);
  const [feedbackResource, setFeedbackResource] = useState<LearningResource | null>(null);
  const [adaptationNotice, setAdaptationNotice] = useState<{
    title: string;
    message: string;
    insertedResources: string[];
    weakAreasIdentified: string[];
  } | null>(null);

  // Fetch Dashboard State
  const fetchDashboard = useCallback(async () => {
    try {
      const res = await fetch('/api/dashboard');
      if (res.ok) {
        const data: DashboardData = await res.json();
        setDashboardData(data);
      }
    } catch (err) {
      console.error('Failed to load dashboard:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;

    async function loadData() {
      try {
        const res = await fetch('/api/dashboard');
        if (res.ok && isMounted) {
          const data: DashboardData = await res.json();
          setDashboardData(data);
        }
      } catch (err) {
        console.error('Failed to load dashboard:', err);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadData();

    return () => {
      isMounted = false;
    };
  }, []);

  // Reset to Demo Learner (Alex)
  const handleResetDemo = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/demo/reset', { method: 'POST' });
      if (res.ok) {
        await fetchDashboard();
        setAdaptationNotice(null);
      }
    } finally {
      setLoading(false);
    }
  };

  // Submit Goal from GoalSetupModal
  const handleSubmitGoal = async (goalText: string, learnerName: string) => {
    const res = await fetch('/api/profile/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ goalText, learnerName })
    });
    if (res.ok) {
      await fetchDashboard();
      setActiveTab('dashboard');
    }
  };

  // Submit Feedback / Mark Done
  const handleSubmitFeedback = async (
    resourceId: string,
    feedbackType: string,
    comment?: string
  ) => {
    const res = await fetch('/api/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ resourceId, feedbackType, comment })
    });
    if (res.ok) {
      await fetchDashboard();
    }
  };

  // Replan Roadmap
  const handleReplanRoadmap = async () => {
    const res = await fetch('/api/roadmap/replan', { method: 'POST' });
    if (res.ok) {
      await fetchDashboard();
    }
  };

  // Submit Assessment
  const handleSubmitAssessment = async (
    assessmentId: string,
    answers: Record<string, string>
  ): Promise<AssessmentSubmissionResult> => {
    const res = await fetch('/api/assessment/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ assessmentId, answers })
    });

    const data = await res.json();
    if (res.ok) {
      await fetchDashboard();
      if (data.adaptationNotice) {
        setAdaptationNotice(data.adaptationNotice);
      }
      return data.assessmentResult;
    }
    throw new Error(data.error || 'Failed to submit assessment');
  };

  // Update Individual Skill Level (Simulator)
  const handleUpdateSkillLevel = async (skillId: string, newLevel: number) => {
    if (!dashboardData) return;
    const currentLevels = { ...dashboardData.profile.current_skill_levels };
    currentLevels[skillId] = {
      level: newLevel,
      confidence: 0.95,
      source: 'user-confirmed',
      lastUpdated: new Date().toISOString()
    };

    const res = await fetch('/api/profile', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ current_skill_levels: currentLevels })
    });
    if (res.ok) {
      await fetchDashboard();
    }
  };

  // Send message to AI Coach
  const handleSendMessageToCoach = async (message: string): Promise<string> => {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message })
    });
    const data = await res.json();
    if (res.ok) {
      return data.reply;
    }
    throw new Error(data.error || 'Chat failed');
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col selection:bg-indigo-100 selection:text-indigo-900">
      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        profile={dashboardData?.profile || null}
        onResetDemo={handleResetDemo}
        onOpenGoalModal={() => setIsGoalModalOpen(true)}
        isAiConnected={true}
      />

      {/* Main Container */}
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-6 sm:px-6">
        {loading && !dashboardData ? (
          <div className="flex h-96 items-center justify-center">
            <div className="rounded-2xl bg-white p-6 shadow-xs border border-stone-200 text-xs text-stone-600">
              Initializing SkillRoute Adaptive Learning Engine...
            </div>
          </div>
        ) : (
          <>
            {activeTab === 'dashboard' && (
              <DashboardView
                data={dashboardData}
                onOpenBreakdown={(item) => setBreakdownItem(item)}
                onOpenFeedback={(res) => setFeedbackResource(res)}
                onNavigateTab={(tab) => setActiveTab(tab)}
                onStartAssessment={() => setActiveTab('assessments')}
              />
            )}

            {activeTab === 'roadmap' && (
              <RoadmapView
                roadmap={dashboardData?.profile?.roadmap || null}
                onOpenBreakdown={(item) => setBreakdownItem(item)}
                onOpenFeedback={(res) => setFeedbackResource(res)}
                onReplanRoadmap={handleReplanRoadmap}
              />
            )}

            {activeTab === 'skills' && (
              <SkillsView
                profile={dashboardData?.profile || null}
                skillGaps={dashboardData?.skillGaps || null}
                onUpdateSkillLevel={handleUpdateSkillLevel}
              />
            )}

            {activeTab === 'assessments' && (
              <AssessmentsView
                profile={dashboardData?.profile || null}
                onSubmitAssessment={handleSubmitAssessment}
                onNavigateRoadmap={() => setActiveTab('roadmap')}
              />
            )}

            {activeTab === 'coach' && (
              <CoachView
                profile={dashboardData?.profile || null}
                skillGaps={dashboardData?.skillGaps || null}
                activePhase={dashboardData?.currentPhase || null}
                nextAction={dashboardData?.nextBestAction || null}
                onSendMessage={handleSendMessageToCoach}
              />
            )}
          </>
        )}
      </main>

      {/* Modals & Toast */}
      <GoalSetupModal
        isOpen={isGoalModalOpen}
        onClose={() => setIsGoalModalOpen(false)}
        onSubmitGoal={handleSubmitGoal}
      />

      <ScoreBreakdownModal
        item={breakdownItem}
        onClose={() => setBreakdownItem(null)}
      />

      <ResourceFeedbackModal
        resource={feedbackResource}
        onClose={() => setFeedbackResource(null)}
        onSubmitFeedback={handleSubmitFeedback}
      />

      <AdaptationToast
        notice={adaptationNotice}
        onClose={() => setAdaptationNotice(null)}
        onViewRoadmap={() => setActiveTab('roadmap')}
      />
    </div>
  );
}
