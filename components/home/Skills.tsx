'use client';

const Skills = () => {
  // A flat list of all skills/technologies for maximum density
  const allSkills = [
    { name: 'React', accent: 'var(--cyan)' },
    { name: 'Next.js', accent: 'var(--color-text)' },
    { name: 'TypeScript', accent: '#3B82F6' },
    { name: 'Node.js', accent: 'var(--neon-green)' },
    { name: 'MongoDB', accent: 'var(--neon-green)' },
    { name: 'PostgreSQL', accent: '#336791' },
    { name: 'React Native', accent: 'var(--cyan)' },
    { name: 'Expo', accent: 'var(--violet-bright)' },
    { name: 'Tailwind CSS', accent: 'var(--cyan)' },
    { name: 'Figma', accent: 'var(--gold)' },
    { name: 'AWS', accent: 'var(--gold)' },
    { name: 'GraphQL', accent: '#E10098' },
    { name: 'Redux', accent: 'var(--violet-bright)' },
    { name: 'Docker', accent: '#2496ED' },
  ];

  return (
    <section id="skills" className="py-8 sm:py-12 border-y" style={{ backgroundColor: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-6 sm:gap-8">
        
        {/* Compact Header */}
        <div className="shrink-0 flex items-center gap-4">
          <span className="text-[10px] sm:text-xs font-bold font-mono uppercase tracking-widest" style={{ color: 'var(--color-text-faint)' }}>
            // Tech Arsenal
          </span>
          <div className="hidden md:block w-px h-8" style={{ background: 'var(--color-border)' }}></div>
        </div>

        {/* Dense Marquee Wrapper */}
        <div className="w-full overflow-hidden relative flex items-center">
          {/* Fading Edges */}
          <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-24 z-10" style={{ background: 'linear-gradient(to right, var(--color-bg-secondary), transparent)' }}></div>
          <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-24 z-10" style={{ background: 'linear-gradient(to left, var(--color-bg-secondary), transparent)' }}></div>
          
          <div className="flex w-max gap-3 sm:gap-4 px-4 whitespace-nowrap animate-[scroll_25s_linear_infinite]">
            {[...allSkills, ...allSkills, ...allSkills].map((tech, i) => (
              <div key={i} 
                   className="flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-300 hover:bg-[var(--color-bg-card)]"
                   style={{ border: '1px solid var(--color-border)', color: 'var(--color-text-muted)' }}>
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full" style={{ background: tech.accent, boxShadow: `0 0 8px ${tech.accent}` }}></div>
                {tech.name}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Skills;