from typing import Dict, Any, List
from .seed_data import RESOURCES

def replan_roadmap_py(profile: Dict[str, Any], assessment_result: Dict[str, Any]) -> Dict[str, Any]:
    # Update skills
    current_skills = profile.get("current_skill_levels", {})
    for delta in assessment_result.get("skillDeltas", []):
        current_skills[delta["skillId"]] = {
            "level": delta["newLevel"],
            "confidence": 0.95,
            "source": "assessment-verified"
        }
    profile["current_skill_levels"] = current_skills

    # Insert remedial resources if weak
    weak_areas = assessment_result.get("weakAreas", [])
    inserted_titles = []
    inserted_resources = []

    for weak in weak_areas:
        w_lower = weak.lower()
        if "join" in w_lower:
            res = next((r for r in RESOURCES if r["id"] == "res-remedial-sql-joins-drill"), None)
        elif "subquer" in w_lower or "cte" in w_lower:
            res = next((r for r in RESOURCES if r["id"] == "res-remedial-sql-subquery-drill"), None)
        else:
            res = None

        if res:
            inserted_titles.append(res["title"])
            inserted_resources.append({
                "resource": res,
                "score": 0.98,
                "breakdown": {
                    "goal_relevance": 1.0, "skill_gap_match": 1.0, "prerequisite_fit": 1.0,
                    "difficulty_fit": 1.0, "learning_preference_match": 1.0, "feedback_score": 1.0,
                    "semantic_similarity": 0.95, "total_score": 0.98
                },
                "reason": f"Remedial drill for weak {weak}.",
                "targetSkillGap": weak,
                "status": "remedial"
            })

    roadmap = profile.get("roadmap") or {
        "id": f"roadmap-{profile.get('learner_id')}",
        "learnerId": profile.get("learner_id"),
        "goal": profile.get("goal"),
        "targetRole": profile.get("target_role"),
        "estimatedDurationWeeks": 6,
        "totalHours": 42,
        "phases": [],
        "createdAt": "2026-08-29",
        "updatedAt": "2026-08-29",
        "adaptationCount": 0,
        "adaptationHistory": []
    }

    if not roadmap.get("phases"):
        roadmap["phases"] = [
            {
                "id": "phase-1",
                "phaseNumber": 1,
                "title": "Phase 1: Foundations",
                "objective": "Core fundamentals",
                "skills": ["Excel", "Python"],
                "status": "completed",
                "estimatedHours": 8,
                "resources": []
            },
            {
                "id": "phase-2",
                "phaseNumber": 2,
                "title": "Phase 2: Relational Databases & SQL",
                "objective": "Master SQL querying and joins",
                "skills": ["SQL", "Data Querying"],
                "status": "in_progress",
                "estimatedHours": 12,
                "resources": []
            }
        ]

    if len(roadmap["phases"]) > 1:
        p2 = roadmap["phases"][1]
        p2["resources"] = inserted_resources + p2.get("resources", [])
    elif len(roadmap["phases"]) == 1:
        roadmap["phases"][0]["resources"] = inserted_resources + roadmap["phases"][0].get("resources", [])
    
    roadmap["adaptationCount"] = roadmap.get("adaptationCount", 0) + 1
    roadmap["adaptationHistory"] = [{
        "timestamp": "2026-08-29T10:00:00Z",
        "reason": f"Diagnostic revealed weak performance in: {', '.join(weak_areas)}",
        "changes": [f"Inserted remedial practice: {', '.join(inserted_titles)}"]
    }] + roadmap.get("adaptationHistory", [])

    profile["roadmap"] = roadmap

    return {
        "updatedProfile": profile,
        "updatedRoadmap": roadmap,
        "adaptationNotice": {
            "title": "Your learning path was updated",
            "message": f"Reinforcing {', '.join(weak_areas)} before advancing.",
            "insertedResources": inserted_titles,
            "weakAreasIdentified": weak_areas
        }
    }
