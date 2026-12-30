import PortfolioHeader from "@/components/PortfolioHeader";
import HeroIntro from "@/components/HeroIntro";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceSection from "@/components/ExperienceSection";
import ContactFooter from "@/components/ContactFooter";
import About from "@/components/About";   

export default function Page() {
  return (
    <main>
      <PortfolioHeader />
      <HeroIntro />
      <ProjectsSection />
      <ExperienceSection />
      <About />
      <ContactFooter />
    </main>
  );
}
