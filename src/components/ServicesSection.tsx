import { BarChart3, Code, Database, Lightbulb } from 'lucide-react';

const services = [
  {
    icon: BarChart3,
    title: 'Data Analysis & Dashboards',
    description: 'Transform raw data into actionable insights with interactive PowerBI dashboards and comprehensive data analysis.',
    features: ['PowerBI Dashboards', 'Data Visualization', 'Statistical Analysis', 'Report Generation'],
  },
  {
    icon: Code,
    title: 'Software Development',
    description: 'Build robust, scalable software solutions using modern technologies and best practices.',
    features: ['Python Development', 'React Applications', 'API Integration', 'Clean Code'],
  },
  {
    icon: Database,
    title: 'Database Solutions',
    description: 'Design and optimize database structures for efficient data storage and retrieval.',
    features: ['SQL Databases', 'MongoDB', 'Query Optimization', 'Data Modeling'],
  },
  {
    icon: Lightbulb,
    title: 'Predictive Analytics',
    description: 'Leverage machine learning and statistical models to forecast trends and make data-driven decisions.',
    features: ['Time Series Analysis', 'ML Models', 'ARIMA & LSTM', 'Trend Forecasting'],
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-body text-sm font-medium tracking-widest uppercase mb-4">
            What I Offer
          </p>
          <h2 className="heading-lg text-foreground mb-6">
            My <span className="text-primary">Services</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-6" />
          <p className="text-muted-foreground body-md max-w-2xl mx-auto">
            As an aspiring developer and analyst, I'm ready to contribute to entry-level roles 
            in software development and data analysis.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="card-glass rounded-2xl p-8 hover:border-primary/50 transition-all duration-500 group relative overflow-hidden"
            >
              {/* Background accent */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-all duration-500 -translate-y-1/2 translate-x-1/2" />

              <div className="relative">
                {/* Icon */}
                <div className="inline-flex p-4 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 mb-6">
                  <service.icon size={28} />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-heading font-semibold text-foreground mb-4 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground body-md mb-6">
                  {service.description}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-2">
                  {service.features.map((feature) => (
                    <span
                      key={feature}
                      className="px-3 py-1 rounded-full bg-secondary text-foreground/80 text-sm"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Number indicator */}
                <span className="absolute top-0 right-0 text-7xl font-heading font-bold text-muted/30">
                  0{index + 1}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
