'use client';

import { useState, useEffect } from 'react';

const Skills = () => {
  const [progress, setProgress] = useState({
    frontend: 0,
    backend: 0,
    wordpress: 0,
    seo: 0,
    graphics: 0,
    software: 0
  });

  const skills = [
    { name: 'Frontend', key: 'frontend', value: 95, color: 'from-gray-200 to-gray-50' },
    { name: 'Backend', key: 'backend', value: 85, color: 'from-gray-200 to-gray-50' },
    { name: 'WordPress', key: 'wordpress', value: 75, color: 'from-gray-200 to-gray-50' },
    { name: 'SEO', key: 'seo', value: 60, color: 'from-gray-200 to-gray-50' },
    { name: 'Graphic Designing', key: 'graphics', value: 75, color: 'from-gray-200 to-gray-50' },
    { name: 'Software Development', key: 'software', value: 85, color: 'from-gray-200 to-gray-50' }
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setProgress({
        frontend: 80,
        backend: 70,
        wordpress: 85,
        seo: 80,
        graphics: 90,
        software: 75
      });
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="skills" className="py-24 sm:py-32 bg-white dark:bg-black transition-colors duration-500 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-24">
          <span className="inline-flex items-center px-3 py-1 rounded-full border border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-400 text-xs font-bold tracking-wider uppercase mb-6">
            Skills
          </span>
          <h2 className="text-4xl sm:text-6xl font-bold tracking-tighter text-gray-900 dark:text-white mb-6">
            My Expertise.
          </h2>
          <p className="text-xl text-gray-500 dark:text-gray-400 font-light leading-relaxed">
            A comprehensive skill set built through years of practice and project experience.
          </p>
        </div>

        {/* Skills Grid - Dashboard Style */}
        <div className="grid md:grid-cols-2 gap-x-12 gap-y-10 mb-24">
          {skills.map((skill, index) => (
            <div key={index} className="group">
              <div className="flex justify-between items-end mb-3">
                <span className="text-lg font-bold text-gray-900 dark:text-white tracking-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {skill.name}
                </span>
                <span className={`text-base font-bold text-transparent bg-clip-text bg-gradient-to-r ${skill.color} tabular-nums`}>
                  {progress[skill.key as keyof typeof progress]}%
                </span>
              </div>
              
              {/* Progress Bar Container */}
              <div className="relative h-4 w-full bg-gray-100 dark:bg-white/10 rounded-full overflow-hidden shadow-inner">
                {/* Background Track Pattern (Subtle Detail) */}
                <div className="absolute inset-0 opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"></div>
                
                {/* Active Bar */}
                <div 
                  className={`absolute top-0 left-0 h-full rounded-full bg-gradient-to-r ${skill.color} shadow-lg shadow-current opacity-90 transition-all duration-[1500ms] cubic-bezier(0.22, 1, 0.36, 1)`}
                  style={{ 
                    width: `${progress[skill.key as keyof typeof progress]}%` 
                  }}
                >
                  {/* Glare Effect on Bar */}
                  <div className="absolute top-0 right-0 bottom-0 w-px bg-white/50 blur-[1px]"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tech Stack - App Store Style Tags */}
        <div className="border-t border-gray-100 dark:border-white/10 pt-16">
          <h3 className="text-2xl font-bold text-center text-gray-900 dark:text-white mb-10 tracking-tight">
            Technical Stack
          </h3>
          
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {['React', 'Next.js', 'TypeScript', 'Node.js', 'MongoDB', 'Express', 'Tailwind CSS', 'Git', 'Figma', 'AWS', 'Docker', 'Jest'].map((tech) => (
              <div 
                key={tech}
                className="group relative px-6 py-3 rounded-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-sm font-semibold text-gray-600 dark:text-gray-300 hover:text-white dark:hover:text-black transition-all duration-300 overflow-hidden cursor-default"
              >
                {/* Hover Fill Effect */}
                <div className="absolute inset-0 bg-gray-900 dark:bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                
                {/* Text (Relative to sit on top of fill) */}
                <span className="relative z-10">{tech}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;