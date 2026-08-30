import json
import unittest
from backend.seed_data import DEMO_ALEX, SKILLS, RESOURCES
from backend.graph_engine import skill_graph_service
from backend.recommender import calculate_skill_gaps_py, rank_recommendations_py
from backend.assessment_engine import evaluate_assessment_py
from backend.adaptive_engine import replan_roadmap_py

class TestSkillRouteEngine(unittest.TestCase):
    def test_skill_gap_calculation(self):
        profile = json.loads(json.dumps(DEMO_ALEX))
        gaps = calculate_skill_gaps_py(profile)
        
        self.assertEqual(gaps["targetRole"], "Data Analyst")
        self.assertGreater(len(gaps["skillGaps"]), 0)
        self.assertTrue(0.0 <= gaps["overallReadiness"] <= 1.0)
        
        # Check SQL gap: target 0.85, current 0.25 -> gap ~0.60
        sql_gap = next((g for g in gaps["skillGaps"] if g["skillId"] == "skill-sql"), None)
        self.assertIsNotNone(sql_gap)
        self.assertEqual(round(sql_gap["gap"], 2), 0.60)
        self.assertGreater(sql_gap["priorityScore"], 0)

    def test_prerequisite_traversal(self):
        prereqs = skill_graph_service.get_prerequisites("skill-sql-subqueries")
        self.assertIn("skill-sql-joins", prereqs)

        met, missing = skill_graph_service.check_prerequisites_met(
            "skill-sql-subqueries",
            {"skill-sql-joins": {"level": 0.20}}, # Below 0.50 threshold
            threshold=0.50
        )
        self.assertFalse(met)
        self.assertGreater(len(missing), 0)

    def test_recommendation_scoring(self):
        profile = json.loads(json.dumps(DEMO_ALEX))
        gaps = calculate_skill_gaps_py(profile)
        recs = rank_recommendations_py(profile, gaps, pool=RESOURCES)

        self.assertGreater(len(recs), 0)
        top = recs[0]
        self.assertIn("score", top)
        self.assertIn("breakdown", top)
        self.assertGreater(top["breakdown"]["total_score"], 0)
        self.assertTrue(0.0 <= top["score"] <= 1.0)

    def test_completed_resource_filtering(self):
        profile = json.loads(json.dumps(DEMO_ALEX))
        profile["completed_resources"] = ["res-excel-mastery", "res-python-foundations"]
        
        gaps = calculate_skill_gaps_py(profile)
        recs = rank_recommendations_py(profile, gaps, pool=RESOURCES)
        
        rec_ids = [r["resource"]["id"] for r in recs]
        self.assertNotIn("res-excel-mastery", rec_ids)
        self.assertNotIn("res-python-foundations", rec_ids)

    def test_assessment_scoring_and_subskills(self):
        profile = json.loads(json.dumps(DEMO_ALEX))
        
        answers = {
            "q-sql-1": "b", # correct (SELECT)
            "q-sql-2": "a", # WRONG (JOINs)
            "q-sql-3": "b", # WRONG (JOINs)
            "q-sql-4": "c", # correct (Aggregation)
            "q-sql-5": "a", # WRONG (Subqueries)
            "q-sql-6": "a", # WRONG (Subqueries)
            "q-sql-7": "a", # WRONG (Subqueries)
        }

        result = evaluate_assessment_py("ass-sql-diagnostic", answers, profile)
        
        self.assertLess(result["overallScore"], 50)
        self.assertIn("JOINs (INNER vs LEFT)", result["weakAreas"])
        self.assertIn("Subqueries & CTEs", result["weakAreas"])
        self.assertTrue(result["adaptationTriggered"])

    def test_skill_delta_and_roadmap_adaptation(self):
        profile = json.loads(json.dumps(DEMO_ALEX))
        answers = {
            "q-sql-1": "b", # correct
            "q-sql-2": "a", # WRONG
            "q-sql-3": "b", # WRONG
            "q-sql-4": "c", # correct
            "q-sql-5": "a", # WRONG
        }

        result = evaluate_assessment_py("ass-sql-diagnostic", answers, profile)
        adaptation = replan_roadmap_py(profile, result)

        self.assertEqual(adaptation["updatedProfile"]["current_skill_levels"]["skill-sql-joins"]["source"], "assessment-verified")
        self.assertGreater(len(adaptation["adaptationNotice"]["insertedResources"]), 0)
        statuses = [r.get("status") for r in adaptation["updatedRoadmap"]["phases"][1]["resources"]]
        self.assertIn("remedial", statuses)

if __name__ == "__main__":
    unittest.main()

