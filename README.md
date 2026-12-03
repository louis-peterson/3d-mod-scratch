# 3d-mod-scratch
mod of scratch that has 3D as it's main feature

## Run with Live Server

From the project root, run:

```sh
npx live-server --port=5500 --open=index.html
```

Then keep the page on the Live Server URL (normally `http://127.0.0.1:5500/`); do not open `index.html` directly as a `file://` URL. You can also open this repository in VS Code, open `index.html`, and choose **Open with Live Server** (or click **Go Live**).

The packaged runtime (`script.js`) and Scratch project data/assets (`assets/`) are generated exports. Their surrounding page wrapper is in `index.html`, `app.css`, and `app.js`.

## TypeScript refactor

The parallel Preact/Vite app lives in `app/`; it boots at `/app/` in development while the classic packaged app remains at `/`. Run `npm install` and `npm run dev`. See [the refactor plan](docs/REFACTOR_PLAN.md) and [the app README](app/README.md) for scope and phases.
