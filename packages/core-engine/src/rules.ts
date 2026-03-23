export const hardRules = {
  requiredTechniqueFields: ["id", "name", "description", "operators", "costBase", "limit"],
  mandatoryCharacterFields: ["id", "name", "className", "dominantCore", "initialLink", "skillSystemId"],
  mandatoryScenarioFields: ["id", "name", "environment", "allowedCharacterIds"],
  minTechniqueCost: 1,
} as const;
