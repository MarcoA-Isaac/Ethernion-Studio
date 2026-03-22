# Ethernion Studio v0.2

Base funcional del programa de diseño y validación de mundo para Ethernion.

## Qué incluye esta versión

- monorepo con workspaces de npm;
- `packages/schema` con esquemas base de `SkillSystem`, `Character` y `Scenario`;
- `packages/core-engine` con tipos, reglas duras, factorías y validación cruzada mínima;
- `apps/desktop` con una interfaz React que ya permite:
  - crear, editar y borrar sistemas, personajes y escenarios;
  - persistir el proyecto en `localStorage`;
  - importar y exportar proyectos en JSON;
  - visualizar el grafo base de dependencias;
  - validar el proyecto en tiempo real.

## Arquitectura

- **canon fijo**: el motor valida contra reglas duras y campos obligatorios;
- **construcción maleable**: habilidades, personajes y escenarios se definen como datos editables;
- **flujo base**: habilidades -> personajes -> escenarios.

## Scripts

```bash
npm install
npm run dev
npm run typecheck
npm run build
```

## Estado actual

Esta versión ya fue verificada con:

- `npm run typecheck`
- `npm run build`

## Siguiente empuje lógico

1. persistencia real con SQLite;
2. shell de escritorio con Tauri 2;
3. CRUD de artefactos y facciones;
4. exportación de fichas técnicas y narrativas;
5. validación semántica más profunda.
