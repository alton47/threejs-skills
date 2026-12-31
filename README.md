```
████████╗██╗  ██╗██████╗ ███████╗███████╗     ██╗███████╗
╚══██╔══╝██║  ██║██╔══██╗██╔════╝██╔════╝     ██║██╔════╝
   ██║   ███████║██████╔╝█████╗  █████╗       ██║███████╗
   ██║   ██╔══██║██╔══██╗██╔══╝  ██╔══╝  ██   ██║╚════██║
   ██║   ██║  ██║██║  ██║███████╗███████╗╚█████╔╝███████║
   ╚═╝   ╚═╝  ╚═╝╚═╝  ╚═╝╚══════╝╚══════╝ ╚════╝ ╚══════╝

███████╗██╗  ██╗██╗██╗     ██╗     ███████╗
██╔════╝██║ ██╔╝██║██║     ██║     ██╔════╝
███████╗█████╔╝ ██║██║     ██║     ███████╗
╚════██║██╔═██╗ ██║██║     ██║     ╚════██║
███████║██║  ██╗██║███████╗███████╗███████║
╚══════╝╚═╝  ╚═╝╚═╝╚══════╝╚══════╝╚══════╝

──●────●────●────●────●────●────●────●────●────●──

AI Skills for Claude • Cursor • Copilot • Codex • Windsurf
Core → Geometry → Materials → Shaders → Physics → XR → more...
```

# Three.js AI Skills

**Three.js knowledge for coding agents, with receipts.** Models often write APIs that three.js has since removed. These 16 skills are checked against a pinned release so your agent doesn't.

[![verify](https://github.com/alton47/threejs-skills/actions/workflows/verify.yml/badge.svg)](https://github.com/alton47/threejs-skills/actions/workflows/verify.yml)
![three r188](https://img.shields.io/badge/three-r188-black)
[![MIT](https://img.shields.io/badge/license-MIT-yellow)](LICENSE)

| WebGL | TSL | Bloom |
| --- | --- | --- |
| ![WebGL scene](receipts/shots/webgl-core.png) | ![TSL material](receipts/shots/webgpu-tsl.png) | ![TSL bloom](receipts/shots/webgpu-bloom.png) |

## Install

```bash
npx skills add alton47/threejs-skills
```

Claude Code plugin:

```text
/plugin marketplace add alton47/threejs-skills
/plugin install threejs-skills@alton47
```

Then ask your agent: *"Build a Three.js scene with bloom."*

## What's inside

| Skill | Covers |
| --- | --- |
| [`threejs`](skills/threejs/SKILL.md) | **Start here.** Router, version check, [removed APIs](skills/threejs/BREAKING.md), [sources](skills/threejs/SOURCES.md) |
| [`threejs-webgpu`](skills/threejs-webgpu/SKILL.md) | WebGPURenderer, TSL, GLSL porting |
| `threejs-core` · `geometry` · `materials` | Setup, meshes, PBR |
| `threejs-lighting` · `camera` · `animation` | Light, view, motion |
| `threejs-loaders` · `shaders` · `postprocessing` | Assets, GLSL, effects |
| `threejs-react` · `performance` · `physics` | R3F, speed, simulation |
| `threejs-xr` · `audio` | VR/AR, sound |

## What "verified" means

| Check | Scope |
| --- | --- |
| Frontmatter parses, links resolve | All skills |
| `THREE.*` names and addon imports exist | Code blocks in skills, examples and this README |
| Renders in headless Chromium with no warnings | The files in [`receipts/cases`](receipts/cases) |
| Old APIs really do warn | The entries in [`receipts/breaking.js`](receipts/breaking.js) |

Not covered: method and property signatures, R3F, physics and XR runtime behavior, and real WebGPU hardware. A weekly job opens an issue when a new three.js version ships.

## Human + AI workflow

1. **You** describe the scene.
2. **Your agent** loads the router and only the skills it needs.
3. **The browser console** decides whether it's done.
4. **You** find something wrong, open an issue, and it becomes a test.

## Develop

```bash
git clone https://github.com/alton47/threejs-skills && cd threejs-skills
npm ci
npx playwright install chromium
npm run verify
```

See [CONTRIBUTING.md](CONTRIBUTING.md), [AGENTS.md](AGENTS.md) and [CHANGELOG.md](CHANGELOG.md).

Community project, not affiliated with the three.js authors. MIT © Allan Alton
