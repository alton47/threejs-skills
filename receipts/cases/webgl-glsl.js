import * as THREE from 'three';

export default async function (canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas });
  renderer.setSize(640, 360, false);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 640 / 360);
  camera.position.z = 3.5;

  const material = new THREE.ShaderMaterial({
    uniforms: { uColor: { value: new THREE.Color(0x00ffcc) } },
    vertexShader: /* glsl */ `
      varying vec3 vNormal;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      varying vec3 vNormal;
      void main() {
        float rim = pow(1.0 - abs(vNormal.z), 2.0);
        gl_FragColor = vec4(uColor * (rim + 0.08), 1.0);
        #include <colorspace_fragment>
      }`,
  });
  scene.add(new THREE.Mesh(new THREE.IcosahedronGeometry(1.2, 8), material));
  return () => renderer.render(scene, camera);
}
