"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, RoundedBox } from "@react-three/drei";
import type { MotionValue } from "framer-motion";
import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { projects } from "@/lib/site";
import { getScreen } from "@/lib/screens";
import { clamp01, lerp, smooth } from "@/lib/genie";

const SCREEN_W = 3;
const SCREEN_H = 1.875; // 16:10, same as the painted screens
/** Must match COVER_BLEED in Showcase so the 3D → 2D hand-off lines up. */
const COVER_BLEED = 1.04;

const ALUMINIUM = { color: "#8a8f98", metalness: 1, roughness: 0.34 } as const;

function Keys() {
  const ref = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const o = new THREE.Object3D();
    let n = 0;
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 14; c++) {
        o.position.set(-1.3 + c * 0.2, 0.044, -0.74 + r * 0.2);
        o.updateMatrix();
        mesh.setMatrixAt(n++, o.matrix);
      }
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, []);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, 70]}>
      <boxGeometry args={[0.165, 0.008, 0.165]} />
      <meshStandardMaterial color="#0b0c0f" roughness={0.55} metalness={0.2} />
    </instancedMesh>
  );
}

function Laptop({ progress }: { progress: MotionValue<number> }) {
  const group = useRef<THREE.Group>(null);
  const lid = useRef<THREE.Group>(null);
  const screen = useRef<THREE.Mesh>(null);
  const screenMat = useRef<THREE.MeshBasicMaterial>(null);

  const texture = useMemo(() => {
    const t = new THREE.CanvasTexture(getScreen(projects[0], 0));
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }, []);

  const tmp = useMemo(
    () => ({
      startPos: new THREE.Vector3(),
      endPos: new THREE.Vector3(),
      centre: new THREE.Vector3(),
      normal: new THREE.Vector3(),
      lookAt: new THREE.Vector3(),
      up: new THREE.Vector3(0, 1, 0),
      mat: new THREE.Matrix4(),
      startQ: new THREE.Quaternion(),
      endQ: new THREE.Quaternion(),
    }),
    [],
  );

  useFrame(({ camera, size, clock }) => {
    const g = group.current;
    if (!g || !lid.current || !screen.current) return;

    const p = progress.get();
    const aspect = size.width / size.height;
    const portrait = aspect < 1;
    const scale = portrait ? 0.72 : 1;

    // 1. Lid lifts
    const open = smooth(clamp01((p - 0.04) / 0.5));
    lid.current.rotation.x = -(0.52 + open * 1.31);
    screenMat.current?.color.setScalar(clamp01(0.45 + open * 1.1));

    // 2. Laptop swings round to face the camera
    const settle = smooth(clamp01(p / 0.6));
    g.scale.setScalar(scale);
    g.rotation.y = lerp(portrait ? -0.35 : -0.6, 0, settle);
    g.rotation.x = lerp(0.14, 0, settle);
    g.position.x = lerp(portrait ? 0 : 1.9, 0, settle);
    g.position.y =
      lerp(portrait ? -3.5 : -0.55, -0.6, settle) +
      Math.sin(clock.elapsedTime * 0.8) * 0.04 * (1 - settle);
    g.updateWorldMatrix(true, true);

    // 3. Camera flies into the display until it exactly fills the viewport
    const cam = camera as THREE.PerspectiveCamera;
    screen.current.getWorldPosition(tmp.centre);
    screen.current.getWorldQuaternion(tmp.endQ);
    tmp.normal.set(0, 0, 1).applyQuaternion(tmp.endQ);
    const visibleHeightPerUnit = 2 * Math.tan(THREE.MathUtils.degToRad(cam.fov) / 2);
    const distance =
      Math.min(SCREEN_H * scale, (SCREEN_W * scale) / aspect) /
      visibleHeightPerUnit /
      COVER_BLEED;
    tmp.endPos.copy(tmp.centre).addScaledVector(tmp.normal, distance);

    tmp.startPos.set(0, portrait ? 0.6 : 0.9, portrait ? 11 : 8.2);
    tmp.lookAt.set(0, portrait ? -0.7 : 0.1, 0);
    tmp.mat.lookAt(tmp.startPos, tmp.lookAt, tmp.up);
    tmp.startQ.setFromRotationMatrix(tmp.mat);

    const z = clamp01((p - 0.5) / 0.5);
    const dolly = z < 0.5 ? 4 * z * z * z : 1 - Math.pow(-2 * z + 2, 3) / 2;
    cam.position.lerpVectors(tmp.startPos, tmp.endPos, dolly);
    cam.quaternion.slerpQuaternions(tmp.startQ, tmp.endQ, dolly);
  });

  return (
    <group ref={group}>
      {/* Base */}
      <RoundedBox args={[3.2, 0.09, 2.2]} radius={0.035} smoothness={4}>
        <meshStandardMaterial {...ALUMINIUM} />
      </RoundedBox>
      <mesh position={[0, 0.0455, -0.34]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[2.86, 1.02]} />
        <meshStandardMaterial color="#17181c" roughness={0.7} metalness={0.4} />
      </mesh>
      <Keys />
      <mesh position={[0, 0.0455, 0.63]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[1.2, 0.72]} />
        <meshStandardMaterial color="#7d828b" roughness={0.22} metalness={1} />
      </mesh>

      {/* Lid — pivots on the back edge */}
      <group ref={lid} position={[0, 0.045, -1.1]}>
        <RoundedBox args={[3.2, 0.05, 2.2]} radius={0.022} smoothness={4} position={[0, 0.025, 1.1]}>
          <meshStandardMaterial {...ALUMINIUM} />
        </RoundedBox>
        <mesh position={[0, -0.0008, 1.1]} rotation-x={Math.PI / 2}>
          <planeGeometry args={[3.14, 2.12]} />
          <meshBasicMaterial color="#020203" />
        </mesh>
        <mesh ref={screen} position={[0, -0.002, 1.1]} rotation-x={Math.PI / 2}>
          <planeGeometry args={[SCREEN_W, SCREEN_H]} />
          <meshBasicMaterial ref={screenMat} map={texture} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

export default function LaptopScene({
  progress,
  active,
}: {
  progress: MotionValue<number>;
  active: boolean;
}) {
  return (
    <Canvas
      camera={{ fov: 35, near: 0.1, far: 60, position: [0, 0.9, 8.2] }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={active ? "always" : "never"}
    >
      <ambientLight intensity={0.25} />
      <directionalLight position={[3, 6, 5]} intensity={1.2} />
      {/* Studio lighting built in-scene, so nothing is fetched from a CDN */}
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={2.6} position={[0, 5, 3]} scale={[10, 3, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" color="#FFB15C" intensity={5} position={[-6, 1.5, 1]} scale={[3, 5, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" color="#FF6B2C" intensity={5} position={[6, 1.5, -1]} scale={[3, 5, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" color="#FF3D77" intensity={1.5} position={[0, -3, -5]} scale={[8, 2, 1]} target={[0, 0, 0]} />
      </Environment>
      <Laptop progress={progress} />
    </Canvas>
  );
}
