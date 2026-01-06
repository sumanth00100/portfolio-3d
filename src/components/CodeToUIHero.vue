<template>
  <div
    ref="containerRef"
    class="code-ui-hero"
    role="img"
    aria-label="Animated code symbols transforming into user interface"
  >
    <canvas ref="canvasRef"></canvas>
    <div class="ui-overlay" :class="{ visible: showUI }">
      <div class="wireframe-window">
        <div class="window-header">
          <div class="window-controls">
            <span class="control"></span>
            <span class="control"></span>
            <span class="control"></span>
          </div>
        </div>
        <div class="window-content">
          <div class="content-line"></div>
          <div class="content-line short"></div>
          <div class="content-line"></div>
          <div class="content-block"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import * as THREE from "three";

const containerRef = ref<HTMLDivElement | null>(null);
const canvasRef = ref<HTMLCanvasElement | null>(null);
const showUI = ref(false);

let scene: THREE.Scene;
let camera: THREE.PerspectiveCamera;
let renderer: THREE.WebGLRenderer;
let codeSymbols: THREE.Mesh[] = [];
let wireframeGroup: THREE.Group;
let animationFrameId: number;
let animationPhase = 0; // 0: floating, 1: assembling, 2: wireframe complete
let phaseProgress = 0;
let isVisible = true;

// Check for reduced motion preference
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

// Code symbols to display
const codeChars = [
  "<",
  ">",
  "{",
  "}",
  "(",
  ")",
  "[",
  "]",
  "/",
  "=",
  ";",
  ":",
  ".",
  ",",
  "f",
  "n",
  "v",
  "a",
  "r",
  "c",
  "s",
  "t",
];

const init = () => {
  if (!canvasRef.value || !containerRef.value) return;

  // Scene
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0a0a0a);

  // Camera
  camera = new THREE.PerspectiveCamera(
    75,
    containerRef.value.clientWidth / containerRef.value.clientHeight,
    0.1,
    1000
  );
  camera.position.z = 30;

  // Renderer
  renderer = new THREE.WebGLRenderer({
    canvas: canvasRef.value,
    antialias: true,
    alpha: false,
  });

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(
    containerRef.value.clientWidth,
    containerRef.value.clientHeight
  );

  // Create floating code symbols
  createCodeSymbols();

  // Create wireframe UI structure (initially invisible)
  createWireframeUI();

  // Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
  scene.add(ambientLight);

  const pointLight = new THREE.PointLight(0x42b883, 1, 100);
  pointLight.position.set(10, 10, 20);
  scene.add(pointLight);

  // Event listeners
  window.addEventListener("resize", onWindowResize);
  document.addEventListener("visibilitychange", onVisibilityChange);

  // Start animation
  animate();

  // Animation sequence timing
  if (!prefersReducedMotion) {
    setTimeout(() => {
      animationPhase = 1; // Start assembling
    }, 2000);

    setTimeout(() => {
      animationPhase = 2; // Complete wireframe
    }, 5000);

    setTimeout(() => {
      showUI.value = true; // Show real UI
    }, 6500);
  } else {
    // Skip to final state for reduced motion
    setTimeout(() => {
      showUI.value = true;
    }, 500);
  }
};

const createCodeSymbols = () => {
  const symbolCount = prefersReducedMotion ? 20 : 40;

  for (let i = 0; i < symbolCount; i++) {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d")!;
    canvas.width = 64;
    canvas.height = 64;

    context.fillStyle = "#42b883";
    context.font = "bold 48px monospace";
    context.textAlign = "center";
    context.textBaseline = "middle";
    const char = codeChars[Math.floor(Math.random() * codeChars.length)] || "<";
    context.fillText(char, 32, 32);

    const texture = new THREE.CanvasTexture(canvas);
    const material = new THREE.MeshBasicMaterial({
      map: texture,
      transparent: true,
      opacity: 0.8,
    });

    const geometry = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geometry, material);

    // Random initial position (scattered)
    mesh.position.x = (Math.random() - 0.5) * 40;
    mesh.position.y = (Math.random() - 0.5) * 30;
    mesh.position.z = (Math.random() - 0.5) * 20;

    // Store initial and target positions
    (mesh as any).initialPos = mesh.position.clone();
    (mesh as any).velocity = {
      x: (Math.random() - 0.5) * 0.02,
      y: (Math.random() - 0.5) * 0.02,
      z: (Math.random() - 0.5) * 0.01,
    };

    // Calculate target position in wireframe formation
    const row = Math.floor(i / 8);
    const col = i % 8;
    (mesh as any).targetPos = new THREE.Vector3(
      (col - 3.5) * 2.5,
      (3 - row) * 2.5,
      0
    );

    scene.add(mesh);
    codeSymbols.push(mesh);
  }
};

const createWireframeUI = () => {
  wireframeGroup = new THREE.Group();

  // Window outline
  const windowGeometry = new THREE.EdgesGeometry(
    new THREE.BoxGeometry(20, 15, 0.1)
  );
  const windowMaterial = new THREE.LineBasicMaterial({
    color: 0x42b883,
    transparent: true,
    opacity: 0,
  });
  const windowEdges = new THREE.LineSegments(windowGeometry, windowMaterial);
  wireframeGroup.add(windowEdges);

  // Header bar
  const headerGeometry = new THREE.PlaneGeometry(20, 2);
  const headerEdges = new THREE.EdgesGeometry(headerGeometry);
  const headerMaterial = new THREE.LineBasicMaterial({
    color: 0x42b883,
    transparent: true,
    opacity: 0,
  });
  const headerLine = new THREE.LineSegments(headerEdges, headerMaterial);
  headerLine.position.y = 6.5;
  wireframeGroup.add(headerLine);

  // Content lines (simulating text/content)
  for (let i = 0; i < 5; i++) {
    const lineGeometry = new THREE.PlaneGeometry(15, 0.3);
    const lineEdges = new THREE.EdgesGeometry(lineGeometry);
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x42b883,
      transparent: true,
      opacity: 0,
    });
    const line = new THREE.LineSegments(lineEdges, lineMaterial);
    line.position.y = 3 - i * 2;
    wireframeGroup.add(line);
  }

  wireframeGroup.visible = false;
  scene.add(wireframeGroup);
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

const onVisibilityChange = () => {
  isVisible = !document.hidden;
};

const animate = () => {
  if (!isVisible) {
    animationFrameId = requestAnimationFrame(animate);
    return;
  }

  if (prefersReducedMotion) {
    // Minimal animation for reduced motion
    renderer.render(scene, camera);
    animationFrameId = requestAnimationFrame(animate);
    return;
  }

  // Phase 0: Floating code symbols
  if (animationPhase === 0) {
    codeSymbols.forEach((symbol) => {
      const vel = (symbol as any).velocity;
      symbol.position.x += vel.x;
      symbol.position.y += vel.y;
      symbol.position.z += vel.z;

      // Boundary check
      if (Math.abs(symbol.position.x) > 20) vel.x *= -1;
      if (Math.abs(symbol.position.y) > 15) vel.y *= -1;
      if (Math.abs(symbol.position.z) > 10) vel.z *= -1;

      // Gentle rotation
      symbol.rotation.z += 0.01;
    });
  }

  // Phase 1: Assembling into wireframe
  else if (animationPhase === 1) {
    phaseProgress += 0.008;

    if (phaseProgress >= 1) {
      phaseProgress = 1;
      animationPhase = 2;
      wireframeGroup.visible = true;
    }

    codeSymbols.forEach((symbol) => {
      const targetPos = (symbol as any).targetPos;
      const easeProgress = easeInOutCubic(phaseProgress);

      symbol.position.x +=
        (targetPos.x - symbol.position.x) * easeProgress * 0.1;
      symbol.position.y +=
        (targetPos.y - symbol.position.y) * easeProgress * 0.1;
      symbol.position.z +=
        (targetPos.z - symbol.position.z) * easeProgress * 0.1;

      // Fade out symbols
      const material = symbol.material as THREE.MeshBasicMaterial;
      material.opacity = 0.8 * (1 - easeProgress);
    });
  }

  // Phase 2: Show wireframe, fade symbols completely
  else if (animationPhase === 2) {
    phaseProgress += 0.015;

    if (phaseProgress >= 2) {
      phaseProgress = 2;
    }

    // Fade in wireframe
    const wireframeOpacity = Math.min(phaseProgress * 0.5, 1);
    wireframeGroup.children.forEach((child) => {
      if (child instanceof THREE.LineSegments) {
        (child.material as THREE.LineBasicMaterial).opacity = wireframeOpacity;
      }
    });

    // Fade out code symbols completely
    codeSymbols.forEach((symbol) => {
      const material = symbol.material as THREE.MeshBasicMaterial;
      material.opacity = Math.max(0, 0.8 - phaseProgress * 0.4);
    });

    // Gentle pulse animation on wireframe
    const pulse = Math.sin(Date.now() * 0.001) * 0.05 + 1;
    wireframeGroup.scale.set(pulse, pulse, 1);
  }

  renderer.render(scene, camera);
  animationFrameId = requestAnimationFrame(animate);
};

const easeInOutCubic = (t: number): number => {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};

const cleanup = () => {
  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId);
  }

  window.removeEventListener("resize", onWindowResize);
  document.removeEventListener("visibilitychange", onVisibilityChange);

  // Dispose Three.js resources
  codeSymbols.forEach((symbol) => {
    symbol.geometry.dispose();
    const material = symbol.material;
    if (material && !Array.isArray(material)) {
      if ("map" in material && material.map) {
        material.map.dispose();
      }
      material.dispose();
    }
  });

  if (wireframeGroup) {
    wireframeGroup.children.forEach((child) => {
      if (child instanceof THREE.Mesh || child instanceof THREE.LineSegments) {
        child.geometry.dispose();
        if (child.material instanceof THREE.Material) {
          child.material.dispose();
        }
      }
    });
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
.code-ui-hero {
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

.ui-overlay {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  opacity: 0;
  transition: opacity 1.5s ease-in;
  pointer-events: none;
}

.ui-overlay.visible {
  opacity: 1;
}

.wireframe-window {
  width: 500px;
  height: 350px;
  background: linear-gradient(
    135deg,
    rgba(66, 184, 131, 0.05) 0%,
    rgba(66, 184, 131, 0.02) 100%
  );
  border: 2px solid rgba(66, 184, 131, 0.4);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 0 50px rgba(66, 184, 131, 0.3),
    inset 0 0 30px rgba(66, 184, 131, 0.05);
  backdrop-filter: blur(10px);
}

.window-header {
  height: 40px;
  background: linear-gradient(
    180deg,
    rgba(66, 184, 131, 0.15) 0%,
    rgba(66, 184, 131, 0.08) 100%
  );
  border-bottom: 1px solid rgba(66, 184, 131, 0.3);
  display: flex;
  align-items: center;
  padding: 0 15px;
}

.window-controls {
  display: flex;
  gap: 8px;
}

.control {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: rgba(66, 184, 131, 0.5);
  border: 1px solid rgba(66, 184, 131, 0.8);
  animation: pulse 2s ease-in-out infinite;
}

.control:nth-child(1) {
  animation-delay: 0s;
}

.control:nth-child(2) {
  animation-delay: 0.2s;
}

.control:nth-child(3) {
  animation-delay: 0.4s;
}

@keyframes pulse {
  0%,
  100% {
    opacity: 0.5;
    transform: scale(1);
  }
  50% {
    opacity: 1;
    transform: scale(1.1);
  }
}

.window-content {
  padding: 30px;
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.content-line {
  height: 8px;
  background: linear-gradient(
    90deg,
    rgba(66, 184, 131, 0.6) 0%,
    rgba(66, 184, 131, 0.3) 80%,
    transparent 100%
  );
  border-radius: 4px;
  animation: slideIn 0.8s ease-out backwards;
}

.content-line:nth-child(1) {
  animation-delay: 0.2s;
  width: 80%;
}

.content-line:nth-child(2) {
  animation-delay: 0.4s;
  width: 60%;
}

.content-line:nth-child(3) {
  animation-delay: 0.6s;
  width: 85%;
}

.content-line.short {
  width: 40%;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.content-block {
  margin-top: 10px;
  height: 120px;
  background: linear-gradient(
    135deg,
    rgba(66, 184, 131, 0.1) 0%,
    rgba(66, 184, 131, 0.05) 100%
  );
  border: 1px solid rgba(66, 184, 131, 0.2);
  border-radius: 8px;
  animation: fadeInScale 0.8s ease-out 0.8s backwards;
}

@keyframes fadeInScale {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@media (max-width: 768px) {
  .wireframe-window {
    width: 90vw;
    max-width: 400px;
    height: 280px;
  }

  .window-content {
    padding: 20px;
    gap: 12px;
  }

  .content-block {
    height: 80px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ui-overlay {
    transition: opacity 0.01ms;
  }

  .control,
  .content-line,
  .content-block {
    animation: none;
  }

  .wireframe-window {
    box-shadow: 0 0 20px rgba(66, 184, 131, 0.2);
  }
}
</style>
