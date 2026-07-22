# Electron App

A secure, minimal Electron starter with a polished renderer and an isolated preload bridge.

## Run locally

```bash
pnpm install
pnpm start
```

## Project structure

- `src/main.js` creates and manages the desktop window.
- `src/preload.js` exposes a small, safe API to the renderer.
- `src/index.html`, `src/styles.css`, and `src/renderer.js` power the interface.

## Security defaults

- Context isolation is enabled.
- Node integration is disabled in the renderer.
- Renderer content is restricted by a Content Security Policy.
