import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact/Contact";
import { ContactHero } from "@/components/sections/Contact/ContactHero";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Tell us about your project in Bangla or English.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <Contact />
    </>
  );
}
