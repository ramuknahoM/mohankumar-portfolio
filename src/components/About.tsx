import { Card } from '@/components/ui/card';
import { Code, Database, Server, GitBranch } from 'lucide-react';

export const About = () => {
  const highlights = [
    {
      icon: Code,
      title: 'Frontend Excellence',
      description: 'Expert in React.js, Angular.js, and modern UI frameworks with a focus on performance optimization'
    },
    {
      icon: Server,
      title: 'Backend Mastery',
      description: 'Proficient in Node.js, NestJS, and Golang for building scalable microservices'
    },
    {
      icon: Database,
      title: 'Database Design',
      description: 'Strong experience with MySQL, PostgreSQL, and efficient data modeling'
    },
    {
      icon: GitBranch,
      title: 'DevOps & CI/CD',
      description: 'Skilled in AWS, version control systems, and Agile methodologies'
    }
  ];

  return (
    <section id="about" className="py-24 bg-gradient-secondary">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
              About Me
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Passionate about creating efficient, scalable solutions
            </p>
          </div>

          {/* Bio */}
          <Card className="p-8 mb-12 border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-glow transition-all duration-300">
            <p className="text-lg leading-relaxed text-foreground">
              Experienced Full-Stack Developer with strong expertise in designing, developing, and optimizing systems using 
              <span className="text-primary font-semibold"> JavaScript, Node.js, and React.js</span>. 
              Proficient in various frameworks and database management with a deep understanding of API development. 
              Skilled in version control (TFS, GitLab) and Agile methodologies, ensuring efficient project delivery. 
              Adept at analyzing client requirements by translating them into technical solutions and 
              <span className="text-primary font-semibold"> mentoring junior developers</span> for faster team growth and innovation.
            </p>
          </Card>

          {/* Highlights Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, index) => (
              <Card 
                key={index}
                className="p-6 border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-glow transition-all duration-300 hover:scale-105 group"
              >
                <div className="mb-4 p-3 rounded-xl bg-gradient-primary w-fit group-hover:animate-glow-pulse">
                  <item.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-foreground group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
