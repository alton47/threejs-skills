# Changelog

## 2.0.0
### Fixed
- Skills install again: invalid YAML frontmatter quoted (#29, reported by @getmissmiel).
- Replaced `PCFSoftShadowMap`, `THREE.Clock`, `RGBELoader` and missing post-processing imports.
- README no longer contains `YOUR_USERNAME` or lists files that don't exist.

### Added
- `threejs` router and `threejs-webgpu` skills.
- `npm run verify`: lint, render receipts, breaking-change tests.
- CI, weekly release watch, Claude Code plugin manifests, `sheria` ruleset.
