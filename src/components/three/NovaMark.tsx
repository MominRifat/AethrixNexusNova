"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { COLORS, Glossy } from "./materials";
import { pointer } from "./pointer";

const OUTER = 1.62;
const INNER = 0.98;
/** Each frame sits this far from the centre along the diagonal. */
const OFFSET = 0.72;
/** Tilt around the shared diagonal, enough for one frame to pass over and then under the other. */
const TILT = 0.36;

function roundedSquare(target: THREE.Shape | THREE.Path, half: number, radius: number) {
  target.moveTo(-half + radius, -half);
  target.lineTo(half - radius, -half);
  target.absarc(half - radius, -half + radius, radius, -Math.PI / 2, 0, false);
  target.lineTo(half, half - radius);
  target.absarc(half - radius, half - radius, radius, 0, Math.PI / 2, false);
  target.lineTo(-half + radius, half);
  target.absarc(-half + radius, half - radius, radius, Math.PI / 2, Math.PI, false);
  target.lineTo(-half, -half + radius);
  target.absarc(-half + radius, -half + radius, radius, Math.PI, Math.PI * 1.5, false);
}

function useFrameGeometry() {
  return useMemo(() => {
    const shape = new THREE.Shape();
    roundedSquare(shape, OUTER, 0.72);
    const hole = new THREE.Path();
    roundedSquare(hole, INNER, 0.3);
    shape.holes.push(hole);
    const depth = 0.2;
    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth,
      bevelEnabled: true,
      bevelSize: 0.13,
      bevelThickness: 0.13,
      bevelOffset: -0.05,
      bevelSegments: 8,
      curveSegments: 24,
    });
    geometry.translate(0, 0, -depth / 2);
    return geometry;
  }, []);
}

const DIAGONAL = new THREE.Vector3(1, -1, 0).normalize();
const INTRO_SECONDS = 1.7;
const RELINK_SECONDS = 1.6;
const easeOut = (p: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, p)), 4);

/** The logo in 3D: two frames that fly in and link up. A click pulls them apart and links them again. */
export function NovaMark({ scale = 1 }: { scale?: number }) {
  const root = useRef<THREE.Group>(null);
  const first = useRef<THREE.Mesh>(null);
  const second = useRef<THREE.Mesh>(null);
  const introStart = useRef<number | null>(null);
  const relinkStart = useRef<number | null>(null);
  const wantsRelink = useRef(false);
  const lean = useRef({ x: 0, y: 0 });
  const geometry = useFrameGeometry();

  useFrame(({ clock }, delta) => {
    if (!root.current || !first.current || !second.current) return;
    const t = clock.elapsedTime;
    introStart.current ??= t;

    const linked = easeOut((t - introStart.current) / INTRO_SECONDS);
    if (wantsRelink.current) {
      wantsRelink.current = false;
      relinkStart.current = t;
    }
    let apart = (1 - linked) * 6;
    let turn = (1 - linked) * Math.PI;
    if (relinkStart.current !== null) {
      const p = (t - relinkStart.current) / RELINK_SECONDS;
      if (p >= 1) relinkStart.current = null;
      else {
        apart += Math.sin(p * Math.PI) * 1.5;
        turn += easeOut(p) * Math.PI * 2;
      }
    }
    // A slow breath keeps the link feeling loose rather than glued.
    apart += Math.sin(t * 1.3) * 0.05 * linked;

    const reach = OFFSET + apart;
    first.current.position.set(-reach, reach, 0);
    second.current.position.set(reach, -reach, 0);
    first.current.quaternion.setFromAxisAngle(DIAGONAL, TILT + turn);
    second.current.quaternion.setFromAxisAngle(DIAGONAL, -TILT + turn);

    const ease = 1 - Math.exp(-delta * 5);
    lean.current.x += (pointer.y * 0.22 - lean.current.x) * ease;
    lean.current.y += (pointer.x * 0.5 - lean.current.y) * ease;
    root.current.rotation.set(lean.current.x, -0.3 + lean.current.y + Math.sin(t * 0.6) * 0.14, 0);
    root.current.position.y = 0.12 + Math.sin(t * 1.2) * 0.1;
  });

  return (
    <group
      ref={root}
      scale={scale}
      onClick={(e) => {
        e.stopPropagation();
        if (relinkStart.current === null) wantsRelink.current = true;
      }}
      onPointerOver={() => (document.body.style.cursor = "pointer")}
      onPointerOut={() => (document.body.style.cursor = "")}
    >
      <mesh ref={first} geometry={geometry}>
        <Glossy color={COLORS.brand} />
      </mesh>
      <mesh ref={second} geometry={geometry}>
        <Glossy color={COLORS.cyan} />
      </mesh>
    </group>
  );
}
