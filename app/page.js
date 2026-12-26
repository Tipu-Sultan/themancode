import AcademicSections from "@/components/home/AcademicSections";
import ContactSection from "@/components/home/ContactSection";
import HeroSection from "@/components/home/HeroSection";
import ProjectsServer from "@/components/home/ProjectServer";
import SkillsSection from "@/components/home/SkillsSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FAF9F6] text-neutral-900 dark:bg-neutral-950 dark:text-white">
      <HeroSection />
      <ProjectsServer />
      <SkillsSection />
      {/* <AcademicSections /> */}
      <ContactSection />
    </main>
  );
}