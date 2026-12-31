// Single source of truth for skills/threejs/BREAKING.md. Each entry is executed; three must still warn.
const gl = (THREE) => { const r = new THREE.WebGLRenderer(); r.setSize(8, 8); return r; };
export default [
  { id: 'soft-shadows', since: 'r186', old: 'PCFSoftShadowMap', now: 'PCFShadowMap', expect: 'PCFSoftShadowMap',
    run: (T) => { const r = gl(T), s = new T.Scene(), l = new T.DirectionalLight(); l.castShadow = true; s.add(l);
      const m = new T.Mesh(new T.BoxGeometry(), new T.MeshStandardMaterial()); m.castShadow = true; s.add(m);
      r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap; const c = new T.PerspectiveCamera(); c.position.z = 3; r.render(s, c); } },
  { id: 'clock', since: 'r183', old: 'THREE.Clock', now: 'THREE.Timer (call timer.update() each frame)', expect: 'Clock',
    run: (T) => new T.Clock() },
  { id: 'matrix3-scale', since: 'r185', old: 'Matrix3.scale()', now: 'Matrix3.makeScale()', expect: 'makeScale',
    run: (T) => new T.Matrix3().scale(2, 2) },
  { id: 'light-probe', since: 'r188', old: 'LightProbe', now: 'LightProbeGrid or Scene.environment', expect: 'LightProbe',
    run: (T) => new T.LightProbe() },
];
