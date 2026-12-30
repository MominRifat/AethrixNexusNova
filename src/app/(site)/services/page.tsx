import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact/Contact";
import { Estimator } from "@/components/sections/Estimator/Estimator";
import { Process } from "@/components/sections/Process/Process";
import { Services } from "@/components/sections/Services/Services";
import { ServicesHero } from "@/components/sections/Services/ServicesHero";
import { PlayOnView } from "@/components/home/PlayOnView";
import { Breadcrumb } from "@/components/store/PageHead";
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
      <div className="site-container pt-[30px]">
        <Breadcrumb title="Services" />
      </div>
      <PlayOnView />
      <ServicesHero />
      {services.length > 0 && <Services services={services} />}
      <Process />
      <Estimator />
      <Contact />
    </>
  );
}
