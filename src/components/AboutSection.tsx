import { GraduationCap, Calendar, MapPin } from 'lucide-react';

const education = [
  {
    degree: 'MCA in Computer Application',
    institution: 'SRM Institute of Science and Technology',
    period: '2024 – 2026',
    status: 'Currently Pursuing',
    location: 'Chennai, India',
  },
  {
    degree: 'BCA in Computer Application',
    institution: 'SRM Institute of Science and Technology',
    period: '2021 – 2024',
    status: 'Completed',
    location: 'Chennai, India',
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-body text-sm font-medium tracking-widest uppercase mb-4">
            About Me
          </p>
          <h2 className="heading-lg text-foreground mb-6">
            Know More <span className="text-primary">About Myself</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Bio */}
          <div className="space-y-6">
            <p className="body-lg text-muted-foreground leading-relaxed">
              I'm <span className="text-foreground font-semibold">Karthikeyan D</span>, an aspiring Software Developer and Data Analyst currently pursuing my Master's in Computer Application at SRM Institute of Science and Technology.
            </p>
            <p className="body-md text-muted-foreground leading-relaxed">
              I'm passionate about everything related to software development, data analysis, and building impactful solutions. I enjoy working on projects that solve real-world problems through beautiful design and efficient code.
            </p>
            <p className="body-md text-muted-foreground leading-relaxed">
              My expertise spans across <span className="text-primary">Python, SQL, PowerBI, MongoDB, and React</span>. I'm constantly learning and exploring new technologies to enhance my skills and deliver innovative solutions.
            </p>
          </div>

          {/* Education Timeline */}
          <div className="space-y-6">
            <h3 className="heading-md text-foreground mb-8">
              Education <span className="text-primary">Timeline</span>
            </h3>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" />

              {education.map((edu, index) => (
                <div key={index} className="relative pl-12 pb-8 last:pb-0">
                  {/* Timeline dot */}
                  <div className="absolute left-2 top-2 w-5 h-5 rounded-full bg-primary border-4 border-background glow-effect" />

                  <div className="card-glass rounded-xl p-6 hover:border-primary/50 transition-all duration-300 group">
                    <div className="flex items-center gap-2 mb-2">
                      <GraduationCap className="text-primary" size={20} />
                      <span className={`text-xs font-medium px-3 py-1 rounded-full ${
                        edu.status === 'Currently Pursuing' 
                          ? 'bg-primary/20 text-primary' 
                          : 'bg-muted text-muted-foreground'
                      }`}>
                        {edu.status}
                      </span>
                    </div>

                    <h4 className="text-xl font-heading font-semibold text-foreground group-hover:text-primary transition-colors">
                      {edu.degree}
                    </h4>
                    <p className="text-foreground/80 font-medium mt-1">{edu.institution}</p>

                    <div className="flex flex-wrap gap-4 mt-4 text-muted-foreground text-sm">
                      <span className="flex items-center gap-1">
                        <Calendar size={14} />
                        {edu.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin size={14} />
                        {edu.location}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
