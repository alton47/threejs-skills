import * as THREE from 'three';

export default async function (canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setSize(640, 360, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0b0f1a);
  const camera = new THREE.PerspectiveCamera(50, 640 / 360, 0.1, 100);
  camera.position.set(3, 3, 5);
  camera.lookAt(0, 0, 0);

  const sun = new THREE.DirectionalLight(0xffffff, 3);
  sun.position.set(3, 6, 2);
  sun.castShadow = true;
  scene.add(sun, new THREE.AmbientLight(0xffffff, 0.4));

  const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(0.8, 0.26, 128, 24),
    new THREE.MeshStandardMaterial({ color: 0x4488ff, roughness: 0.35 }));
  knot.castShadow = true;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), new THREE.MeshStandardMaterial({ color: 0x445066 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -1.4;
  floor.receiveShadow = true;
  scene.add(knot, floor);

  return () => renderer.render(scene, camera);
}
