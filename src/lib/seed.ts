import type { Client } from "@libsql/client";
import { CONCEPTS } from "./concepts";
import { PROJECT_TYPES } from "./estimator-config";
import { SERVICES } from "./services";
import { SYSTEMS } from "./systems";
import { LEADERSHIP_TEAM } from "./team-leadership";

/** First-run content. After that, everything here is edited in the admin panel. */
// Extra prices follow the multipliers in estimator-config.ts (1.4 and 1.8).
const size = (price: number) => `First version: Standard | Growth +${price * 0.4} | Full scale +${price * 0.8}`;
const LANGUAGE = "Language: Bangla and English | Bangla | English";
const HOSTING = "Hosting and support: Include it | I have my own";

const CATEGORIES = [
  ["systems", "Management systems", "Systems", "Shop, restaurant, clinic, office and more.", "dashboard"],
  ["stores", "Online stores", "Stores", "Sell online with bKash, Nagad and cards.", "store"],
  ["academic", "Academic", "Academic", "Software and websites for schools, colleges and coaching centres.", "school"],
  ["websites", "Websites", "Websites", "Company sites that bring enquiries.", "globe"],
  ["add-ons", "Add-ons", "Add-ons", "Payments, AI chat, SMS and tracking.", "puzzle"],
];

const SLIDES = [
  ["Online stores", "Online stores that sell", "bKash, Nagad and card checkout, with stock and orders in one place. On screen: example stores.", 35000, "Browse stores", "/products?category=stores", "navy", "store"],
  ["Management systems", "Management systems", "Ready bases for shops, clinics, schools, offices and restaurants, shaped around the way you work.", 55000, "Browse systems", "/products?category=systems", "blue", "systems"],
  ["Web and mobile apps", "Web and mobile apps", "Your own product, from the first sketch to the version people open every day.", null, "See our services", "/services", "sky", "3"],
  ["AI assistants", "AI that answers in Bangla", "An assistant for your website or page that replies to customers, day and night.", null, "Talk to us", "/contact", "green", "4"],
  ["All services", "One IT team for all of it", "Design, software, hosting and support, from three founders in Dhaka.", null, "See all services", "/services", "clouds", "all"],
];

/** A few examples to start from. Add your own in the admin panel. */
const SAMPLES: { id: string; category: string; features: string[] }[] = [
  { id: "restaurant", category: "systems", features: ["Table and takeaway orders", "Kitchen screen", "Menu and price control", "Billing and discounts", "Daily sales report"] },
  { id: "pos", category: "systems", features: ["Fast counter sales", "Barcode and stock tracking", "Several branches", "Supplier and purchase records", "Profit and sales reports"] },
  { id: "school", category: "academic", features: ["Student records and admission", "Daily attendance", "Fee collection and due list", "Exam results and mark sheets", "Notices to parents"] },
];

const STORES = [["fashion-store", "Fashion and clothing store", "fashion", "Sizes, colours and collections, with a checkout your customers already know."]];

const ADDONS = [["bkash-nagad-checkout", "bKash and Nagad checkout", "wallet", "Take mobile payments on a website or app you already have."]];

/** Those without a picture stay hidden until one is uploaded in the admin panel. */
const LOGOS = [
  ["Next.js", "/logos/nextjs.svg"],
  ["React", "/logos/react.svg"],
  ["Python", "/logos/python.svg"],
  ["Django", "/logos/django.svg"],
  ["PostgreSQL", "/logos/postgresql.svg"],
  ["Three.js", "/logos/threejs.svg"],
  ["Gemini AI", "/logos/gemini.svg"],
  ["Docker", "/logos/docker.svg"],
  ["bKash", ""],
  ["Nagad", ""],
  ["SSLCommerz", ""],
];

/** The first word is the layout, see BANNER_LAYOUTS in options.ts. */
const BANNERS = [
  ["studio", "Your own admin panel", "Change products, prices, pictures and pages yourself. No code needed.", "See our services", "/services"],
  ["layers", "Restaurant system", "Tables, kitchen screen and billing in one place.", "View details", "/products/restaurant-management-system"],
  ["split", "Fashion store", "An online store for clothing, with sizes, colours and mobile payment.", "View details", "/products/fashion-store"],
  ["wall", "One team, many kinds of business", "Systems, stores and websites, each shaped around how you work.", "See all products", "/products"],
  ["chat", "AI that answers in Bangla", "Replies to customers day and night. Your team can take over any chat.", "Talk to us", "/contact"],
  ["switch", "Counter sales", "One base for shops, one for restaurants. Pick a screen to see it.", "View details", "/products/pos-management-system"],
  ["app", "Website and app together", "Change a product once in the admin panel. The website and the app both show it.", "Talk to us", "/contact"],
  ["shelf", "School and coaching", "Attendance, fees and results, with updates sent to parents.", "View details", "/products/school-management-system"],
  ["tile-checkout", "bKash and Nagad checkout", "Order and payment on one page", "", "/products/bkash-nagad-checkout"],
  ["tile-stock", "Stock tracking", "Part of the POS and inventory system", "", "/products/pos-management-system"],
  ["tile-invoice", "Invoices", "Part of the POS and inventory system", "", "/products/pos-management-system"],
  ["tile-set", "Offers and sets", "Part of the fashion store", "", "/products/fashion-store"],
];

const LATER_SLIDES = [
  ["Restaurants", "Restaurant system", "Orders go from the table to the kitchen screen, then to the bill.", 55000, "View details", "/products/restaurant-management-system", "wine", "restaurant", "", 1],
  ["Stores we built", "Jersey Museum BD", "A football jersey shop we built, selling across Bangladesh.", null, "Read the story", "/case-studies/jersey-museum-bd", "green", "store", "/work/jersey-museum-bd.webp", 3],
];

export async function seedBanners(client: Client) {
  await client.batch(
    [
      ...BANNERS.map((b, i) => ({ sql: "INSERT INTO banners (layout, title, summary, button, link, sort) VALUES (?, ?, ?, ?, ?, ?)", args: [...b, i] })),
      ...LATER_SLIDES.map((s) => ({
        sql: "INSERT INTO slides (tab, title, summary, price, button, link, theme, art, image, sort) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
        args: s,
      })),
    ],
    "write"
  );
}

export async function seedLogos(client: Client) {
  await client.batch(
    LOGOS.map(([name, image], i) => ({ sql: "INSERT INTO logos (name, image, sort) VALUES (?, ?, ?)", args: [name, image, i] })),
    "write"
  );
}

export async function seed(client: Client) {
  const product = (p: Record<string, string | number | null>, sort: number) => ({
    sql: `INSERT INTO products (slug, name, category, summary, description, features, options, price, preview, featured, sort)
          VALUES (:slug, :name, :category, :summary, :description, :features, :options, :price, :preview, :featured, :sort)`,
    args: { ...p, sort },
  });

  await client.batch(
    [
      ...CATEGORIES.map((c, i) => ({
        sql: "INSERT INTO categories (slug, name, menu, summary, icon, sort) VALUES (?, ?, ?, ?, ?, ?)",
        args: [...c, i],
      })),
      ...SLIDES.map((s, i) => ({
        sql: "INSERT INTO slides (tab, title, summary, price, button, link, theme, art, sort) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
        args: [...s, i],
      })),
      ...SERVICES.map((s, i) => ({
        sql: "INSERT INTO services (slug, title, summary, includes, estimate, scene, sort) VALUES (?, ?, ?, ?, ?, ?, ?)",
        args: [s.id, s.title, s.text, s.includes.join("\n"), s.estimateType ?? "", String(i), i],
      })),
      ...FAQS.map((f, i) => ({ sql: "INSERT INTO faqs (question, answer, sort) VALUES (?, ?, ?)", args: [...f, i] })),
      ...LEADERSHIP_TEAM.map((p, i) => ({
        sql: "INSERT INTO team (name, role, bio, portfolio, github, sort) VALUES (?, ?, ?, ?, ?, ?)",
        args: [p.name, p.role, p.bio, p.portfolio, p.github, i],
      })),
      ...SAMPLES.flatMap((sample, i) => {
        const s = SYSTEMS.find((x) => x.id === sample.id);
        return s ? [{ ...s, ...sample, i }] : [];
      }).map((s) =>
        product(
          {
            slug: `${s.id}-management-system`,
            name: `${s.name} management system`,
            category: s.category,
            summary: s.summary,
            description: `${s.summary}\n\nWe start from this base and shape it around how your team already works: your forms, your reports, your approval steps. Every person gets a login that shows only what they need.\n\nYou see a working version before launch, and we train your staff on it.`,
            features: s.features.join("\n"),
            options: [size(55000), LANGUAGE, HOSTING].join("\n"),
            price: 55000,
            preview: `system:${s.id}`,
            featured: 1,
          },
          s.i
        )
      ),
      ...STORES.map(([slug, name, kind, summary], i) =>
        product(
          {
            slug,
            name,
            category: "stores",
            summary,
            description: `${summary}\n\nYour store comes with its own admin panel, where you add products, change prices and follow every order. Customers can pay with bKash, Nagad or card, or choose cash on delivery.\n\nWe design it around your brand, so it does not look like anyone else's shop.`,
            features: "Product, stock and order management\nbKash, Nagad and card payment\nCash on delivery\nCoupons and offers\nWorks on every phone\nSet up for Google search",
            options: [size(35000), LANGUAGE, HOSTING].join("\n"),
            price: 35000,
            preview: `store:${kind}`,
            featured: 1,
          },
          20 + i
        )
      ),
      product(
        {
          slug: "company-website",
          name: "Company website",
          category: "websites",
          summary: "A fast, modern site that explains what you do and brings enquiries in.",
          description: "A website for your company with the pages you need: services, about, blog and contact.\n\nYou can change the text and pictures yourself, and enquiries arrive in your email.",
          features: "Design made for your brand\nEnquiry form\nBlog you can update\nWorks on every phone\nSet up for Google search",
          options: [LANGUAGE, HOSTING].join("\n"),
          price: 20000,
          preview: "store:company",
          featured: 1,
        },
        30
      ),
      ...ADDONS.map(([slug, name, icon, summary], i) =>
        product(
          {
            slug,
            name,
            category: "add-ons",
            summary,
            description: `${summary}\n\nWe can add this to a product you buy from us, or to software you already use. The price depends on what it has to connect to, so we quote it after a short look.`,
            features: "",
            options: "",
            price: null,
            preview: `icon:${icon}`,
            featured: 1,
          },
          40 + i
        )
      ),
      {
        sql: `INSERT INTO projects (slug, title, summary, body, image, url, sort) VALUES (?, ?, ?, ?, ?, ?, 0)`,
        args: [
          "jersey-museum-bd",
          "Jersey Museum BD",
          "A football jersey shop that sells across Bangladesh.",
          "We built the online store: a searchable catalogue, cart and mobile payments, with orders that sync on their own.\n\n## Built with\n\nNext.js, PostgreSQL and Redis.",
          "/work/jersey-museum-bd.webp",
          "https://www.jerseymuseumbd.com/",
        ],
      },
      ...CONCEPTS.map((c, i) => ({
        sql: `INSERT INTO projects (slug, title, summary, body, image, sort) VALUES (?, ?, ?, ?, ?, ?)`,
        args: [
          c.id,
          `${c.title} (concept)`,
          c.summary,
          `This is a design of our own, made to work out a hard problem. It is not a client project.\n\n## The problem\n\n${c.challenge}\n\n## Our approach\n\n${c.approach}\n\n## Built with\n\n${c.stack.join(", ")}`,
          c.image,
          i + 1,
        ],
      })),
    ],
    "write"
  );
}

/** Gives the concepts their picture in a database made before the pictures existed. One already chosen in the admin panel stays. */
export async function seedConceptImages(client: Client) {
  await client.batch(
    CONCEPTS.map((c) => ({ sql: "UPDATE projects SET image = ? WHERE slug = ? AND image = ''", args: [c.image, c.id] })),
    "write"
  );
}

const range = (id: string) => PROJECT_TYPES.find((t) => t.id === id)?.baseRange;

const FAQS = [
  [
    "How much does it cost?",
    `A business website is usually ${range("business-website")}, an online store ${range("ecommerce-store")}, and a management system or web app ${range("custom-webapp")}. You get a written price after we understand the scope.`,
  ],
  ["How long does it take?", "A small site can be ready in 2 to 3 weeks. Most projects take 4 to 6 weeks, and larger systems 2 to 3 months."],
  ["Which payment methods can my store accept?", "bKash, Nagad and cards. We can also connect SSLCommerz."],
  ["Who owns the website and the code?", "You do. The design, source code and accounts are handed over when the project is finished."],
  ["Is my idea safe with you?", "Yes. If you want one, we can sign a mutual NDA before you share any details."],
];
