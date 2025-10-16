import { Card, CardContent } from '@/components/ui/card';
import { Code2, Database, Server, Boxes } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const highlights = [
  {
    icon: Code2,
    title: 'Frontend Excellence',
    description: 'Mastery in React, TypeScript, and modern web technologies to create pixel-perfect, responsive interfaces.',
  },
  {
    icon: Server,
    title: 'Backend Expertise',
    description: 'Building robust server-side applications with Node.js, Python, and scalable API architectures.',
  },
  {
    icon: Database,
    title: 'Database Design',
    description: 'Expertise in SQL and NoSQL databases, ensuring optimal performance and data integrity.',
  },
  {
    icon: Boxes,
    title: 'DevOps & Cloud',
    description: 'Proficient in CI/CD pipelines, containerization, and cloud platforms for seamless deployment.',
  },
];

export const About = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="about" className="py-24 md:py-32 relative" ref={ref}>
      <div className="container mx-auto px-6 md:px-8 lg:px-12 max-w-7xl">
        <div className={`w-full transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">About Me</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A passionate developer dedicated to building exceptional digital experiences.
              With years of experience in full-stack development, I transform ideas into reality.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((highlight, index) => {
              const Icon = highlight.icon;
              return (
                <Card 
                  key={index}
                  className="glass hover-lift hover-glow-primary group cursor-pointer"
                  style={{ 
                    animationDelay: `${index * 0.1}s`,
                    background: 'var(--gradient-card)'
                  }}
                >
                  <CardContent className="pt-6">
                    <div className="mb-4 inline-flex p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-all duration-300">
                      <Icon className="w-8 h-8 text-primary group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors duration-300">
                      {highlight.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {highlight.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
