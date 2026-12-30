/**
 * Concept work. These are our own reference designs, NOT client projects, and
 * every place that shows them must say so (see HONESTY in PROJECT_RULES.md).
 */
export interface Concept {
  id: string;
  title: string;
  summary: string;
  challenge: string;
  approach: string;
  stack: string[];
  image: string;
}

export const CONCEPTS: Concept[] = [
  {
    id: "omnicommerce-3d",
    title: "OmniCommerce 3D",
    summary: "A store where shoppers search by photo and turn products around in 3D.",
    challenge: "3D models are heavy. They have to load quickly and stay smooth on an ordinary phone.",
    approach:
      "Compressed models served from a CDN, with a Gemini-powered image search that matches a shopper's photo to the catalogue.",
    stack: ["Next.js", "Three.js", "Gemini", "pgvector", "PostgreSQL"],
    image: "/work/store.webp",
  },
  {
    id: "aegis-core",
    title: "Aegis Multi-Tenant Core",
    summary: "One platform serving many businesses, with each one's data kept separate.",
    challenge: "Tenants share the same system, but none may ever see another's records, even under heavy load.",
    approach:
      "Separation is enforced inside the database itself, with events queued so that a busy tenant doesn't slow the rest.",
    stack: ["PostgreSQL", "Kafka", "Go", "Kubernetes"],
    image: "/work/tenants.webp",
  },
  {
    id: "agrosense-edge",
    title: "AgroSense Edge",
    summary: "Drones and field sensors that check crops where there is no internet.",
    challenge: "Remote fields have poor connectivity and little power, so the cloud can't do the thinking.",
    approach:
      "Vision and voice models run on a small device in the field and sync results when a connection appears.",
    stack: ["YOLO", "Whisper", "NVIDIA Jetson", "LoRaWAN", "MQTT"],
    image: "/work/farm.webp",
  },
];
