import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact/Contact";
import { Estimator } from "@/components/sections/Estimator/Estimator";
import { Process } from "@/components/sections/Process/Process";
import { Services } from "@/components/sections/Services/Services";
import { PageHead } from "@/components/store/PageHead";
import { getServices } from "@/lib/store";

export const metadata: Metadata = {
  title: "IT services",
  description: "E-commerce, management systems, websites, apps, AI and hosting from one team in Dhaka.",
  alternates: { canonical: "/services" },
};

export default async function ServicesPage() {
  const services = await getServices();
  return (
    <>
      <PageHead title="IT services">
        <p className="mt-4 max-w-2xl text-[17px]">E-commerce, management systems, websites, apps, AI and hosting, from one team in Dhaka.</p>
      </PageHead>
      {services.length > 0 && <Services services={services} />}
      <Process />
      <Estimator />
      <Contact />
    </>
  );
}
