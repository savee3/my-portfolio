interface Skill {
  id: number;
  name: string;
  category: string;
  level: number;
}

// Data fetching function - returns skill data
function getSkills(): Skill[] {
  return [
    // Programming Languages
    { id: 1, name: 'HTML5', category: 'Frontend', level: 90 },
    { id: 2, name: 'CSS3', category: 'Frontend', level: 85 },
    { id: 3, name: 'JavaScript', category: 'Frontend', level: 80 },
    { id: 4, name: 'TypeScript', category: 'Frontend', level: 80 },
    { id: 5, name: 'Next.js', category: 'Frontend', level: 80 },
    { id: 6, name: 'Java', category: 'Backend', level: 80 },
    { id: 7, name: 'NestJs', category: 'Backend', level: 75 },
    { id: 8, name: 'Node.js', category: 'Backend', level: 80 },
    { id: 9, name: 'Python', category: 'Backend', level: 85 },
    // Databases
    { id: 10, name: 'MySQL', category: 'Database', level: 80 },
    { id: 11, name: 'MongoDB', category: 'Database', level: 75 },
    { id: 12, name: 'PostgreSQL', category: 'Database', level: 70 },
    // Cloud & DevOps
    { id: 13, name: 'Docker', category: 'DevOps', level: 75 },
    { id: 14, name: 'AWS', category: 'Cloud', level: 70 },
    { id: 15, name: 'Azure', category: 'Cloud', level: 65 },
    // Tools
    { id: 16, name: 'VS Code', category: 'Tools', level: 85 },
    { id: 17, name: 'Android Studio', category: 'Tools', level: 75 },
    { id: 18, name: 'Git', category: 'Tools', level: 80 },
    { id: 19, name: 'Arduino', category: 'Tools', level: 75 },
    { id: 20, name: 'Flutter', category: 'Mobile', level: 70 },
    { id: 21, name: 'Anaconda', category: 'Data Science', level: 70 }
  ];
}

export function SkillsGrid() {
  // Get the skills array
  const skillsData = getSkills();
  
  // Group skills by category with proper typing
  const groupedSkills = skillsData.reduce<Record<string, Skill[]>>((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {});

  return (
    <div className="space-y-4 sm:space-y-5 md:space-y-6">
      {Object.entries(groupedSkills).map(([category, categorySkills]) => (
        <div key={category}>
          <h4 className="text-xs sm:text-sm md:text-base font-semibold text-muted-foreground mb-2 sm:mb-3 uppercase tracking-wide">
            {category}
          </h4>
          <div className="flex flex-wrap gap-1.5 sm:gap-2 md:gap-2.5">
            {categorySkills.map((skill) => (
              <div
                key={skill.id}
                className="px-2.5 py-1.5 sm:px-3 sm:py-2 md:px-4 md:py-2 bg-muted rounded-lg text-xs sm:text-sm font-medium text-foreground hover:bg-primary/10 hover:text-primary transition-colors"
              >
                {skill.name}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default SkillsGrid;
