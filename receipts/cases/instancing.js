import * as THREE from 'three';

export default async function (canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setSize(640, 360, false);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 640 / 360, 0.1, 200);
  camera.position.set(22, 20, 22);
  camera.lookAt(0, 0, 0);
  const sun = new THREE.DirectionalLight(0xffffff, 3);
  sun.position.set(5, 10, 2);
  scene.add(sun, new THREE.AmbientLight(0xffffff, 0.3));

  const count = 400;
  const mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(0.8, 1, 0.8), new THREE.MeshStandardMaterial(), count);
  const dummy = new THREE.Object3D();
  const tint = new THREE.Color();
  for (let i = 0; i < count; i++) {
    const x = (i % 20) - 9.5, z = Math.floor(i / 20) - 9.5;
    const h = 1 + 3 * Math.abs(Math.sin(x * 0.4) * Math.cos(z * 0.4));
    dummy.position.set(x, h / 2, z);
    dummy.scale.y = h;
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
    mesh.setColorAt(i, tint.setHSL(h / 6, 0.7, 0.55));
  }
  scene.add(mesh);
  return () => renderer.render(scene, camera);
}
