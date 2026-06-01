import { FiGithub, FiLinkedin, FiTwitter, FiInstagram, FiArrowUp, FiTerminal } from 'react-icons/fi';

const Footer = () => {
  const footerLinks = {
    Navigate: [
      { name: 'Home', href: '#home' },
      { name: 'About', href: '#about' },
      { name: 'Services', href: '#services' },
      { name: 'Projects', href: '#projects' },
      { name: 'Contact', href: '#contact' },
    ],
    Build: [
      { name: 'Full Stack Dev', href: '#services' },
      { name: 'Mobile Apps', href: '#services' },
      { name: 'UI/UX Design', href: '#services' },
      { name: 'Architecture', href: '#services' },
      { name: 'Consulting', href: '#services' },
    ],
    Ventures: [
      { name: 'Edulama', href: 'https://www.edulama.com' },
      { name: 'Kangril', href: 'https://kangril.vercel.app' },
      { name: 'Safe Plus', href: 'https://www.safeplusacademy.com' },
      { name: 'GitHub', href: 'https://github.com/nawedarshad' },
      { name: 'LinkedIn', href: 'https://linkedin.com/in/nawedarshad' },
    ],
  };

  const socialLinks = [
    { icon: <FiGithub />, href: 'https://github.com/nawedarshad', label: 'GitHub', accent: 'var(--color-text)' },
    { icon: <FiLinkedin />, href: 'https://linkedin.com/in/nawedarshad', label: 'LinkedIn', accent: '#0077b5' },
    { icon: <FiTwitter />, href: 'https://twitter.com/nawedarshad', label: 'Twitter', accent: '#1DA1F2' },
    { icon: <FiInstagram />, href: 'https://instagram.com/nawedarshad', label: 'Instagram', accent: '#E1306C' },
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t" style={{ backgroundColor: 'var(--color-bg-secondary)', borderTopColor: 'var(--color-border)' }}>
      {/* Top glow line */}
      <div className="absolute top-0 left-0 right-0 h-px opacity-50" style={{ background: 'linear-gradient(90deg, transparent, var(--cyan), var(--violet-bright), transparent)' }} />

      {/* Dot bg */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, var(--color-text) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">

        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-12 sm:mb-16">

          {/* Brand */}
          <div className="lg:col-span-2 space-y-6 sm:space-y-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center relative">
                  <div className="absolute inset-0 opacity-10 rounded-lg" style={{ background: 'var(--cyan)' }}></div>
                  <div className="absolute inset-0 rounded-lg" style={{ border: '1px solid var(--cyan)', opacity: 0.2 }}></div>
                  <FiTerminal className="w-4 h-4 relative z-10" style={{ color: 'var(--cyan)' }} />
                </div>
                <span className="text-xl font-bold" style={{ color: 'var(--color-text)' }}>
                  Nawed<span style={{ color: 'var(--cyan)' }}>.</span>
                </span>
              </div>
              <p className="text-sm leading-relaxed max-w-sm font-light" style={{ color: 'var(--color-text-muted)' }}>
                Full Stack Engineer & Entrepreneur building products from zero to revenue.
                Let&apos;s create something that lasts.
              </p>

              {/* Terminal tagline */}
              <div className="mt-4 font-mono text-[10px] sm:text-xs" style={{ color: 'var(--color-text-faint)' }}>
                <span style={{ color: 'var(--cyan)' }}>$ </span>
                <span>building the future, one line at a time</span>
                <span className="w-1.5 h-3.5 inline-block ml-0.5 align-middle animate-cursor" style={{ background: 'var(--cyan)' }} />
              </div>
            </div>

            {/* Newsletter */}
            <div className="space-y-3">
              <h4 className="text-[10px] sm:text-xs font-bold uppercase tracking-widest font-mono" style={{ color: 'var(--color-text)' }}>// stay_updated</h4>
              <div className="flex max-w-sm relative">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="w-full px-5 py-3 rounded-l-full text-sm placeholder:opacity-50 focus:outline-none font-mono transition-colors"
                  style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border)', borderRight: 'none', color: 'var(--color-text)' }}
                />
                <button className="px-5 py-3 rounded-r-full font-bold text-sm transition-opacity hover:opacity-90 relative overflow-hidden group"
                  style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }}>
                  <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity" style={{ background: 'var(--cyan)' }}></div>
                  <span className="relative z-10">Join</span>
                </button>
              </div>
            </div>

            {/* Socials */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="group relative p-2.5 rounded-full transition-all duration-300"
                  style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border)' }}
                >
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none rounded-full" style={{ background: social.accent }}></div>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-full" style={{ border: `1px solid ${social.accent}` }}></div>
                  
                  <div className="w-4 h-4 transition-colors relative z-10" style={{ color: 'var(--color-text-faint)' }}>
                    <div className="group-hover:opacity-0 transition-opacity duration-300 absolute inset-0">{social.icon}</div>
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ color: social.accent }}>{social.icon}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 lg:col-span-3">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h4 className="text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-4 sm:mb-6 font-mono" style={{ color: 'var(--color-text)' }}>
                  <span style={{ color: 'var(--cyan)' }}>// </span>{category.toLowerCase()}
                </h4>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="text-xs sm:text-sm hover:text-[var(--cyan)] transition-colors duration-200 block font-mono"
                        style={{ color: 'var(--color-text-muted)' }}
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t" style={{ borderColor: 'var(--color-border)' }} />

        {/* Contact strip */}
        <div className="flex flex-col md:flex-row gap-4 py-6 sm:py-8 text-[10px] sm:text-xs font-mono">
          <div>
            <span className="uppercase tracking-widest mr-2" style={{ color: 'var(--color-text-faint)' }}>Email //</span>
            <a href="mailto:nawedarshad25@gmail.com" className="hover:text-[var(--cyan)] transition-colors" style={{ color: 'var(--color-text-muted)' }}>nawedarshad25@gmail.com</a>
          </div>
          <div>
            <span className="uppercase tracking-widest mr-2" style={{ color: 'var(--color-text-faint)' }}>Phone //</span>
            <a href="tel:+917903337982" className="hover:text-[var(--cyan)] transition-colors" style={{ color: 'var(--color-text-muted)' }}>+91 7903337982</a>
          </div>
          <div>
            <span className="uppercase tracking-widest mr-2" style={{ color: 'var(--color-text-faint)' }}>Base //</span>
            <span style={{ color: 'var(--color-text-muted)' }}>Kolkata, India 🇮🇳</span>
          </div>
        </div>

        <div className="border-t mb-6 sm:mb-8" style={{ borderColor: 'var(--color-border)' }} />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 md:gap-4">
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-3 text-[10px] sm:text-xs font-mono text-center md:text-left" style={{ color: 'var(--color-text-faint)' }}>
            <p>&copy; {currentYear} Nawed Arshad. All rights reserved.</p>
          </div>

          <a
            href="#home"
            className="p-3 rounded-full hover:scale-110 active:scale-95 transition-all shadow-lg group relative overflow-hidden"
            style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border)' }}
            aria-label="Back to top"
          >
            <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity" style={{ background: 'var(--cyan)' }}></div>
            <FiArrowUp size={16} className="relative z-10" style={{ color: 'var(--cyan)' }} />
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;