import { Card, CardContent } from '@/components/ui/card';
import { Code2, Database, Server, Boxes } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const highlights = [
  {
    icon: Code2,
    title: 'Frontend Mastery',
    description: 'Crafting pixel-perfect, responsive interfaces with React, TypeScript, and modern web frameworks that deliver exceptional user experiences.',
  },
  {
    icon: Server,
    title: 'Backend Architecture',
    description: 'Engineering robust, scalable server-side solutions with Node.js, Golang, and microservices that handle millions of requests seamlessly.',
  },
  {
    icon: Database,
    title: 'Data Engineering',
    description: 'Designing intelligent database schemas with SQL and NoSQL systems that ensure blazing-fast performance and rock-solid data integrity.',
  },
  {
    icon: Boxes,
    title: 'Cloud & DevOps',
    description: 'Implementing sophisticated CI/CD pipelines and cloud architectures on AWS that enable zero-downtime deployments and automatic scaling.',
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
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Passionate about crafting innovative solutions that bridge the gap between imagination and implementation. 
              With expertise spanning frontend elegance to backend robustness, I turn complex requirements into seamless digital experiences.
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
