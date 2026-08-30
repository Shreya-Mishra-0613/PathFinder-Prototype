import { SKILLS_DATA } from '../data/seedData';
import { SkillNode } from '../types';

export class SkillGraphEngine {
  private skillsMap: Map<string, SkillNode>;
  private adjacencyList: Map<string, string[]>; // skillId -> dependents
  private prerequisiteList: Map<string, string[]>; // skillId -> prerequisites

  constructor(skills: SkillNode[] = SKILLS_DATA) {
    this.skillsMap = new Map();
    this.adjacencyList = new Map();
    this.prerequisiteList = new Map();

    // Initialize maps
    for (const skill of skills) {
      this.skillsMap.set(skill.id, skill);
      this.adjacencyList.set(skill.id, []);
      this.prerequisiteList.set(skill.id, [...skill.prerequisites]);
    }

    // Build directed edges (prerequisite -> dependent)
    for (const skill of skills) {
      for (const prereqId of skill.prerequisites) {
        if (this.adjacencyList.has(prereqId)) {
          this.adjacencyList.get(prereqId)!.push(skill.id);
        }
      }
    }
  }

  public getSkill(id: string): SkillNode | undefined {
    return this.skillsMap.get(id);
  }

  public getAllSkills(): SkillNode[] {
    return Array.from(this.skillsMap.values());
  }

  public getPrerequisites(skillId: string): SkillNode[] {
    const prereqIds = this.prerequisiteList.get(skillId) || [];
    return prereqIds
      .map((id) => this.skillsMap.get(id))
      .filter((s): s is SkillNode => Boolean(s));
  }

  public getAllAncestors(skillId: string, visited: Set<string> = new Set()): string[] {
    const ancestors: string[] = [];
    const directPrereqs = this.prerequisiteList.get(skillId) || [];

    for (const prereq of directPrereqs) {
      if (!visited.has(prereq)) {
        visited.add(prereq);
        ancestors.push(prereq);
        ancestors.push(...this.getAllAncestors(prereq, visited));
      }
    }
    return Array.from(new Set(ancestors));
  }

  public getDependents(skillId: string): SkillNode[] {
    const dependentIds = this.adjacencyList.get(skillId) || [];
    return dependentIds
      .map((id) => this.skillsMap.get(id))
      .filter((s): s is SkillNode => Boolean(s));
  }

  public arePrerequisitesMet(
    skillId: string,
    currentProficiencies: Record<string, { level: number }>,
    threshold: number = 0.50
  ): { met: boolean; missingPrereqs: string[] } {
    const prereqs = this.getPrerequisites(skillId);
    const missing: string[] = [];

    for (const prereq of prereqs) {
      const learnerLevel = currentProficiencies[prereq.id]?.level || 0;
      if (learnerLevel < threshold) {
        missing.push(prereq.name);
      }
    }

    return {
      met: missing.length === 0,
      missingPrereqs: missing
    };
  }

  /**
   * Topological sort of a subset of skill IDs respecting prerequisite order
   */
  public topologicalSort(skillIds: string[]): string[] {
    const targetSet = new Set(skillIds);
    // Expand to include necessary prerequisites
    for (const id of skillIds) {
      for (const ancestor of this.getAllAncestors(id)) {
        targetSet.add(ancestor);
      }
    }

    const inDegree = new Map<string, number>();
    for (const id of targetSet) {
      inDegree.set(id, 0);
    }

    for (const id of targetSet) {
      const prereqs = (this.prerequisiteList.get(id) || []).filter((p) => targetSet.has(p));
      inDegree.set(id, prereqs.length);
    }

    const queue: string[] = [];
    inDegree.forEach((deg, id) => {
      if (deg === 0) queue.push(id);
    });

    const sorted: string[] = [];
    while (queue.length > 0) {
      const current = queue.shift()!;
      sorted.push(current);

      const dependents = (this.adjacencyList.get(current) || []).filter((d) => targetSet.has(d));
      for (const dep of dependents) {
        const currentDeg = inDegree.get(dep) || 0;
        inDegree.set(dep, currentDeg - 1);
        if (inDegree.get(dep) === 0) {
          queue.push(dep);
        }
      }
    }

    return sorted;
  }
}

export const skillGraph = new SkillGraphEngine();
