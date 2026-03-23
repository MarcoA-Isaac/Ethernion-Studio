export const characterSchema = {
  type: "object",
  required: ["id", "name", "className", "dominantCore", "initialLink", "skillSystemId"],
  properties: {
    id: { type: "string" },
    name: { type: "string" },
    concept: { type: "string" },
    className: { type: "string" },
    dominantCore: { type: "string" },
    initialLink: { type: "string" },
    skillSystemId: { type: "string" },
    narrativeRole: { type: "string" },
  },
};
