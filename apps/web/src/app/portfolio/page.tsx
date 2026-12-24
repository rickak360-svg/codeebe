import { PortfolioHero } from "@/components/portfolio/PortfolioHero";
import { PortfolioList } from "@/components/portfolio/PortfolioList";
import { getProjects, orderProjectsForShowcase } from "@/lib/projects";

export const metadata = {
  title: "Portfolio — Codeebe | Products Built for Real Businesses",
  description:
    "Explore websites, stores, and platforms Codeebe has designed, built, and launched for real businesses.",
};

export const revalidate = 300;

export default async function PortfolioPage() {
  const projects = orderProjectsForShowcase(await getProjects());
  const categories = new Set(projects.map((project) => project.category)).size;

  return (
    <main className="landing-page font-[family-name:var(--font-family-body)] selection:bg-[#ff6b00] selection:text-[#1a0a00]">
      <PortfolioHero count={projects.length} categories={categories} />
      <PortfolioList projects={projects} />
    </main>
  );
}
