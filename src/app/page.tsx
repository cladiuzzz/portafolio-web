import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ProjectGrid } from "@/components/ProjectGrid";
import { ServicesSection } from "@/components/ServicesSection";
import { TechStack } from "@/components/TechStack";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { PortfolioAssistant } from "@/components/PortfolioAssistant";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ProjectGrid />
        <ServicesSection />
        <TechStack />
        <ExperienceTimeline />
        <ContactForm />
      </main>
      <Footer />
      <PortfolioAssistant />
    </div>
  );
}
