import type { Character, Project, Scenario, SkillSystem, Technique } from "./types";

export function createTechnique(partial?: Partial<Technique>): Technique {
  return {
    id: partial?.id ?? crypto.randomUUID(),
    name: partial?.name ?? "Técnica nueva",
    description: partial?.description ?? "",
    operators: partial?.operators ?? ["activacion"],
    costBase: partial?.costBase ?? 1,
    limit: partial?.limit ?? "Sin declarar",
  };
}

export function createSkillSystem(partial?: Partial<SkillSystem>): SkillSystem {
  return {
    id: partial?.id ?? crypto.randomUUID(),
    name: partial?.name ?? "Sistema nuevo",
    energy: partial?.energy ?? "No declarada",
    source: partial?.source ?? "No declarada",
    baseTechnique: partial?.baseTechnique ?? createTechnique({ name: "Técnica base" }),
    derivedTechniques: partial?.derivedTechniques ?? [],
    ultimateTechnique: partial?.ultimateTechnique,
  };
}

export function createCharacter(partial?: Partial<Character>): Character {
  return {
    id: partial?.id ?? crypto.randomUUID(),
    name: partial?.name ?? "Personaje nuevo",
    concept: partial?.concept ?? "",
    className: partial?.className ?? "No declarada",
    dominantCore: partial?.dominantCore ?? "No declarado",
    initialLink: partial?.initialLink ?? "No declarado",
    skillSystemId: partial?.skillSystemId ?? "",
    narrativeRole: partial?.narrativeRole ?? "",
  };
}

export function createScenario(partial?: Partial<Scenario>): Scenario {
  return {
    id: partial?.id ?? crypto.randomUUID(),
    name: partial?.name ?? "Escenario nuevo",
    environment: partial?.environment ?? "No declarado",
    structuralPressure: partial?.structuralPressure ?? "No declarada",
    allowedCharacterIds: partial?.allowedCharacterIds ?? [],
    notes: partial?.notes ?? "",
  };
}

export function createProject(partial?: Partial<Project>): Project {
  return {
    id: partial?.id ?? crypto.randomUUID(),
    name: partial?.name ?? "Proyecto Ethernion",
    skillSystems: partial?.skillSystems ?? [],
    characters: partial?.characters ?? [],
    scenarios: partial?.scenarios ?? [],
  };
}
