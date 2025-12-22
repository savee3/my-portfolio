import { SectionHeader } from "@/components/section-header"
import { ProjectCard } from "@/components/project-card"

async function getProjects() {
  // Using local data instead of API call
  return [
    {
      id: 1,
      title: '2D Game',
      description: '2D game where the player can run, jump, hop and stay idle. The player has 3 lives and loses when colliding with obstacles.',
      tech_stack: ['JavaScript', 'HTML5', 'CSS3'],
      image_url: '/images/game.png',
      live_url: 'https://2d-game-by-savindi.netlify.app/',
      github_url: 'https://github.com/savee3/2D-Game'
    },
    {
      id: 2,
      title: 'Home Automation System',
      description: 'IoT-based Home Automation System using ESP32, Blynk, and WiFi for remote control of home appliances.',
      tech_stack: ['IoT', 'Blynk', 'ESP32', 'C++'],
      image_url: '/images/home.png',
      github_url: 'https://github.com/savee3/Home-Automation-System'
    },
    {
      id: 3,
      title: 'Personal Portfolio',
      description: 'My personal portfolio website showcasing my projects, skills, and experience.',
      tech_stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
      image_url: '/images/portfolio.png',
      live_url: 'https://savindi-nayananjalee.netlify.app',
    }
  ]
}

export async function ProjectsSection() {
  const projects = await getProjects()

  return (
    <section id="projects" className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-12 bg-muted/30">
      <div className="container mx-auto max-w-7xl">
        <SectionHeader title="Featured Projects" subtitle="A showcase of my recent work and personal projects" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {projects.map((project: any, index: number) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
