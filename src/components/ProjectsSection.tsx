import { ExternalLink, Github, Wind, Sun, Droplets, Zap } from 'lucide-react';
import { Button } from './ui/button';
import projectImage from '@/assets/project-energy.jpg';

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-body text-sm font-medium tracking-widest uppercase mb-4">
            My Work
          </p>
          <h2 className="heading-lg text-foreground mb-6">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </div>

        {/* Main Project Card */}
        <div className="max-w-5xl mx-auto">
          <div className="card-glass rounded-2xl overflow-hidden group">
            {/* Project Image */}
            <div className="relative h-64 md:h-80 overflow-hidden">
              <img
                src={projectImage}
                alt="Smart Energy Prediction System Dashboard"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
              
              {/* Project Number */}
              <div className="absolute top-6 left-6">
                <span className="text-sm font-body text-primary font-medium">01<span className="text-muted-foreground">/01</span></span>
              </div>

              {/* Energy Icons */}
              <div className="absolute bottom-6 left-6 flex gap-3">
                <div className="p-2 rounded-lg bg-primary/20 text-primary backdrop-blur-sm">
                  <Wind size={20} />
                </div>
                <div className="p-2 rounded-lg bg-primary/20 text-primary backdrop-blur-sm">
                  <Sun size={20} />
                </div>
                <div className="p-2 rounded-lg bg-primary/20 text-primary backdrop-blur-sm">
                  <Droplets size={20} />
                </div>
                <div className="p-2 rounded-lg bg-primary/20 text-primary backdrop-blur-sm">
                  <Zap size={20} />
                </div>
              </div>
            </div>

            {/* Project Details */}
            <div className="p-8 md:p-10">
              <h3 className="text-3xl font-heading font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                Smart Energy Prediction System
              </h3>

              <p className="text-muted-foreground body-md mb-6 leading-relaxed">
                Developed a comprehensive forecasting system to predict Tamil Nadu's renewable energy generation 
                from 2019–2025. The project utilized multiple machine learning approaches including 
                <span className="text-foreground"> Linear Regression, ARIMA, and LSTM</span> to predict monthly 
                wind, solar, hydro, and total power output with detailed accuracy analysis.
              </p>

              {/* Key Features */}
              <div className="grid md:grid-cols-2 gap-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                  <p className="text-foreground/80 text-sm">Trend-based forecasting with Linear Regression</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                  <p className="text-foreground/80 text-sm">Time-series analysis using ARIMA models</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                  <p className="text-foreground/80 text-sm">Deep learning with LSTM neural networks</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                  <p className="text-foreground/80 text-sm">Comprehensive accuracy comparison analysis</p>
                </div>
              </div>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2 mb-8">
                {['Python', 'Excel', 'ARIMA', 'LSTM', 'Linear Regression', 'Data Visualization'].map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 rounded-full bg-secondary text-foreground text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>

            </div>
          </div>
        </div>

        {/* More Projects Coming */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground body-md">
            More projects coming soon. Stay tuned!
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
