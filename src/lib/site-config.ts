/** Contact details and commitments shown across the site. */
export const SITE_CONFIG = {
  brandName: "Aethrix Nexus Nova",
  tagline: "E-commerce, management systems and software, built in Dhaka.",
  contactEmail: "mominrifat8@gmail.com",
  officeLocation: "Dhanmondi, Dhaka",

  /**
   * Digits only with country code, e.g. "8801XXXXXXXXX".
   * WhatsApp buttons appear on the site as soon as this is filled in.
   */
  whatsappNumber: "",

  /** Your own booking page (Google Appointment Schedule, Cal.com…). Hidden while empty. */
  calendarUrl: "",

  facts: [
    { value: "2+", label: "years building" },
    { value: "15+", label: "projects completed" },
    { value: "10+", label: "clients" },
  ],

  commitments: [
    { title: "A reply within 24 hours", description: "From the person who will build it, not a sales desk." },
    { title: "You own everything", description: "Design, source code and accounts are handed over when we finish." },
    { title: "NDA if you need one", description: "We can sign a mutual NDA before you share details." },
  ],
};

export function whatsappLink(number: string): string | null {
  return number ? `https://wa.me/${number}` : null;
}
