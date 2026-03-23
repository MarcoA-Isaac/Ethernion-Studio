import { buildProjectGraph, createCharacter, createProject, createScenario, createSkillSystem, validateProject, type Project } from "@ethernion/core-engine";

const project: Project = createProject({
  name: "Proyecto Ethernion Studio",
  skillSystems: [
    createSkillSystem({
      id: "skill-ignis",
      name: "Ignis Thread",
      energy: "Ígnea",
      source: "Codificación térmica ritual",
    }),
  ],
  characters: [
    createCharacter({
      id: "char-lyra",
      name: "Lyra Voss",
      concept: "Portadora de hilo ígneo",
      className: "Catalizadora",
      dominantCore: "Mente",
      initialLink: "Foco de combustión",
      skillSystemId: "skill-ignis",
      narrativeRole: "Vanguardia de ruptura",
    }),
  ],
  scenarios: [
    createScenario({
      id: "scn-cinder-gate",
      name: "Cinder Gate",
      environment: "Fortaleza industrial colapsada",
      structuralPressure: "Alta inestabilidad térmica",
      allowedCharacterIds: ["char-lyra"],
      notes: "Escenario de prueba para la cadena habilidad → personaje → escenario.",
    }),
  ],
});

export default function App() {
  const issues = validateProject(project);
  const graph = buildProjectGraph(project);

  return (
    <div className="layout">
      <aside className="panel">
        <h1>Ethernion Studio</h1>
        <p>Base inicial integrada en GitHub para diseñar y validar mundo sobre Ethernion.</p>
        <div className="card">
          <h3>Sistemas</h3>
          <ul>
            {project.skillSystems.map((system) => (
              <li key={system.id}>{system.name}</li>
            ))}
          </ul>
        </div>
        <div className="card">
          <h3>Personajes</h3>
          <ul>
            {project.characters.map((character) => (
              <li key={character.id}>{character.name}</li>
            ))}
          </ul>
        </div>
        <div className="card">
          <h3>Escenarios</h3>
          <ul>
            {project.scenarios.map((scenario) => (
              <li key={scenario.id}>{scenario.name}</li>
            ))}
          </ul>
        </div>
      </aside>

      <main className="panel">
        <div className="card">
          <h2>Resumen del proyecto</h2>
          <p><strong>Nombre:</strong> {project.name}</p>
          <p><strong>Flujo:</strong> habilidades → personajes → escenarios</p>
          <p><strong>Nodos del grafo:</strong> {graph.nodes.length}</p>
          <p><strong>Relaciones:</strong> {graph.edges.length}</p>
        </div>

        <div className="card">
          <h2>Grafo base</h2>
          <pre>{graph.edges.map((edge) => `${edge.source} --${edge.relation}--> ${edge.target}`).join("\n")}</pre>
        </div>

        <div className="card">
          <h2>Ejemplo de estructura</h2>
          <pre>{JSON.stringify(project, null, 2)}</pre>
        </div>
      </main>

      <section className="panel">
        <h2>Validación</h2>
        {issues.length === 0 ? (
          <div className="card">
            <p>Sin errores. La base integrada está consistente.</p>
          </div>
        ) : (
          issues.map((issue) => (
            <div key={issue.id} className="card">
              <span className={`badge ${issue.severity}`}>{issue.severity}</span>
              <strong>{issue.scope}</strong>
              <p>{issue.message}</p>
            </div>
          ))
        )}
      </section>
    </div>
  );
}
