"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { COLORS, Glossy } from "./materials";

type Vec3 = [number, number, number];

function Block({ size, at, color, radius = 0.06 }: { size: Vec3; at: Vec3; color: string; radius?: number }) {
  return (
    <RoundedBox args={size} radius={Math.min(radius, Math.min(...size) / 2.01)} smoothness={4} position={at}>
      <Glossy color={color} />
    </RoundedBox>
  );
}

function ShoppingBag() {
  return (
    <group>
      <Block size={[1.7, 1.6, 0.75]} at={[0, -0.2, 0]} color={COLORS.mint} radius={0.2} />
      <mesh position={[0, 0.6, 0]}>
        <torusGeometry args={[0.42, 0.075, 14, 36, Math.PI]} />
        <Glossy color={COLORS.ink} />
      </mesh>
      <mesh position={[0, -0.12, 0.4]} rotation={[0, 0, Math.PI]}>
        <torusGeometry args={[0.32, 0.07, 14, 32, Math.PI]} />
        <Glossy color={COLORS.ink} />
      </mesh>
    </group>
  );
}

const BARS = [0.45, 0.8, 0.6, 1.05];

function Dashboard() {
  const bars = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    bars.current?.children.forEach((bar, i) => {
      const h = BARS[i] * (0.86 + Math.sin(clock.elapsedTime * 1.6 + i * 1.1) * 0.14);
      bar.scale.y = h;
      bar.position.y = -0.62 + h / 2;
    });
  });
  return (
    <group>
      <Block size={[2.3, 1.7, 0.2]} at={[0, 0, 0]} color={COLORS.white} radius={0.1} />
      <Block size={[0.4, 1.4, 0.1]} at={[-0.87, 0, 0.12]} color={COLORS.ink} />
      <Block size={[1.45, 0.14, 0.08]} at={[0.2, 0.62, 0.12]} color={COLORS.sky} />
      <group ref={bars}>
        {BARS.map((h, i) => (
          <mesh key={i} position={[-0.3 + i * 0.36, -0.62 + h / 2, 0.2]} scale={[1, h, 1]}>
            <boxGeometry args={[0.24, 1, 0.2]} />
            <Glossy color={i === 3 ? COLORS.mint : COLORS.brand} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function BrowserWindow() {
  return (
    <group>
      <Block size={[2.3, 1.7, 0.18]} at={[0, 0, 0]} color={COLORS.white} radius={0.09} />
      <Block size={[2.3, 0.32, 0.22]} at={[0, 0.69, 0]} color={COLORS.ink} radius={0.1} />
      {[COLORS.mint, COLORS.sky, COLORS.white].map((c, i) => (
        <mesh key={c} position={[-0.95 + i * 0.2, 0.69, 0.12]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <Glossy color={c} />
        </mesh>
      ))}
      <Block size={[2, 0.62, 0.1]} at={[0, 0.14, 0.12]} color={COLORS.sky} />
      {[-0.7, 0, 0.7].map((x) => (
        <Block key={x} size={[0.6, 0.42, 0.1]} at={[x, -0.5, 0.12]} color={x === 0 ? COLORS.mint : COLORS.brand} />
      ))}
    </group>
  );
}

function Phone() {
  return (
    <group>
      <Block size={[1.15, 2.1, 0.2]} at={[0, 0, 0]} color={COLORS.ink} radius={0.1} />
      <Block size={[1, 1.9, 0.06]} at={[0, 0, 0.1]} color={COLORS.white} radius={0.03} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Block
          key={i}
          size={[0.34, 0.34, 0.12]}
          at={[i % 2 ? 0.23 : -0.23, 0.6 - Math.floor(i / 2) * 0.48, 0.15]}
          color={[COLORS.brand, COLORS.mint, COLORS.sky, COLORS.brand, COLORS.mint, COLORS.sky][i]}
        />
      ))}
      <mesh position={[0, -0.8, 0.14]} rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[0.03, 0.3, 6, 12]} />
        <Glossy color={COLORS.ink} />
      </mesh>
    </group>
  );
}

function ChatBubbles() {
  const dots = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    dots.current?.children.forEach((dot, i) => {
      dot.position.y = Math.max(0, Math.sin(clock.elapsedTime * 5 - i * 0.8)) * 0.12;
    });
  });
  return (
    <group>
      <Block size={[1.7, 0.85, 0.32]} at={[-0.25, 0.48, 0]} color={COLORS.white} radius={0.16} />
      <Block size={[1.5, 0.8, 0.32]} at={[0.35, -0.5, 0.15]} color={COLORS.mint} radius={0.16} />
      <group ref={dots} position={[-0.25, 0.48, 0.2]}>
        {[-0.36, 0, 0.36].map((x) => (
          <mesh key={x} position={[x, 0, 0]}>
            <sphereGeometry args={[0.1, 20, 20]} />
            <Glossy color={COLORS.brand} />
          </mesh>
        ))}
      </group>
      <Block size={[1, 0.12, 0.08]} at={[0.35, -0.38, 0.34]} color={COLORS.ink} />
      <Block size={[0.65, 0.12, 0.08]} at={[0.18, -0.62, 0.34]} color={COLORS.ink} />
    </group>
  );
}

function Servers() {
  return (
    <group>
      {[0.68, 0, -0.68].map((y, row) => (
        <group key={y} position={[0, y, 0]}>
          <Block size={[2, 0.56, 1.1]} at={[0, 0, 0]} color={row === 1 ? COLORS.sky : COLORS.white} radius={0.14} />
          <mesh position={[0.72, 0, 0.56]}>
            <sphereGeometry args={[0.085, 18, 18]} />
            <Glossy color={COLORS.mint} />
          </mesh>
          <Block size={[0.9, 0.1, 0.06]} at={[-0.4, 0, 0.55]} color={COLORS.ink} />
        </group>
      ))}
    </group>
  );
}

/** Same order as SERVICES in src/lib/services.ts. */
export const SERVICE_OBJECTS = [ShoppingBag, Dashboard, BrowserWindow, Phone, ChatBubbles, Servers];
