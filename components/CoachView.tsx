'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, Sparkles, User, Lightbulb, Compass, ArrowRight } from 'lucide-react';
import { LearnerProfile, RecommendedResource, RoadmapPhase, SkillGapAnalysisResult } from '@/lib/types';
import Markdown from 'react-markdown';

interface CoachViewProps {
  profile: LearnerProfile | null;
  skillGaps: SkillGapAnalysisResult | null;
  activePhase: RoadmapPhase | null;
  nextAction: RecommendedResource | null;
  onSendMessage: (message: string) => Promise<string>;
}

interface Message {
  id: string;
  sender: 'user' | 'coach';
  text: string;
  timestamp: string;
}

let nextMessageId = 0;
function createMessageId(prefix: string): string {
  nextMessageId += 1;
  return `${prefix}-${nextMessageId}`;
}

export const CoachView: React.FC<CoachViewProps> = ({
  profile,
  skillGaps,
  activePhase,
  nextAction,
  onSendMessage
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'msg-welcome',
      sender: 'coach',
      text: `Hello ${profile?.name || 'there'}! I am your **SkillRoute AI Learning Coach**.\n\nI am actively tracking your curriculum toward becoming a **${profile?.target_role || 'Data Analyst'}** (Current Readiness: **${Math.round((skillGaps?.overallReadiness || 0.22) * 100)}%**).\n\nAsk me about your roadmap prerequisites, why specific resources were recommended, or how to tackle difficult concepts!`,
      timestamp: 'Today'
    }
  ]);
  const [input, setInput] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const quickPrompts = [
    'Why was this recommended for me?',
    'Can I skip SQL?',
    "I'm struggling with multi-table JOINs",
    'What should I learn next?',
    'Give me a hands-on project instead',
    'What do I need before learning RAG?',
    'I only have 30 minutes today'
  ];

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || loading) return;

    const userMsg: Message = {
      id: createMessageId('user'),
      sender: 'user',
      text: query,
      timestamp: 'Just now'
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const reply = await onSendMessage(query);
      const coachMsg: Message = {
        id: createMessageId('coach'),
        sender: 'coach',
        text: reply,
        timestamp: 'Just now'
      };
      setMessages((prev) => [...prev, coachMsg]);
    } catch (err: any) {
      const errorMsg: Message = {
        id: createMessageId('coach-err'),
        sender: 'coach',
        text: 'I ran into a temporary issue. Please try again.',
        timestamp: 'Just now'
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] min-h-[580px] rounded-2xl bg-white shadow-xs border border-slate-200 overflow-hidden">
      {/* Header with Learner Context Summary */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 px-6 border-b border-slate-100 bg-slate-50">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-2xs">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              AI Pedagogical Coach
            </h2>
            <p className="text-[11px] text-slate-500">
              Grounded in your personalized DAG prerequisite graph & competency gaps
            </p>
          </div>
        </div>

        {/* Context Badges */}
        <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
          <span className="rounded-md bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 font-semibold text-indigo-700">
            {profile?.target_role}
          </span>
          <span className="rounded-md bg-slate-200 border border-slate-300 px-2.5 py-0.5 font-medium text-slate-700">
            {Math.round((skillGaps?.overallReadiness || 0) * 100)}% Ready
          </span>
          {activePhase && (
            <span className="rounded-md bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 font-medium text-emerald-800 hidden md:inline">
              {activePhase.title}
            </span>
          )}
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-slate-50/50">
        {messages.map((msg) => {
          const isCoach = msg.sender === 'coach';

          return (
            <div
              key={msg.id}
              className={`flex items-start gap-3 max-w-2xl ${
                isCoach ? 'mr-auto' : 'ml-auto flex-row-reverse'
              }`}
            >
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-xl text-xs shrink-0 font-bold ${
                  isCoach
                    ? 'bg-indigo-600 text-white shadow-2xs'
                    : 'bg-slate-200 text-slate-700 border border-slate-300'
                }`}
              >
                {isCoach ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
              </div>

              <div
                className={`rounded-2xl p-4 text-xs leading-relaxed shadow-2xs ${
                  isCoach
                    ? 'bg-white border border-slate-200 text-slate-800'
                    : 'bg-indigo-600 text-white'
                }`}
              >
                <div className="prose prose-xs max-w-none text-inherit">
                  <Markdown>{msg.text}</Markdown>
                </div>
                <span
                  className={`block text-[10px] mt-2 ${
                    isCoach ? 'text-slate-400' : 'text-indigo-200'
                  }`}
                >
                  {msg.timestamp}
                </span>
              </div>
            </div>
          );
        })}

        {loading && (
          <div className="flex items-center gap-3 mr-auto max-w-md">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-600 text-white text-xs">
              <Bot className="h-4 w-4" />
            </div>
            <div className="rounded-2xl bg-white border border-slate-200 p-3.5 text-xs text-slate-500 flex items-center gap-2 shadow-2xs">
              <Sparkles className="h-3.5 w-3.5 text-indigo-600 animate-spin" />
              <span>Analyzing curriculum graph & formulating advice...</span>
            </div>
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      {/* Suggested Quick Prompt Chips */}
      <div className="p-3 border-t border-slate-100 bg-white">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          <span className="flex items-center gap-1 text-[11px] font-semibold text-slate-400 uppercase tracking-wider shrink-0 mr-1">
            <Lightbulb className="h-3 w-3 text-amber-500" />
            Ask Coach:
          </span>
          {quickPrompts.map((prompt, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSend(prompt)}
              className="shrink-0 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 hover:border-slate-300 px-3 py-1 text-[11px] font-medium text-slate-700 transition-colors"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="mt-2 flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about prerequisites, why a course was picked, or request explanations..."
            className="flex-1 rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-2.5 text-xs text-slate-900 focus:border-indigo-600 focus:bg-white focus:outline-none transition-colors"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-40 transition-colors shrink-0 shadow-2xs"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
