"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import {
  ACTIVE_BASE,
  ACTIVE_RAISED,
  COUNT,
  LAYERS,
  cityLayout,
  hash,
  isRaised,
  layerOf,
  monogramLayout,
  stackLayout,
} from "./layouts";
import { sceneState } from "./sceneState";

interface Shot {
  azimuth: number;
  elevation: number;
  distance: number;
  /** Height the camera looks at. */
  lookY: number;
  /** Where the model sits on screen, as a fraction of the viewport from centre. */
  x: number;
  y: number;
}

const rad = THREE.MathUtils.degToRad;

/** Camera set-ups for city, stack and monogram. */
const WIDE: Shot[] = [
  { azimuth: rad(45), elevation: rad(25), distance: 75, lookY: 1.5, x: 0.04, y: -0.125 },
  { azimuth: rad(36), elevation: rad(27), distance: 56, lookY: 4.4, x: 0.245, y: 0.01 },
  { azimuth: rad(14), elevation: rad(48), distance: 84, lookY: 0, x: 0.2, y: 0.02 },
];
const TALL: Shot[] = [
  { azimuth: rad(45), elevation: rad(30), distance: 118, lookY: 1.5, x: 0, y: -0.16 },
  { azimuth: rad(36), elevation: rad(27), distance: 97, lookY: 4.6, x: 0, y: -0.265 },
  { azimuth: rad(14), elevation: rad(50), distance: 152, lookY: 0, x: 0, y: -0.2 },
];

const { clamp, lerp, smoothstep, damp } = THREE.MathUtils;

function Blocks() {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const { camera, size } = useThree();

  const layouts = useMemo(() => [cityLayout(), stackLayout(), monogramLayout()], []);
  const geometry = useMemo(() => new RoundedBoxGeometry(1, 1, 1, 1, 0.035), []);
  const reduced = useMemo(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches, []);

  const sim = useRef({
    morph: -1,
    age: 0,
    layerWeight: new Float32Array(LAYERS),
    pointer: new THREE.Vector2(9, 9),
    hover: new THREE.Vector3(99, 0, 99),
    hoverPower: 0,
  });

  const tmp = useMemo(
    () => ({
      matrix: new THREE.Matrix4(),
      p: new THREE.Vector3(),
      q: new THREE.Quaternion(),
      s: new THREE.Vector3(),
      color: new THREE.Color(),
      ray: new THREE.Raycaster(),
      ground: new THREE.Plane(new THREE.Vector3(0, 1, 0), 0),
      hit: new THREE.Vector3(),
    }),
    []
  );

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      sim.current.pointer.set((e.clientX / window.innerWidth) * 2 - 1, 1 - (e.clientY / window.innerHeight) * 2);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((_, rawDelta) => {
    const m = mesh.current;
    if (!m) return;
    const s = sim.current;
    const dt = Math.min(rawDelta, 0.05);
    s.age += dt;

    // --- Where in the story are we? 0 city, 1 stack, 2 monogram.
    const vh = window.innerHeight;
    const edges = (id: string) => {
      const box = document.getElementById(id)?.getBoundingClientRect();
      return box ? { top: box.top / vh, bottom: box.bottom / vh } : { top: 2, bottom: 2 };
    };
    const stack = edges("skills");
    const contact = edges("contact");
    // Wait until the previous text has faded before moving blocks.
    const enter = (top: number) => clamp((0.72 - top) / 0.67, 0, 1);
    const goal = enter(stack.top) + enter(contact.top);
    // Once a window's text scrolls away, the model leaves with it.
    const exit = Math.min(0, (contact.top < 1 ? contact.bottom : stack.bottom) - 1);
    s.morph = s.morph < 0 ? goal : reduced ? Math.round(goal) : damp(s.morph, goal, 5, dt);
    const from = s.morph >= 1 ? 1 : 0;
    const t = s.morph - from;
    const A = layouts[from];
    const B = layouts[from + 1];

    // --- Camera
    const beside = size.width >= 768 && size.width / size.height >= 0.95;
    const shots = beside ? WIDE : TALL;
    const e = smoothstep(t, 0, 1);
    const mix = (k: keyof Shot) => lerp(shots[from][k], shots[from + 1][k], e);
    const drift = reduced ? 0 : Math.sin(s.age * 0.22) * 0.07;
    const az = mix("azimuth") + drift;
    const el = mix("elevation");
    // Short phones: shrink and raise the stack so it stays above its list.
    const short = beside ? 0 : clamp((820 - vh) / 180, 0, 1) * (1 - Math.abs(s.morph - 1));
    const dist = mix("distance") * (1 + short * 0.5);
    const lookY = mix("lookY");
    camera.position.set(
      Math.sin(az) * Math.cos(el) * dist,
      Math.sin(el) * dist + lookY,
      Math.cos(az) * Math.cos(el) * dist
    );
    camera.lookAt(0, lookY, 0);
    (camera as THREE.PerspectiveCamera).setViewOffset(
      size.width,
      size.height,
      -mix("x") * size.width,
      -(mix("y") + exit - short * 0.12) * size.height,
      size.width,
      size.height
    );
    camera.updateMatrixWorld();

    // --- Pointer lifts the blocks underneath it (city and monogram only)
    tmp.ray.setFromCamera(s.pointer, camera);
    const touching = !reduced && s.pointer.x < 2 && tmp.ray.ray.intersectPlane(tmp.ground, tmp.hit);
    const flat = Math.abs(s.morph - 1);
    s.hoverPower = damp(s.hoverPower, touching ? smoothstep(flat, 0.75, 1) : 0, 5, dt);
    if (touching) s.hover.lerp(tmp.hit, 1 - Math.exp(-7 * dt));

    // --- Selected layer slides out of the stack
    for (let k = 0; k < LAYERS; k++) {
      const on = k === sceneState.layer ? 1 : 0;
      s.layerWeight[k] = reduced ? on : damp(s.layerWeight[k], on, 6, dt);
    }

    for (let i = 0; i < COUNT; i++) {
      const j = i * 3;
      // Every block leaves at its own moment.
      const u = smoothstep(t * 1.55 - hash(i + 77) * 0.55, 0, 1);

      let x = lerp(A.position[j], B.position[j], u);
      let y = lerp(A.position[j + 1], B.position[j + 1], u);
      let z = lerp(A.position[j + 2], B.position[j + 2], u);
      let w = lerp(A.size[j], B.size[j], u);
      let h = lerp(A.size[j + 1], B.size[j + 1], u);
      let d = lerp(A.size[j + 2], B.size[j + 2], u);
      tmp.color.setRGB(
        lerp(A.color[j], B.color[j], u),
        lerp(A.color[j + 1], B.color[j + 1], u),
        lerp(A.color[j + 2], B.color[j + 2], u)
      );

      // In flight: arc upwards and shrink so neighbours pass each other cleanly.
      const flight = Math.sin(u * Math.PI);
      y += flight * (2.5 + hash(i + 5) * 5);
      const tight = 1 - flight * 0.4;
      w *= tight;
      d *= tight;
      h = lerp(h, Math.min(h, 0.7), flight);

      const inStack = from === 0 ? u : 1 - u;
      const weight = s.layerWeight[layerOf(i)] * inStack;
      if (weight > 0.002) {
        z += weight * 2.6;
        h += weight * (isRaised(i) ? 0.35 : 0);
        tmp.color.lerp(isRaised(i) ? ACTIVE_RAISED : ACTIVE_BASE, weight);
      }

      if (s.hoverPower > 0.01) {
        const r2 = (x - s.hover.x) ** 2 + (z - s.hover.z) ** 2;
        if (r2 < 40) h += Math.exp(-r2 / 7) * 1.5 * s.hoverPower;
      }

      // First load: the model is built outwards from the centre.
      if (!reduced && s.age < 3) {
        const radius = Math.hypot(A.position[j], A.position[j + 2]) / 17;
        const grow = clamp((s.age - 0.15 - radius * 1.1 - hash(i) * 0.25) / 0.9, 0, 1);
        h *= Math.max(0.001, 1 - Math.pow(1 - grow, 4));
      }

      tmp.p.set(x, y + h / 2, z);
      tmp.s.set(w, h, d);
      m.setMatrixAt(i, tmp.matrix.compose(tmp.p, tmp.q, tmp.s));
      m.setColorAt(i, tmp.color);
    }
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[geometry, undefined, COUNT]} castShadow receiveShadow frustumCulled={false}>
      <meshStandardMaterial roughness={0.8} />
    </instancedMesh>
  );
}

export default function BlockWorld({ running }: { running: boolean }) {
  return (
    <Canvas
      flat
      shadows
      dpr={[1, 1.75]}
      frameloop={running ? "always" : "never"}
      camera={{ fov: 22, near: 1, far: 300 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
    >
      <hemisphereLight args={["#FFFFFF", "#A9BDB5", 1.9]} />
      <directionalLight
        position={[-16, 24, 14]}
        intensity={1.9}
        color="#FFF6E6"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.04}
        shadow-radius={5}
      >
        <orthographicCamera attach="shadow-camera" args={[-22, 22, 22, -22, 1, 80]} />
      </directionalLight>
      <mesh rotation-x={-Math.PI / 2} position-y={-0.02} receiveShadow>
        <planeGeometry args={[160, 160]} />
        <shadowMaterial color="#0A2F27" opacity={0.16} />
      </mesh>
      <Blocks />
    </Canvas>
  );
}
