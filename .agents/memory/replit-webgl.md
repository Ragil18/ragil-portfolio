---
name: Replit sandbox has no WebGL
description: The Replit development preview iframe has no GPU/WebGL support. THREE.WebGLRenderer will throw.
---

## Rule
Never use `THREE.WebGLRenderer` or any WebGL-dependent API in components that run in the Replit preview environment.

**Why:** The Replit sandbox container has no GPU and the preview iframe cannot create a WebGL context. Error: "Could not create a WebGL context, VENDOR = 0xffff".

**How to apply:**
- Use Canvas 2D API (`ctx = canvas.getContext("2d")`) for particle systems and simple graphics.
- Use SVG with CSS `@keyframes` for wireframe globes and orbital animations.
- Use Framer Motion for animated UI elements.
- Deployed apps (on replit.app domain) may have WebGL available depending on client browser.
