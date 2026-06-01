'use client';

import { FiUser, FiMapPin, FiMail, FiPhone, FiCode, FiCpu } from 'react-icons/fi';
import { FaGraduationCap } from 'react-icons/fa';
import Image from 'next/image';

const About = () => {
  const aboutInfo = [
    { icon: <FiUser />, label: 'Name', value: 'Mohammad Nawed Arshad', color: 'var(--cyan)' },
    { icon: <FiMapPin />, label: 'Base', value: 'Kolkata, West Bengal, India', color: 'var(--violet-bright)' },
    { icon: <FiMail />, label: 'Email', value: 'nawedarshad25@gmail.com', color: 'var(--neon-green)' },
    { icon: <FiPhone />, label: 'Phone', value: '+91-7903337982', color: 'var(--gold)' },
    { icon: <FaGraduationCap />, label: 'Degree', value: 'B.Tech CS & AI — Techno India', color: 'var(--cyan)' },
    { icon: <FiCpu />, label: 'Open To', value: 'Collab · Advisory · Freelance', color: 'var(--neon-green)' },
  ];

  const openTo = ['Collab', 'Advisory', 'Freelance', 'Startup Equity'];

  return (
    <section id="about" className="relative py-24 sm:py-32 overflow-hidden" style={{ backgroundColor: 'var(--color-bg)' }}>
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, rgba(124,58,237,0.08) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#7C3AED] opacity-[0.04] rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-20">
          <span className="badge-neon mb-6 inline-flex">Founder&apos;s Story</span>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6" style={{ color: 'var(--color-text)' }}>
            Engineer by Trade,{' '}
            <span className="bg-clip-text text-transparent" style={{ backgroundImage: 'linear-gradient(135deg, var(--violet-bright), var(--cyan))' }}>
              Builder by Nature.
            </span>
          </h2>
          <p className="text-lg md:text-xl font-light leading-relaxed px-4 md:px-0" style={{ color: 'var(--color-text-muted)' }}>
            I don&apos;t just write code — I build ventures. Currently architecting Edulama while shipping client products that scale.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 md:gap-16 items-start">

          {/* Left: Profile Image (Desktop Only) */}
          <div className="hidden lg:block lg:col-span-5 relative group">
            <div className="relative w-full aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl"
              style={{ border: '1px solid var(--color-border)', boxShadow: 'var(--glow-cyan)' }}>
              <Image
                src="/profile.png"
                alt="Nawed Arshad — Engineer & Entrepreneur"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                priority
              />
              {/* Image Overlay */}
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, var(--color-bg) 0%, transparent 50%)' }} />

              {/* Current Venture Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl"
                style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border-card)', backdropFilter: 'blur(20px)' }}>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-mono mb-1 uppercase tracking-widest" style={{ color: 'var(--color-text-faint)' }}>Current Venture</div>
                    <div className="text-lg font-bold" style={{ color: 'var(--color-text)' }}>Edulama</div>
                    <div className="text-xs font-mono mt-0.5" style={{ color: 'var(--neon-green)' }}>In Development</div>
                  </div>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: 'var(--cyan-dim)', border: '1px solid var(--color-border)' }}>
                    <FiCode className="w-5 h-5" style={{ color: 'var(--cyan)' }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Neon ring decoration */}
            <div className="absolute -inset-1 rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
              style={{ background: 'linear-gradient(135deg, rgba(0,245,255,0.1), rgba(124,58,237,0.1))', filter: 'blur(1px)' }} />
          </div>

          {/* Right: Info */}
          <div className="lg:col-span-7 space-y-8 md:space-y-10">

            {/* Mobile-Only Compact Profile Row */}
            <div className="lg:hidden flex items-center gap-5 px-4 mb-2">
              <div className="w-24 h-24 rounded-2xl overflow-hidden relative shrink-0" style={{ border: '1px solid var(--color-border)', boxShadow: 'var(--glow-cyan)' }}>
                <Image src="/profile.png" alt="Nawed Arshad" fill className="object-cover" priority />
              </div>
              <div className="flex flex-col justify-center">
                <div className="text-[10px] font-mono mb-1 uppercase tracking-widest" style={{ color: 'var(--color-text-faint)' }}>Current Venture</div>
                <div className="text-xl font-bold leading-tight" style={{ color: 'var(--color-text)' }}>Edulama</div>
                <div className="text-[10px] font-mono mt-1 px-2 py-0.5 rounded-md inline-block w-fit" style={{ background: 'var(--cyan-dim)', color: 'var(--neon-green)', border: '1px solid var(--color-border-card)' }}>
                  Building Now
                </div>
              </div>
            </div>

            {/* Mission Statement (Hidden on very small screens to save space) */}
            <div className="hidden sm:block p-5 md:p-6 rounded-2xl font-[family-name:var(--font-mono)] text-sm mx-4 md:mx-0"
              style={{ background: 'var(--terminal-bg)', border: '1px solid var(--terminal-border)', boxShadow: 'var(--terminal-shadow)' }}>
              <div className="mb-3 text-xs uppercase tracking-widest" style={{ color: 'var(--color-text-faint)' }}>// mission.js</div>
              <p style={{ color: 'var(--terminal-out)' }}><span style={{ color: 'var(--violet-bright)' }}>const</span> <span style={{ color: 'var(--cyan)' }}>mission</span> = <span style={{ color: 'var(--gold)' }}>&quot;Build products that&apos;</span></p>
              <p style={{ color: 'var(--terminal-out)' }} className="pl-4"><span style={{ color: 'var(--gold)' }}>matter, scale fast, and</span></p>
              <p style={{ color: 'var(--terminal-out)' }} className="pl-4"><span style={{ color: 'var(--gold)' }}>create real-world impact.&quot;</span><span style={{ color: 'var(--color-text)' }}>;</span></p>
              <p className="mt-3" style={{ color: 'var(--color-text-muted)' }}><span style={{ color: 'var(--violet-bright)' }}>export default</span> <span style={{ color: 'var(--cyan)' }}>mission</span><span style={{ color: 'var(--color-text)' }}>;</span></p>
            </div>

            <p className="text-base sm:text-lg leading-relaxed px-4 md:px-0" style={{ color: 'var(--color-text-muted)' }}>
              I&apos;m a B.Tech CS & AI student turned founder who started building for clients at 21.
              With hands-on experience across React, Next.js, Node.js, and mobile (React Native + Expo),
              I ship full products — not just components.
            </p>

            {/* Info Grid */}
            <div className="grid grid-cols-2 gap-2 sm:gap-3 px-4 md:px-0">
              {aboutInfo.map((info, index) => (
                <div
                  key={index}
                  className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4 p-3 sm:p-4 rounded-xl transition-all duration-300 hover:-translate-y-0.5"
                  style={{ background: 'var(--color-bg-glass)', border: '1px solid var(--color-border)' }}
                >
                  <div className="flex-shrink-0 opacity-90" style={{ color: info.color }}>
                    {info.icon}
                  </div>
                  <div>
                    <dt className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest font-mono" style={{ color: 'var(--color-text-faint)' }}>{info.label}</dt>
                    <dd className="mt-0.5 text-xs sm:text-sm font-semibold truncate" style={{ color: 'var(--color-text)' }} title={info.value}>{info.value}</dd>
                  </div>
                </div>
              ))}
            </div>

            {/* Open To chips */}
            <div className="pt-6 px-4 md:px-0" style={{ borderTop: '1px solid var(--color-border)' }}>
              <h4 className="text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-5 font-mono" style={{ color: 'var(--color-text-faint)' }}>// open_to[]</h4>
              <div className="flex flex-wrap gap-2">
                {openTo.map((item) => (
                  <span key={item}
                    className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200"
                    style={{ background: 'var(--cyan-dim)', border: '1px solid var(--color-border-card)', color: 'var(--cyan)', boxShadow: '0 0 10px var(--cyan-dim)' }}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;