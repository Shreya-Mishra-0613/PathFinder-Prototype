from typing import List, Dict, Set, Tuple
try:
    import networkx as nx
except ImportError:
    nx = None

from .seed_data import SKILLS

class SkillGraphService:
    def __init__(self, skills: List[Dict] = SKILLS):
        self.skills = {s["id"]: s for s in skills}
        if nx:
            self.graph = nx.DiGraph()
            for s in skills:
                self.graph.add_node(s["id"], **s)
            for s in skills:
                for p in s.get("prerequisites", []):
                    if p in self.skills:
                        self.graph.add_edge(p, s["id"]) # prerequisite -> skill
        else:
            self.graph = None

    def get_prerequisites(self, skill_id: str) -> List[str]:
        if nx and self.graph:
            if skill_id in self.graph:
                return list(self.graph.predecessors(skill_id))
        return self.skills.get(skill_id, {}).get("prerequisites", [])

    def get_dependents(self, skill_id: str) -> List[str]:
        if nx and self.graph:
            if skill_id in self.graph:
                return list(self.graph.successors(skill_id))
        return [sid for sid, s in self.skills.items() if skill_id in s.get("prerequisites", [])]

    def check_prerequisites_met(self, skill_id: str, current_skills: Dict[str, Dict], threshold: float = 0.50) -> Tuple[bool, List[str]]:
        prereqs = self.get_prerequisites(skill_id)
        missing = []
        for p in prereqs:
            lvl = current_skills.get(p, {}).get("level", 0.0)
            if lvl < threshold:
                name = self.skills.get(p, {}).get("name", p)
                missing.append(name)
        return len(missing) == 0, missing

    def topological_sort(self, skill_ids: List[str]) -> List[str]:
        if nx and self.graph:
            try:
                sub = self.graph.subgraph(skill_ids)
                return list(nx.topological_sort(sub))
            except Exception:
                pass
        return skill_ids

skill_graph_service = SkillGraphService()
