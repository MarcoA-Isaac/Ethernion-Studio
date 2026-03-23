import type { Project, ProjectGraphEdge, ProjectGraphNode } from "./types";

export function buildProjectGraph(project: Project): { nodes: ProjectGraphNode[]; edges: ProjectGraphEdge[] } {
  const nodes: ProjectGraphNode[] = [
    ...project.skillSystems.map((system) => ({ id: system.id, label: system.name, kind: "skillSystem" as const })),
    ...project.characters.map((character) => ({ id: character.id, label: character.name, kind: "character" as const })),
    ...project.scenarios.map((scenario) => ({ id: scenario.id, label: scenario.name, kind: "scenario" as const })),
  ];

  const edges: ProjectGraphEdge[] = [];

  for (const character of project.characters) {
    edges.push({ id: `${character.skillSystemId}->${character.id}`, source: character.skillSystemId, target: character.id, relation: "develops" });
  }

  for (const scenario of project.scenarios) {
    for (const characterId of scenario.allowedCharacterIds) {
      edges.push({ id: `${characterId}->${scenario.id}`, source: characterId, target: scenario.id, relation: "appears_in" });
    }
  }

  return { nodes, edges };
}
