"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

interface HeroSceneProps {
  isMobile: boolean;
}

interface SolidPalette {
  brand: string;
  amber: string;
  emerald: string;
}

/**
 * Reads CSS theme color tokens from `:root` so Three.js materials stay synced
 * with Tailwind tokens and contain zero hardcoded hex literals.
 */
function readThemePalette(): SolidPalette {
  const styles = getComputedStyle(document.documentElement);
  return {
    brand: styles.getPropertyValue("--color-brand").trim(),
    amber: styles.getPropertyValue("--color-accent-amber").trim(),
    emerald: styles.getPropertyValue("--color-accent-emerald").trim(),
  };
}

/**
 * Dark-Hero Three.js 3D Scene styled with amitel.in Crimson & warm Amber/Emerald accents.
 */
export function HeroScene({ isMobile }: HeroSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const sphereRef = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const { pointer } = useThree();
  const [palette, setPalette] = useState<SolidPalette | null>(null);

  useEffect(() => {
    setPalette(readThemePalette());
  }, []);

  const particleCount = isMobile ? 200 : 680;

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
      const targetRotY = pointer.x * (isMobile ? 0.1 : 0.28);
      const targetRotX = -pointer.y * (isMobile ? 0.06 : 0.16);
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
      sphereRef.current.rotation.y = t * 0.16;
      sphereRef.current.rotation.z = t * 0.08;
    }

    if (pointsRef.current) {
      pointsRef.current.rotation.y = t * 0.028;
    }
  });

  if (!palette) return null;

  return (
    <>
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 5, 4]} intensity={1.3} color={palette.brand} />
      <directionalLight position={[-4, -3, 2]} intensity={0.9} color={palette.amber} />

      <group ref={groupRef}>
        <Float speed={1.4} rotationIntensity={0.35} floatIntensity={0.55}>
          <mesh ref={sphereRef} position={[1.4, 0, -1.5]} scale={isMobile ? 0.95 : 1.38}>
            <icosahedronGeometry args={[1, isMobile ? 14 : 36]} />
            <MeshDistortMaterial
              color={palette.brand}
              roughness={0.28}
              metalness={0.55}
              distort={isMobile ? 0.2 : 0.28}
              speed={1.6}
              wireframe
              transparent
              opacity={0.4}
            />
          </mesh>

          <mesh position={[1.4, 0, -1.5]} scale={isMobile ? 1.28 : 1.78} rotation={[0.45, 0.25, 0]}>
            <torusGeometry args={[1, 0.014, 12, isMobile ? 48 : 96]} />
            <meshStandardMaterial
              color={palette.amber}
              transparent
              opacity={0.3}
            />
          </mesh>
        </Float>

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
            size={isMobile ? 0.035 : 0.028}
            color={palette.brand}
            transparent
            opacity={0.52}
            sizeAttenuation
          />
        </points>
      </group>
    </>
  );
}
