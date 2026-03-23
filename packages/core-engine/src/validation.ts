import { hardRules } from "./rules";
import type { Project, Technique, ValidationIssue } from "./types";

function validateTechnique(scope: "skillSystem", entityId: string, technique: Technique): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  if (!technique.name.trim()) {
    issues.push({ id: `${entityId}-tech-name`, severity: "error", scope, entityId, message: "La técnica no tiene nombre." });
  }
  if (technique.costBase < hardRules.minTechniqueCost) {
    issues.push({ id: `${entityId}-tech-cost`, severity: "error", scope, entityId, message: "La técnica tiene costo base inválido." });
  }
  if (!technique.operators.length) {
    issues.push({ id: `${entityId}-tech-ops`, severity: "error", scope, entityId, message: "La técnica no declara operadores." });
  }
  if (!technique.limit.trim()) {
    issues.push({ id: `${entityId}-tech-limit`, severity: "warning", scope, entityId, message: "La técnica no declara límite." });
  }
  return issues;
}

export function validateProject(project: Project): ValidationIssue[] {
  const issues: ValidationIssue[] = [];

  const ids = new Set<string>();
  for (const collection of [project.skillSystems, project.characters, project.scenarios]) {
    for (const entity of collection) {
      if (ids.has(entity.id)) {
        issues.push({ id: `duplicate-${entity.id}`, severity: "error", scope: "project", entityId: entity.id, message: `ID duplicado detectado: ${entity.id}` });
      }
      ids.add(entity.id);
    }
  }

  const skillIds = new Set(project.skillSystems.map((s) => s.id));
  const characterIds = new Set(project.characters.map((c) => c.id));

  for (const system of project.skillSystems) {
    issues.push(...validateTechnique("skillSystem", system.id, system.baseTechnique));
    for (const technique of system.derivedTechniques) {
      issues.push(...validateTechnique("skillSystem", system.id, technique));
    }
    if (system.ultimateTechnique) {
      issues.push(...validateTechnique("skillSystem", system.id, system.ultimateTechnique));
    }
  }

  for (const character of project.characters) {
    if (!skillIds.has(character.skillSystemId)) {
      issues.push({ id: `${character.id}-missing-skill`, severity: "error", scope: "character", entityId: character.id, message: `El personaje ${character.name} referencia un sistema inexistente.` });
    }
    if (!character.className.trim()) {
      issues.push({ id: `${character.id}-missing-class`, severity: "warning", scope: "character", entityId: character.id, message: `El personaje ${character.name} no declara clase.` });
    }
  }

  for (const scenario of project.scenarios) {
    for (const characterId of scenario.allowedCharacterIds) {
      if (!characterIds.has(characterId)) {
        issues.push({ id: `${scenario.id}-${characterId}-missing-character`, severity: "error", scope: "scenario", entityId: scenario.id, message: `El escenario ${scenario.name} referencia un personaje inexistente (${characterId}).` });
      }
    }
  }

  if (!project.skillSystems.length) {
    issues.push({ id: "project-no-systems", severity: "warning", scope: "project", message: "El proyecto todavía no tiene sistemas de habilidad." });
  }

  return issues;
}
