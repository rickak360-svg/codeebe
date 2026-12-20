import { HeroPremium } from "@/components/landing/HeroPremium";
import { HomeServices } from "@/components/landing/HomeServices";
import { HomeFeaturePair } from "@/components/landing/HomeFeaturePair";
import { ProcessTimeline } from "@/components/landing/ProcessTimeline";
import { HomeWork } from "@/components/landing/HomeWork";
import { HomeWaysToWork } from "@/components/landing/HomeWaysToWork";
import { FaqAccordion } from "@/components/landing/FaqAccordion";
import { HomeContact } from "@/components/landing/HomeContact";
import { WaveDivider } from "@/components/landing/WaveDivider";
import { showcaseSlugs } from "@/data/landing";
import { getProjects } from "@/lib/projects";
import type { Project } from "@/lib/projects";

export const revalidate = 300;

function orderProjectsForLanding(projects: Project[]): Project[] {
  const featured = showcaseSlugs
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is Project => Boolean(p));

  const featuredSlugs = new Set(featured.map((p) => p.slug));
  const rest = projects.filter((p) => !featuredSlugs.has(p.slug));

  return [...featured, ...rest];
}

export default async function HomePage() {
  const projects = await getProjects();

  return (
    <div className="landing-page font-[family-name:var(--font-family-body)] selection:bg-[#ff6b00] selection:text-[#1a0a00]">
      <HeroPremium />
      <HomeServices />
      <WaveDivider />
      <HomeWork projects={orderProjectsForLanding(projects)} />
      <HomeFeaturePair />
      <WaveDivider flip />
      <ProcessTimeline />
      <HomeWaysToWork />
      <WaveDivider />
      <FaqAccordion />
      <HomeContact />
    </div>
  );
}
