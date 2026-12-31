import * as THREE from 'three/webgpu';
import { pass } from 'three/tsl';
import { bloom } from 'three/addons/tsl/display/BloomNode.js';

export default async function (canvas) {
  const renderer = new THREE.WebGPURenderer({ canvas, forceWebGL: true });
  await renderer.init();
  renderer.setSize(640, 360, false);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 640 / 360);
  camera.position.z = 4;
  scene.add(new THREE.Mesh(new THREE.TorusGeometry(1, 0.08, 24, 128),
    new THREE.MeshBasicNodeMaterial({ color: 0xff8833 })));

  const pipeline = new THREE.RenderPipeline(renderer);
  const scenePass = pass(scene, camera);
  pipeline.outputNode = scenePass.add(bloom(scenePass, 1, 0.4, 0.1));
  return () => pipeline.render();
}
