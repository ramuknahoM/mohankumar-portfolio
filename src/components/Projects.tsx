import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink, Code } from 'lucide-react';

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

  return (
    <section id="projects" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
              Featured Projects
            </h2>
            <p className="text-xl text-muted-foreground">
              Transforming ideas into production-ready solutions
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card 
                key={index}
                className="p-6 border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-glow transition-all duration-300 hover:scale-105 group flex flex-col"
              >
                {/* Project Header */}
                <div className="mb-4">
                  <div className="flex items-start justify-between mb-3">
                    <Code className="w-8 h-8 text-primary group-hover:animate-glow-pulse" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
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
                        className="text-xs px-2 py-1 rounded-md bg-primary/10 text-primary border border-primary/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Highlights */}
                <div className="flex-grow">
                  <ul className="space-y-1">
                    {project.highlights.map((highlight, hIndex) => (
                      <li 
                        key={hIndex}
                        className="flex gap-2 text-xs text-muted-foreground"
                      >
                        <span className="text-primary mt-1">▸</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Button */}
                <div className="mt-4 pt-4 border-t border-border/50">
                  <Button 
                    variant="ghost" 
                    className="w-full group-hover:bg-primary/10 group-hover:text-primary transition-all"
                    size="sm"
                  >
                    View Details
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
