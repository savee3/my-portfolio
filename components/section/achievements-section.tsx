"use client"

import { SectionHeader } from "@/components/section-header"
import { Award, Trophy, BookOpen, Shield, Network, Wifi } from "lucide-react"

const achievements = [
  {
    icon: Award,
    title: "ICTT (NVQ-4) Course",
    description: "Successfully completed ICTT (NVQ-4) course in Technical College, Homagama"
  },
  {
    icon: BookOpen,
    title: "AAT1 Examination",
    description: "Successfully completed AAT1 examination"
  },
  {
    icon: Shield,
    title: "Cybersecurity Course",
    description: "Successfully completed the Introduction to Cybersecurity course"
  },
  {
    icon: Network,
    title: "Networks Course",
    description: "Successfully completed the Introduction to Networks course and achieved student-level credential"
  },
  {
    icon: Wifi,
    title: "Networking Essentials",
    description: "Successfully completed the Switching, Routing, and Wireless Essentials course and achieved student level credential"
  },
  {
    icon: Trophy,
    title: "Sports Achievements",
    description: "Achieved multiple victories in sports competitions"
  }
]

export function AchievementsSection() {
  return (
    <section id="achievements" className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-12 bg-background">
      <div className="container mx-auto max-w-5xl">
        <SectionHeader 
          title="Achievements" 
          subtitle="My certifications and accomplishments" 
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          {achievements.map((achievement, index) => (
            <div 
              key={index} 
              className="p-6 bg-card rounded-lg border border-border hover:border-primary/20 transition-colors group"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg text-primary group-hover:bg-primary/20 transition-colors">
                  <achievement.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{achievement.title}</h3>
                  <p className="mt-1 text-muted-foreground">{achievement.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}