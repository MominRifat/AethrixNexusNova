import { Code, GraduationCap, Globe, HeartPulse, LayoutDashboard, Puzzle, Smartphone, Store, Truck, Utensils, type LucideIcon } from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  dashboard: LayoutDashboard,
  store: Store,
  globe: Globe,
  school: GraduationCap,
  puzzle: Puzzle,
  phone: Smartphone,
  health: HeartPulse,
  food: Utensils,
  truck: Truck,
  code: Code,
};

export function CategoryIcon({ name, size = 22 }: { name: string; size?: number }) {
  const Icon = ICONS[name] ?? LayoutDashboard;
  return <Icon size={size} aria-hidden="true" />;
}
