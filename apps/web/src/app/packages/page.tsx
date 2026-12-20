import { PackageConfigurator } from "@/components/packages/PackageConfigurator";
import { PackagesCta } from "@/components/packages/PackagesCta";
import { PackagesHero } from "@/components/packages/PackagesHero";

export const metadata = {
  title: "Packages — Codeebe | Fixed-Price Project Packages",
  description:
    "Choose a website, store, subscription product, smart helper, or mobile app and get an instant estimate.",
};

export default function PackagesPage() {
  return (
    <div className="min-h-screen bg-(--c-bg)">
      <PackagesHero />
      <PackageConfigurator />
      <PackagesCta />
    </div>
  );
}
