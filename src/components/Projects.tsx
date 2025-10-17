import { Card } from '@/components/ui/card';
import { Code } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export const Projects = () => {
  const projects = [
    {
      title: 'QIC Aura Insurance Portal',
      description: 'End-to-end REST API integration between insurance portals using NestJS, featuring seamless post-payment policy synchronization and dynamic UI states for admin policy registration.',
      technologies: ['NestJS', 'React.js', 'PostgreSQL', 'NodeMailer', 'REST API'],
      highlights: [
        'Improved productivity through React.js UI best practices',
        'Automated document dispatch with NodeMailer',
        'Enhanced admin workflow with dynamic UI states'
      ]
    },
    {
      title: 'Dynamic Reporting System',
      description: 'Fully dynamic reporting platform capturing user IP addresses, scheduling email reports with configurable mail services, templates, recipients, and timing - all controlled via dynamic configurations.',
      technologies: ['Node.js', 'PostgreSQL', 'AWS Scheduler', 'Email Services'],
      highlights: [
        'Dynamic configuration management',
        'Automated email scheduling',
        'IP tracking and analytics'
      ]
    },
    {
      title: 'Vendor Integration Platform',
      description: 'Scalable microservices architecture integrating multiple third-party vendor products into Salesforce ecosystem, featuring circuit breaker patterns for fault tolerance.',
      technologies: ['Node.js', 'TypeScript', 'Salesforce API', 'Microservices'],
      highlights: [
        'Enhanced operational efficiency',
        'Robust circuit breaker implementation',
        'Seamless third-party integration'
      ]
    },
    {
      title: 'Avalon Project Management',
      description: 'Internal project management platform with clean six-layer architecture for enhanced maintainability, featuring comprehensive API design and TFS integration.',
      technologies: ['Golang', 'React.js', 'TFS', 'REST API'],
      highlights: [
        'Modular six-layer architecture',
        'Clear API specifications',
        'Efficient team collaboration tools'
      ]
    },
    {
      title: 'Win Remedy',
      description: 'Windows application detecting unsupported 32-bit apps on Windows 11, leveraging GenAI for accelerated development and featuring cloud deployment capabilities.',
      technologies: ['Golang', 'React.js', '.NET', 'GenAI', 'Cloud'],
      highlights: [
        'AI-assisted code generation',
        'Comprehensive API documentation',
        'Cloud deployment optimization'
      ]
    },
    {
      title: 'Kapture MD',
      description: 'Medical application with robust RESTful APIs and dynamic frontend components, featuring detailed database schema design and comprehensive testing workflows.',
      technologies: ['Golang', 'React.js', 'PostgreSQL', 'REST API'],
      highlights: [
        'ER diagram-based design',
        'Sample dataset validation',
        'Thorough API testing process'
      ]
    }
  ];

  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="projects" className="py-24 md:py-32 relative" ref={ref}>
      <div className="container mx-auto px-6 md:px-8 lg:px-12 max-w-7xl">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Featured Projects</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Real-world solutions built with cutting-edge technology. Each project showcases innovation, scalability, and production-grade quality.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card 
                key={index}
                className="glass hover-lift hover-glow-primary group cursor-pointer p-6"
                style={{ 
                  animationDelay: `${index * 0.1}s`,
                  background: 'var(--gradient-card)'
                }}
              >
                {/* Project Header */}
                <div className="mb-4">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-gradient-primary group-hover:animate-glow-pulse">
                      <Code className="w-5 h-5 text-primary-foreground" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors leading-tight">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {project.description}
                  </p>
                </div>

                {/* Technologies */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span 
                        key={techIndex}
                        className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Highlights */}
                <div className="mt-auto pt-4 border-t border-border/50">
                  <ul className="space-y-2">
                    {project.highlights.map((highlight, hIndex) => (
                      <li 
                        key={hIndex}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <span className="text-accent mt-0.5 flex-shrink-0">▸</span>
                        <span className="leading-relaxed">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
