"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"

interface ProjectCardProps {
  project: {
    id: number
    title: string
    description: string
    tech_stack: string[]
    github_url?: string
    live_url?: string
    image_url?: string
  }
  index: number
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <Card className="group hover:shadow-lg transition-all duration-300 overflow-hidden h-full flex flex-col">
      <div className="relative h-40 sm:h-48 md:h-56 bg-muted overflow-hidden">
        {project.image_url ? (
          <img
            src={project.image_url || "/placeholder.svg"}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-accent/20">
            <span className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary/40">
              {project.title.charAt(0)}
            </span>
          </div>
        )}
      </div>

      <CardHeader className="p-4 sm:p-6">
        <CardTitle className="text-lg sm:text-xl md:text-2xl text-foreground">{project.title}</CardTitle>
        <CardDescription className="line-clamp-2 text-sm sm:text-base">{project.description}</CardDescription>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col justify-between gap-3 sm:gap-4 p-4 sm:p-6 pt-0">
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {project.tech_stack.slice(0, 4).map((tech) => (
            <Badge key={tech} variant="secondary" className="text-[10px] sm:text-xs">
              {tech}
            </Badge>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          {project.github_url && (
            <Button size="sm" variant="outline" asChild className="flex-1 bg-transparent text-xs sm:text-sm">
              <a href={project.github_url} target="_blank" rel="noopener noreferrer">
                <Github className="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                Code
              </a>
            </Button>
          )}
          {project.live_url && (
            <Button size="sm" asChild className="flex-1 text-xs sm:text-sm">
              <a href={project.live_url} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                Demo
              </a>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
