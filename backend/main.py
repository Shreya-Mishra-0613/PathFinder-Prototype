import os
import json
from typing import Dict, Any, List, Optional
from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware

from .models import (
    LearnerProfileModel,
    GoalAnalyzeRequest,
    ChatRequest,
    AssessmentSubmitRequest,
    FeedbackRequest,
    RoadmapModel,
    SkillGapAnalysisModel
)
from .seed_data import DEMO_ALEX, SKILLS, RESOURCES, ROLE_TARGETS
from .recommender import calculate_skill_gaps_py, rank_recommendations_py
from .assessment_engine import evaluate_assessment_py
from .adaptive_engine import replan_roadmap_py
from .graph_engine import skill_graph_service

app = FastAPI(title="SkillRoute AI Backend API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory session store for fast demonstration
current_learner = json.loads(json.dumps(DEMO_ALEX))

@app.get("/")
def root():
    return {"status": "ok", "app": "SkillRoute AI", "version": "1.0.0"}

@app.post("/api/profile/analyze")
def analyze_profile(req: GoalAnalyzeRequest):
    goal_text = req.goalText
    lower = goal_text.lower()
    
    target_role = "Data Analyst"
    if "genai" in lower or "rag" in lower:
        target_role = "GenAI Engineer"
    elif "ml" in lower or "machine learning" in lower:
        target_role = "ML Engineer"
    
    current_learner["goal"] = goal_text
    current_learner["target_role"] = target_role
    
    gaps = calculate_skill_gaps_py(current_learner)
    recs = rank_recommendations_py(current_learner, gaps)
    
    return {
        "analysis": {
            "goal": goal_text,
            "target_role": target_role,
            "experience_level": "beginner-intermediate",
            "summary": f"Extracted {target_role} path with {len(gaps['skillGaps'])} identified skill gaps."
        },
        "profile": current_learner,
        "skillGaps": gaps,
        "recommendations": recs
    }

@app.get("/api/profile")
def get_profile():
    return {"profile": current_learner}

@app.get("/api/skills")
def get_skills():
    return {
        "skills": SKILLS,
        "roleTargets": ROLE_TARGETS,
        "totalCount": len(SKILLS)
    }

@app.get("/api/skills/gaps")
def get_skill_gaps():
    gaps = calculate_skill_gaps_py(current_learner)
    return {"gaps": gaps}

@app.get("/api/recommendations")
def get_recommendations(limit: int = 10):
    gaps = calculate_skill_gaps_py(current_learner)
    recs = rank_recommendations_py(current_learner, gaps, limit=limit)
    return {"recommendations": recs, "total": len(recs)}

@app.post("/api/roadmap/generate")
def generate_roadmap():
    gaps = calculate_skill_gaps_py(current_learner)
    recs = rank_recommendations_py(current_learner, gaps)
    
    roadmap = {
        "id": f"roadmap-{current_learner['learner_id']}",
        "learnerId": current_learner["learner_id"],
        "goal": current_learner["goal"],
        "targetRole": current_learner["target_role"],
        "estimatedDurationWeeks": 6,
        "totalHours": 42,
        "phases": [
            {
                "id": "phase-1",
                "phaseNumber": 1,
                "title": "Phase 1: Foundations",
                "objective": "Master spreadsheets and Python basics.",
                "skills": ["Excel", "Python"],
                "resources": recs[:2],
                "milestone": {"title": "Foundations Certified", "completed": True},
                "estimatedHours": 7,
                "status": "completed"
            },
            {
                "id": "phase-2",
                "phaseNumber": 2,
                "title": "Phase 2: Relational Databases & SQL",
                "objective": "Query production schemas and multi-table relationships.",
                "skills": ["SQL", "JOINs", "Subqueries"],
                "resources": recs[2:5],
                "milestone": {"title": "SQL Practitioner", "completed": False},
                "estimatedHours": 10,
                "status": "in_progress"
            }
        ],
        "createdAt": "2026-08-29",
        "updatedAt": "2026-08-29",
        "adaptationCount": 0,
        "adaptationHistory": []
    }
    current_learner["roadmap"] = roadmap
    return {"roadmap": roadmap}

@app.get("/api/roadmap")
def get_roadmap():
    return {"roadmap": current_learner.get("roadmap")}

@app.post("/api/assessment/submit")
def submit_assessment(req: AssessmentSubmitRequest):
    result = evaluate_assessment_py(req.assessmentId, req.answers, current_learner)
    adaptation = replan_roadmap_py(current_learner, result)
    return {
        "assessmentResult": result,
        "adaptationNotice": adaptation["adaptationNotice"],
        "updatedProfile": current_learner,
        "updatedRoadmap": adaptation["updatedRoadmap"]
    }

@app.post("/api/feedback")
def submit_feedback(req: FeedbackRequest):
    fb = {
        "id": f"fb-{len(current_learner['feedback_history'])+1}",
        "resourceId": req.resourceId,
        "feedbackType": req.feedbackType,
        "comment": req.comment
    }
    current_learner["feedback_history"].append(fb)
    return {"success": True, "feedback": fb}

@app.post("/api/chat")
def chat_assistant(req: ChatRequest):
    msg = req.message
    lower = msg.lower()
    if "why" in lower:
        reply = "This resource was recommended to bridge your highest-priority SQL JOINs gap (0.65 gap) while respecting your preference for interactive projects."
    elif "skip" in lower:
        reply = "You can skip optional materials, but core SQL JOINs are mandatory prerequisites for Advanced Analytics in Phase 4."
    else:
        reply = f"I am your SkillRoute AI Learning Coach. You are making strong progress toward your {current_learner['target_role']} goal!"
    return {"reply": reply}

@app.post("/api/demo/reset")
def reset_demo():
    global current_learner
    current_learner = json.loads(json.dumps(DEMO_ALEX))
    return {"success": True, "profile": current_learner}
