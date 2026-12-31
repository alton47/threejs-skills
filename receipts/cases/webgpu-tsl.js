import * as THREE from 'three/webgpu';
import { color, mix, normalLocal, positionLocal, sin, uniform } from 'three/tsl';

export default async function (canvas) {
  // forceWebGL: headless CI has no real GPU, so this proves the WebGL 2 backend only.
  const renderer = new THREE.WebGPURenderer({ canvas, forceWebGL: true });
  await renderer.init();
  renderer.setSize(640, 360, false);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 640 / 360);
  camera.position.z = 4;

  scene.background = new THREE.Color(0x0b0f1a);
  const phase = uniform(1.0);
  const material = new THREE.MeshBasicNodeMaterial();
  const wave = sin(positionLocal.y.mul(8).add(phase));
  material.positionNode = positionLocal.add(normalLocal.mul(wave.mul(0.12)));
  material.colorNode = mix(color(0x2244ff), color(0xff66aa), wave.mul(0.5).add(0.5));
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(1.2, 128, 128), material));

  return () => renderer.render(scene, camera);
}
