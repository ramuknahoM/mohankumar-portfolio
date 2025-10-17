import { Github, Linkedin, Mail, Heart } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const socialLinks = [
    {
      icon: Github,
      label: 'GitHub',
      link: 'https://github.com/ramuknahoM'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      link: 'https://www.linkedin.com/in/mohankumar-n-2296b0194/'
    },
    {
      icon: Mail,
      label: 'Email',
      link: 'mailto:mohannatarajan1697@gmail.com'
    }
  ];

  return (
    <footer className="py-12 border-t border-border/50 relative">
      <div className="container mx-auto px-6 md:px-8 lg:px-12 max-w-6xl">
        <div className="glass rounded-2xl p-8" style={{ background: 'var(--gradient-card)' }}>
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Brand */}
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold mb-2">
                <span className="gradient-text">Mohankumar N</span>
              </h3>
              <p className="text-sm text-muted-foreground">
                Full-Stack Developer & Tech Innovator
              </p>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social, index) => (
                <a 
                  key={index}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-secondary/50 hover:bg-primary/10 border border-border hover:border-primary transition-all duration-300 hover:scale-110 hover-glow-primary group"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-8 pt-6 border-t border-border/30 text-center">
            <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
              © {currentYear} Mohankumar N. Crafted with <Heart className="w-4 h-4 text-accent fill-accent" /> and clean code.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
