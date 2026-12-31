---
name: threejs
description: "Start here for any Three.js, WebGL, WebGPU, TSL or React Three Fiber task. Routes to the right focused skill, checks the installed version, and lists removed APIs that models often still write."
---

# Three.js router

## Before writing code
1. Read the installed version from `package.json` (or `node_modules/three/package.json`). Write for that version.
2. Read [BREAKING.md](BREAKING.md) and apply only rows at or below that version.
3. Pick the renderer. Keep what the project already uses. `WebGLRenderer` for existing GLSL and EffectComposer code; `WebGPURenderer` for TSL and compute.
4. Load only the skills the task needs.

| Task | Skill |
| --- | --- |
| Scene, renderer, loop | `threejs-core` |
| Meshes, BufferGeometry | `threejs-geometry` |
| PBR, textures | `threejs-materials` |
| Lights, shadows, HDRI | `threejs-lighting` |
| Cameras, controls | `threejs-camera` |
| Mixer, skinning, morphs | `threejs-animation` |
| GLTF, Draco, KTX2 | `threejs-loaders` |
| GLSL | `threejs-shaders` |
| WebGPU, TSL, porting GLSL | `threejs-webgpu` |
| Bloom, SSAO, passes | `threejs-postprocessing` |
| R3F, drei | `threejs-react` |
| FPS, draw calls | `threejs-performance` |
| Physics | `threejs-physics` |
| VR, AR | `threejs-xr` |
| Sound | `threejs-audio` |

## When unsure
Do not guess an API. Check it against [SOURCES.md](SOURCES.md).

## Before saying it works
Run it and read the console. A `THREE.` deprecation warning means the code is not done.
