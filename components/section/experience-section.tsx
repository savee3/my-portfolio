// components/section/experience-section.tsx
import { SectionHeader } from "@/components/section-header"
import { ExperienceCard } from "@/components/experience-card"

async function getExperience() {
  return [
    {
      id: 1,
      position: "Full Stack Web Developer Intern",
      company: "Derana Macroentertainment (Pvt) Ltd",
      start_date: "2025-06-18",
      end_date: "2025-12-18", 
      description: "Working as a Full Stack Web Developer Intern, contributing to various web development projects and gaining hands-on experience with modern web technologies.",
      location: "N0: 320, T.B. Jayah Mawatha, Colombo 10.",
      current: false
    }
  ]
}

export async function ExperienceSection() {
  const experiences = await getExperience()

  return (
    <section id="experience" className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-12">
      <div className="container mx-auto max-w-5xl">
        <SectionHeader 
          title="Work Experience" 
          subtitle="My professional journey and work history" 
        />
        
        <div className="mt-12 space-y-8">
          {experiences.map((exp, index) => (
            <ExperienceCard 
              key={exp.id} 
              experience={exp} 
              index={index} 
            />
          ))}
        </div>
      </div>
    </section>
  )
}