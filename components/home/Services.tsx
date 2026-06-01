'use client';

import { FiLayout, FiCode, FiSmartphone, FiServer, FiSearch, FiArrowUpRight, FiPenTool } from 'react-icons/fi';

const Services = () => {
  const services = [
    {
      icon: <FiCode />,
      title: 'Full Stack Development',
      description: 'End-to-end web application development — React, Next.js, Node.js, and beyond.',
      accent: 'var(--cyan)',
      tag: 'Core',
    },
    {
      icon: <FiSmartphone />,
      title: 'Mobile App Development',
      description: 'Cross-platform mobile apps with React Native & Expo. iOS & Android in one codebase.',
      accent: 'var(--violet-bright)',
      tag: 'Expanding',
    },
    {
      icon: <FiLayout />,
      title: 'UI/UX Engineering',
      description: 'Pixel-perfect, premium interfaces that convert. Design systems built to scale.',
      accent: 'var(--neon-green)',
      tag: 'Popular',
    },
    {
      icon: <FiServer />,
      title: 'Backend & APIs',
      description: 'Scalable REST & GraphQL APIs, database architecture, and cloud infrastructure.',
      accent: 'var(--gold)',
      tag: 'Production-Grade',
    },
    {
      icon: <FiPenTool />,
      title: 'WordPress & CMS',
      description: 'Custom themes, plugins, and headless CMS solutions for content-heavy platforms.',
      accent: 'var(--cyan)',
      tag: 'Available',
    },
    {
      icon: <FiSearch />,
      title: 'SEO & Performance',
      description: 'Technical SEO, Core Web Vitals optimization, and performance audits that move rankings.',
      accent: 'var(--violet-bright)',
      tag: 'Available',
    },
  ];

  return (
    <section id="services" className="py-16 sm:py-32 overflow-hidden" style={{ backgroundColor: 'var(--color-bg)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <span className="badge-neon mb-4 sm:mb-6 inline-flex" style={{ background: 'var(--cyan-dim)', border: '1px solid var(--color-border-card)', color: 'var(--cyan)' }}>What I Build</span>
          <h2 className="text-3xl sm:text-6xl font-bold tracking-tighter mb-4 sm:mb-6" style={{ color: 'var(--color-text)' }}>
            Services &{' '}
            <span className="bg-clip-text text-transparent" style={{ backgroundImage: 'linear-gradient(135deg, var(--cyan), var(--violet-bright))' }}>
              Capabilities.
            </span>
          </h2>
          <p className="text-base sm:text-xl font-light leading-relaxed px-2 sm:px-0" style={{ color: 'var(--color-text-muted)' }}>
            A founder&apos;s toolkit — I don&apos;t just code features, I engineer products built to scale.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative flex flex-col p-6 sm:p-8 rounded-[2rem] cursor-default transition-all duration-500 hover:-translate-y-2 overflow-hidden"
              style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border-card)' }}
            >
              {/* Card Hover Overlay (Border simulation) */}
              <div className="absolute inset-0 rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                   style={{ border: `1px solid ${service.accent}` }} />

              {/* Neon top accent line */}
              <div className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `linear-gradient(90deg, transparent, ${service.accent}, transparent)` }} />

              {/* Corner arrow */}
              <div className="absolute top-5 sm:top-6 right-5 sm:right-6 opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-y-1 translate-x-1 group-hover:translate-y-0 group-hover:translate-x-0">
                <FiArrowUpRight style={{ color: service.accent }} className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>

              {/* Tag & Icon Row */}
              <div className="mb-6 flex items-start justify-between">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center text-xl sm:text-2xl transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 relative"
                  style={{ color: service.accent, border: '1px solid var(--color-border)' }}>
                  <div className="absolute inset-0 opacity-10 rounded-2xl" style={{ backgroundColor: service.accent }}></div>
                  <div className="relative z-10">{service.icon}</div>
                </div>
                <span className="text-[10px] sm:text-xs font-bold font-mono px-2.5 py-1 rounded-full relative overflow-hidden"
                  style={{ color: service.accent, border: '1px solid var(--color-border-card)' }}>
                  <div className="absolute inset-0 opacity-10" style={{ backgroundColor: service.accent }}></div>
                  <span className="relative z-10">{service.tag}</span>
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3 tracking-tight" style={{ color: 'var(--color-text)' }}>{service.title}</h3>
              <p className="leading-relaxed text-xs sm:text-sm" style={{ color: 'var(--color-text-muted)' }}>{service.description}</p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 sm:mt-16 text-center">
          <p className="text-xs sm:text-sm font-mono" style={{ color: 'var(--color-text-faint)' }}>
            # Need something custom?{' '}
            <a href="mailto:nawedarshad25@gmail.com" className="hover:underline underline-offset-4 transition-all" style={{ color: 'var(--cyan)' }}>
              Let&apos;s architect it together →
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Services;