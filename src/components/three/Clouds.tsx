"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

type Puff = [x: number, y: number, z: number, radius: number];

const PUFFS: Puff[] = [
  [0, 0.12, 0, 0.82],
  [0.85, -0.06, 0.08, 0.6],
  [-0.88, -0.08, 0.05, 0.64],
  [1.5, -0.24, 0, 0.4],
  [-1.52, -0.26, 0, 0.42],
  [0.42, 0.42, -0.2, 0.55],
  [-0.4, -0.2, 0.42, 0.52],
];

export interface CloudSpec {
  at: [number, number, number];
  scale: number;
  /** How far it drifts sideways. */
  drift?: number;
}

/** Soft clay clouds. Every puff is one instanced sphere, so the whole sky is a single draw call. */
export function Clouds({ clouds }: { clouds: CloudSpec[] }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const helper = useMemo(() => new THREE.Object3D(), []);

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    const t = clock.elapsedTime;
    let i = 0;
    clouds.forEach((cloud, c) => {
      const x = cloud.at[0] + Math.sin(t * 0.22 + c * 1.7) * (cloud.drift ?? 0.35);
      const y = cloud.at[1] + Math.sin(t * 0.5 + c) * 0.06;
      PUFFS.forEach(([px, py, pz, r], p) => {
        const breathe = 1 + Math.sin(t * 0.8 + p + c) * 0.02;
        helper.position.set(x + px * cloud.scale, y + py * cloud.scale, cloud.at[2] + pz * cloud.scale);
        helper.scale.setScalar(r * cloud.scale * breathe);
        helper.updateMatrix();
        mesh.current?.setMatrixAt(i++, helper.matrix);
      });
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh key={clouds.length} ref={mesh} args={[undefined, undefined, clouds.length * PUFFS.length]} frustumCulled={false}>
      <sphereGeometry args={[1, 32, 24]} />
      <meshStandardMaterial color="#ffffff" roughness={1} emissive="#cfe0ff" emissiveIntensity={0.35} />
    </instancedMesh>
  );
}
