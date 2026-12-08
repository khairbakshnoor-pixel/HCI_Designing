
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xf0f3f7);

const camera = new THREE.PerspectiveCamera(
    60, window.innerWidth / window.innerHeight, 0.1, 100
);

camera.position.set(8, 7, 10);
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// 3D Axes
const axes = new THREE.AxesHelper(5);
scene.add(axes);

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 1.5);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 2);
directionalLight.position.set(5, 8, 6);
scene.add(directionalLight);

// Grid
const grid = new THREE.GridHelper(20, 20);
scene.add(grid);

// Cube
const cubeGeometry = new THREE.BoxGeometry(2, 2, 2);
const cubeMaterial = new THREE.MeshStandardMaterial({ color: 0x2878c8 });
const cube = new THREE.Mesh(cubeGeometry, cubeMaterial);
cube.position.set(-3, 0, 0);
scene.add(cube);

// Sphere
const sphereGeometry = new THREE.SphereGeometry(1, 32, 24);
const sphereMaterial = new THREE.MeshStandardMaterial({ color: 0x2e9d63 });
const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
sphere.position.set(0, 0, 0);
scene.add(sphere);

// Cylinder
const cylinderGeometry = new THREE.CylinderGeometry(1, 1, 2, 32);
const cylinderMaterial = new THREE.MeshStandardMaterial({ color: 0xe28a28 });
const cylinder = new THREE.Mesh(cylinderGeometry, cylinderMaterial);
cylinder.position.set(3, 0, 0);
scene.add(cylinder);

// Translation
cube.position.x = -1;
sphere.position.y = 2;
cylinder.position.z = 1;

// Rotation
cube.rotation.x = THREE.MathUtils.degToRad(45);
cube.rotation.z = THREE.MathUtils.degToRad(30);
sphere.rotation.y = THREE.MathUtils.degToRad(45);

// Uniform Scaling
sphere.scale.set(2, 2, 2);

// Non-uniform Scaling
cylinder.scale.set(1, 2, 0.5);

// Camera Controls
const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 0, 0);
controls.enableDamping = true;
controls.update();

// Reset Camera
document.getElementById('reset').addEventListener('click', () => {
    camera.position.set(8, 7, 10);
    controls.target.set(0, 0, 0);
    controls.update();
});

// Transformation Order Comparison
const orderGroup = new THREE.Group();
scene.add(orderGroup);
orderGroup.visible = false;

const translation = new THREE.Matrix4().makeTranslation(3, 0, 0);
const rotation = new THREE.Matrix4().makeRotationZ(Math.PI / 2);

const first = new THREE.Mesh(cubeGeometry, cubeMaterial);
first.applyMatrix4(translation.clone().multiply(rotation));
orderGroup.add(first);

const second = new THREE.Mesh(cubeGeometry, cylinderMaterial);
second.applyMatrix4(rotation.clone().multiply(translation));
orderGroup.add(second);

document.getElementById('showOrder').addEventListener('click', () => {
    orderGroup.visible = !orderGroup.visible;
    cube.visible = sphere.visible = cylinder.visible = !orderGroup.visible;
});

// Animation
function animate() {
    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
}

animate();
