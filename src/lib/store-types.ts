export interface Product {
  id: number;
  slug: string;
  name: string;
  category: string;
  summary: string;
  description: string;
  features: string[];
  options: { name: string; choices: { label: string; add: number }[] }[];
  price: number | null;
  oldPrice: number | null;
  badge: string;
  /** What to draw when there is no picture: "system:school", "store:fashion" or "icon:wallet". */
  preview: string;
  image: string;
  demoUrl: string;
  featured: boolean;
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  body: string;
  image: string;
  url: string;
}

export interface Logo {
  id: number;
  name: string;
  image: string;
}

/** A large coloured block on the home page. The layout decides where it stands and what is drawn. */
export interface Banner {
  id: number;
  layout: string;
  title: string;
  summary: string;
  button: string;
  link: string;
  image: string;
}

export interface Review {
  id: number;
  name: string;
  role: string;
  quote: string;
  image: string;
}

export interface Category {
  slug: string;
  name: string;
  /** Short name for the top menu. */
  menu: string;
  summary: string;
  icon: string;
}

export interface Slide {
  id: number;
  tab: string;
  title: string;
  summary: string;
  price: number | null;
  button: string;
  link: string;
  theme: string;
  art: string;
  image: string;
}

export interface Service {
  slug: string;
  title: string;
  summary: string;
  includes: string[];
  /** Matching project type in estimator-config.ts. Without one, the link goes to the contact form. */
  estimate: string;
  /** Which 3D object to show, see SCENES in options.ts. */
  scene: number;
}

export interface Faq {
  id: number;
  question: string;
  answer: string;
}

export interface Person {
  id: number;
  name: string;
  role: string;
  bio: string;
  image: string;
  portfolio: string;
  github: string;
}

export const ORDER_STATUSES = ["new", "confirmed", "in progress", "delivered", "cancelled"] as const;
export const LEAD_STATUSES = ["new", "replied", "closed"] as const;

export const taka = (amount: number) => `৳${amount.toLocaleString("en-US")}`;

export const formatDate = (iso: string) =>
  new Date(`${iso.slice(0, 10)}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
