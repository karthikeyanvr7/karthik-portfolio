import { Code2, Database, BarChart3, Server, Layout, GitBranch } from 'lucide-react';

const skills = [
  {
    name: 'Python',
    level: 85,
    icon: Code2,
    description: 'Data analysis, ML models, automation scripts',
  },
  {
    name: 'SQL',
    level: 80,
    icon: Database,
    description: 'Complex queries, database design, optimization',
  },
  {
    name: 'PowerBI',
    level: 75,
    icon: BarChart3,
    description: 'Interactive dashboards, data visualization',
  },
  {
    name: 'MongoDB',
    level: 70,
    icon: Server,
    description: 'NoSQL database, CRUD operations, aggregation',
  },
  {
    name: 'React',
    level: 70,
    icon: Layout,
    description: 'Frontend development, component architecture',
  },
  {
    name: 'Git & GitHub',
    level: 75,
    icon: GitBranch,
    description: 'Version control, collaboration, CI/CD',
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-body text-sm font-medium tracking-widest uppercase mb-4">
            My Skills
          </p>
          <h2 className="heading-lg text-foreground mb-6">
            Technical <span className="text-primary">Expertise</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className="card-glass rounded-xl p-6 hover:border-primary/50 transition-all duration-500 group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start mb-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  <skill.icon size={24} />
                </div>
              </div>

              <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
                {skill.name}
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                {skill.description}
              </p>

              {/* Progress Bar */}
              <div className="relative h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary to-primary/70 rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${skill.level}%` }}
                />
                {/* Animated glow */}
                <div
                  className="absolute inset-y-0 left-0 bg-primary/30 rounded-full blur-sm"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-6">Also familiar with:</p>
          <div className="flex flex-wrap justify-center gap-3">
            {['Excel', 'ARIMA', 'LSTM', 'Linear Regression', 'Data Visualization', 'Machine Learning', 'REST APIs', 'Tailwind CSS'].map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 rounded-full bg-secondary text-foreground text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-all duration-300 cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
