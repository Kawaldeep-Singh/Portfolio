"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Float, Text } from "@react-three/drei";
import * as THREE from "three";

interface HeroSceneProps {
  isMobile: boolean;
}

interface SolidPalette {
  brand: string;
  amber: string;
  emerald: string;
}

function readThemePalette(): SolidPalette {
  const styles = getComputedStyle(document.documentElement);
  return {
    brand: styles.getPropertyValue("--color-brand").trim() || "#DF0E0E",
    amber: styles.getPropertyValue("--color-accent-amber").trim() || "#F59E0B",
    emerald:
      styles.getPropertyValue("--color-accent-emerald").trim() || "#10B981",
  };
}

/** Connected network node graph — tech/dev themed */
function NetworkGraph({
  palette,
  isMobile,
}: {
  palette: SolidPalette;
  isMobile: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const lineRef = useRef<THREE.LineSegments>(null);

  const nodeCount = isMobile ? 28 : 55;
  const connectionDist = isMobile ? 2.4 : 2.8;

  const nodes = useMemo(() => {
    return Array.from({ length: nodeCount }, (_, i) => ({
      pos: new THREE.Vector3(
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 4 - 1
      ),
      scale: 0.03 + Math.random() * 0.06,
      color:
        i % 5 === 0
          ? palette.brand
          : i % 5 === 1
          ? palette.amber
          : i % 5 === 2
          ? palette.emerald
          : "#ffffff",
      speed: (Math.random() - 0.5) * 0.008,
      floatAmp: 0.2 + Math.random() * 0.4,
      floatOffset: Math.random() * Math.PI * 2,
    }));
  }, [nodeCount, palette]);

  const { linePositions, lineColors } = useMemo(() => {
    const positions: number[] = [];
    const colors: number[] = [];
    const brandCol = new THREE.Color(palette.brand);
    const amberCol = new THREE.Color(palette.amber);
    const emeraldCol = new THREE.Color(palette.emerald);
    const dimCol = new THREE.Color(0x334155);

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dist = nodes[i].pos.distanceTo(nodes[j].pos);
        if (dist < connectionDist) {
          positions.push(
            nodes[i].pos.x, nodes[i].pos.y, nodes[i].pos.z,
            nodes[j].pos.x, nodes[j].pos.y, nodes[j].pos.z
          );
          const fade = 1 - dist / connectionDist;
          const c = fade > 0.6 ? brandCol : fade > 0.35 ? amberCol : fade > 0.2 ? emeraldCol : dimCol;
          colors.push(c.r, c.g, c.b, c.r, c.g, c.b);
        }
      }
    }
    return {
      linePositions: new Float32Array(positions),
      lineColors: new Float32Array(colors),
    };
  }, [nodes, connectionDist, palette]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.025;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Connection lines */}
      <lineSegments ref={lineRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={linePositions.length / 3}
            array={linePositions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={lineColors.length / 3}
            array={lineColors}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={0.28}
          depthWrite={false}
        />
      </lineSegments>

      {/* Node spheres */}
      {nodes.map((node, i) => (
        <mesh key={i} position={node.pos} scale={node.scale}>
          <sphereGeometry args={[1, 6, 6]} />
          <meshStandardMaterial
            color={node.color}
            emissive={node.color}
            emissiveIntensity={0.6}
            transparent
            opacity={0.9}
          />
        </mesh>
      ))}
    </group>
  );
}

/** Floating code symbol cards in 3D */
function CodeSymbols({
  palette,
  isMobile,
}: {
  palette: SolidPalette;
  isMobile: boolean;
}) {
  const symbols = useMemo(() => {
    const list = isMobile
      ? ["</>", "{ }", "=>", "//"]
      : ["</>", "{ }", "=>", "//", "API", "npm", "git", "{ }", "[ ]"];
    return list.map((sym, i) => ({
      sym,
      pos: [
        (Math.random() - 0.5) * 11,
        (Math.random() - 0.5) * 5.5,
        -1.5 - Math.random() * 3,
      ] as [number, number, number],
      color:
        i % 3 === 0 ? palette.brand : i % 3 === 1 ? palette.amber : palette.emerald,
      size: 0.22 + Math.random() * 0.18,
      floatSpeed: 0.6 + Math.random() * 0.8,
      rotSpeed: (Math.random() - 0.5) * 0.3,
    }));
  }, [isMobile, palette]);

  return (
    <>
      {symbols.map((s, i) => (
        <Float
          key={i}
          speed={s.floatSpeed}
          rotationIntensity={0.15}
          floatIntensity={0.4}
        >
          <Text
            position={s.pos}
            fontSize={s.size}
            color={s.color}
            font={undefined}
            anchorX="center"
            anchorY="middle"
            fillOpacity={0.5}
            outlineOpacity={0}
          >
            {s.sym}
          </Text>
        </Float>
      ))}
    </>
  );
}

/** Horizontal scan-line grid plane — like a holographic terminal floor */
function HolographicGrid({ palette }: { palette: SolidPalette }) {
  const gridRef = useRef<THREE.GridHelper>(null);

  useFrame((state) => {
    if (gridRef.current) {
      gridRef.current.position.y =
        -2.5 + Math.sin(state.clock.getElapsedTime() * 0.3) * 0.08;
    }
  });

  const color1 = new THREE.Color(palette.brand);
  const color2 = new THREE.Color(palette.brand);
  color2.multiplyScalar(0.3);

  return (
    <gridHelper
      ref={gridRef}
      args={[22, 22, color1, color2]}
      position={[0, -2.5, -2]}
      rotation={[0, 0, 0]}
    >
      <meshBasicMaterial transparent opacity={0.12} depthWrite={false} />
    </gridHelper>
  );
}

/** Main central tech object — spinning wireframe cube stack */
function TechCore({
  palette,
  isMobile,
}: {
  palette: SolidPalette;
  isMobile: boolean;
}) {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const midRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (outerRef.current) {
      outerRef.current.rotation.y = t * 0.18;
      outerRef.current.rotation.x = t * 0.1;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y = t * -0.28;
      innerRef.current.rotation.z = t * 0.14;
    }
    if (midRef.current) {
      midRef.current.rotation.x = t * 0.22;
      midRef.current.rotation.y = t * 0.12;
    }
  });

  const scale = isMobile ? 0.7 : 1.1;
  const pos: [number, number, number] = [1.8, 0.2, -1];

  return (
    <Float speed={1.0} rotationIntensity={0.2} floatIntensity={0.45}>
      {/* Outer wireframe cube */}
      <mesh ref={outerRef} position={pos} scale={scale}>
        <boxGeometry args={[1.6, 1.6, 1.6]} />
        <meshStandardMaterial
          color={palette.brand}
          emissive={palette.brand}
          emissiveIntensity={0.25}
          wireframe
          transparent
          opacity={0.45}
        />
      </mesh>

      {/* Mid octahedron — rotates differently */}
      <mesh ref={midRef} position={pos} scale={scale * 0.78}>
        <octahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color={palette.amber}
          emissive={palette.amber}
          emissiveIntensity={0.3}
          wireframe
          transparent
          opacity={0.35}
        />
      </mesh>

      {/* Inner glowing icosahedron core */}
      <mesh ref={innerRef} position={pos} scale={scale * 0.38}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color={palette.brand}
          emissive={palette.brand}
          emissiveIntensity={1.1}
          roughness={0.2}
          metalness={0.9}
          transparent
          opacity={0.85}
        />
      </mesh>
    </Float>
  );
}

export function HeroScene({ isMobile }: HeroSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();
  const [palette, setPalette] = useState<SolidPalette | null>(null);

  useEffect(() => {
    setPalette(readThemePalette());
  }, []);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const targetRotY = pointer.x * (isMobile ? 0.06 : 0.18);
    const targetRotX = -pointer.y * (isMobile ? 0.04 : 0.1);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      delta * 2
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotX,
      delta * 2
    );
  });

  if (!palette) return null;

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.4} />
      <pointLight
        position={[4, 3, 3]}
        intensity={2.5}
        color={palette.brand}
        distance={14}
        decay={2}
      />
      <pointLight
        position={[-4, -2, 2]}
        intensity={1.4}
        color={palette.amber}
        distance={10}
        decay={2}
      />
      <pointLight
        position={[0, -4, -1]}
        intensity={0.8}
        color={palette.emerald}
        distance={8}
        decay={2}
      />

      <group ref={groupRef}>
        {/* Holographic grid floor */}
        <HolographicGrid palette={palette} />

        {/* Connected node network */}
        <NetworkGraph palette={palette} isMobile={isMobile} />

        {/* Central tech core cube */}
        <TechCore palette={palette} isMobile={isMobile} />

        {/* Floating code symbols */}
        {!isMobile && <CodeSymbols palette={palette} isMobile={isMobile} />}
      </group>
    </>
  );
}
