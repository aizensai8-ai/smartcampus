"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

import { cn } from "@/lib/utils";

const vertexShader = `
  uniform float time;
  uniform float intensity;
  varying vec2 vUv;

  void main() {
    vUv = uv;

    vec3 pos = position;
    pos.y += sin(pos.x * 8.0 + time * 0.9) * 0.08 * intensity;
    pos.x += cos(pos.y * 6.0 + time * 1.2) * 0.04 * intensity;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const fragmentShader = `
  uniform float time;
  uniform float intensity;
  uniform vec3 color1;
  uniform vec3 color2;
  varying vec2 vUv;

  void main() {
    vec2 uv = vUv;

    float noise = sin(uv.x * 16.0 + time * 0.6) * cos(uv.y * 12.0 + time * 0.4);
    noise += sin(uv.x * 28.0 - time * 1.5) * cos(uv.y * 18.0 + time * 0.9) * 0.32;

    vec3 color = mix(color1, color2, noise * 0.5 + 0.5);
    color = mix(color, vec3(1.0, 0.97, 0.95), pow(abs(noise), 2.0) * intensity * 0.25);

    float glow = 1.0 - length(uv - 0.5) * 1.9;
    glow = pow(max(glow, 0.0), 2.2);

    gl_FragColor = vec4(color * glow, glow * 0.52);
  }
`;

function ShaderPlane({
  position,
  color1 = "#ff5c72",
  color2 = "#ffb36a",
  rotation = [0, 0, 0],
  scale = 1,
}: {
  position: [number, number, number];
  color1?: string;
  color2?: string;
  rotation?: [number, number, number];
  scale?: number;
}) {
  const mesh = useRef<THREE.Mesh>(null);

  const uniforms = useMemo(
    () => ({
      time: { value: 0 },
      intensity: { value: 0.9 },
      color1: { value: new THREE.Color(color1) },
      color2: { value: new THREE.Color(color2) },
    }),
    [color1, color2],
  );

  useFrame((state) => {
    uniforms.time.value = state.clock.elapsedTime;
    uniforms.intensity.value = 0.92 + Math.sin(state.clock.elapsedTime * 1.8) * 0.18;
  });

  return (
    <mesh ref={mesh} position={position} rotation={rotation} scale={scale}>
      <planeGeometry args={[2.3, 2.3, 32, 32]} />
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        side={THREE.DoubleSide}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

function EnergyRing({
  radius = 1,
  position = [0, 0, 0],
  color = "#ff7849",
}: {
  radius?: number;
  position?: [number, number, number];
  color?: string;
}) {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!mesh.current) {
      return;
    }

    mesh.current.rotation.z = state.clock.elapsedTime * 0.22;
    const material = mesh.current.material as THREE.MeshBasicMaterial;
    material.opacity = 0.18 + Math.sin(state.clock.elapsedTime * 1.4) * 0.05;
  });

  return (
    <mesh ref={mesh} position={position}>
      <ringGeometry args={[radius * 0.82, radius, 64]} />
      <meshBasicMaterial color={color} transparent opacity={0.2} side={THREE.DoubleSide} />
    </mesh>
  );
}

function ShaderScene() {
  return (
    <>
      <ShaderPlane
        position={[-0.9, 0.4, -0.2]}
        rotation={[0, 0, -0.45]}
        scale={1.15}
        color1="#ff5677"
        color2="#ffb067"
      />
      <ShaderPlane
        position={[1.05, -0.3, -0.1]}
        rotation={[0, 0, 0.55]}
        scale={0.95}
        color1="#ff8f5d"
        color2="#ffffff"
      />
      <EnergyRing radius={1.1} position={[0.85, 0.1, 0]} color="#ff7a59" />
    </>
  );
}

export function BackgroundPaperShaders({ className }: { className?: string }) {
  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <Canvas
        orthographic
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5], zoom: 140 }}
        gl={{ alpha: true, antialias: true }}
      >
        <ShaderScene />
      </Canvas>
    </div>
  );
}
