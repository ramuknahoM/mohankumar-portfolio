import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export const Skills = () => {
  const { ref, isVisible } = useScrollAnimation();
  const skillCategories = [
    {
      category: 'Frontend',
      skills: ['React.js', 'Angular.js', 'TypeScript', 'JavaScript', 'HTML/CSS']
    },
    {
      category: 'Backend',
      skills: ['Node.js', 'Nest.js', 'GoLang', 'Microservices', 'API Development']
    },
    {
      category: 'Database',
      skills: ['MySQL', 'PostgreSQL', 'Database Design', 'Data Modeling']
    },
    {
      category: 'DevOps & Tools',
      skills: ['AWS', 'AWS Scheduler', 'GIT', 'GitLab', 'TFS']
    },
    {
      category: 'Emerging Tech',
      skills: ['Generative AI', 'AI Integration', 'Prompt Engineering']
    }
  ];

  return (
    <section id="skills" className="py-24 md:py-32 relative" ref={ref}>
      <div className="container mx-auto px-6 md:px-8 lg:px-12 max-w-7xl">
        <div className={`w-full transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Skills & Expertise</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Technologies I work with to build exceptional solutions
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => (
              <Card 
                key={index}
                className="glass hover-lift hover-glow-primary group cursor-pointer p-6"
                style={{ 
                  animationDelay: `${index * 0.1}s`,
                  background: 'var(--gradient-card)'
                }}
              >
                <h3 className="text-xl font-semibold mb-4 text-primary">
                  {category.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <Badge 
                      key={skillIndex}
                      variant="secondary"
                      className="px-3 py-1 text-sm hover:bg-primary hover:text-primary-foreground transition-all duration-300 cursor-default"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
