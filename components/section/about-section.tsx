import { SectionHeader } from "@/components/section-header"
import { SkillsGrid } from "@/components/skills-grid"

export async function AboutSection() {
  return (
    <section id="about" className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-12">
      <div className="container mx-auto max-w-7xl">
        <SectionHeader title="About Me" subtitle="Get to know more about my skills and background" />

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 md:gap-10 lg:gap-12 xl:gap-16 items-start">
          <div className="space-y-4 sm:space-y-6">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground">
              Passionate Full Stack Developer
            </h3>
            <div className="space-y-3 sm:space-y-4 text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
              <p>
                I'm a full-stack developer with a passion for creating beautiful, functional web applications. With
                expertise in both frontend and backend technologies, I bring ideas to life through clean code and
                intuitive design.
              </p>
              <p>
                My journey in web development started with a curiosity about how things work on the internet. Over the
                years, I've honed my skills in modern frameworks and tools, always staying updated with the latest
                industry trends.
              </p>
              <p>
                When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, or
                sharing knowledge with the developer community.
              </p>
            </div>
          </div>

          <div className="space-y-4 sm:space-y-6">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground">Tech Stack</h3>
            <SkillsGrid />
          </div>
        </div>
      </div>
    </section>
  )
}
