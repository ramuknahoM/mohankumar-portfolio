import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin, Github, Linkedin, Send } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export const Contact = () => {
  const { ref, isVisible } = useScrollAnimation();
  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'mohannatarajan1697@gmail.com',
      link: 'mailto:mohannatarajan1697@gmail.com'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 7418288117',
      link: 'tel:+917418288117'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Pondicherry, India',
      link: null
    }
  ];

  const socialLinks = [
    {
      icon: Github,
      label: 'GitHub',
      link: 'https://github.com'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      link: 'https://linkedin.com'
    }
  ];

  return (
    <section id="contact" className="py-24 md:py-32 relative" ref={ref}>
      <div className="container mx-auto px-6 md:px-8 lg:px-12 max-w-6xl">
        <div className={`w-full transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Get In Touch</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Let's discuss how we can work together
            </p>
          </div>

          {/* Contact Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {contactInfo.map((info, index) => (
              <Card 
                key={index}
                className="glass hover-lift hover-glow-primary group text-center p-6"
                style={{ background: 'var(--gradient-card)' }}
              >
                <div className="mb-4 mx-auto p-3 rounded-xl bg-gradient-primary w-fit group-hover:animate-glow-pulse">
                  <info.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-sm font-semibold text-muted-foreground mb-2">
                  {info.label}
                </h3>
                {info.link ? (
                  <a 
                    href={info.link}
                    className="text-foreground hover:text-primary transition-colors text-sm"
                  >
                    {info.value}
                  </a>
                ) : (
                  <p className="text-foreground text-sm">{info.value}</p>
                )}
              </Card>
            ))}
          </div>

          {/* CTA Card */}
          <Card className="glass hover-glow-primary p-8 text-center" style={{ background: 'var(--gradient-card)' }}>
            <div className="max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Ready to start a project?
              </h3>
              <p className="text-muted-foreground mb-6">
                I'm always interested in hearing about new projects and opportunities. 
                Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </p>
              
              <div className="flex flex-wrap gap-4 justify-center mb-6">
                <Button 
                  size="lg"
                  onClick={() => window.location.href = 'mailto:mohannatarajan1697@gmail.com'}
                  className="bg-gradient-primary text-primary-foreground hover:shadow-glow transition-all duration-300 hover:scale-105"
                >
                  <Send className="w-5 h-5 mr-2" />
                  Send Email
                </Button>
              </div>

              {/* Social Links */}
              <div className="flex gap-4 justify-center pt-6 border-t border-border/50">
                {socialLinks.map((social, index) => (
                  <a 
                    key={index}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-card hover:bg-primary/10 border border-border hover:border-primary transition-all duration-300 hover:scale-110 hover:shadow-glow"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};
