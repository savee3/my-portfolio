import { HeroSection } from "@/components/section/hero-section"
import { AboutSection } from "@/components/section/about-section"
import { ProjectsSection } from "@/components/section/projects-section"
import { ExperienceSection } from "@/components/section/experience-section"
import { EducationSection } from "@/components/section/education-section"
import { ContactSection } from "@/components/section/contact-section"
import { AchievementsSection } from "@/components/section/achievements-section"

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <ExperienceSection />
      <EducationSection />
      <AchievementsSection />
      <ContactSection />
    </div>
  )
}
