'use client';

import { useState, useEffect } from 'react';
import { FiArrowRight, FiGithub, FiZap, FiCode, FiBox, FiStar } from 'react-icons/fi';

const ROLES = ['Full Stack Engineer', 'Product Builder', 'Startup Founder', 'Tech Entrepreneur'];

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [terminalLines, setTerminalLines] = useState<string[]>([]);

  const TERMINAL_SEQUENCE = [
    '$ whoami',
    '> Nawed Arshad — Builder & Engineer',
    '$ ls ./ventures',
    '> edulama/  kangril/  safeplusacademy/',
    '$ cat ./status.json',
    '> { "open_to": "partnerships", "building": true }',
  ];

  useEffect(() => {
    const current = ROLES[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;
    if (!isDeleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 70);
    } else if (!isDeleting && displayed.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
    } else if (isDeleting && displayed.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, roleIndex]);

  useEffect(() => {
    const delays = [400, 900, 1400, 1900, 2400, 2900];
    const timers = TERMINAL_SEQUENCE.map((line, i) =>
      setTimeout(() => setTerminalLines((prev) => [...prev, line]), delays[i])
    );
    return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden" style={{ backgroundColor: 'var(--color-bg)' }}>

      {/* ---- Ambient Orbs (shared) ---- */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] rounded-full opacity-[0.07] blur-[120px] animate-blob" style={{ backgroundColor: 'var(--violet-bright)' }} />
        <div className="absolute top-[30%] right-[-15%] w-[60vw] h-[60vw] rounded-full opacity-[0.05] blur-[120px] animate-blob animation-delay-2000" style={{ backgroundColor: 'var(--cyan)' }} />
        <div className="absolute bottom-[-10%] left-[20%] w-[50vw] h-[50vw] rounded-full opacity-[0.04] blur-[100px] animate-blob animation-delay-4000" style={{ backgroundColor: 'var(--neon-green)' }} />
      </div>

      {/* Grid Dots */}
      <div className="absolute inset-0 opacity-30"
        style={{ backgroundImage: 'radial-gradient(circle, rgba(0,245,255,0.12) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      {/* ================================================================
          MOBILE LAYOUT — Centered portrait card
      ================================================================ */}
      <div className="relative z-10 w-full px-5 pt-20 pb-32 flex flex-col items-center md:hidden">

        {/* Profile avatar ring */}
        <div className="relative mb-6">
          <div className="w-28 h-28 rounded-full p-[2px] animate-neon-pulse"
            style={{ background: 'linear-gradient(135deg, var(--cyan), var(--violet-bright), var(--neon-green))' }}>
            <div className="w-full h-full rounded-full flex items-center justify-center text-4xl font-black"
              style={{ background: 'var(--color-bg)', color: 'var(--color-text)' }}>
              NA
            </div>
          </div>
          <div className="absolute -bottom-1 -right-1 flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold"
            style={{ background: 'rgba(0,255,136,0.12)', border: '1px solid rgba(0,255,136,0.35)', color: 'var(--neon-green)' }}>
            <span className="w-1.5 h-1.5 rounded-full animate-ping inline-block" style={{ backgroundColor: 'var(--neon-green)' }} />
            Live
          </div>
        </div>

        <div className="text-center mb-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-3 text-[10px] font-bold uppercase tracking-widest"
            style={{ background: 'rgba(0,255,136,0.08)', border: '1px solid rgba(0,255,136,0.25)', color: 'var(--neon-green)', fontFamily: 'var(--font-mono)' }}>
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ backgroundColor: 'var(--neon-green)' }}></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5" style={{ backgroundColor: 'var(--neon-green)' }}></span>
            </span>
            Open to Partnerships
          </div>

          <h1 className="text-4xl font-black tracking-tight leading-tight mb-2">
            <span style={{ color: 'var(--color-text)' }}>Nawed </span>
            <span className="bg-clip-text text-transparent" style={{ backgroundImage: 'linear-gradient(135deg, var(--cyan) 0%, var(--violet-bright) 50%, var(--neon-green) 100%)' }}>
              Arshad
            </span>
          </h1>

          <div className="flex items-center justify-center gap-1.5 text-base font-semibold min-h-[1.6rem]">
            <span className="font-mono" style={{ color: 'var(--cyan)' }}>&gt;</span>
            <span style={{ color: 'var(--color-text)' }}>{displayed}</span>
            <span className="w-0.5 h-5 animate-cursor inline-block" style={{ backgroundColor: 'var(--cyan)' }} />
          </div>
        </div>

        {/* Short bio */}
        <p className="text-center text-sm leading-relaxed max-w-sm mb-7" style={{ color: 'var(--color-text-muted)' }}>
          Building products from <span className="font-semibold" style={{ color: 'var(--color-text)' }}>zero to revenue</span>.
          Full Stack Engineer with a founder&apos;s mindset.
        </p>

        {/* Stat pills row */}
        <div className="flex items-center gap-3 mb-8 flex-wrap justify-center">
          {[
            { value: '10+', label: 'Projects', color: 'var(--neon-green)', icon: <FiCode className="w-3 h-3" /> },
            { value: '100%', label: 'Retention', color: 'var(--violet-bright)', icon: <FiStar className="w-3 h-3" /> },
            { value: '3', label: 'Ventures', color: 'var(--cyan)', icon: <FiBox className="w-3 h-3" /> },
          ].map((s) => (
            <div key={s.label} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
              style={{ background: 'var(--color-bg-glass)', border: '1px solid var(--color-border)' }}>
              <span style={{ color: s.color }}>{s.icon}</span>
              <span className="text-sm font-black" style={{ color: s.color }}>{s.value}</span>
              <span className="text-xs font-mono" style={{ color: 'var(--color-text-muted)' }}>{s.label}</span>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col gap-3 w-full max-w-xs mb-8">
          <a
            href="mailto:nawedarshad25@gmail.com"
            className="group flex items-center justify-center gap-2 w-full py-4 rounded-2xl font-bold text-sm tracking-wide transition-all duration-300 active:scale-95"
            style={{ background: 'linear-gradient(135deg, var(--cyan), var(--violet-bright))', color: '#FFFFFF', boxShadow: 'var(--glow-cyan)' }}
          >
            Start a Project
            <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#projects"
            className="flex items-center justify-center gap-2 w-full py-4 rounded-2xl font-bold text-sm tracking-wide transition-all duration-300 active:scale-95"
            style={{ background: 'var(--color-bg-glass)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }}
          >
            <FiZap style={{ color: 'var(--cyan)' }} />
            View My Ventures
          </a>
        </div>

        {/* Compact terminal card */}
        <div className="w-full max-w-xs rounded-2xl overflow-hidden"
          style={{ background: 'var(--terminal-bg)', border: '1px solid var(--terminal-border)', backdropFilter: 'blur(20px)', boxShadow: 'var(--terminal-shadow)' }}>
          <div className="flex items-center gap-1.5 px-4 py-2.5" style={{ borderBottom: '1px solid var(--terminal-header-border)', background: 'var(--terminal-header-bg)' }}>
            <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
            <span className="ml-2 text-[10px] font-mono" style={{ color: 'var(--color-text-faint)' }}>nawed@portfolio ~</span>
          </div>
          <div className="p-4 space-y-1.5 font-mono text-xs min-h-[90px]">
            {terminalLines.slice(0, 4).map((line, i) => (
              <div key={i}>
                {line.startsWith('$')
                  ? <p style={{ color: 'var(--terminal-cmd)' }}>{line}</p>
                  : <p className="pl-2" style={{ color: 'var(--terminal-out)' }}>{line}</p>
                }
              </div>
            ))}
            {terminalLines.length < 4 && (
              <span className="inline-block w-1.5 h-3 animate-cursor align-middle" style={{ backgroundColor: 'var(--terminal-cmd)' }} />
            )}
          </div>
        </div>

        {/* GitHub link */}
        <div className="mt-6 flex items-center gap-3">
          <span className="text-[10px] font-mono uppercase tracking-widest" style={{ color: 'var(--color-text-faint)' }}>Find me on</span>
          <a href="https://github.com/nawedarshad" target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all"
            style={{ background: 'var(--color-bg-glass)', border: '1px solid var(--color-border)', color: 'var(--color-text-muted)' }}>
            <FiGithub className="w-3.5 h-3.5" />
            <span className="text-xs font-semibold">GitHub</span>
          </a>
        </div>
      </div>

      {/* ================================================================
          DESKTOP LAYOUT — Two-column (unchanged)
      ================================================================ */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-24 pb-16 w-full hidden md:block">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left: Hero Copy */}
          <div className="flex flex-col items-start">
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full mb-8"
              style={{ background: 'rgba(0,255,136,0.08)', border: '1px solid rgba(0,255,136,0.25)' }}>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ backgroundColor: 'var(--neon-green)' }}></span>
                <span className="relative inline-flex rounded-full h-2 w-2" style={{ backgroundColor: 'var(--neon-green)' }}></span>
              </span>
              <span className="text-xs font-bold tracking-widest uppercase font-[family-name:var(--font-mono)]" style={{ color: 'var(--neon-green)' }}>
                Open to Partnerships
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-6">
              <span style={{ color: 'var(--color-text)' }}>I&apos;m </span>
              <span className="bg-clip-text text-transparent" style={{ backgroundImage: 'linear-gradient(135deg, var(--cyan) 0%, var(--violet-bright) 50%, var(--neon-green) 100%)' }}>
                Nawed Arshad
              </span>
            </h1>

            {/* Typewriter */}
            <div className="flex items-center gap-2 text-2xl sm:text-3xl font-semibold mb-8 min-h-[2.5rem]" style={{ color: 'var(--color-text-muted)' }}>
              <span style={{ color: 'var(--cyan)' }}>&gt;</span>
              <span style={{ color: 'var(--color-text)' }}>{displayed}</span>
              <span className="w-0.5 h-7 animate-cursor inline-block" style={{ backgroundColor: 'var(--cyan)' }} />
            </div>

            <p className="text-lg max-w-lg mb-10 leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
              I build products from <span className="font-semibold" style={{ color: 'var(--color-text)' }}>zero to revenue</span>.
              Full Stack Engineer with an entrepreneur&apos;s mindset — shipping scalable, high-impact software for startups and ambitious companies.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="mailto:nawedarshad25@gmail.com"
                className="group inline-flex items-center justify-center px-8 py-4 rounded-full font-bold text-base tracking-wide transition-all duration-300 hover:-translate-y-1 active:scale-95"
                style={{ background: 'linear-gradient(135deg, var(--cyan), var(--violet-bright))', color: '#FFFFFF', boxShadow: 'var(--glow-cyan)' }}>
                Start a Project
                <FiArrowRight className="ml-2.5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#projects"
                className="group inline-flex items-center justify-center px-8 py-4 rounded-full font-bold text-base tracking-wide transition-all duration-300 hover:-translate-y-1 active:scale-95"
                style={{ background: 'var(--color-bg-glass)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }}>
                <FiZap className="mr-2.5" style={{ color: 'var(--cyan)' }} />
                View My Ventures
              </a>
            </div>

            <div className="mt-10 flex items-center gap-4">
              <span className="text-xs font-mono uppercase tracking-widest" style={{ color: 'var(--color-text-faint)' }}>Find me on</span>
              <a href="https://github.com/nawedarshad" target="_blank" rel="noopener noreferrer"
                className="p-2 rounded-lg transition-all duration-200"
                style={{ background: 'var(--color-bg-glass)', border: '1px solid var(--color-border)', color: 'var(--color-text-muted)' }}>
                <FiGithub className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right: Terminal */}
          <div className="relative flex flex-col items-center justify-center">
            <div className="w-full max-w-md rounded-2xl overflow-hidden"
              style={{ background: 'var(--terminal-bg)', border: '1px solid var(--terminal-border)', backdropFilter: 'blur(20px)', boxShadow: 'var(--terminal-shadow)' }}>
              <div className="flex items-center gap-2 px-5 py-3.5" style={{ borderBottom: '1px solid var(--terminal-header-border)', background: 'var(--terminal-header-bg)' }}>
                <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
                <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                <div className="w-3 h-3 rounded-full bg-[#28C840]" />
                <span className="ml-3 text-xs font-[family-name:var(--font-mono)]" style={{ color: 'var(--color-text-faint)' }}>nawed@portfolio ~</span>
              </div>
              <div className="p-6 space-y-2 min-h-[240px] font-[family-name:var(--font-mono)] text-sm">
                {terminalLines.map((line, i) => (
                  <div key={i}>
                    {line.startsWith('$')
                      ? <p style={{ color: 'var(--terminal-cmd)' }}>{line}</p>
                      : <p className="pl-2" style={{ color: 'var(--terminal-out)' }}>{line}</p>
                    }
                  </div>
                ))}
                {terminalLines.length < 6 && (
                  <span className="inline-block w-2 h-4 animate-cursor align-middle" style={{ backgroundColor: 'var(--terminal-cmd)' }} />
                )}
              </div>
            </div>

            {/* Floating badges */}
            <div className="absolute -top-6 -right-6 px-4 py-3 rounded-2xl animate-float"
              style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border-card)', boxShadow: 'var(--glow-green)' }}>
              <div className="text-xl font-bold" style={{ color: 'var(--neon-green)' }}>10+</div>
              <div className="text-xs font-mono" style={{ color: 'var(--color-text-muted)' }}>Projects</div>
            </div>
            <div className="absolute -bottom-6 -left-6 px-4 py-3 rounded-2xl animate-float animation-delay-1000"
              style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border-card)', boxShadow: 'var(--glow-violet)' }}>
              <div className="text-xl font-bold" style={{ color: 'var(--violet-bright)' }}>100%</div>
              <div className="text-xs font-mono" style={{ color: 'var(--color-text-muted)' }}>Retention</div>
            </div>
            <div className="absolute top-1/2 -right-10 -translate-y-1/2 px-4 py-3 rounded-2xl animate-float animation-delay-400"
              style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border-card)', boxShadow: 'var(--glow-cyan)' }}>
              <div className="text-xl font-bold" style={{ color: 'var(--cyan)' }}>2+</div>
              <div className="text-xs font-mono" style={{ color: 'var(--color-text-muted)' }}>Years</div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="mt-16 flex justify-center opacity-40 hover:opacity-100 transition-opacity duration-300">
          <div className="flex flex-col items-center gap-2">
            <div className="text-xs font-mono tracking-widest uppercase" style={{ color: 'var(--color-text-faint)' }}>Scroll</div>
            <div className="w-px h-10" style={{ background: 'linear-gradient(to bottom, var(--cyan), transparent)' }} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;