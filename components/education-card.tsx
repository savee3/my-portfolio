import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface EducationCardProps {
  education: {
    id: number
    degree: string
    institution: string
    period: string  // Make sure this is a string
    description: string
    courses: string[]
  }
  index: number
}

export function EducationCard({ education, index }: EducationCardProps) {
  return (
    <Card
      className={cn(
        "group relative overflow-hidden border-l-4 border-primary/20 bg-card transition-all hover:border-primary/50 hover:shadow-lg",
        "hover:-translate-y-1"
      )}
    >
      <CardContent className="p-6">
        <div className="flex flex-col space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-foreground">{education.degree}</h3>
            <span className="text-sm font-medium text-muted-foreground">
              {education.period}
            </span>
          </div>
          
          <p className="text-sm font-medium text-primary">
            {education.institution}
          </p>
          
          <p className="text-sm text-muted-foreground">
            {education.description}
          </p>

          {education.courses && education.courses.length > 0 && (
            <div className="mt-4">
              <h4 className="mb-2 text-sm font-medium text-foreground">
                Subjects:
              </h4>
              <div className="flex flex-wrap gap-2">
                {education.courses.map((course, i) => (
                  <Badge
                    key={i}
                    variant="secondary"
                    className="text-xs font-normal"
                  >
                    {course}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}