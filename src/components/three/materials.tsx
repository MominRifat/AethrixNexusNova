export const COLORS = {
  brand: "#1f45ff",
  cyan: "#35b4ff",
  white: "#ffffff",
  mint: "#7df0c4",
  ink: "#0b1437",
  sky: "#a9bbff",
};

export function Glossy({ color }: { color: string }) {
  return <meshPhysicalMaterial color={color} roughness={0.3} clearcoat={1} clearcoatRoughness={0.15} />;
}
