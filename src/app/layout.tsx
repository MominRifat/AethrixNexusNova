import type { Metadata, Viewport } from "next";
import { Google_Sans_Flex, Hind_Siliguri } from "next/font/google";
import { SITE_CONFIG } from "@/lib/site-config";
import "./globals.css";

const googleSans = Google_Sans_Flex({ variable: "--font-google-sans", subsets: ["latin"], display: "swap" });
// Bangla text and the taka sign fall through to Hind Siliguri.
const hind = Hind_Siliguri({
  variable: "--font-hind",
  subsets: ["bengali"],
  weight: ["400", "600"],
  display: "swap",
  preload: false,
});

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://aethrixnexusnova.vercel.app"),
  title: {
    default: "Aethrix Nexus Nova | E-commerce, Management Systems & Software in Dhaka",
    template: "%s | Aethrix Nexus Nova",
  },
  description: "IT services for businesses in Bangladesh: e-commerce with bKash and Nagad, school, clinic, POS and HR management systems, websites, apps, AI and hosting.",
  keywords: [
    "web design Dhaka",
    "website development Bangladesh",
    "ecommerce website Bangladesh",
    "bKash payment website",
    "custom software Dhaka",
    "school management system",
    "POS and inventory software",
    "IT company Bangladesh",
    "web app development",
    "AI chatbot Bangla",
    "3D website",
  ],
  authors: [{ name: "Aethrix Nexus Nova Engineering" }],
  creator: "Aethrix Nexus Nova",
  publisher: "Aethrix Nexus Nova",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://aethrixnexusnova.vercel.app",
    siteName: "Aethrix Nexus Nova",
    title: "Aethrix Nexus Nova | E-commerce, Management Systems & Software in Dhaka",
    description: "IT services for businesses in Bangladesh: e-commerce with bKash and Nagad, school, clinic, POS and HR management systems, websites, apps, AI and hosting.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Aethrix Nexus Nova. Software that runs your whole business.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aethrix Nexus Nova | E-commerce, Management Systems & Software in Dhaka",
    description: "IT services for businesses in Bangladesh: e-commerce with bKash and Nagad, school, clinic, POS and HR management systems, websites, apps, AI and hosting.",
    images: ["/opengraph-image"],
    creator: "@AethrixNova",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "5BpQIi6ny1LrY051hPFSuJDeb7onsiU46NZjqGoYSyA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.brandName,
    url: "https://aethrixnexusnova.vercel.app",
    logo: "https://aethrixnexusnova.vercel.app/logo-mark.png",
    description: SITE_CONFIG.tagline,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: SITE_CONFIG.contactEmail,
    },
  };

  return (
    <html
      lang="en"
      className={`${googleSans.variable} ${hind.variable}`}
    >
      <head>
        <meta name="google-site-verification" content="5BpQIi6ny1LrY051hPFSuJDeb7onsiU46NZjqGoYSyA" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      {/* Browser extensions such as ColorZilla add attributes to body before React loads. */}
      <body suppressHydrationWarning>
        {/* Skip to Main Content Link for Keyboard Accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        {children}
      </body>
    </html>
  );
}
