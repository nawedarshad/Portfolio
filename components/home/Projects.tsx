'use client';

import { FiArrowUpRight, FiGithub, FiExternalLink, FiBox, FiCpu, FiLayers } from 'react-icons/fi';

const Projects = () => {
  const projects = [
    {
      title: 'Edulama',
      category: 'EdTech Startup',
      link: 'https://www.edulama.com',
      description: 'A next-generation educational platform architected for scalability. Complete with integrated mentorship, interactive courses, and real-time student tracking all housed within a single cohesive ecosystem.',
      status: '🔨 In Development',
      statusColor: 'var(--cyan)',
      gradient: 'from-[#0284C7] to-[#00F5FF] dark:from-[#00F5FF] dark:to-[#0080FF]',
      accentColor: 'var(--cyan)',
      metrics: [{ label: 'Stage', value: 'Building' }, { label: 'Stack', value: 'Next.js + Node' }, { label: 'Type', value: 'Startup' }],
      icon: <FiLayers className="w-8 h-8" />
    },
    {
      title: 'Kangril',
      category: 'Web Application',
      link: 'https://kangril.vercel.app',
      description: 'A modern, high-performance web application engineered from the ground up to deliver lightning-fast load times and seamless state management using the latest frontend standards.',
      status: '🚀 Live',
      statusColor: 'var(--neon-green)',
      gradient: 'from-[#6D28D9] to-[#A855F7] dark:from-[#A855F7] dark:to-[#7C3AED]',
      accentColor: 'var(--violet-bright)',
      metrics: [{ label: 'Status', value: 'Production' }, { label: 'Stack', value: 'React' }],
      icon: <FiBox className="w-8 h-8" />
    },
    {
      title: 'Safe Plus Academy',
      category: 'EdTech LMS',
      link: 'https://www.safeplusacademy.com',
      description: 'A comprehensive Learning Management System built specifically for coaching institutes. Features end-to-end student administration, course delivery pipelines, and live class integration.',
      status: '✅ Live & Maintained',
      statusColor: 'var(--neon-green)',
      gradient: 'from-[#16A34A] to-[#00FF88] dark:from-[#00FF88] dark:to-[#00B894]',
      accentColor: 'var(--neon-green)',
      metrics: [{ label: 'Status', value: 'Legacy Live' }, { label: 'Stack', value: 'MERN' }],
      icon: <FiCpu className="w-8 h-8" />
    },
  ];

  return (
    <section id="projects" className="py-20 sm:py-32 overflow-hidden" style={{ backgroundColor: 'var(--color-bg)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 sm:mb-24 gap-8 border-b pb-8 sm:pb-12" style={{ borderColor: 'var(--color-border)' }}>
          <div className="max-w-2xl">
            <span className="badge-neon mb-4 sm:mb-6 inline-flex" style={{ background: 'var(--gold-dim, rgba(245,158,11,0.1))', border: '1px solid var(--color-border-card)', color: 'var(--gold)' }}>
              Ventures & Builds
            </span>
            <h2 className="text-4xl sm:text-7xl font-bold tracking-tighter mb-4 sm:mb-6" style={{ color: 'var(--color-text)' }}>
              Products I&apos;ve{' '}
              <span className="bg-clip-text text-transparent" style={{ backgroundImage: 'linear-gradient(135deg, var(--gold), #F43F5E)' }}>
                Shipped.
              </span>
            </h2>
            <p className="text-lg sm:text-xl font-light leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
              Real products, live in the world. Each one a lesson in building, scaling, and shipping fast.
            </p>
          </div>
          <a
            href="https://github.com/nawedarshad"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-3 px-6 py-4 rounded-2xl text-sm font-semibold transition-all duration-300 group hover:-translate-y-1"
            style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }}
          >
            <div className="p-2 rounded-lg" style={{ background: 'var(--color-bg-glass)', border: '1px solid var(--color-border)' }}>
              <FiGithub className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </div>
            View GitHub Archives
            <FiArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-current transition-colors" />
          </a>
        </div>

        {/* Alternating Showcase Layout */}
        <div className="flex flex-col gap-20 sm:gap-32">
          {projects.map((project, index) => {
            const isEven = index % 2 === 0;

            return (
              <div key={index} className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 lg:gap-16 items-center group`}>
                
                {/* Visual / Mockup Side */}
                <div className="w-full lg:w-1/2">
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="block relative w-full aspect-[4/3] rounded-[2rem] sm:rounded-[3rem] overflow-hidden transition-transform duration-700 hover:scale-[1.02]"
                     style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border)' }}>
                    
                    {/* Glowing background */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-10 dark:opacity-[0.05] group-hover:opacity-20 dark:group-hover:opacity-10 transition-opacity duration-700`} />
                    
                    {/* Abstract UI representation */}
                    <div className="absolute inset-x-8 -bottom-12 top-12 rounded-t-3xl overflow-hidden shadow-2xl transition-transform duration-700 group-hover:-translate-y-4"
                         style={{ background: 'var(--color-bg)', border: '1px solid var(--color-border-card)' }}>
                      {/* Fake Navbar */}
                      <div className="h-12 border-b flex items-center px-6 gap-2" style={{ borderColor: 'var(--color-border-card)', background: 'var(--color-bg-secondary)' }}>
                        <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                      </div>
                      {/* Fake Content area */}
                      <div className="p-8 flex flex-col gap-6 opacity-30">
                        <div className="flex items-center justify-center w-16 h-16 rounded-2xl" style={{ background: project.accentColor, color: 'white' }}>
                          {project.icon}
                        </div>
                        <div className="w-3/4 h-8 rounded-lg" style={{ background: 'var(--color-border)' }}></div>
                        <div className="w-full h-4 rounded-full" style={{ background: 'var(--color-border)' }}></div>
                        <div className="w-5/6 h-4 rounded-full" style={{ background: 'var(--color-border)' }}></div>
                        <div className="w-full h-32 rounded-xl mt-4" style={{ background: 'var(--color-border-card)' }}></div>
                      </div>
                    </div>
                  </a>
                </div>

                {/* Content Side */}
                <div className="w-full lg:w-1/2 flex flex-col justify-center">
                  <div className="mb-4 sm:mb-6 flex items-center gap-4">
                    <div className="text-xs font-bold uppercase tracking-widest font-mono" style={{ color: project.accentColor }}>
                      0{index + 1} — {project.category}
                    </div>
                    <div className="h-px flex-1" style={{ background: `linear-gradient(90deg, ${project.accentColor}40, transparent)` }}></div>
                  </div>

                  <h3 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6" style={{ color: 'var(--color-text)' }}>
                    {project.title}
                  </h3>
                  
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: project.statusColor, boxShadow: `0 0 10px ${project.statusColor}` }}></div>
                    <span className="text-sm font-bold font-mono tracking-wide" style={{ color: project.statusColor }}>
                      {project.status}
                    </span>
                  </div>

                  <p className="text-base sm:text-lg leading-relaxed mb-10" style={{ color: 'var(--color-text-muted)' }}>
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-4 mb-12">
                    {project.metrics.map((m, mi) => (
                      <div key={mi} className="px-4 py-2 rounded-xl text-sm font-mono flex flex-col gap-1"
                        style={{ background: 'var(--color-bg-glass)', border: '1px solid var(--color-border-card)' }}>
                        <span style={{ color: 'var(--color-text-faint)', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{m.label}</span>
                        <span className="font-bold" style={{ color: 'var(--color-text)' }}>{m.value}</span>
                      </div>
                    ))}
                  </div>

                  <a href={project.link} target="_blank" rel="noopener noreferrer" 
                     className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full font-bold text-sm transition-all duration-300 self-start group/btn hover:-translate-y-1"
                     style={{ background: 'var(--color-bg-card)', border: `1px solid ${project.accentColor}50`, color: 'var(--color-text)' }}>
                    Explore Platform
                    <div className="w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 group-hover/btn:rotate-12"
                         style={{ background: `${project.accentColor}20`, color: project.accentColor }}>
                      <FiArrowUpRight className="w-4 h-4" />
                    </div>
                  </a>
                </div>

              </div>
            );
          })}
        </div>

        {/* Mobile GitHub Button */}
        <div className="mt-20 text-center md:hidden pt-10 border-t" style={{ borderColor: 'var(--color-border)' }}>
          <a href="https://github.com/nawedarshad" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-bold transition-all duration-300"
            style={{ background: 'var(--color-bg-glass)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }}>
            <FiGithub className="w-5 h-5" />
            View GitHub Archives
          </a>
        </div>

      </div>
    </section>
  );
};

export default Projects;