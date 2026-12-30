/**
 * Estimator Configuration File
 *
 * All budget bands, project types, scale tiers, and milestone ranges can be edited here.
 * Values are clearly marked as INDICATIVE benchmarks per HONESTY rule in PROJECT_RULES.md.
 */

export interface ProjectTypeOption {
  id: string;
  title: string;
  tagline: string;
  iconName: "Globe" | "ShoppingBag" | "LayoutDashboard" | "Sparkles";
  baseRange: string;
}

export interface ScaleTierOption {
  id: string;
  title: string;
  badge: string;
  description: string;
  multiplier: number;
}

export interface TimelineOption {
  id: string;
  title: string;
  tagline: string;
}

export interface BudgetBandOption {
  id: string;
  label: string;
  range: string;
  description: string;
}

export const PROJECT_TYPES: ProjectTypeOption[] = [
  {
    id: "business-website",
    title: "Business website",
    tagline:
      "A fast site for your business, with a blog and enquiry form, ready for Google search.",
    iconName: "Globe",
    baseRange: "৳20,000 – ৳35,000",
  },
  {
    id: "ecommerce-store",
    title: "Online store",
    tagline:
      "Products, stock, orders, and checkout with bKash, Nagad and cards.",
    iconName: "ShoppingBag",
    baseRange: "৳35,000 – ৳55,000",
  },
  {
    id: "custom-webapp",
    title: "Management system or web app",
    tagline:
      "School, clinic, POS, HR or your own process, with staff logins and reports.",
    iconName: "LayoutDashboard",
    baseRange: "৳55,000 – ৳80,000",
  },
  {
    id: "ai-3d-platform",
    title: "AI or 3D product",
    tagline:
      "AI assistants, automation, or interactive 3D in the browser.",
    iconName: "Sparkles",
    baseRange: "৳80,000 – ৳100,000+",
  },
];

export const SCALE_TIERS: ScaleTierOption[] = [
  {
    id: "mvp",
    title: "Standard",
    badge: "Stage 01",
    description: "The essentials, done well, on every screen size.",
    multiplier: 1.0,
  },
  {
    id: "growth",
    title: "Growth",
    badge: "Stage 02",
    description: "Adds a custom admin panel, automatic notifications and SEO work.",
    multiplier: 1.4,
  },
  {
    id: "enterprise",
    title: "Full scale",
    badge: "Stage 03",
    description: "Built for heavy traffic, with extra security, live analytics and dedicated support.",
    multiplier: 1.8,
  },
];

export const TIMELINE_OPTIONS: TimelineOption[] = [
  { id: "2-3-weeks", title: "2–3 weeks", tagline: "Fast Sprint Track" },
  { id: "4-6-weeks", title: "4–6 weeks", tagline: "Standard Production Horizon" },
  { id: "2-3-months", title: "2–3 months", tagline: "Comprehensive Full-Stack" },
  { id: "flexible", title: "Flexible", tagline: "Phased Milestone Delivery" },
];

export const BUDGET_BANDS: BudgetBandOption[] = [
  {
    id: "band-1",
    label: "Corporate Web Horizon",
    range: "৳20,000 – ৳35,000",
    description: "Modern business web presence, fast mobile responsiveness & lead capture forms.",
  },
  {
    id: "band-2",
    label: "E-Commerce & Growth Horizon",
    range: "৳35,000 – ৳55,000",
    description: "Full online store, product catalog, payment gateway (bKash/Nagad) & order sync.",
  },
  {
    id: "band-3",
    label: "Web App & SaaS Horizon",
    range: "৳55,000 – ৳80,000",
    description: "Custom management portal, role-based admin dashboard & automated business logic.",
  },
  {
    id: "band-4",
    label: "AI & 3D Enterprise Horizon",
    range: "৳80,000 – ৳100,000+",
    description: "Intelligent AI assistant agent, 3D WebGL interactive models & enterprise scale.",
  },
];

export const TYPICAL_DELIVERABLES = [
  "Design for desktop, tablet and phone",
  "Full source code, owned by you",
  "Speed optimisation and CDN caching",
  "Payment setup if you need it (bKash, Nagad, SSLCommerz)",
  "Launch, domain and SSL setup",
];
