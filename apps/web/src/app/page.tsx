import { HeroPremium } from "@/components/landing/HeroPremium";
import { HomeServices } from "@/components/landing/HomeServices";
import { HomeFeaturePair } from "@/components/landing/HomeFeaturePair";
import { ProcessTimeline } from "@/components/landing/ProcessTimeline";
import { HomeWork } from "@/components/landing/HomeWork";
import { HomeWaysToWork } from "@/components/landing/HomeWaysToWork";
import { FaqAccordion } from "@/components/landing/FaqAccordion";
import { HomeContact } from "@/components/landing/HomeContact";
import { WaveDivider } from "@/components/landing/WaveDivider";
import { getProjects, orderProjectsForShowcase } from "@/lib/projects";

export const revalidate = 300;

export default async function HomePage() {
  const projects = await getProjects();

  return (
    <div className="landing-page font-[family-name:var(--font-family-body)] selection:bg-[#ff6b00] selection:text-[#1a0a00]">
      <HeroPremium />
      <HomeServices />
      <WaveDivider />
      <HomeWork projects={orderProjectsForShowcase(projects)} />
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
