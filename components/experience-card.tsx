"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin } from "lucide-react"

interface ExperienceCardProps {
  experience: {
    id: number
    company: string
    position: string
    description: string
    start_date: string
    end_date?: string
    current: boolean
    location?: string
  }
  index: number
}

export function ExperienceCard({ experience, index }: ExperienceCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    })
  }

  const isEven = index % 2 === 0

  return (
    <div className={`relative flex ${isEven ? "md:flex-row" : "md:flex-row-reverse"} gap-4 sm:gap-6 md:gap-8`}>
      {/* Timeline dot */}
      <div className="absolute left-0 md:left-1/2 top-6 -translate-x-1/2 w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-primary border-2 sm:border-4 border-background z-10" />

      <div className={`flex-1 pl-6 sm:pl-8 md:pl-0 ${isEven ? "md:text-right md:pr-8 lg:pr-12" : "md:pl-8 lg:pl-12"}`}>
        <Card className="hover:shadow-lg transition-all duration-300">
          <CardHeader className="p-4 sm:p-6">
            <div className="flex flex-col gap-2">
              <CardTitle className="text-base sm:text-lg md:text-xl text-foreground">{experience.position}</CardTitle>
              <CardDescription className="text-sm sm:text-base font-medium text-primary">
                {experience.company}
              </CardDescription>
            </div>

            <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-2">
              <Badge variant="outline" className="text-[10px] sm:text-xs">
                <Calendar className="mr-1 h-2.5 w-2.5 sm:h-3 sm:w-3" />
                {formatDate(experience.start_date)} -{" "}
                {experience.current ? "Present" : formatDate(experience.end_date!)}
              </Badge>
              {experience.location && (
                <Badge variant="outline" className="text-[10px] sm:text-xs">
                  <MapPin className="mr-1 h-2.5 w-2.5 sm:h-3 sm:w-3" />
                  {experience.location}
                </Badge>
              )}
              {experience.current && <Badge className="text-[10px] sm:text-xs bg-primary">Current</Badge>}
            </div>
          </CardHeader>

          <CardContent className="p-4 sm:p-6 pt-0">
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{experience.description}</p>
          </CardContent>
        </Card>
      </div>

      <div className="hidden md:block flex-1" />
    </div>
  )
}
