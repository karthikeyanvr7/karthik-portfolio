import { Mail, Phone, Linkedin, Github, MapPin, FileText } from 'lucide-react';
import { Button } from './ui/button';
import resumePdf from '../assets/KARTHIKEYAN D_Doc.pdf';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'karthikeyan.vr7@gmail.com',
    href: 'mailto:karthikeyan.vr7@gmail.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 7373378311',
    href: 'tel:+917373378311',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'karthikeyan-d-225785324',
    href: 'https://www.linkedin.com/in/karthikeyan-d-225785324',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'karthikeyanvr7',
    href: 'https://github.com/karthikeyanvr7',
  },
  {
    icon: FileText,
    label: 'Resume',
    value: 'Resume',
    href: resumePdf,
  },
];

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-body text-sm font-medium tracking-widest uppercase mb-4">
            Get In Touch
          </p>
          <h2 className="heading-lg text-foreground mb-6">
            Let's Work <span className="text-primary">Together</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-6" />
          <p className="text-muted-foreground body-md max-w-2xl mx-auto">
            Want to reach out about a project, collaboration, or just want to say hello? 
            I'd love to hear from you!
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="heading-md text-foreground mb-6">
                Contact <span className="text-primary">Information</span>
              </h3>
              <p className="text-muted-foreground body-md mb-8">
                Feel free to reach out through any of the following channels. 
                I'm always open to discussing new projects and opportunities.
              </p>
            </div>

            {/* Contact Cards */}
            <div className="space-y-4">
              {contactInfo.map((info) =>
                info.label === 'Resume' ? (
                  <div
                    key={info.label}
                    className="flex items-center justify-between gap-4 p-4 card-glass rounded-xl hover:border-primary/50 transition-all duration-300 group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                        <info.icon size={22} />
                      </div>
                      <div>
                        <p className="text-muted-foreground text-sm">{info.label}</p>
                        <p className="text-foreground font-medium group-hover:text-primary transition-colors">
                          {info.value}
                        </p>
                      </div>
                    </div>
                    <Button variant="heroOutline" size="sm" asChild>
                      <a href={info.href} target="_blank" rel="noopener noreferrer" className="cursor-pointer">
                        Resume
                      </a>
                    </Button>
                  </div>
                ) : (
                  <a
                    key={info.label}
                    href={info.href}
                    target={info.href.startsWith('http') ? '_blank' : undefined}
                    rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="flex items-center gap-4 p-4 card-glass rounded-xl hover:border-primary/50 transition-all duration-300 group"
                  >
                    <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                      <info.icon size={22} />
                    </div>
                    <div>
                      <p className="text-muted-foreground text-sm">{info.label}</p>
                      <p className="text-foreground font-medium group-hover:text-primary transition-colors">
                        {info.value}
                      </p>
                    </div>
                  </a>
                )
              )}
            </div>

            {/* Location */}
            <div className="flex items-center gap-3 text-muted-foreground pt-4">
              <MapPin size={20} className="text-primary" />
              <span>Chennai, Tamil Nadu, India</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;
