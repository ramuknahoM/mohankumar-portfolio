import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Github, Linkedin, Mail, ArrowDown } from 'lucide-react';

export const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      
      <div className="container mx-auto px-6 md:px-8 lg:px-12 max-w-7xl relative z-10">
        <div className={`max-w-4xl mx-auto text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Greeting */}
          <div className="mb-6 animate-fade-in">
            <span className="text-accent text-lg md:text-xl font-medium tracking-wide">Hello, I'm</span>
          </div>
          
          {/* Name with gradient */}
          <h1 className="text-6xl md:text-8xl font-bold mb-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <span className="gradient-text">Mohankumar N</span>
          </h1>
          
          {/* Title */}
          <h2 className="text-3xl md:text-5xl font-semibold mb-8 text-muted-foreground animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            Full-Stack Developer & Tech Innovator
          </h2>
          
          {/* Description */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            Transforming complex challenges into elegant solutions. 
            Specialized in building high-performance, scalable applications that drive real business impact.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 justify-center mb-16 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
            <Button 
              size="lg" 
              onClick={() => scrollToSection('projects')}
              className="bg-gradient-primary hover:shadow-glow-primary transition-all duration-300 hover:-translate-y-1"
            >
              View My Work
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => scrollToSection('contact')}
              className="border-primary/50 hover:bg-primary/10 hover:border-primary transition-all duration-300 hover:-translate-y-1"
            >
              Get In Touch
            </Button>
          </div>
          
          {/* Social Links */}
          <div className="flex gap-6 justify-center mb-16 animate-fade-in-up" style={{ animationDelay: '1s' }}>
            <a 
              href="https://github.com/ramuknahoM" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110 hover-glow-primary rounded-full p-3 hover:bg-primary/10"
            >
              <Github className="w-6 h-6" />
            </a>
            <a 
              href="https://www.linkedin.com/in/mohankumar-n-2296b0194/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110 hover-glow-primary rounded-full p-3 hover:bg-primary/10"
            >
              <Linkedin className="w-6 h-6" />
            </a>
            <a 
              href="mailto:mohannatarajan1697@gmail.com"
              className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110 hover-glow-primary rounded-full p-3 hover:bg-primary/10"
            >
              <Mail className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowDown className="w-6 h-6 text-muted-foreground" />
      </div>
    </section>
  );
};
