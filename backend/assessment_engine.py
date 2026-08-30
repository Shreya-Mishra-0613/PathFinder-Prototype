from typing import Dict, Any, List
from .seed_data import SKILLS

QUESTIONS_MAP = {
    "q-sql-1": {"subSkill": "SELECT & Basic Filtering", "correctOptionId": "b", "skillId": "skill-sql"},
    "q-sql-2": {"subSkill": "JOINs (INNER vs LEFT)", "correctOptionId": "c", "skillId": "skill-sql-joins"},
    "q-sql-3": {"subSkill": "JOINs (INNER vs LEFT)", "correctOptionId": "a", "skillId": "skill-sql-joins"},
    "q-sql-4": {"subSkill": "Aggregations (GROUP BY & HAVING)", "correctOptionId": "c", "skillId": "skill-sql-aggregations"},
    "q-sql-5": {"subSkill": "Subqueries & CTEs", "correctOptionId": "b", "skillId": "skill-sql-subqueries"},
    "q-sql-6": {"subSkill": "Subqueries & CTEs", "correctOptionId": "b", "skillId": "skill-sql-subqueries"},
    "q-sql-7": {"subSkill": "Subqueries & CTEs", "correctOptionId": "c", "skillId": "skill-sql-subqueries"},
}

def evaluate_assessment_py(assessment_id: str, answers: Dict[str, str], profile: Dict[str, Any]) -> Dict[str, Any]:
    sub_skill_counts: Dict[str, Dict] = {}
    total_correct = 0
    total_q = len(answers) or 1

    for q_id, selected in answers.items():
        q_meta = QUESTIONS_MAP.get(q_id, {"subSkill": "SQL Fundamentals", "correctOptionId": "b", "skillId": "skill-sql"})
        is_correct = selected == q_meta["correctOptionId"]
        if is_correct:
            total_correct += 1

        sub = q_meta["subSkill"]
        if sub not in sub_skill_counts:
            sub_skill_counts[sub] = {"correct": 0, "total": 0, "skillId": q_meta["skillId"]}
        sub_skill_counts[sub]["total"] += 1
        if is_correct:
            sub_skill_counts[sub]["correct"] += 1

    overall_score = round((total_correct / max(1, len(answers))) * 100)
    sub_scores = []
    weak_areas = []
    skill_deltas = []

    current_skills = profile.get("current_skill_levels", {})

    for sub, stats in sub_skill_counts.items():
        pct = round((stats["correct"] / max(1, stats["total"])) * 100)
        status = "mastered" if pct >= 80 else "proficient" if pct >= 60 else "weak"
        if status == "weak":
            weak_areas.append(sub)

        sub_scores.append({
            "subSkill": sub,
            "skillId": stats["skillId"],
            "correct": stats["correct"],
            "total": stats["total"],
            "percentage": pct,
            "status": status
        })

        # Delta calculation: 40% prior + 60% assessment
        prior = current_skills.get(stats["skillId"], {}).get("level", 0.20) if isinstance(current_skills.get(stats["skillId"]), dict) else float(current_skills.get(stats["skillId"], 0.20))
        updated = round(prior * 0.40 + (pct / 100.0) * 0.60, 2)
        delta = round(updated - prior, 2)
        
        skill_name = next((s["name"] for s in SKILLS if s["id"] == stats["skillId"]), stats["skillId"])

        skill_deltas.append({
            "skillId": stats["skillId"],
            "skillName": skill_name,
            "previousLevel": prior,
            "newLevel": updated,
            "delta": delta
        })

    return {
        "assessmentId": assessment_id,
        "assessmentTitle": "SQL Diagnostic & Applied Querying Assessment",
        "overallScore": overall_score,
        "passed": overall_score >= 70,
        "subSkillScores": sub_scores,
        "weakAreas": weak_areas,
        "skillDeltas": skill_deltas,
        "adaptationTriggered": len(weak_areas) > 0,
        "feedbackAdvice": f"Diagnostic score: {overall_score}%. Identified {len(weak_areas)} weak sub-skill area(s)."
    }
