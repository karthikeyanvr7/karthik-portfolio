import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { Button } from './ui/button';
import avatarImage from '../assets/img 2.webp';

const HeroSection = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center relative overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at 30% 20%, hsl(220 18% 12%) 0%, hsl(220 20% 6%) 70%)' }}
    >
      {/* Background grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `linear-gradient(hsl(var(--primary)) 1px, transparent 1px),
                          linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)`,
        backgroundSize: '60px 60px'
      }} />

      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-primary/8 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <div className="container mx-auto px-6 pt-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Content */}
          <div className="order-2 lg:order-1 space-y-8">
            <div className="space-y-4 animate-fade-up">
              <p className="text-primary font-body text-lg font-medium tracking-wide">
                Hello, I'm
              </p>
              <h1 className="heading-xl text-foreground">
                Karthikeyan
                <span className="block text-primary">D.</span>
              </h1>
              <p className="body-lg text-muted-foreground max-w-lg">
                Aspiring <span className="text-foreground font-medium">Software Developer</span> & <span className="text-foreground font-medium">Data Analyst</span> passionate about building impactful solutions with Python, SQL, PowerBI, MongoDB & React.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 animate-fade-up delay-200">
              <Button variant="hero" size="xl" asChild>
                <a href="#contact">
                  <Mail className="mr-2" size={20} />
                  Get In Touch
                </a>
              </Button>
              <Button variant="heroOutline" size="xl" asChild>
                <a href="#projects">View Projects</a>
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-6 animate-fade-up delay-300">
              <span className="text-muted-foreground text-sm font-body">Find me on</span>
              <div className="flex gap-4">
                <a
                  href="https://www.linkedin.com/in/karthikeyan-d-225785324"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors duration-300"
                >
                  <Linkedin size={22} />
                </a>
                <a
                  href="https://github.com/karthikeyanvr7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors duration-300"
                >
                  <Github size={22} />
                </a>
                <a
                  href="mailto:karthikeyan.vr7@gmail.com"
                  className="text-muted-foreground hover:text-primary transition-colors duration-300"
                >
                  <Mail size={22} />
                </a>
              </div>
            </div>
          </div>

          {/* Professional Avatar with KD background */}
          <div className="order-1 lg:order-2 flex flex-col items-center animate-scale-in space-y-5">
            <div className="relative">
              {/* Neon glow effect */}
              <div
                className="absolute inset-0 rounded-full blur-3xl transform scale-110 animate-pulse"
                style={{
                  background:
                    'radial-gradient(circle, rgba(0, 255, 255, 0.4) 0%, rgba(255, 0, 255, 0.3) 50%, rgba(0, 150, 255, 0.2) 100%)',
                }}
              />

              {/* Avatar container with KD background and neon border */}
              <div
                className="relative w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden shadow-2xl"
                style={{
                  boxShadow:
                    '0 0 30px rgba(0, 255, 255, 0.5), 0 0 60px rgba(255, 0, 255, 0.3), inset 0 0 20px rgba(0, 212, 255, 0.2)',
                  padding: '4px',
                  background: 'linear-gradient(45deg, #00ffff, #ff00ff, #00d4ff, #00ffff)',
                  backgroundSize: '200% 200%',
                  animation: 'gradient-shift 3s ease infinite',
                }}
              >
                {/* KD background layer */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span
                    className="font-heading font-black text-[7rem] md:text-[9rem] leading-none"
                    style={{
                      color: '#00ffff',
                      textShadow:
                        '0 0 12px rgba(0, 255, 255, 0.8), 0 0 24px rgba(255, 0, 255, 0.6)',
                      opacity: 0.15,
                      letterSpacing: '-8px',
                    }}
                  >
                    KD
                  </span>
                </div>

                <div className="relative w-full h-full rounded-full overflow-hidden bg-background">
                  <img
                    src={avatarImage}
                    alt="Karthikeyan D"
                    className="w-full h-full object-cover"
                  />
                  {/* Neon inner ring */}
                  <div
                    className="absolute inset-2 rounded-full border-2"
                    style={{ borderColor: 'rgba(0, 255, 255, 0.4)' }}
                  />
                </div>
              </div>

              {/* Decorative neon rings */}
              <div
                className="absolute -inset-4 rounded-full border-2 animate-pulse"
                style={{ borderColor: 'rgba(0, 255, 255, 0.3)' }}
              />
              <div
                className="absolute -inset-8 rounded-full border animate-pulse"
                style={{ borderColor: 'rgba(255, 0, 255, 0.2)' }}
              />
            </div>

            {/* KD label below avatar - Centered with subtle neon glow */}
            <div className="w-full text-center">
              <span
                className="text-5xl md:text-7xl lg:text-8xl font-black inline-block"
                style={{
                  fontFamily: `'Poppins', 'Montserrat', 'Roboto', sans-serif`,
                  background: 'linear-gradient(135deg, #00ffff 0%, #ff00ff 50%, #00d4ff 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  textShadow: '0 0 14px rgba(0,255,255,0.75), 0 0 26px rgba(255,0,255,0.55)',
                  letterSpacing: '3px',
                  fontWeight: 900,
                  filter: 'drop-shadow(0 6px 14px rgba(0,0,0,0.35))',
                }}
              >
                KD
              </span>
              {/* Soft reflection for depth */}
              <div
                aria-hidden
                className="mx-auto mt-1 h-3 w-24 md:w-32 bg-gradient-to-b from-cyan-400/25 via-fuchsia-400/15 to-transparent blur-[10px] rounded-full"
              />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <a href="#about" className="text-muted-foreground hover:text-primary transition-colors">
            <ArrowDown size={24} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
