import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const viewport = document.getElementById('viewport');
const ambientInput = document.getElementById('ambient');
const ambientValue = document.getElementById('ambient-value');
const shininessInput = document.getElementById('shininess');
const shininessValue = document.getElementById('shininess-value');
const positionLabel = document.getElementById('light-position');
const moveLightsButton = document.getElementById('move-lights');
const shadingButton = document.getElementById('toggle-shading');
const shadingNote = document.getElementById('shading-note');

if (!(viewport instanceof HTMLElement)
  || !(ambientInput instanceof HTMLInputElement)
  || !(ambientValue instanceof HTMLOutputElement)
  || !(shininessInput instanceof HTMLInputElement)
  || !(shininessValue instanceof HTMLOutputElement)
  || !(positionLabel instanceof HTMLElement)
  || !(moveLightsButton instanceof HTMLButtonElement)
  || !(shadingButton instanceof HTMLButtonElement)
  || !(shadingNote instanceof HTMLElement)) {
  throw new Error('The lighting studio controls are missing from index.html.');
}

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x090d18);
scene.fog = new THREE.Fog(0x090d18, 12, 27);

const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
camera.position.set(6.7, 4.7, 9.5);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
viewport.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, -0.15, 0);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.minDistance = 5;
controls.maxDistance = 17;
controls.maxPolarAngle = Math.PI * 0.48;
controls.update();

const ambientLight = new THREE.AmbientLight(0xffffff, Number(ambientInput.value));
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffedcf, 3.2);
directionalLight.position.set(-3.5, 7, 5);
directionalLight.castShadow = true;
directionalLight.shadow.mapSize.set(1024, 1024);
directionalLight.shadow.camera.left = -7;
directionalLight.shadow.camera.right = 7;
directionalLight.shadow.camera.top = 7;
directionalLight.shadow.camera.bottom = -6;
directionalLight.shadow.bias = -0.00015;
scene.add(directionalLight);

const redLight = new THREE.PointLight(0xff4268, 48, 9, 2);
const blueLight = new THREE.PointLight(0x416dff, 55, 9, 2);
redLight.position.set(-3.3, 1.4, 2.2);
blueLight.position.set(3.2, 1.6, 2.1);
scene.add(redLight, blueLight);

const sphereMaterial = new THREE.MeshPhongMaterial({
  color: 0x45c982,
  specular: 0x252525,
  shininess: 5
});
const shinyMaterial = new THREE.MeshPhongMaterial({
  color: 0x9176fa,
  specular: 0xf3edff,
  shininess: Number(shininessInput.value)
});
const torusMaterial = new THREE.MeshPhongMaterial({
  color: 0x438de8,
  specular: 0x9ecbff,
  shininess: 45
});
const flatTorusMaterial = new THREE.MeshPhongMaterial({
  color: 0x438de8,
  specular: 0x9ecbff,
  shininess: 45,
  flatShading: true
});

const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.94, 48, 32), sphereMaterial);
sphere.position.set(-2.15, -0.24, 0);
sphere.castShadow = true;
scene.add(sphere);

const cube = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.7, 1.7), shinyMaterial);
cube.position.set(0, -0.34, 0);
cube.rotation.set(0.18, 0.42, 0.08);
cube.castShadow = true;
scene.add(cube);

const torus = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.29, 24, 96), torusMaterial);
torus.position.set(2.15, -0.18, 0);
torus.rotation.set(0.25, 0.25, 0);
torus.castShadow = true;
scene.add(torus);

const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(24, 18),
  new THREE.MeshPhongMaterial({ color: 0x171d2d, specular: 0x252b3a, shininess: 12 })
);
ground.rotation.x = -Math.PI / 2;
ground.position.y = -1.22;
ground.receiveShadow = true;
scene.add(ground);

const grid = new THREE.GridHelper(18, 36, 0x45516d, 0x252d41);
grid.position.y = -1.205;
const gridMaterials = Array.isArray(grid.material) ? grid.material : [grid.material];
for (const material of gridMaterials) {
  material.transparent = true;
  material.opacity = 0.26;
}
scene.add(grid);

const lightPositions = [
  { red: [-3.3, 1.4, 2.2], blue: [3.2, 1.6, 2.1] },
  { red: [-4.1, 2.3, -1.4], blue: [3.8, 1.1, -2.2] },
  { red: [-1.4, 2.8, 3.6], blue: [4.1, 2.5, 0.4] }
];
let lightPositionIndex = 0;
let flatShading = false;

function setAmbientIntensity(value) {
  ambientLight.intensity = value;
  ambientInput.value = String(value);
  ambientValue.value = value.toFixed(2);
  ambientValue.textContent = value.toFixed(2);
}

ambientInput.addEventListener('input', () => {
  setAmbientIntensity(Number(ambientInput.value));
});

document.querySelectorAll('[data-ambient]').forEach((button) => {
  button.addEventListener('click', () => {
    if (!(button instanceof HTMLButtonElement)) return;
    setAmbientIntensity(Number(button.dataset.ambient));
  });
});

shininessInput.addEventListener('input', () => {
  const shininess = Number(shininessInput.value);
  shinyMaterial.shininess = shininess;
  shininessValue.value = String(shininess);
  shininessValue.textContent = String(shininess);
});

function applyLightPosition(index) {
  const positions = lightPositions[index];
  redLight.position.set(...positions.red);
  blueLight.position.set(...positions.blue);
  positionLabel.textContent = `Positions ${String.fromCharCode(65 + index)}`;
}

moveLightsButton.addEventListener('click', () => {
  lightPositionIndex = (lightPositionIndex + 1) % lightPositions.length;
  applyLightPosition(lightPositionIndex);
});

document.getElementById('reset-lights').addEventListener('click', () => {
  lightPositionIndex = 0;
  applyLightPosition(lightPositionIndex);
});

shadingButton.addEventListener('click', () => {
  flatShading = !flatShading;
  torus.material = flatShading ? flatTorusMaterial : torusMaterial;
  shadingButton.setAttribute('aria-pressed', String(flatShading));
  shadingButton.textContent = flatShading ? 'Show smooth shading on torus' : 'Show flat shading on torus';
  shadingNote.textContent = flatShading
    ? 'Flat shading is active: polygon faces look faceted. Gouraud shading is a theory concept in this Three.js demo.'
    : 'Smooth shading is active. Flat shading shows a faceted surface; Gouraud shading is a theory concept in this Three.js demo.';
});

const cameraViews = {
  front: new THREE.Vector3(0, 2.5, 11),
  left: new THREE.Vector3(-9, 2.4, 5),
  top: new THREE.Vector3(0, 10, 0.1),
  default: new THREE.Vector3(6.7, 4.7, 9.5)
};

document.querySelectorAll('[data-view]').forEach((button) => {
  button.addEventListener('click', () => {
    if (!(button instanceof HTMLButtonElement)) return;
    const view = button.dataset.view;
    if (!(view in cameraViews)) return;
    camera.position.copy(cameraViews[view]);
    controls.target.set(0, -0.15, 0);
    controls.update();
  });
});

function resizeRenderer() {
  const { width, height } = viewport.getBoundingClientRect();
  if (width === 0 || height === 0) return;
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height, false);
}

const resizeObserver = new ResizeObserver(resizeRenderer);
resizeObserver.observe(viewport);
window.addEventListener('resize', resizeRenderer);
resizeRenderer();

function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}

animate();
