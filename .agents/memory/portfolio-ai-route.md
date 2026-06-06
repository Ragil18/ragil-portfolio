---
name: Portfolio AI route — static JSON imports required
description: esbuild bundles the server to dist/index.mjs; readFileSync with __dirname-relative paths to src/data/ breaks at runtime.
---

## Rule
In `artifacts/api-server`, data files referenced at runtime must be statically imported, not read with `fs.readFileSync`.

**Why:** esbuild bundles everything to `dist/index.mjs`. After bundling, `__dirname` resolves to `dist/`, but the data files are in `src/data/`. The `fs.readFileSync` call fails at runtime with ENOENT.

**How to apply:**
- Use `import data from "../data/file.json" assert { type: "json" }` — esbuild inlines the JSON.
- The `build.mjs` banner sets `globalThis.__dirname` correctly for the bundle, but it still points to `dist/` not `src/`.
- AiChat auto-scroll: always guard `scrollIntoView` with a `isFirstRender` ref to avoid scrolling the page on mount.
