"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, MeshTransmissionMaterial } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

function GoldenKnot() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.rotation.x = t * 0.18;
    ref.current.rotation.y = t * 0.25;
    ref.current.position.y = Math.sin(t * 0.6) * 0.08;
  });

  return (
    <Float speed={1.2} rotationIntensity={0.35} floatIntensity={0.6}>
      <mesh ref={ref} castShadow receiveShadow>
        <torusKnotGeometry args={[1.05, 0.32, 320, 48, 2, 3]} />
        <meshStandardMaterial
          color="#F5D58A"
          metalness={1}
          roughness={0.18}
          envMapIntensity={1.6}
          emissive="#3a2a10"
          emissiveIntensity={0.25}
        />
      </mesh>
    </Float>
  );
}

function CrystalShell() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.rotation.x = -t * 0.08;
    ref.current.rotation.y = -t * 0.12;
  });

  return (
    <mesh ref={ref} scale={2.6}>
      <icosahedronGeometry args={[1, 1]} />
      <MeshTransmissionMaterial
        thickness={0.8}
        roughness={0.05}
        transmission={1}
        ior={1.4}
        chromaticAberration={0.06}
        backside
        color="#fff6dd"
        attenuationColor="#f5d58a"
        attenuationDistance={2.4}
        anisotropy={0.3}
        distortion={0.2}
        distortionScale={0.4}
        temporalDistortion={0.08}
      />
    </mesh>
  );
}

function Particles({ count = 320 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);

  const { positions, scales } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const r = 5 + Math.random() * 8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3 + 0] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
      scales[i] = Math.random();
    }
    return { positions, scales };
  }, [count]);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.rotation.y = t * 0.04;
    ref.current.rotation.x = Math.sin(t * 0.1) * 0.1;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-scale"
          count={scales.length}
          array={scales}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#F5D58A"
        transparent
        opacity={0.85}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function Rings() {
  const a = useRef<THREE.Mesh>(null);
  const b = useRef<THREE.Mesh>(null);
  const c = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (a.current) {
      a.current.rotation.x = t * 0.4;
      a.current.rotation.y = t * 0.6;
    }
    if (b.current) {
      b.current.rotation.x = -t * 0.3;
      b.current.rotation.z = t * 0.5;
    }
    if (c.current) {
      c.current.rotation.y = -t * 0.45;
      c.current.rotation.z = -t * 0.25;
    }
  });

  const mat = (
    <meshStandardMaterial
      color="#E6B763"
      metalness={1}
      roughness={0.12}
      emissive="#2a1c08"
      emissiveIntensity={0.35}
    />
  );

  return (
    <group>
      <mesh ref={a} scale={1.9}>
        <torusGeometry args={[1, 0.012, 16, 200]} />
        {mat}
      </mesh>
      <mesh ref={b} scale={2.2}>
        <torusGeometry args={[1, 0.008, 16, 200]} />
        {mat}
      </mesh>
      <mesh ref={c} scale={2.55}>
        <torusGeometry args={[1, 0.006, 16, 200]} />
        {mat}
      </mesh>
    </group>
  );
}

export default function Scene3D() {
  return (
    <Canvas
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      dpr={[1, 2]}
      camera={{ position: [0, 0, 6.2], fov: 42 }}
      style={{ position: "absolute", inset: 0 }}
    >
      <color attach="background" args={["#05060a"]} />
      <fog attach="fog" args={["#05060a", 8, 16]} />

      <ambientLight intensity={0.25} />
      <directionalLight position={[5, 5, 5]} intensity={1.4} color="#fff1cc" />
      <directionalLight position={[-5, -3, -2]} intensity={0.7} color="#8aa0ff" />
      <pointLight position={[0, 0, 3]} intensity={0.6} color="#F5D58A" />

      <Suspense fallback={null}>
        <Environment preset="warehouse" />
        <CrystalShell />
        <GoldenKnot />
        <Rings />
        <Particles />
      </Suspense>
    </Canvas>
  );
}
