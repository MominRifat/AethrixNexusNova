"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { Clouds, type CloudSpec } from "./Clouds";
import { NovaMark } from "./NovaMark";
import { pointer } from "./pointer";
import { SERVICE_OBJECTS } from "./ServiceObjects";

/** Object spots as [share of half the width, height]. Narrow screens show four, clear of the logo. */
const WIDE_SPOTS = [[-0.36, 0.55], [0.37, 0.75], [-0.61, 1.35], [0.62, -0.1], [0.83, 1.35], [-0.83, -0.1]];
const NARROW_SPOTS = [[-0.66, 2.05], [0.64, 2.05], [-0.7, -0.75], [0.7, -0.75]];

function FloatingObjects({ halfWidth, isWide }: { halfWidth: number; isWide: boolean }) {
  const items = useRef<THREE.Group>(null);
  const spots = isWide ? WIDE_SPOTS : NARROW_SPOTS;
  const size = isWide ? 0.62 : 0.42;

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    items.current?.children.forEach((item, i) => {
      const [x, y] = spots[i];
      // Pop in one after another once the logo has linked up.
      const p = Math.min(1, Math.max(0, (t - 0.9 - i * 0.14) / 0.7));
      const pop = 1 + 2.7 * Math.pow(p - 1, 3) + 1.7 * Math.pow(p - 1, 2);
      item.scale.setScalar(Math.max(0.0001, pop * size));
      const depth = 0.12 + (i % 3) * 0.1;
      item.position.set(x * halfWidth + pointer.x * depth, y + Math.sin(t * 1.1 + i * 1.3) * 0.16 - pointer.y * depth, 0);
      item.rotation.set(
        0.14 + Math.sin(t * 0.7 + i) * 0.1,
        (x < 0 ? 0.45 : -0.45) + Math.sin(t * 0.5 + i * 2) * 0.25,
        Math.sin(t * 0.8 + i) * 0.07
      );
    });
  });

  return (
    <group ref={items}>
      {spots.map((_, i) => {
        const ServiceObject = SERVICE_OBJECTS[i];
        return (
          <group key={i} scale={0.0001}>
            <ServiceObject />
          </group>
        );
      })}
    </group>
  );
}

function HeroScene() {
  const { width } = useThree((state) => state.viewport);
  const isWide = width > 9;
  const half = width / 2;

  // A bank of cloud across the bottom edge, with a few loose ones higher up.
  const clouds = useMemo<CloudSpec[]>(() => {
    const count = Math.max(4, Math.ceil(width / 2.1));
    const step = width / (count - 1);
    const bank = Array.from({ length: count }, (_, i): CloudSpec => ({
      at: [-half + i * step, -2.75 + (i % 2) * 0.35, i % 2 ? -1.6 : 0.7],
      scale: 1.25 + ((i * 7) % 3) * 0.18,
      drift: 0.25,
    }));
    const loose: CloudSpec[] = isWide
      ? [
          { at: [-half * 0.72, 0.35, -3], scale: 0.7, drift: 0.8 },
          { at: [half * 0.52, 1.9, -3.4], scale: 0.62, drift: 0.9 },
          { at: [half * 1.02, 0.4, -2.6], scale: 0.8, drift: 0.6 },
        ]
      : [{ at: [half * 0.5, 0.9, -3], scale: 0.55, drift: 0.5 }];
    return [...bank, ...loose];
  }, [half, isWide, width]);

  return (
    <>
      <NovaMark scale={isWide ? 0.86 : 0.62} />
      <FloatingObjects key={String(isWide)} halfWidth={half} isWide={isWide} />
      <Clouds clouds={clouds} />
    </>
  );
}

const PRESENTER_CLOUDS: CloudSpec[] = [
  { at: [-2.5, -2.5, 0.2], scale: 1.05, drift: 0.2 },
  { at: [0, -2.85, 0.8], scale: 1.1, drift: 0.25 },
  { at: [2.5, -2.45, 0], scale: 1.05, drift: 0.2 },
  { at: [1.7, 1.7, -3], scale: 0.6, drift: 0.7 },
];

/** Shows one object at a time, springing in when the service changes and leaning toward the cursor. */
function Presenter({ active }: { active: number }) {
  const items = useRef<THREE.Group>(null);
  const { width } = useThree((state) => state.viewport);
  useFrame(({ clock }, delta) => {
    const ease = 1 - Math.exp(-delta * 9);
    items.current?.children.forEach((item, i) => {
      const target = i === active ? 1 : 0;
      const scale = item.scale.x + (target - item.scale.x) * ease;
      item.scale.setScalar(scale < 0.002 ? 0.0001 : scale);
      item.visible = scale > 0.01;
      item.rotation.y = -0.4 + pointer.x * 0.4 + Math.sin(clock.elapsedTime * 0.9) * 0.22 + (1 - scale) * 3;
      item.rotation.x = 0.16 + pointer.y * 0.2;
      item.position.y = Math.sin(clock.elapsedTime * 1.5) * 0.1;
    });
  });
  return (
    <>
      <group ref={items} position={[0, 0.25, 0]} scale={Math.min(1.7, width / 3)}>
        {SERVICE_OBJECTS.map((ServiceObject, i) => (
          <group key={i} scale={0.0001}>
            <ServiceObject />
          </group>
        ))}
      </group>
      <Clouds clouds={PRESENTER_CLOUDS} />
    </>
  );
}

export interface NovaSceneProps {
  isInView: boolean;
  /** Index of the service to present. Leave out for the hero scene. */
  active?: number;
}

export default function NovaScene({ isInView, active }: NovaSceneProps) {
  return (
    <Canvas
      flat
      camera={{ position: [0, 0, 10.5], fov: 34 }}
      dpr={[1, 1.75]}
      frameloop={isInView ? "always" : "never"}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ touchAction: "pan-y" }}
    >
      <hemisphereLight args={["#ffffff", "#c3d6ff", 2.3]} />
      <directionalLight position={[3, 7, 6]} intensity={1.7} />
      {/* Studio reflections drawn locally, so nothing is fetched from a CDN. */}
      <Environment resolution={128} frames={1} environmentIntensity={0.7}>
        <Lightformer form="rect" intensity={2.4} position={[0, 5, 3]} scale={[9, 2.5, 1]} />
        <Lightformer form="rect" intensity={1.4} position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} />
        <Lightformer form="circle" intensity={1.2} position={[5, 0, 5]} scale={2.4} color="#cfe0ff" />
      </Environment>
      {active === undefined ? <HeroScene /> : <Presenter active={active} />}
    </Canvas>
  );
}
