'use client';

import { FiBriefcase, FiCalendar } from 'react-icons/fi';

const Resume = () => {
  const education = [
    {
      date: '2020',
      title: 'Intermediate (12th Grade)',
      institution: "ST Mary's English High School",
      description: 'Completed 12th with a strong academic foundation that sparked my passion for technology and problem-solving.',
      accent: 'var(--cyan)',
      dim: 'var(--cyan-dim)',
      glow: 'var(--glow-cyan)',
    },
    {
      date: '2021–2025',
      title: 'B.Tech in Computer Science & Artificial Intelligence',
      institution: 'Techno India University',
      description: 'Pursuing cutting-edge curriculum in CS & AI — the academic backbone for everything I build.',
      accent: 'var(--cyan)',
      dim: 'var(--cyan-dim)',
      glow: 'var(--glow-cyan)',
    },
  ];

  const experience = [
    {
      date: '2025',
      title: 'Android Developer',
      company: 'Kuber Technologies',
      description: 'Building a production-grade OTT streaming platform with React Native, Expo, and HLS video pipelines.',
      accent: 'var(--violet-bright)',
      dim: 'var(--violet-dim)',
      glow: 'var(--glow-violet)',
    },
    {
      date: '2024',
      title: 'MERN Stack Developer',
      company: 'Anshaana',
      description: 'Architected frontend and backend of a Learning Management System serving hundreds of students.',
      accent: 'var(--violet-bright)',
      dim: 'var(--violet-dim)',
      glow: 'var(--glow-violet)',
    },
    {
      date: '2024',
      title: 'Full Stack Developer',
      company: 'Safe Plus Academy',
      description: 'End-to-end development of a coaching institute platform — from database to deployment.',
      accent: 'var(--violet-bright)',
      dim: 'var(--violet-dim)',
      glow: 'var(--glow-violet)',
    },
    {
      date: '2023–2024',
      title: 'UI/UX & Graphics Designer',
      company: 'Eduvoy',
      description: 'Designed visual identity, marketing assets, and interface systems for the EdTech brand.',
      accent: 'var(--violet-bright)',
      dim: 'var(--violet-dim)',
      glow: 'var(--glow-violet)',
    },
  ];

  return (
    <section id="resume" className="py-16 sm:py-32 relative overflow-hidden" style={{ backgroundColor: 'var(--color-bg-secondary)' }}>
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none opacity-50 dark:opacity-100">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, var(--violet-bright) 1px, transparent 1px)', backgroundSize: '64px 64px', opacity: 0.1 }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-[0.03] rounded-full blur-[120px]" style={{ backgroundColor: 'var(--violet-bright)' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <span className="badge-neon mb-4 sm:mb-6 inline-flex" style={{ background: 'var(--violet-dim)', border: '1px solid var(--color-border-card)', color: 'var(--violet-bright)' }}>Journey & Ventures</span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mb-4 sm:mb-6" style={{ color: 'var(--color-text)' }}>
            From Student to{' '}
            <span className="bg-clip-text text-transparent" style={{ backgroundImage: 'linear-gradient(135deg, var(--violet-bright), var(--cyan))' }}>
              Founder.
            </span>
          </h2>
          <p className="text-base sm:text-xl font-light leading-relaxed px-2 sm:px-0" style={{ color: 'var(--color-text-muted)' }}>
            The milestones, ventures, and companies that shaped how I build.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 sm:gap-16 lg:gap-24">

          {/* Education */}
          <div>
            <div className="flex items-center mb-8 sm:mb-12">
              <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl mr-4 sm:mr-5"
                style={{ background: 'var(--cyan-dim)', border: '1px solid var(--color-border)' }}>
                <FiCalendar className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: 'var(--cyan)' }} />
              </div>
              <div>
                <div className="text-[10px] sm:text-xs font-mono mb-0.5 uppercase tracking-widest" style={{ color: 'var(--color-text-faint)' }}>// education</div>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight" style={{ color: 'var(--color-text)' }}>Academic Path</h3>
              </div>
            </div>

            <div className="space-y-6 sm:space-y-8 relative">
              <div className="absolute left-[19px] sm:left-[23px] top-4 bottom-4 w-px" style={{ background: 'linear-gradient(to bottom, var(--cyan), transparent)' }} />
              {education.map((item, index) => (
                <div key={index} className="relative pl-12 sm:pl-16 group">
                  <div className="absolute left-[12px] sm:left-[14px] top-5 sm:top-6 w-4 h-4 sm:w-5 sm:h-5 rounded-full z-10 transition-all duration-300 group-hover:scale-125"
                    style={{ background: 'var(--color-bg)', border: `3px solid ${item.accent}`, boxShadow: item.glow }} />
                  <div className="p-5 sm:p-7 rounded-2xl transition-all duration-300 group-hover:-translate-y-1"
                    style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border-card)' }}>
                    <span className="inline-block px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold font-mono mb-3 sm:mb-4"
                      style={{ background: item.dim, border: '1px solid var(--color-border-card)', color: item.accent }}>
                      {item.date}
                    </span>
                    <h4 className="text-base sm:text-lg font-bold mb-1 sm:mb-2" style={{ color: 'var(--color-text)' }}>{item.title}</h4>
                    <div className="text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-2 sm:mb-3 font-mono" style={{ color: 'var(--color-text-faint)' }}>{item.institution}</div>
                    <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div>
            <div className="flex items-center mb-8 sm:mb-12">
              <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl mr-4 sm:mr-5"
                style={{ background: 'var(--violet-dim)', border: '1px solid var(--color-border)' }}>
                <FiBriefcase className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: 'var(--violet-bright)' }} />
              </div>
              <div>
                <div className="text-[10px] sm:text-xs font-mono mb-0.5 uppercase tracking-widest" style={{ color: 'var(--color-text-faint)' }}>// experience</div>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight" style={{ color: 'var(--color-text)' }}>Work & Ventures</h3>
              </div>
            </div>

            <div className="space-y-6 sm:space-y-8 relative">
              <div className="absolute left-[19px] sm:left-[23px] top-4 bottom-4 w-px" style={{ background: 'linear-gradient(to bottom, var(--violet-bright), transparent)' }} />
              {experience.map((item, index) => (
                <div key={index} className="relative pl-12 sm:pl-16 group">
                  <div className="absolute left-[12px] sm:left-[14px] top-5 sm:top-6 w-4 h-4 sm:w-5 sm:h-5 rounded-full z-10 transition-all duration-300 group-hover:scale-125"
                    style={{ background: 'var(--color-bg)', border: `3px solid ${item.accent}`, boxShadow: item.glow }} />
                  <div className="p-5 sm:p-7 rounded-2xl transition-all duration-300 group-hover:-translate-y-1"
                    style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border-card)' }}>
                    <span className="inline-block px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold font-mono mb-3 sm:mb-4"
                      style={{ background: item.dim, border: '1px solid var(--color-border-card)', color: item.accent }}>
                      {item.date}
                    </span>
                    <h4 className="text-base sm:text-lg font-bold mb-1 sm:mb-2" style={{ color: 'var(--color-text)' }}>{item.title}</h4>
                    <div className="text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-2 sm:mb-3 font-mono" style={{ color: 'var(--color-text-faint)' }}>&lt;{item.company} /&gt;</div>
                    <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>{item.description}</p>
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

export default Resume;