"use client";

import { useRef, useMemo, Suspense, useEffect, useState, memo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Stars, Preload, AdaptiveDpr, AdaptiveEvents, PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";

// Performance-optimized particle system using instanced mesh
const OptimizedParticles = memo(function OptimizedParticles({ count = 100 }: { count?: number }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  // Pre-compute particle data
  const particles = useMemo(() => {
    return Array.from({ length: count }, () => ({
      position: [
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 20 - 10,
      ] as [number, number, number],
      speed: 0.5 + Math.random() * 1,
      offset: Math.random() * Math.PI * 2,
    }));
  }, [count]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.elapsedTime;

    particles.forEach((particle, i) => {
      dummy.position.set(
        particle.position[0],
        particle.position[1] + Math.sin(time * particle.speed + particle.offset) * 2,
        particle.position[2]
      );
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });

    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[0.05, 4, 4]} />
      <meshBasicMaterial color="#ff4655" transparent opacity={0.6} />
    </instancedMesh>
  );
});

// Optimized hexagonal grid using single geometry
const OptimizedHexGrid = memo(function OptimizedHexGrid() {
  const meshRef = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const positions: number[] = [];
    const size = 2;
    const rows = 6;
    const cols = 10;

    for (let row = -rows / 2; row < rows / 2; row++) {
      for (let col = -cols / 2; col < cols / 2; col++) {
        const x = col * size * 1.5;
        const y = row * size * Math.sqrt(3) + (col % 2 === 0 ? 0 : (size * Math.sqrt(3)) / 2);
        const z = -20;
        positions.push(x, y, z);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    return geo;
  }, []);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.01;
    }
  });

  return (
    <points ref={meshRef} geometry={geometry}>
      <pointsMaterial
        size={0.3}
        color="#ff4655"
        transparent
        opacity={0.2}
        sizeAttenuation
      />
    </points>
  );
});

// Simplified floating shapes with less geometry
const OptimizedFloatingShapes = memo(function OptimizedFloatingShapes() {
  const group1Ref = useRef<THREE.Mesh>(null);
  const group2Ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    if (group1Ref.current) {
      group1Ref.current.rotation.x = time * 0.2;
      group1Ref.current.rotation.y = time * 0.3;
      group1Ref.current.position.y = Math.sin(time * 0.5) * 2;
    }
    if (group2Ref.current) {
      group2Ref.current.rotation.x = -time * 0.15;
      group2Ref.current.rotation.z = time * 0.2;
      group2Ref.current.position.y = Math.cos(time * 0.4) * 1.5;
    }
  });

  return (
    <>
      <mesh ref={group1Ref} position={[-10, 5, -12]}>
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial color="#ff4655" wireframe transparent opacity={0.4} />
      </mesh>
      <mesh ref={group2Ref} position={[12, -4, -10]}>
        <tetrahedronGeometry args={[1, 0]} />
        <meshBasicMaterial color="#0ff" wireframe transparent opacity={0.3} />
      </mesh>
    </>
  );
});

// Optimized scan plane with simple shader
const OptimizedScanPlane = memo(function OptimizedScanPlane() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      const material = meshRef.current.material as THREE.MeshBasicMaterial;
      material.opacity = 0.02 + Math.sin(state.clock.elapsedTime) * 0.01;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -25]} rotation={[0, 0, 0]}>
      <planeGeometry args={[80, 80, 1, 1]} />
      <meshBasicMaterial color="#ff4655" transparent opacity={0.02} side={THREE.DoubleSide} />
    </mesh>
  );
});

// Camera with smooth mouse follow
function CameraController() {
  const { camera } = useThree();
  const targetRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      targetRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      targetRef.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame(() => {
    // Smooth lerp for camera movement
    camera.position.x += (targetRef.current.x * 1.5 - camera.position.x) * 0.02;
    camera.position.y += (targetRef.current.y * 1.5 - camera.position.y) * 0.02;
    camera.lookAt(0, 0, -10);
  });

  return null;
}

// Main optimized scene
const Scene = memo(function Scene() {
  return (
    <>
      <CameraController />

      {/* Minimal lighting */}
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={0.5} color="#ff4655" />

      {/* Optimized scene elements */}
      <Stars
        radius={80}
        depth={30}
        count={500}
        factor={3}
        saturation={0}
        fade
        speed={0.5}
      />
      <OptimizedParticles count={80} />
      <OptimizedHexGrid />
      <OptimizedFloatingShapes />
      <OptimizedScanPlane />

      {/* Fog for depth */}
      <fog attach="fog" args={["#0a0a0a", 15, 40]} />
    </>
  );
});

// Main export with performance optimizations
export default function ValorantScene() {
  const [dpr, setDpr] = useState(1);
  const [isVisible, setIsVisible] = useState(true);

  // Reduce rendering when not visible
  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsVisible(!document.hidden);
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 60 }}
        dpr={dpr}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: "high-performance",
          stencil: false,
          depth: true,
        }}
        frameloop="demand"
        performance={{ min: 0.5 }}
      >
        <PerformanceMonitor
          onIncline={() => setDpr(Math.min(2, dpr + 0.5))}
          onDecline={() => setDpr(Math.max(0.5, dpr - 0.5))}
        >
          <Suspense fallback={null}>
            <Scene />
            <Preload all />
          </Suspense>
          <AdaptiveDpr pixelated />
          <AdaptiveEvents />
        </PerformanceMonitor>
      </Canvas>

      {/* CSS gradient overlay - much faster than Three.js */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background pointer-events-none" />
    </div>
  );
}
