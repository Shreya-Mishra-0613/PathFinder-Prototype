from typing import List, Dict, Any
from .seed_data import RESOURCES, ROLE_TARGETS, SKILLS
from .graph_engine import skill_graph_service

def calculate_skill_gaps_py(profile: Dict[str, Any]) -> Dict[str, Any]:
    target_role = profile.get("target_role", "Data Analyst")
    targets = ROLE_TARGETS.get(target_role, ROLE_TARGETS["Data Analyst"])
    current_skills = profile.get("current_skill_levels", {})

    strong_skills = []
    moderate_skills = []
    skill_gaps = []
    blockers = []

    total_weight = 0.0
    weighted_progress = 0.0

    for skill_id, req_level in targets.items():
        curr_obj = current_skills.get(skill_id, {})
        curr_lvl = curr_obj.get("level", 0.0) if isinstance(curr_obj, dict) else float(curr_obj)
        
        # gap = clamp(req - curr, 0, 1)
        raw_gap = req_level - curr_lvl
        gap = max(0.0, min(1.0, round(raw_gap, 2)))

        importance = 0.85
        total_weight += importance
        weighted_progress += min(1.0, curr_lvl / req_level) * importance

        prereqs_met, missing_names = skill_graph_service.check_prerequisites_met(skill_id, current_skills, 0.45)
        
        multiplier = 1.2 if prereqs_met else 0.7
        priority_score = round((gap * 0.5 + importance * 0.5) * multiplier, 2)
        
        is_blocker = len(skill_graph_service.get_dependents(skill_id)) > 0 and curr_lvl < 0.40
        skill_name = skill_graph_service.skills.get(skill_id, {}).get("name", skill_id)

        item = {
            "skillId": skill_id,
            "skillName": skill_name,
            "category": skill_graph_service.skills.get(skill_id, {}).get("category", "General"),
            "currentLevel": curr_lvl,
            "requiredLevel": req_level,
            "gap": gap,
            "importance": importance,
            "priorityScore": priority_score,
            "isBlocker": is_blocker,
            "blockedBy": missing_names,
            "prerequisitesMet": prereqs_met
        }

        if curr_lvl >= 0.70:
            strong_skills.append({"skillId": skill_id, "skillName": skill_name, "level": curr_lvl})
        elif curr_lvl >= 0.40:
            moderate_skills.append({"skillId": skill_id, "skillName": skill_name, "level": curr_lvl})

        if gap > 0.05:
            skill_gaps.append(item)

        if is_blocker:
            deps = [skill_graph_service.skills.get(d, {}).get("name", d) for d in skill_graph_service.get_dependents(skill_id)]
            blockers.append({"skillId": skill_id, "skillName": skill_name, "blocks": deps})

    skill_gaps.sort(key=lambda x: x["priorityScore"], reverse=True)
    high_priority = [g for g in skill_gaps if (g["gap"] >= 0.35 and g["prerequisitesMet"]) or g["isBlocker"]]

    readiness = round(weighted_progress / max(0.01, total_weight), 2)

    return {
        "targetRole": target_role,
        "strongSkills": strong_skills,
        "moderateSkills": moderate_skills,
        "skillGaps": skill_gaps,
        "highPriorityGaps": high_priority,
        "prerequisiteBlockers": blockers,
        "overallReadiness": readiness
    }

def rank_recommendations_py(profile: Dict[str, Any], skill_gaps_result: Dict[str, Any], pool: List[Dict] = RESOURCES, limit: int = 10) -> List[Dict]:
    completed = set(profile.get("completed_resources", []))
    feedback_map = {f.get("resourceId"): f.get("feedbackType") for f in profile.get("feedback_history", [])}
    current_skills = profile.get("current_skill_levels", {})

    scored = []

    for res in pool:
        if res["id"] in completed:
            continue
        if feedback_map.get(res["id"]) == "skip":
            continue

        # Prereq check
        prereqs_met = True
        prereq_fit = 1.0
        for p in res.get("prerequisites", []):
            lvl = current_skills.get(p, {}).get("level", 0.0) if isinstance(current_skills.get(p), dict) else float(current_skills.get(p, 0.0))
            if lvl < 0.40:
                prereqs_met = False
                prereq_fit = 0.2
                break

        if not prereqs_met and res.get("difficulty") == "advanced":
            continue

        goal_relevance = 1.0 if (res.get("domain") == profile.get("target_role") or res.get("domain") == "Foundational") else 0.3

        # Skill gap match
        max_gap = 0.0
        primary_skill = res.get("skills", [""])[0]
        for sid in res.get("skills", []):
            matching_gap = next((g for g in skill_gaps_result.get("skillGaps", []) if g["skillId"] == sid), None)
            if matching_gap and matching_gap["gap"] > max_gap:
                max_gap = matching_gap["gap"]
                primary_skill = matching_gap["skillName"]

        skill_gap_match = min(1.0, max_gap * 1.2)
        difficulty_fit = 0.85
        learning_pref = 1.0 if profile.get("learning_style") in res.get("learning_style", []) else 0.5
        
        fb = feedback_map.get(res["id"])
        fb_score = 1.0 if fb == "helpful" else 0.3 if fb == "too_difficult" else 0.7
        semantic_sim = 0.85

        # Formula: 0.20 goal + 0.25 gap + 0.15 prereq + 0.10 diff + 0.10 pref + 0.05 fb + 0.15 sim
        total = round(
            0.20 * goal_relevance +
            0.25 * skill_gap_match +
            0.15 * prereq_fit +
            0.10 * difficulty_fit +
            0.10 * learning_pref +
            0.05 * fb_score +
            0.15 * semantic_sim,
            2
        )

        breakdown = {
            "goal_relevance": goal_relevance,
            "skill_gap_match": round(skill_gap_match, 2),
            "prerequisite_fit": prereq_fit,
            "difficulty_fit": difficulty_fit,
            "learning_preference_match": learning_pref,
            "feedback_score": fb_score,
            "semantic_similarity": semantic_sim,
            "total_score": total
        }

        reason = f"Addresses {primary_skill} gap for {profile.get('target_role')} with {profile.get('learning_style')} learning style."

        scored.append({
            "resource": res,
            "score": total,
            "breakdown": breakdown,
            "reason": reason,
            "targetSkillGap": primary_skill,
            "status": "pending"
        })

    scored.sort(key=lambda x: x["score"], reverse=True)
    return scored[:limit]
