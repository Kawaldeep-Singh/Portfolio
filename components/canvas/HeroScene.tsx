"use client";

import React, { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Float, Html, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import * as THREE from "three";

interface HeroSceneProps {
  isMobile: boolean;
  isDark: boolean;
}

const TECH_NODES = [
  { label: "React", color: "#22d3ee", pos: [-2.6, 1.35, -0.6] as [number, number, number] },
  { label: "Node.js", color: "#34d399", pos: [2.7, 1.15, -0.4] as [number, number, number] },
  { label: "AWS", color: "#fbbf24", pos: [-2.35, -1.4, -0.3] as [number, number, number] },
  { label: "Docker", color: "#60a5fa", pos: [2.45, -1.25, -0.5] as [number, number, number] },
];

/**
 * Interactive 3D Hero Scene featuring a distorted neon sphere, particle field,
 * and floating tech emblems (React, Node, AWS, Docker) responsive to mouse motion.
 */
export function HeroScene({ isMobile, isDark }: HeroSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const sphereRef = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const { pointer } = useThree();

  const particleCount = isMobile ? 260 : 950;

  const particlePositions = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 3.2 + Math.random() * 5.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi) - 1.5;
    }
    return positions;
  }, [particleCount]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      const targetRotY = pointer.x * (isMobile ? 0.12 : 0.32);
      const targetRotX = -pointer.y * (isMobile ? 0.08 : 0.2);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        delta * 3
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        delta * 3
      );
    }

    if (sphereRef.current) {
      sphereRef.current.rotation.y = t * 0.18;
      sphereRef.current.rotation.z = t * 0.09;
    }

    if (pointsRef.current) {
      pointsRef.current.rotation.y = t * 0.035;
    }
  });

  return (
    <>
      <ambientLight intensity={isDark ? 0.55 : 0.9} />
      <directionalLight position={[4, 5, 4]} intensity={1.6} color="#22d3ee" />
      <directionalLight position={[-4, -3, 2]} intensity={1.4} color="#7c3aed" />
      <pointLight position={[0, 0, 3]} intensity={1.2} color="#a855f7" />

      <group ref={groupRef}>
        {/* Central distorted neon sphere */}
        <Float speed={1.6} rotationIntensity={0.45} floatIntensity={0.65}>
          <mesh ref={sphereRef} position={[0, 0, -1.2]} scale={isMobile ? 1.15 : 1.48}>
            <icosahedronGeometry args={[1, isMobile ? 16 : 48]} />
            <MeshDistortMaterial
              color={isDark ? "#7c3aed" : "#6d28d9"}
              emissive="#1e1b4b"
              emissiveIntensity={0.55}
              roughness={0.22}
              metalness={0.82}
              distort={isMobile ? 0.25 : 0.38}
              speed={1.8}
              wireframe={false}
            />
          </mesh>

          {/* Outer wireframe halo */}
          <mesh position={[0, 0, -1.2]} scale={isMobile ? 1.45 : 1.88} rotation={[0.4, 0.2, 0]}>
            <torusKnotGeometry args={[0.92, 0.022, isMobile ? 64 : 140, 16]} />
            <meshStandardMaterial
              color="#22d3ee"
              emissive="#22d3ee"
              emissiveIntensity={0.75}
              transparent
              opacity={0.42}
            />
          </mesh>
        </Float>

        {/* Particle starfield */}
        <points ref={pointsRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={particlePositions.length / 3}
              array={particlePositions}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial
            size={isMobile ? 0.038 : 0.032}
            color={isDark ? "#67e8f9" : "#7c3aed"}
            transparent
            opacity={isDark ? 0.72 : 0.45}
            sizeAttenuation
          />
        </points>

        {!isMobile && (
          <Sparkles
            count={48}
            scale={7}
            size={2.2}
            speed={0.45}
            color="#a78bfa"
            opacity={0.65}
          />
        )}

        {/* Floating code-icon shapes (hidden on very small mobile viewports for clarity & perf) */}
        {!isMobile &&
          TECH_NODES.map((node, index) => (
            <Float
              key={node.label}
              speed={1.4 + index * 0.2}
              rotationIntensity={0.6}
              floatIntensity={0.9}
              position={node.pos}
            >
              <mesh>
                <octahedronGeometry args={[0.24, 0]} />
                <meshStandardMaterial
                  color={node.color}
                  emissive={node.color}
                  emissiveIntensity={0.5}
                  wireframe
                />
              </mesh>
              <Html center distanceFactor={8} className="pointer-events-none select-none">
                <div className="rounded-full border border-white/20 bg-[#080810]/80 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wide text-white shadow-[0_0_20px_rgba(34,211,238,0.25)] backdrop-blur-md">
                  {node.label}
                </div>
              </Html>
            </Float>
          ))}
      </group>
    </>
  );
}
