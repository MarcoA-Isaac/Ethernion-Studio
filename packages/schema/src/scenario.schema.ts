export const scenarioSchema = {
  type: "object",
  required: ["id", "name", "environment", "structuralPressure", "allowedCharacterIds"],
  properties: {
    id: { type: "string" },
    name: { type: "string" },
    environment: { type: "string" },
    structuralPressure: { type: "string" },
    allowedCharacterIds: { type: "array", items: { type: "string" } },
    notes: { type: "string" },
  },
};
