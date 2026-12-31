---
name: threejs-webgpu
description: "Writes Three.js WebGPURenderer and TSL (Three Shading Language) code and ports GLSL ShaderMaterial to node materials. Use for WebGPU, TSL, NodeMaterial, RenderPipeline, or GLSL to TSL migration."
---

# WebGPU and TSL

## Setup
```js
import * as THREE from 'three/webgpu';

const renderer = new THREE.WebGPURenderer({ antialias: true }); // falls back to WebGL 2
await renderer.init();
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);
renderer.setAnimationLoop(() => renderer.render(scene, camera));
```
Without a bundler, the import map needs `three`, `three/webgpu`, `three/tsl` and `three/addons/`.

## Node material
```js
import * as THREE from 'three/webgpu';
import { color, mix, positionLocal, normalLocal, sin, time } from 'three/tsl';

const material = new THREE.MeshStandardNodeMaterial();
const wave = sin(positionLocal.y.mul(8).add(time));
material.positionNode = positionLocal.add(normalLocal.mul(wave.mul(0.1)));
material.colorNode = mix(color(0x2244ff), color(0xff66aa), wave.mul(0.5).add(0.5));
```

## Porting GLSL
`ShaderMaterial`, `RawShaderMaterial` and `onBeforeCompile` do not work on WebGPURenderer.

| GLSL | TSL |
| --- | --- |
| `uniform float u;` | `const u = uniform(0)` then `u.value = 1` |
| `a * b + c` | `a.mul(b).add(c)` |
| `vUv` | `uv()` |
| `position` | `positionLocal` |
| `gl_Position` displacement | `material.positionNode` |
| `gl_FragColor` | `material.colorNode` or `outputNode` |
| `void f()` | `Fn(([x]) => { ... })` |

## Post-processing
`EffectComposer` is WebGL only. Use `RenderPipeline`:
```js
import { pass } from 'three/tsl';
import { bloom } from 'three/addons/tsl/display/BloomNode.js';

const pipeline = new THREE.RenderPipeline(renderer);
const scenePass = pass(scene, camera);
pipeline.outputNode = scenePass.add(bloom(scenePass));
renderer.setAnimationLoop(() => pipeline.render());
```

## Limits of the proof
CI tests TSL on the WebGL 2 backend. Compute shaders and WebGPU-only features need a real GPU.
