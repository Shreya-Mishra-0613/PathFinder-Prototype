import { DEMO_LEARNER_ALEX } from '../data/seedData';
import { LearnerProfile, Roadmap, ResourceFeedback, AssessmentSubmissionResult } from '../types';
import { calculateSkillGaps } from './skillGap';
import { generatePersonalizedRoadmap } from './roadmapGenerator';

// In-memory global store for active learner profile
class StateStore {
  private profile: LearnerProfile;

  constructor() {
    this.profile = this.initInitialProfile();
  }

  private initInitialProfile(): LearnerProfile {
    const p: LearnerProfile = JSON.parse(JSON.stringify(DEMO_LEARNER_ALEX));
    const skillGaps = calculateSkillGaps(p);
    p.roadmap = generatePersonalizedRoadmap(p, skillGaps);
    return p;
  }

  public getProfile(): LearnerProfile {
    return JSON.parse(JSON.stringify(this.profile));
  }

  public updateProfile(partial: Partial<LearnerProfile>): LearnerProfile {
    this.profile = {
      ...this.profile,
      ...partial,
      current_skill_levels: {
        ...this.profile.current_skill_levels,
        ...(partial.current_skill_levels || {})
      }
    };
    return this.getProfile();
  }

  public setRoadmap(roadmap: Roadmap): Roadmap {
    this.profile.roadmap = roadmap;
    return JSON.parse(JSON.stringify(roadmap));
  }

  public addFeedback(feedback: ResourceFeedback): void {
    if (!this.profile.feedback_history) {
      this.profile.feedback_history = [];
    }
    this.profile.feedback_history.push(feedback);

    if (feedback.feedbackType === 'completed') {
      if (!this.profile.completed_resources.includes(feedback.resourceId)) {
        this.profile.completed_resources.push(feedback.resourceId);
      }
      // Update status in roadmap
      if (this.profile.roadmap) {
        for (const phase of this.profile.roadmap.phases) {
          for (const res of phase.resources) {
            if (res.resource.id === feedback.resourceId) {
              res.status = 'completed';
            }
          }
        }
      }
    }
  }

  public resetToDemo(): LearnerProfile {
    this.profile = this.initInitialProfile();
    return this.getProfile();
  }
}

// Global singleton
const globalStore = (global as any).__SKILLROUTE_STORE__ || new StateStore();
if (process.env.NODE_ENV !== 'production') {
  (global as any).__SKILLROUTE_STORE__ = globalStore;
}

export const appStateStore = globalStore as StateStore;
