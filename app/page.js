import dynamic from "next/dynamic";
import HeroSection from "@/components/home/HeroSection";
import ProjectsServer from "@/components/home/ProjectServer";

// Below-the-fold sections load after the hero, keeping first paint light.
const SkillsSection = dynamic(() => import("@/components/home/SkillsSection"));
const ServicesSection = dynamic(() => import("@/components/home/ServicesSection"));
const ContactSection = dynamic(() => import("@/components/home/ContactSection"));

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-neutral-900 dark:bg-neutral-950 dark:text-white">
      <HeroSection />
      <ProjectsServer />
      <SkillsSection />
      <ServicesSection />
      <ContactSection />
    </div>
  );
}
