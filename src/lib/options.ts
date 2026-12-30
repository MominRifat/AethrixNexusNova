/** Choices the admin panel offers for drawings, 3D scenes, colours and icons. */
export const SLIDE_THEMES = [
  { value: "navy", label: "Navy" },
  { value: "blue", label: "Blue" },
  { value: "green", label: "Green" },
  { value: "wine", label: "Wine red" },
  { value: "sky", label: "Light blue" },
  { value: "clouds", label: "Clouds" },
];

/** Numbers follow SERVICE_OBJECTS in src/components/three/ServiceObjects.tsx. */
export const SCENES = [
  { value: "0", label: "3D shopping bag" },
  { value: "1", label: "3D dashboard" },
  { value: "2", label: "3D website" },
  { value: "3", label: "3D phone" },
  { value: "4", label: "3D chat" },
  { value: "5", label: "3D servers" },
];

export const SLIDE_ART = [
  { value: "systems", label: "Laptop with floating system screens" },
  { value: "restaurant", label: "Laptop with the restaurant system" },
  { value: "store", label: "Laptop, phone and tablet with example stores" },
  { value: "all", label: "3D logo with every service" },
  ...SCENES,
];

/** Order here is the order on the home page. */
export const BANNER_LAYOUTS = [
  { value: "studio", label: "1. Dark, with the admin panel" },
  { value: "layers", label: "2. Light, with tilted layers" },
  { value: "split", label: "3. Black and green, with your picture" },
  { value: "tile-checkout", label: "4. Tile: checkout" },
  { value: "tile-stock", label: "5. Tile: stock list" },
  { value: "tile-invoice", label: "6. Tile: invoices" },
  { value: "tile-set", label: "7. Tile: products in a set" },
  { value: "wall", label: "8. Mint, with moving screens" },
  { value: "chat", label: "9. Coral, with a chat" },
  { value: "switch", label: "10. Yellow, with two screens to pick" },
  { value: "app", label: "11. Peach, with website and app" },
  { value: "shelf", label: "12. Shelf, wine red" },
];

export const CATEGORY_ICONS = ["dashboard", "store", "globe", "school", "puzzle", "phone", "health", "food", "truck", "code"];
