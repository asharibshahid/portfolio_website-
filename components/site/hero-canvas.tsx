"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function GoldGem() {
  const meshRef = useRef<THREE.Mesh>(null);
  const mat = useMemo(() => {
    const material = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#c9a227"),
      metalness: 0.72,
      roughness: 0.28,
      envMapIntensity: 1.1,
      emissive: new THREE.Color("#d4af37"),
      emissiveIntensity: 0.12,
    });
    return material;
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.x = t * 0.18;
      meshRef.current.rotation.y = t * 0.22;
    }
  });

  return (
    <Float speed={0.8} rotationIntensity={0.4} floatIntensity={0.6}>
      <mesh ref={meshRef} castShadow>
        <icosahedronGeometry args={[1.2, 1]} />
        <meshStandardMaterial attach="material" {...mat} />
      </mesh>
    </Float>
  );
}

function FollowLight() {
  const { viewport } = useThree();
  const light = useRef<THREE.PointLight>(null);
  useFrame(({ mouse }) => {
    if (!light.current) return;
    light.current.position.x = mouse.x * viewport.width * 0.4;
    light.current.position.y = mouse.y * viewport.height * 0.4;
  });
  return <pointLight ref={light} intensity={1.4} distance={14} decay={2} color="#e0b94b" />;
}

export function HeroCanvas() {
  return (
    <Canvas
      className="pointer-events-none absolute inset-0"
      camera={{ position: [0, 0, 4], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
    >
      <color attach="background" args={["transparent"]} />
      <ambientLight intensity={0.2} />
      <spotLight
        position={[4, 6, 6]}
        angle={0.6}
        penumbra={0.6}
        intensity={1}
        color="#ffffff"
        distance={20}
      />
      <Environment preset="city" />
      <FollowLight />
      <GoldGem />
    </Canvas>
  );
}
