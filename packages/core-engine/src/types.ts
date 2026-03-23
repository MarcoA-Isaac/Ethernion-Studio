export type OperatorKind =
  | "activacion"
  | "transferencia"
  | "canalizacion"
  | "contencion"
  | "persistencia"
  | "reanclaje"
  | "reescritura";

export interface Technique {
  id: string;
  name: string;
  description: string;
  operators: OperatorKind[];
  costBase: number;
  limit: string;
}

export interface SkillSystem {
  id: string;
  name: string;
  energy: string;
  source: string;
  baseTechnique: Technique;
  derivedTechniques: Technique[];
  ultimateTechnique?: Technique;
}

export interface Character {
  id: string;
  name: string;
  concept: string;
  className: string;
  dominantCore: string;
  initialLink: string;
  skillSystemId: string;
  narrativeRole: string;
}

export interface Scenario {
  id: string;
  name: string;
  environment: string;
  structuralPressure: string;
  allowedCharacterIds: string[];
  notes?: string;
}

export interface Project {
  id: string;
  name: string;
  skillSystems: SkillSystem[];
  characters: Character[];
  scenarios: Scenario[];
}

export type Severity = "error" | "warning";

export interface ValidationIssue {
  id: string;
  severity: Severity;
  scope: "project" | "skillSystem" | "character" | "scenario";
  entityId?: string;
  message: string;
}

export interface ProjectGraphNode {
  id: string;
  label: string;
  kind: "skillSystem" | "character" | "scenario";
}

export interface ProjectGraphEdge {
  id: string;
  source: string;
  target: string;
  relation: "develops" | "appears_in";
}
