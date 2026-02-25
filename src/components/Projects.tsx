import { Card } from '@/components/ui/card';
import { Code } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export const Projects = () => {
  const projects = [
    {
      title: 'Sports Financial Management System',
      description: 'Full-stack system using Angular, TypeScript, Node.js, and MongoDB to manage player payments, club funds, and league compliance with interactive dashboards.',
      technologies: ['Angular', 'TypeScript', 'Node.js', 'MongoDB'],
      highlights: [
        'Real-time financial dashboards',
        'Secure access controls & monitoring',
        'Optimized backend queries'
      ]
    },
    {
      title: 'QIC Aura Insurance Portal',
      description: 'End-to-end REST API integration between insurance portals using NestJS with DDD principles, featuring post-payment policy synchronization via Anoud Core Insurance API.',
      technologies: ['NestJS', 'React.js', 'PostgreSQL', 'NodeMailer', 'REST API'],
      highlights: [
        '25% rendering performance improvement',
        'Automated document dispatch with NodeMailer',
        'DDD-based modular architecture'
      ]
    },
    {
      title: 'AI Chatbot with Social Media Integration',
      description: 'AI-powered chatbot platform using Python, React.js, and MongoDB with MCP, integrated with WhatsApp, Instagram, LinkedIn, and Twilio for cross-platform interactions.',
      technologies: ['Python', 'React.js', 'MongoDB', 'MCP', 'Twilio'],
      highlights: [
        'Multi-channel social media integration',
        'Automated Twilio voice calls',
        'Real-time message routing'
      ]
    },
    {
      title: 'Asami – AI Chatbot Platform',
      description: 'Internal AI-powered chatbot enabling end-to-end software design automation — generating FRDs, ER diagrams, sequence diagrams, pseudocode, and data dictionaries from a single prompt.',
      technologies: ['Python', 'Node.js', 'React', 'LLM/AI Models'],
      highlights: [
        'End-to-end design automation',
        'LLM-powered code generation',
        'Enterprise workflow integration'
      ]
    },
    {
      title: 'Dynamic Reporting System',
      description: 'Fully dynamic reporting platform with email scheduling, configurable mail services, templates, recipients, and timing — all controlled via dynamic configurations with AWS Scheduler.',
      technologies: ['Node.js', 'PostgreSQL', 'AWS Scheduler', 'Email Services'],
      highlights: [
        'Dynamic configuration management',
        'Automated email scheduling',
        'IP tracking and analytics'
      ]
    },
    {
      title: 'Avalon Project Management',
      description: 'Internal project management platform with clean six-layer architecture using Golang, Node.js, and React.js for enhanced maintainability and team collaboration.',
      technologies: ['Golang', 'Node.js', 'React.js', 'TFS', 'REST API'],
      highlights: [
        'Modular six-layer architecture',
        'Clear API specifications',
        'Efficient team collaboration tools'
      ]
    },
    {
      title: 'Kapture MD',
      description: 'Medical application with robust RESTful APIs and dynamic frontend components, featuring detailed database schema design with ER diagrams and data dictionaries.',
      technologies: ['Golang', 'Node.js', 'React.js', 'PostgreSQL', 'REST API'],
      highlights: [
        'ER diagram-based design',
        'Sample dataset validation',
        'Thorough API testing process'
      ]
    },
    {
      title: 'Win Remedy',
      description: 'Windows application detecting unsupported 32-bit apps on Windows 11, leveraging GenAI-powered chatbot for accelerated system design and code generation.',
      technologies: ['Golang', 'React.js', '.NET', 'GenAI', 'Cloud'],
      highlights: [
        'AI-assisted code generation',
        'Comprehensive API documentation',
        'Cloud deployment optimization'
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
