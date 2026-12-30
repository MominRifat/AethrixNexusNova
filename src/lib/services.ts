/** First-run content for the services table. Edit services in the admin panel after that. */
interface Service {
  id: string;
  title: string;
  text: string;
  includes: string[];
  /** Matching project type in estimator-config.ts. Without one, the link goes to the contact form. */
  estimateType?: string;
}

/** Order matters here: the scene numbers match SERVICE_OBJECTS and public/showcase/service-0 to 5. */
export const SERVICES: Service[] = [
  {
    id: "ecommerce",
    title: "E-commerce",
    text: "An online store your customers trust, with checkout they already use.",
    includes: ["bKash, Nagad and card payment", "Stock and order management", "Courier and delivery tracking", "Offers, coupons and reports"],
    estimateType: "ecommerce-store",
  },
  {
    id: "management",
    title: "Management systems",
    text: "Replace registers and spreadsheets with one system your whole team can use.",
    includes: ["School, clinic, POS, HR and more", "Separate logins for each role", "Automatic invoices and reminders", "Daily and monthly reports"],
    estimateType: "custom-webapp",
  },
  {
    id: "websites",
    title: "Business websites",
    text: "A fast, modern site that explains what you do and brings enquiries in.",
    includes: ["Design made for your brand", "Works on every phone", "Set up for Google search", "Enquiry forms and blog"],
    estimateType: "business-website",
  },
  {
    id: "apps",
    title: "Web and mobile apps",
    text: "Your own product, from the first sketch to the version your users open every day.",
    includes: ["App and admin panel", "Login, payments and notifications", "Links to other software you use", "Built to grow with you"],
    estimateType: "custom-webapp",
  },
  {
    id: "ai",
    title: "AI and automation",
    text: "Let software answer common questions and finish the repetitive work.",
    includes: ["Chat assistants in Bangla and English", "Order and support replies", "Document and data processing", "Image and voice recognition"],
    estimateType: "ai-3d-platform",
  },
  {
    id: "hosting",
    title: "Hosting and support",
    text: "We put it live, keep it running, and fix things when they break.",
    includes: ["Domain, server and SSL", "Backups and monitoring", "Security updates", "Changes after launch"],
  },
];
