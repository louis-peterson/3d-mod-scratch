# 3d-mod-scratch
mod of scratch that has 3D as it's main feature

## Run with Live Server

1. Open this repository folder in VS Code.
2. Open `index.html` and choose **Open with Live Server** (or click **Go Live**).
3. Keep the page on the Live Server URL; do not open `index.html` directly as a `file://` URL.

The packaged runtime (`script.js`) and Scratch project data/assets (`assets/`) are generated exports. Their surrounding page wrapper is in `index.html`, `app.css`, and `app.js`.

## TypeScript refactor

The parallel Preact/Vite app lives in `app/`; it boots at `/app/` in development while the classic packaged app remains at `/`. Run `npm install` and `npm run dev`. See [the refactor plan](docs/REFACTOR_PLAN.md) and [the app README](app/README.md) for scope and phases.
