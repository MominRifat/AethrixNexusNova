import { PROJECT_TYPES } from "@/lib/estimator-config";
import { BANNER_LAYOUTS, CATEGORY_ICONS, SCENES, SLIDE_ART, SLIDE_THEMES } from "@/lib/options";
import { SYSTEMS } from "@/lib/systems";

export interface Field {
  name: string;
  label: string;
  type: "text" | "textarea" | "number" | "select" | "checkbox" | "image" | "url" | "slug";
  hint?: string;
  required?: boolean;
  rows?: number;
  options?: { value: string; label: string }[];
  /** Choices read from the database, see fields.ts. */
  from?: "categories";
  /** Starting value on the "add" form. */
  initial?: string;
}

export interface Resource {
  table: string;
  title: string;
  singular: string;
  /** Column used as the row's name. */
  label: string;
  /** Second column in the list. */
  detail: string;
  order: string;
  /** Public address, with the slug added at the end. */
  path?: string;
  fields: Field[];
}

const slug: Field = { name: "slug", label: "Web address", type: "slug", hint: "Leave empty to make one from the name." };
const image: Field = { name: "image", label: "Picture", type: "image", hint: "JPG, PNG or WebP. Large pictures are made smaller for you." };
const published: Field = { name: "published", label: "Show on the website", type: "checkbox", initial: "1" };
const sort: Field = { name: "sort", label: "Position", type: "number", hint: "Smaller numbers come first.", initial: "0" };
const body: Field = {
  name: "body",
  label: "Text",
  type: "textarea",
  rows: 14,
  hint: "Leave an empty line between paragraphs. Start a line with ## for a heading.",
};

/** Table and column names used in SQL come only from this file, never from a request. */
export const RESOURCES: Record<string, Resource> = {
  products: {
    table: "products",
    title: "Products",
    singular: "product",
    label: "name",
    detail: "category",
    order: "sort, id",
    path: "/products/",
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      slug,
      { name: "category", label: "Category", type: "select", from: "categories" },
      { name: "summary", label: "One-line summary", type: "text", required: true },
      { name: "description", label: "Description", type: "textarea", rows: 8, hint: "Leave an empty line between paragraphs." },
      { name: "features", label: "What is included", type: "textarea", rows: 6, hint: "One item per line." },
      { name: "options", label: "Choices for the buyer", type: "textarea", rows: 4, hint: "One per line, for example: Hosting: No | Yes +5000" },
      { name: "price", label: "Price from (৳)", type: "number", hint: "Leave empty to show “Ask for a price”." },
      { name: "old_price", label: "Price before discount (৳)", type: "number", hint: "Only if it was really sold at this price." },
      { name: "badge", label: "Badge", type: "text", hint: "Short, for example: New" },
      image,
      {
        name: "preview",
        label: "Drawing to use without a picture",
        type: "select",
        options: [
          ...SYSTEMS.map((s) => ({ value: `system:${s.id}`, label: `${s.name} screen` })),
          { value: "store:fashion", label: "Fashion store" },
          { value: "store:grocery", label: "Grocery store" },
          { value: "store:gadget", label: "Gadget store" },
          { value: "store:company", label: "Company website" },
          { value: "icon:wallet", label: "Icon: payment" },
          { value: "icon:chat", label: "Icon: chat" },
          { value: "icon:truck", label: "Icon: delivery" },
          { value: "icon:bell", label: "Icon: reminder" },
          { value: "icon:barcode", label: "Icon: barcode" },
          { value: "icon:server", label: "Icon: server" },
        ],
      },
      { name: "demo_url", label: "Live demo link", type: "url" },
      { name: "featured", label: "Show under “Featured” on the home page", type: "checkbox" },
      published,
      sort,
    ],
  },
  categories: {
    table: "categories",
    title: "Categories",
    singular: "category",
    label: "name",
    detail: "summary",
    order: "sort, id",
    path: "/products?category=",
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "menu", label: "Short name for the menu", type: "text", hint: "Leave empty to use the full name." },
      slug,
      { name: "summary", label: "One-line summary", type: "text" },
      { name: "icon", label: "Icon", type: "select", options: CATEGORY_ICONS.map((i) => ({ value: i, label: i[0].toUpperCase() + i.slice(1) })) },
      published,
      { ...sort, hint: "Smaller numbers come first. The first three get their own place in the menu." },
    ],
  },
  slides: {
    table: "slides",
    title: "Home slider",
    singular: "slide",
    label: "title",
    detail: "summary",
    order: "sort, id",
    fields: [
      { name: "title", label: "Big title", type: "text", required: true },
      { name: "tab", label: "Name under the slider", type: "text", required: true },
      { name: "summary", label: "Text", type: "textarea", rows: 3 },
      { name: "price", label: "Price from (৳)", type: "number", hint: "Leave empty to show no price." },
      { name: "button", label: "Button text", type: "text", required: true },
      { name: "link", label: "Button link", type: "url", required: true, hint: "For example: /products?category=academic" },
      { name: "theme", label: "Background", type: "select", options: SLIDE_THEMES },
      { name: "art", label: "Animation", type: "select", options: SLIDE_ART },
      { ...image, label: "Your own picture on a laptop", hint: "Replaces the animation. A wide screenshot works best. Large pictures are made smaller for you." },
      published,
      sort,
    ],
  },
  services: {
    table: "services",
    title: "Services",
    singular: "service",
    label: "title",
    detail: "summary",
    order: "sort, id",
    path: "/services#service-",
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      slug,
      { name: "summary", label: "One-line summary", type: "text", required: true },
      { name: "includes", label: "What is included", type: "textarea", rows: 5, hint: "One item per line." },
      { name: "scene", label: "3D object", type: "select", options: SCENES },
      {
        name: "estimate",
        label: "Price range from the estimator",
        type: "select",
        options: [{ value: "", label: "None, ask us" }, ...PROJECT_TYPES.map((t) => ({ value: t.id, label: `${t.title}, ${t.baseRange}` }))],
      },
      published,
      sort,
    ],
  },
  faqs: {
    table: "faqs",
    title: "Questions",
    singular: "question",
    label: "question",
    detail: "answer",
    order: "sort, id",
    fields: [
      { name: "question", label: "Question", type: "text", required: true },
      { name: "answer", label: "Answer", type: "textarea", rows: 5, required: true },
      published,
      sort,
    ],
  },
  team: {
    table: "team",
    title: "Team",
    singular: "person",
    label: "name",
    detail: "role",
    order: "sort, id",
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "role", label: "Role", type: "text", required: true },
      { name: "bio", label: "About them", type: "textarea", rows: 4 },
      { name: "portfolio", label: "Portfolio link", type: "url", hint: "Starts with https://. Leave it empty to hide the button." },
      { name: "github", label: "GitHub link", type: "url", hint: "For example: https://github.com/your-name. Leave it empty to hide the button." },
      image,
      published,
      sort,
    ],
  },
  "case-studies": {
    table: "projects",
    title: "Case studies",
    singular: "case study",
    label: "title",
    detail: "summary",
    order: "sort, id",
    path: "/case-studies/",
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      slug,
      { name: "summary", label: "One-line summary", type: "text", required: true },
      body,
      image,
      { name: "url", label: "Link to the live site", type: "url" },
      published,
      sort,
    ],
  },
  reviews: {
    table: "reviews",
    title: "Reviews",
    singular: "review",
    label: "name",
    detail: "quote",
    order: "sort, id",
    fields: [
      { name: "name", label: "Client name", type: "text", required: true },
      { name: "role", label: "Role and company", type: "text" },
      { name: "quote", label: "What they said", type: "textarea", rows: 5, required: true, hint: "Use their real words, with their permission." },
      image,
      published,
      sort,
    ],
  },
  banners: {
    table: "banners",
    title: "Home banners",
    singular: "banner",
    label: "title",
    detail: "layout",
    order: "sort, id",
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "summary", label: "Text", type: "text" },
      { name: "layout", label: "Design", type: "select", options: BANNER_LAYOUTS, hint: "The number is its place on the home page." },
      { name: "button", label: "Button text", type: "text", hint: "Tiles have no button." },
      { name: "link", label: "Link", type: "text", required: true, hint: "Link to a product, like /products/fashion-store, and its price is shown too." },
      { ...image, hint: "Used by design 3 only. JPG, PNG or WebP. Large pictures are made smaller for you." },
      published,
      sort,
    ],
  },
  logos: {
    table: "logos",
    title: "Moving logos",
    singular: "logo",
    label: "name",
    detail: "image",
    order: "sort, id",
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { ...image, label: "Logo", hint: "PNG or WebP with a clear background. Large pictures are made smaller for you. It appears on the site once it has a picture." },
      published,
      sort,
    ],
  },
};

export const SETTING_FIELDS = [
  { name: "announcement", label: "Top bar message", hint: "Leave empty to hide the bar." },
  { name: "announcementLabel", label: "Top bar link text" },
  { name: "announcementLink", label: "Top bar link", hint: "For example: /products/restaurant-management-system" },
  { name: "intro", label: "Line under the home page slider" },
  { name: "email", label: "Contact email" },
  { name: "whatsapp", label: "WhatsApp number", hint: "Digits only with country code, like 8801XXXXXXXXX. The chat button then opens WhatsApp." },
  { name: "location", label: "Address" },
  { name: "facebook", label: "Facebook page link" },
  { name: "linkedin", label: "LinkedIn page link" },
] as const;
