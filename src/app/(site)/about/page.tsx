import type { Metadata } from "next";
import { Commitments } from "@/components/sections/Commitments";
import { Team } from "@/components/sections/Team/Team";
import { PageHead } from "@/components/store/PageHead";
import { getSettings } from "@/lib/store";

export const metadata: Metadata = {
  title: "About us",
  description: "Aethrix Nexus Nova is a software company in Dhaka run by its three founders.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const { intro } = await getSettings();
  return (
    <>
      <PageHead title="About us">
        <p className="mb-12 mt-4 max-w-2xl text-[17px] leading-[26px]">
          We are three founders in Dhaka who design, build and look after software for businesses. {intro}
        </p>
      </PageHead>
      <div className="pb-24">
        <Team />
        <div className="site-container">
          <Commitments className="mt-10" />
        </div>
      </div>
    </>
  );
}
