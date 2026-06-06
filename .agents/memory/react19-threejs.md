---
name: React 19 + @react-three/fiber incompatibility
description: @react-three/fiber v8 uses ReactCurrentOwner which was removed in React 19, causing a crash.
---

## Rule
Do not use `@react-three/fiber` (v8 or below) with React 19. It calls `React.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner` which no longer exists.

**Why:** React 19 removed/renamed internal reconciler APIs. @react-three/fiber v8 accesses them at import time, throwing before any component renders.

**How to apply:**
- For 3D globe/particle effects: use raw Three.js via `useEffect` + `useRef` canvas, OR pure SVG/Canvas 2D API.
- Alternatively: upgrade to `@react-three/fiber@^9.0.0-rc` which supports React 19, but it's RC and may have other issues.
- The workspace has React 19 pinned in `pnpm-workspace.yaml`; don't assume r3f will work.
