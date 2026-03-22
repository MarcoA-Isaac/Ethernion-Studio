export const skillSystemSchema = {
  type: "object",
  required: ["id", "name", "energy", "source", "baseTechnique", "derivedTechniques"],
  properties: {
    id: { type: "string" },
    name: { type: "string" },
    energy: { type: "string" },
    source: { type: "string" },
    baseTechnique: { type: "object" },
    derivedTechniques: { type: "array" },
    ultimateTechnique: { type: ["object", "null"] },
  },
};
