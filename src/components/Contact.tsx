import { Card } from '@/components/ui/card';
import { Mail, Phone, MapPin, Github, Linkedin } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { ContactForm } from './ContactForm';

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
      link: 'https://github.com/ramuknahoM'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      link: 'https://www.linkedin.com/in/mohankumar-n-2296b0194/'
    }
  ];

  return (
    <section id="contact" className="py-24 md:py-32 relative" ref={ref}>
      <div className="container mx-auto px-6 md:px-8 lg:px-12 max-w-6xl">
        <div className={`w-full transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Let's Connect</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Have a project in mind or just want to chat? I'm always excited to collaborate on innovative ideas and challenging projects.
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

          {/* Contact Form and Social Links */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <ContactForm />
            </div>

            {/* Social & Info Card */}
            <div className="space-y-6">
              <Card className="glass p-6 hover-glow-accent" style={{ background: 'var(--gradient-card)' }}>
                <h3 className="text-xl font-bold mb-4 gradient-text">
                  Connect With Me
                </h3>
                <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                  Let's build something amazing together. Reach out through any platform below, and I'll get back to you faster than a deployed serverless function!
                </p>
                
                {/* Social Links */}
                <div className="space-y-3">
                  {socialLinks.map((social, index) => (
                    <a 
                      key={index}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 hover:bg-primary/10 border border-border hover:border-primary transition-all duration-300 hover:translate-x-2 group"
                    >
                      <div className="p-2 rounded-lg bg-gradient-primary group-hover:animate-glow-pulse">
                        <social.icon className="w-4 h-4 text-primary-foreground" />
                      </div>
                      <span className="text-sm font-medium">{social.label}</span>
                    </a>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
