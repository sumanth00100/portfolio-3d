<template>
  <div
    ref="containerRef"
    class="three-hero"
    role="img"
    aria-label="Interactive 3D background with animated sphere and particles"
  >
    <canvas ref="canvasRef"></canvas>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import * as THREE from "three";

const containerRef = ref<HTMLDivElement | null>(null);
const canvasRef = ref<HTMLCanvasElement | null>(null);

let scene: THREE.Scene;
let camera: THREE.PerspectiveCamera;
let renderer: THREE.WebGLRenderer;
let orb: THREE.Mesh;
let particles: THREE.Points;
let animationFrameId: number;
let mouseX = 0;
let mouseY = 0;
let isVisible = true;

// Check for reduced motion preference
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

const init = () => {
  if (!canvasRef.value || !containerRef.value) return;

  // Scene
  scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x0a0a0a, 10, 50);

  // Camera
  camera = new THREE.PerspectiveCamera(
    75,
    containerRef.value.clientWidth / containerRef.value.clientHeight,
    0.1,
    1000
  );
  camera.position.z = 15;

  // Renderer with performance optimizations
  renderer = new THREE.WebGLRenderer({
    canvas: canvasRef.value,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });

  // Cap pixel ratio for performance
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(
    containerRef.value.clientWidth,
    containerRef.value.clientHeight
  );
  renderer.setClearColor(0x0a0a0a, 1);

  // Create orb (sphere)
  const orbGeometry = new THREE.IcosahedronGeometry(3, 4);
  const orbMaterial = new THREE.MeshPhongMaterial({
    color: 0x42b883,
    emissive: 0x1a4d3a,
    shininess: 100,
    wireframe: false,
    flatShading: true,
  });
  orb = new THREE.Mesh(orbGeometry, orbMaterial);
  scene.add(orb);

  // Create particles
  const particlesGeometry = new THREE.BufferGeometry();
  const particleCount = 1500;
  const positions = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 50;
  }

  particlesGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(positions, 3)
  );

  const particlesMaterial = new THREE.PointsMaterial({
    color: 0x42b883,
    size: 0.05,
    transparent: true,
    opacity: 0.6,
  });

  particles = new THREE.Points(particlesGeometry, particlesMaterial);
  scene.add(particles);

  // Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
  scene.add(ambientLight);

  const pointLight = new THREE.PointLight(0x42b883, 1.5, 100);
  pointLight.position.set(10, 10, 10);
  scene.add(pointLight);

  const pointLight2 = new THREE.PointLight(0x3498db, 1, 100);
  pointLight2.position.set(-10, -10, 10);
  scene.add(pointLight2);

  // Handle window resize
  window.addEventListener("resize", onWindowResize);

  // Handle mouse movement for parallax
  if (!prefersReducedMotion) {
    window.addEventListener("mousemove", onMouseMove);
  }

  // Handle visibility change to pause rendering when hidden
  document.addEventListener("visibilitychange", onVisibilityChange);

  // Start animation
  animate();
};

const onWindowResize = () => {
  if (!containerRef.value) return;

  camera.aspect =
    containerRef.value.clientWidth / containerRef.value.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(
    containerRef.value.clientWidth,
    containerRef.value.clientHeight
  );
};

const onMouseMove = (event: MouseEvent) => {
  mouseX = (event.clientX / window.innerWidth) * 2 - 1;
  mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
};

const onVisibilityChange = () => {
  isVisible = !document.hidden;
};

const animate = () => {
  if (!isVisible) {
    animationFrameId = requestAnimationFrame(animate);
    return;
  }

  // Rotate orb
  if (!prefersReducedMotion) {
    orb.rotation.x += 0.001;
    orb.rotation.y += 0.002;

    // Parallax effect
    orb.position.x += (mouseX * 2 - orb.position.x) * 0.02;
    orb.position.y += (mouseY * 2 - orb.position.y) * 0.02;

    // Rotate particles
    particles.rotation.y += 0.0005;
    particles.rotation.x += 0.0002;
  }

  renderer.render(scene, camera);
  animationFrameId = requestAnimationFrame(animate);
};

const cleanup = () => {
  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId);
  }

  window.removeEventListener("resize", onWindowResize);
  window.removeEventListener("mousemove", onMouseMove);
  document.removeEventListener("visibilitychange", onVisibilityChange);

  // Dispose of Three.js resources
  if (scene) {
    scene.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        object.geometry.dispose();
        if (object.material instanceof THREE.Material) {
          object.material.dispose();
        }
      }
    });
  }

  if (particles) {
    particles.geometry.dispose();
    if (particles.material instanceof THREE.Material) {
      particles.material.dispose();
    }
  }

  if (renderer) {
    renderer.dispose();
  }
};

onMounted(() => {
  init();
});

onUnmounted(() => {
  cleanup();
});
</script>

<style scoped>
.three-hero {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  overflow: hidden;
}

canvas {
  display: block;
  width: 100%;
  height: 100%;
}

@media (prefers-reduced-motion: reduce) {
  .three-hero {
    animation: none;
  }
}
</style>
