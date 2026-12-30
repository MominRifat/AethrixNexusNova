import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact/Contact";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Tell us about your project in Bangla or English.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <h1 className="sr-only">Contact us</h1>
      <Contact />
    </>
  );
}
