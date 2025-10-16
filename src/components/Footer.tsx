import { Github, Linkedin, Mail, Heart } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="glass border-t border-border/50" style={{ background: 'var(--gradient-card)' }}>
      <div className="container mx-auto px-6 md:px-8 lg:px-12 max-w-7xl py-12">
        <div className="w-full">
          {/* Main Footer Content */}
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div>
              <h3 className="text-2xl font-bold gradient-text mb-3">
                Mohankumar N
              </h3>
              <p className="text-sm text-muted-foreground">
                Full-Stack Developer specializing in building exceptional digital experiences
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-3">Quick Links</h4>
              <ul className="space-y-2">
                {['About', 'Skills', 'Experience', 'Projects', 'Contact'].map((link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase()}`}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-semibold text-foreground mb-3">Get In Touch</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="mailto:mohannatarajan1697@gmail.com"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2"
                  >
                    <Mail className="w-4 h-4" />
                    Email
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+917418288117"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    +91 7418288117
                  </a>
                </li>
                <li className="text-sm text-muted-foreground">
                  Pondicherry, India
                </li>
              </ul>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-border/50 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              {/* Copyright */}
              <p className="text-sm text-muted-foreground flex items-center gap-1">
                © {currentYear} Made with <Heart className="w-4 h-4 text-primary fill-primary" /> by Mohankumar N
              </p>

              {/* Social Links */}
              <div className="flex gap-4">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full hover:bg-primary/10 border border-border hover:border-primary transition-all duration-300 hover:scale-110"
                  aria-label="GitHub"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full hover:bg-primary/10 border border-border hover:border-primary transition-all duration-300 hover:scale-110"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="mailto:mohannatarajan1697@gmail.com"
                  className="p-2 rounded-full hover:bg-primary/10 border border-border hover:border-primary transition-all duration-300 hover:scale-110"
                  aria-label="Email"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
