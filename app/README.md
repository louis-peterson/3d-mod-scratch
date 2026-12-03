# 3D Mod Scratch — source refactor

This is the parallel TypeScript/Preact app. The root packaged app remains available as
the classic version while project behavior is ported in stages.

```sh
npm install
npm run dev       # classic app at /; refactor host at /app/
npm test
npm run typecheck
npm run build     # outputs both entries to dist/
```

The current refactor host loads the Scratch project through the existing packaged
runtime. That is a compatibility bridge, not a completed rewrite of the project blocks
or the runtime bundle. See [`../docs/REFACTOR_PLAN.md`](../docs/REFACTOR_PLAN.md).

## Layout

- `src/runtime/` — typed boundary to the existing packaged runtime.
- `src/ui/` — Preact app shell, status controller, components, and overlays.
- `src/services/` — app-level service contracts and placeholders (no payments).
- `src/data/` — generated asset catalogue.
