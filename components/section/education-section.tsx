import { SectionHeader } from "@/components/section-header"
import { EducationCard } from "@/components/education-card"

async function getEducation() {
  return [
    {
      id: 1,
      degree: 'BICT(Hons) in Information and Communication Technology',
      institution: 'South Eastern University of Sri Lanka',
      period: '2020 - Present',
      description: 'Specializing in Software Technology',
    },
    {
      id: 2,
      degree: 'G.C.E. Advanced Level',
      institution: 'Mahinda Rajapaksha College, Homagama',
      period: '2015 - 2018',
      description: 'Engineering Technology (Sinhala Medium)',
      courses: [
        'Engineering Technology',
        'Science for Technology',
        'Information & Communication Technology'
      ]
    },
    {
      id: 3,
      degree: 'G.C.E. Ordinary Level',
      institution: 'Vidyakara Balika Vidyalaya, Maharagama',
      period: '2010 - 2015',
      description: '9A passes (Sinhala Medium)',
      courses: [
        'Buddhism',
        'Sinhala',
        'Mathematics',
        'Science',
        'English',
        'History',
        'Art',
        'Business Studies & Accounting',
        'Communication & Media Studies'
      ]
    }
  ]
}

export async function EducationSection() {
  const education = await getEducation()

  return (
    <section id="education" className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-12 bg-muted/30">
      <div className="container mx-auto max-w-5xl">
        <SectionHeader title="Education" subtitle="My academic background and certifications" />

        <div className="grid gap-4 sm:gap-6">
          {education.map((edu: any, index: number) => (
            <EducationCard key={edu.id} education={edu} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
