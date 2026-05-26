import { createFileRoute } from "@tanstack/react-router";
import { Sidebar } from "@/components/portfolio/Sidebar";
import { ScrollProgress } from "@/components/portfolio/ScrollProgress";
import { CommandPalette } from "@/components/portfolio/CommandPalette";
import { ThemeToggle } from "@/components/portfolio/ThemeToggle";
import {
  HeroSection,
  AboutSection,
  SkillsSection,
  ProjectsSection,
  ExperienceSection,
  ServicesSection,
  TestimonialsSection,
  BlogSection,
  ContactSection,
  Footer,
} from "@/components/portfolio/PortfolioSections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Alex Carter — Full-stack Engineer & Designer" },
      {
        name: "description",
        content:
          "Portfolio of Alex Carter — a full-stack engineer building thoughtful interfaces, dashboards, and developer tools with React, TypeScript, and modern web stacks.",
      },
      { property: "og:title", content: "Alex Carter — Full-stack Engineer" },
      {
        property: "og:description",
        content: "Building thoughtful interfaces & product systems for the modern web.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <ScrollProgress />
      <Sidebar />

      {/* Top bar (right of sidebar) */}
      <div className="fixed right-4 top-4 z-30 flex items-center gap-2 sm:right-6 sm:top-6">
        <CommandPalette />
        <ThemeToggle />
      </div>

      <main className="lg:pl-64">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <ServicesSection />
        <TestimonialsSection />
        <BlogSection />
        <ContactSection />
        <Footer />
      </main>
    </div>
  );
}
