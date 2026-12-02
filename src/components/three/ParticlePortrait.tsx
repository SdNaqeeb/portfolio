"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import type { MotionValue } from "framer-motion";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

/** The canvas is this many times larger than the photo, so particles have room to fly. */
export const PORTRAIT_BLEED = 1.7;
const COLUMNS = 170;

const vertex = /* glsl */ `
  uniform float uProgress;
  uniform float uTime;
  uniform float uSize;
  uniform vec2 uCard;
  uniform vec2 uUvScale;
  uniform sampler2D uMap;
  attribute vec3 aSeed;
  varying vec3 vColor;
  varying float vScatter;

  void main() {
    vec3 tex = texture2D(uMap, (uv - 0.5) * uUvScale + 0.5).rgb;
    float lum = dot(tex, vec3(0.299, 0.587, 0.114));

    // Each particle lands at its own moment: a diagonal sweep plus noise.
    float delay = (uv.x * 0.35 + (1.0 - uv.y) * 0.25 + aSeed.x * 0.4) * 0.55;
    float e = smoothstep(delay, delay + 0.45, uProgress);
    float k = 1.0 - e * e * (3.0 - 2.0 * e);

    // Scattered state: a slowly orbiting ring around the photo.
    float ang = aSeed.y * 6.2832 + uTime * 0.25 * (0.5 + aSeed.z);
    float rad = (0.35 + aSeed.z * 0.75) * max(uCard.x, uCard.y);
    vec2 q = mix(position.xy, vec2(cos(ang), sin(ang)) * rad, k);

    // Spiral inwards, with a little turbulence while in flight.
    float sw = k * 2.4;
    q = mat2(cos(sw), -sin(sw), sin(sw), cos(sw)) * q;
    q += vec2(sin(uTime * 1.3 + aSeed.x * 40.0), cos(uTime * 1.1 + aSeed.y * 40.0)) * 6.0 * k;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(q, 0.0, 1.0);
    gl_PointSize = uSize * mix(1.0, 0.4 + aSeed.z * 0.9, k);

    // Settled: the graded duotone photo. In flight: pure accent light.
    float t = uv.x * 0.55 + (1.0 - uv.y) * 0.45;
    vec3 tint = t < 0.55
      ? mix(vec3(1.0, 0.69, 0.36), vec3(1.0, 0.42, 0.17), t / 0.55)
      : mix(vec3(1.0, 0.42, 0.17), vec3(1.0, 0.24, 0.47), (t - 0.55) / 0.45);
    vec3 graded = mix(vec3(lum), tex, 0.25) * 0.8;
    vec3 duo = mix(graded, tint * lum * 1.25, 0.6);
    vColor = mix(duo, tint * (0.45 + lum), k);
    vScatter = k;
  }
`;

const fragment = /* glsl */ `
  varying vec3 vColor;
  varying float vScatter;
  void main() {
    // Square tiles when settled (no gaps), soft dots while flying.
    float d = length(gl_PointCoord - 0.5);
    if (vScatter > 0.03 && d > 0.5) discard;
    gl_FragColor = vec4(vColor, mix(1.0, 0.7, vScatter));
  }
`;

/** Deterministic 0–1 noise, so the layout is identical on every render. */
function hash(n: number, salt: number) {
  const x = Math.sin(n * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function Particles({ src, progress }: { src: string; progress: MotionValue<number> }) {
  const { size, viewport } = useThree();
  const cardW = Math.round(size.width / PORTRAIT_BLEED);
  const cardH = Math.round(size.height / PORTRAIT_BLEED);
  const material = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uProgress: { value: 0 },
      uTime: { value: 0 },
      uSize: { value: 1 },
      uCard: { value: new THREE.Vector2(1, 1) },
      uUvScale: { value: new THREE.Vector2(1, 1) },
      uMap: { value: null as THREE.Texture | null },
    }),
    [],
  );

  const geometry = useMemo(() => {
    const rows = Math.max(1, Math.round((COLUMNS * cardH) / Math.max(1, cardW)));
    const count = COLUMNS * rows;
    const position = new Float32Array(count * 3);
    const uv = new Float32Array(count * 2);
    const seed = new Float32Array(count * 3);
    let n = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < COLUMNS; c++, n++) {
        const u = (c + 0.5) / COLUMNS;
        const v = (r + 0.5) / rows;
        position.set([(u - 0.5) * cardW, (v - 0.5) * cardH, 0], n * 3);
        uv.set([u, v], n * 2);
        seed.set([hash(n, 1), hash(n, 2), hash(n, 3)], n * 3);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(position, 3));
    g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
    g.setAttribute("aSeed", new THREE.BufferAttribute(seed, 3));
    return g;
  }, [cardW, cardH]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useEffect(() => {
    let disposed = false;
    let texture: THREE.Texture | null = null;
    new THREE.TextureLoader().load(src, (t) => {
      if (disposed || !material.current) return t.dispose();
      t.colorSpace = THREE.NoColorSpace; // the shader works in display space directly
      texture = t;
      material.current.uniforms.uMap.value = t;
    });
    return () => {
      disposed = true;
      texture?.dispose();
    };
  }, [src]);

  useFrame(({ clock }) => {
    const mat = material.current;
    if (!mat) return;
    const u = mat.uniforms;
    const map = u.uMap.value as THREE.Texture | null;
    if (map?.image) {
      // object-fit: cover
      const img = map.image as { width: number; height: number };
      const ratio = img.width / img.height / (cardW / cardH);
      u.uUvScale.value.set(ratio > 1 ? 1 / ratio : 1, ratio > 1 ? 1 : ratio);
    }
    u.uCard.value.set(cardW, cardH);
    u.uSize.value = (cardW / COLUMNS) * viewport.dpr * 1.12;
    u.uProgress.value = progress.get();
    u.uTime.value = clock.elapsedTime;
    mat.visible = Boolean(map);
  });

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={vertex}
        fragmentShader={fragment}
        transparent
        depthTest={false}
      />
    </points>
  );
}

export default function ParticlePortrait({
  src,
  progress,
  active,
}: {
  src: string;
  progress: MotionValue<number>;
  active: boolean;
}) {
  return (
    <Canvas
      orthographic
      camera={{ zoom: 1, position: [0, 0, 10] }}
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: false }}
      frameloop={active ? "always" : "never"}
    >
      <Particles src={src} progress={progress} />
    </Canvas>
  );
}
