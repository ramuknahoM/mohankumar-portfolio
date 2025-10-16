import { Card } from '@/components/ui/card';
import { Calendar, Building2 } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export const Experience = () => {
  const { ref, isVisible } = useScrollAnimation();
  const experiences = [
    {
      company: 'Impelox Private Limited',
      role: 'Full-Stack Developer',
      period: 'Jan 2025 - Present',
      location: 'Pondicherry',
      projects: [
        {
          name: 'Individual Health Insurance Platform',
          achievements: [
            'Led frontend enhancement efforts by defining and implementing React.js-based UI best practices, improving component reusability and productivity',
            'Conducted comprehensive code reviews for AngularJS and React modules, optimizing rendering performance',
            'Designed end-to-end REST API integration between portals using NestJS, ensuring seamless policy synchronization',
            'Developed manual integration path leveraging NodeMailer for automated document dispatch'
          ]
        },
        {
          name: 'SME - Group Insurance Portal',
          achievements: [
            'Participated in onboarding processes for reinsurers and insurers, enabling dynamic portal configuration',
            'Supported implementation of rate plan configurations including premiums, benefits, and underwriting rules',
            'Built fully dynamic reporting system with configurable email services and scheduling'
          ]
        }
      ]
    },
    {
      company: 'Avasoft',
      role: 'Software Engineer',
      period: 'Jan 2023 - Dec 2024',
      location: 'Chennai',
      projects: [
        {
          name: 'Vendor Integration',
          achievements: [
            'Integrated third-party vendor products into Salesforce ecosystem using vendor-provided APIs',
            'Designed robust, scalable microservices using Node.js and TypeScript with circuit breaker patterns',
            'Improved operational efficiency and data consistency across systems'
          ]
        },
        {
          name: 'Avalon - Project Management Platform',
          achievements: [
            'Built and maintained backend APIs using Golang and React.js',
            'Applied clean six-layer architecture for enhanced maintainability and scalability',
            'Managed source code using TFS for efficient version control and team coordination'
          ]
        },
        {
          name: 'Kapture MD & Win Remedy',
          achievements: [
            'Developed RESTful APIs and dynamic frontend components',
            'Designed database schemas with ER diagrams and data dictionaries',
            'Leveraged GenAI-powered tools to accelerate development and code generation'
          ]
        }
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 md:py-32 relative" ref={ref}>
      <div className="container mx-auto px-6 md:px-8 lg:px-12 max-w-7xl">
        <div className={`w-full transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Professional Experience</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Building innovative solutions across multiple industries
            </p>
          </div>

          {/* Timeline */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <Card 
                key={index}
                className="glass hover-lift hover-glow-primary p-8"
                style={{ 
                  animationDelay: `${index * 0.2}s`,
                  background: 'var(--gradient-card)'
                }}
              >
                {/* Company Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 pb-6 border-b border-border/50">
                  <div>
                    <h3 className="text-2xl font-bold text-foreground mb-2">
                      {exp.role}
                    </h3>
                    <div className="flex items-center gap-2 text-primary mb-2">
                      <Building2 className="w-4 h-4" />
                      <span className="font-semibold">{exp.company}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground mt-2 md:mt-0">
                    <Calendar className="w-4 h-4" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                {/* Projects */}
                <div className="space-y-6">
                  {exp.projects.map((project, pIndex) => (
                    <div key={pIndex}>
                      <h4 className="text-lg font-semibold text-primary mb-3">
                        {project.name}
                      </h4>
                      <ul className="space-y-2">
                        {project.achievements.map((achievement, aIndex) => (
                          <li 
                            key={aIndex}
                            className="flex gap-3 text-sm text-muted-foreground leading-relaxed"
                          >
                            <span className="text-primary mt-1.5 flex-shrink-0">▸</span>
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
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
