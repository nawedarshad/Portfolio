'use client';

import { FiMail, FiArrowRight, FiZap } from 'react-icons/fi';

const CTA = () => {
  return (
    <section className="py-16 sm:py-32 relative overflow-hidden" style={{ backgroundColor: 'var(--color-bg-secondary)' }}>
      {/* Background constellation */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-50 dark:opacity-100">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, var(--cyan) 1px, transparent 1px)', backgroundSize: '48px 48px', opacity: 0.1 }} />
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] opacity-[0.08] rounded-full blur-[100px]" style={{ background: 'var(--violet-bright)' }} />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] opacity-[0.06] rounded-full blur-[100px]" style={{ background: 'var(--cyan)' }} />
        {/* Horizontal light bar */}
        <div className="absolute top-1/2 left-0 right-0 h-px opacity-20" style={{ background: 'linear-gradient(90deg, transparent, var(--cyan) 30%, var(--violet-bright) 70%, transparent)' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Main CTA Card */}
        <div className="relative overflow-hidden rounded-[2rem] p-1"
          style={{ background: 'linear-gradient(135deg, var(--cyan-dim), var(--violet-dim, rgba(124,58,237,0.2)), var(--neon-green-dim, rgba(0,255,136,0.1)))' }}>
          <div className="relative rounded-[1.8rem] px-5 sm:px-16 py-10 sm:py-20 text-center overflow-hidden"
            style={{ background: 'var(--color-bg-card)' }}>

            {/* Inner glow orbs */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] opacity-[0.1] rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2" style={{ background: 'var(--violet-bright)' }} />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] opacity-[0.08] rounded-full blur-[100px] -translate-x-1/2 translate-y-1/2" style={{ background: 'var(--cyan)' }} />

            {/* Dot grid */}
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, var(--color-text) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

            <div className="relative z-10">
              {/* Status */}
              <div className="inline-flex items-center gap-2.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-6 sm:mb-10"
                style={{ background: 'var(--neon-green-dim, rgba(0,255,136,0.08))', border: '1px solid rgba(0,255,136,0.25)' }}>
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ background: 'var(--neon-green)' }}></span>
                  <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: 'var(--neon-green)' }}></span>
                </span>
                <span className="text-[10px] sm:text-xs font-bold tracking-widest uppercase font-mono" style={{ color: 'var(--neon-green)' }}>
                  Available for New Ventures
                </span>
              </div>

              {/* Headline */}
              <h2 className="text-3xl sm:text-6xl lg:text-7xl font-bold mb-4 sm:mb-8 tracking-tight leading-[1.1]" style={{ color: 'var(--color-text)' }}>
                Let&apos;s Build an{' '}
                <span className="bg-clip-text text-transparent" style={{ backgroundImage: 'linear-gradient(135deg, var(--cyan), var(--violet-bright), var(--neon-green))', backgroundSize: '200% auto' }}>
                  Empire
                </span>{' '}
                Together.
              </h2>

              <p className="text-sm sm:text-xl mb-8 sm:mb-12 max-w-2xl mx-auto font-light leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                From MVP to scale — I partner with founders and companies who want to move fast and build something that lasts.
                <span className="hidden sm:inline"> Freelance projects, startup equity, or advisory roles.</span>
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-5 justify-center items-center sm:mb-20">
                <a href="mailto:nawedarshad25@gmail.com"
                  className="group w-full sm:w-auto inline-flex items-center justify-center px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-bold text-sm sm:text-lg tracking-wide transition-all duration-300 hover:-translate-y-1 active:scale-95"
                  style={{ background: 'linear-gradient(135deg, var(--cyan), #0080FF)', color: '#FFFFFF', boxShadow: 'var(--glow-cyan)' }}>
                  <FiMail className="mr-3" />
                  Start a Venture Together
                  <FiArrowRight className="ml-3 group-hover:translate-x-1 transition-transform" />
                </a>
                <a href="#contact"
                  className="group w-full sm:w-auto inline-flex items-center justify-center px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-bold text-sm sm:text-lg tracking-wide transition-all duration-300 hover:-translate-y-1 active:scale-95"
                  style={{ background: 'var(--color-bg-glass)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }}>
                  <FiZap className="mr-3" style={{ color: 'var(--cyan)' }} />
                  Schedule a Strategy Call
                </a>
              </div>

              {/* Desktop-only Add-ons (Stats & Trusted By) */}
              <div className="hidden sm:block">
                {/* Stats Strip */}
                <div className="border-t pt-10 sm:pt-12 max-w-4xl mx-auto mt-20" style={{ borderColor: 'var(--color-border)' }}>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-0 divide-y sm:divide-y-0 sm:divide-x" style={{ borderColor: 'var(--color-border)' }}>
                    {[
                      { value: '2+', label: 'Years Building', color: 'var(--cyan)' },
                      { value: '10+', label: 'Products Shipped', color: 'var(--violet-bright)' },
                      { value: '100%', label: 'Client Satisfaction', color: 'var(--neon-green)' },
                    ].map((stat) => (
                      <div key={stat.label} className="text-center px-4 py-2">
                        <div className="text-3xl sm:text-4xl font-bold mb-2" style={{ color: stat.color, textShadow: `0 0 20px ${stat.color}50` }}>
                          {stat.value}
                        </div>
                        <div className="text-[10px] sm:text-sm font-medium uppercase tracking-widest font-mono" style={{ color: 'var(--color-text-faint)' }}>{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Trusted by */}
                <div className="mt-12 sm:mt-16">
                  <p className="text-[10px] sm:text-xs font-mono uppercase tracking-widest mb-4 sm:mb-6" style={{ color: 'var(--color-text-faint)' }}>// built_for[]</p>
                  <div className="flex flex-wrap justify-center gap-4 sm:gap-6 md:gap-12">
                    {['Edulama', 'Kuber Technologies', 'Anshaana', 'Safe Plus Academy', 'Eduvoy'].map((company) => (
                      <div key={company} className="text-xs sm:text-base font-bold font-mono tracking-tight transition-colors duration-200" style={{ color: 'var(--color-text-faint)' }}>
                        {company}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;