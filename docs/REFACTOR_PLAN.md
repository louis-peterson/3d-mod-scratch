# Refactor plan: 3D Mod Scratch

## Current project

The root `index.html`, `app.js`, and `app.css` host a packaged PenguinMod runtime.
`script.js` is the generated runtime bundle; the actual project is stored as Scratch
blocks in `assets/project.json`, with hash-named media beside it. The project is a
Scratch-like editor/runtime, not the unrelated card game used as the refactor example.

The exported project has 12 targets and about 27,000 blocks:

| Target | Blocks | Initial port area (inferred from target name) |
| --- | ---: | --- |
| Stage | 0 | Shared project variables and stage assets |
| Parser | 421 | Text/block parsing |
| Editor | 4,072 | Workspace interactions and block editing |
| Runtime | 6,306 | Project execution controls |
| Alert | 5 | Alerts |
| font | 3 | Font rendering |
| Render | 4,799 | Workspace and block rendering |
| Paint | 8,955 | Paint editor |
| Sprites | 2,096 | Sprite/costume UI |
| Start Hint | 2 | Startup hints |
| Tabs | 178 | Editor navigation |
| Chip | 87 | Small editor labels/chips |

Target roles are inferred from names and must be checked against the generated
[`project-dump/`](project-dump/README.md) before porting behavior.

## Migration boundary

- Keep the packaged app at the repository root as the compatibility version until a
  replacement reaches behavior parity.
- Build the new host in `app/` with Preact, strict TypeScript, Vite, and Vitest.
- The new app currently boots the packaged project through a typed runtime bridge. This
  gives the new shell a working baseline; it is not yet a TypeScript rewrite of the
  Scratch blocks or the vendor runtime.
- Port project-specific behavior in small, testable modules, using the readable block
  dump as evidence. Do not copy card rules, payment services, or unrelated game features
  from the example project.
- Keep original asset IDs for runtime compatibility. The generated asset catalogue adds
  human-readable target and costume names without renaming files.

## Phases

### Phase 0 — Baseline and tooling

- Add the parallel Preact/TypeScript app entry and typed startup controller.
- Keep the existing root app available as the classic fallback.
- Generate deterministic, readable per-target project dumps and an asset catalogue.
- Record the project boundary and porting phases here.

### Phase 1 — Project model and runtime contracts

- Define typed project, target, block, variable, list, and asset contracts.
- Build a loader/validator for `assets/project.json`.
- Add focused tests for parsing and project invariants before changing behavior.

### Phase 2 — Editor foundations

- Port parsing, editor state, and tab/navigation interactions in small modules.
- Introduce renderer, input, and persistence interfaces; keep UI independent from block
  execution details.
- Add Preact editor components incrementally, with tests for controller behavior.

### Phase 3 — Rendering and paint

- Port block/workspace rendering, sprite/costume UI, and paint tools.
- Preserve the existing project file format and asset identity.
- Validate representative editing flows against the classic app.

### Phase 4 — Runtime and parity

- Port project execution integration and editor/runtime interactions.
- Compare behavior with the classic version using a parity checklist.
- Switch the default entry only after core authoring, rendering, and runtime flows pass.

## Explicitly out of scope

The card-game example's rules, bots, Gold, online rooms, payment processing, and
leaderboard do not exist in this project and are not being added. The packaged runtime
is a generated dependency; its upstream source is not included here and it remains
untouched while the project-specific blocks are ported.
