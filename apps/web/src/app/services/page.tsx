import { ServicesHero } from "@/components/services/ServicesHero";
import { ServicesGrid } from "@/components/services/ServicesGrid";
import { ServicesTechStack } from "@/components/services/ServicesTechStack";
import { ServicesProcess } from "@/components/services/ServicesProcess";
import { ServicesFaq } from "@/components/services/ServicesFaq";
import { ServicesCta } from "@/components/services/ServicesCta";

export const metadata = {
  title: "Services — Codeebe | Product Studio",
  description:
    "Web apps, smart helpers, online stores, mobile apps, and websites your team can update.",
};

export default function ServicesPage() {
  return (
    <main className="bg-(--c-bg)">
      <ServicesHero />
      <ServicesGrid />
      <ServicesTechStack />
      <ServicesProcess />
      <ServicesCta />
      <ServicesFaq />
    </main>
  );
}
