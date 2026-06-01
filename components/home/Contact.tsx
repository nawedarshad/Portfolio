'use client';

import { FiMail, FiPhone, FiMapPin, FiGlobe, FiClock, FiMessageCircle, FiArrowUpRight } from 'react-icons/fi';
import { FaLinkedin, FaGithub, FaTwitter, FaInstagram } from 'react-icons/fa';

const Contact = () => {
  const contactInfo = [
    { icon: <FiMapPin />, title: 'Location', details: 'Salt Lake, Kolkata, India', link: '#', accent: 'var(--cyan)' },
    { icon: <FiPhone />, title: 'Call / WhatsApp', details: '+91-7903337982', link: 'tel:+917903337982', accent: 'var(--neon-green)' },
    { icon: <FiMail />, title: 'Email', details: 'nawedarshad25@gmail.com', link: 'mailto:nawedarshad25@gmail.com', accent: 'var(--violet-bright)' },
    { icon: <FiGlobe />, title: 'Website', details: 'nawedarshad.vercel.app', link: 'https://nawedarshad.vercel.app', accent: 'var(--gold)' },
  ];

  const socialLinks = [
    { icon: <FaGithub />, name: 'GitHub', url: 'https://github.com/nawedarshad', accent: 'var(--color-text)' },
    { icon: <FaLinkedin />, name: 'LinkedIn', url: 'https://linkedin.com/in/nawedarshad', accent: '#0077b5' },
    { icon: <FaTwitter />, name: 'Twitter', url: 'https://twitter.com/nawedarshad', accent: '#1DA1F2' },
    { icon: <FaInstagram />, name: 'Instagram', url: 'https://instagram.com/nawedarshad', accent: '#E1306C' },
  ];

  const availability = [
    { day: 'Mon – Fri', time: '9:00 AM – 6:00 PM IST' },
    { day: 'Saturday', time: '10:00 AM – 2:00 PM IST' },
    { day: 'Sunday', time: 'By Appointment' },
  ];

  return (
    <section id="contact" className="py-16 sm:py-32 relative overflow-hidden" style={{ backgroundColor: 'var(--color-bg)' }}>
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none opacity-50 dark:opacity-100">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, var(--violet-bright) 1px, transparent 1px)', backgroundSize: '32px 32px', opacity: 0.1 }} />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] opacity-[0.04] rounded-full blur-[120px]" style={{ background: 'var(--violet-bright)' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="mb-12 sm:mb-20 max-w-2xl">
          <span className="badge-neon mb-4 sm:mb-6 inline-flex" style={{ background: 'var(--violet-dim, rgba(168,85,247,0.1))', border: '1px solid var(--color-border-card)', color: 'var(--violet-bright)' }}>
            Open Office Hours
          </span>
          <h2 className="text-3xl sm:text-6xl font-bold tracking-tighter mb-4 sm:mb-6" style={{ color: 'var(--color-text)' }}>
            Let&apos;s{' '}
            <span className="bg-clip-text text-transparent" style={{ backgroundImage: 'linear-gradient(135deg, var(--violet-bright), var(--cyan))' }}>
              Connect.
            </span>
          </h2>
          <p className="text-base sm:text-xl font-light leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
            Got a startup idea? Building a product? Or just want to connect with a fellow builder — I&apos;m always open.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 sm:gap-8">

          {/* Contact Cards */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5 h-fit">
            {contactInfo.map((info, index) => (
              <a
                key={index}
                href={info.link}
                className="group relative flex flex-row sm:flex-col items-center sm:items-start sm:justify-between p-4 sm:p-7 rounded-2xl sm:rounded-[2rem] transition-all duration-300 hover:-translate-y-1 overflow-hidden gap-4 sm:gap-0"
                style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border-card)' }}
              >
                {/* Hover overlay border */}
                <div className="absolute inset-0 rounded-2xl sm:rounded-[2rem] opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none" style={{ background: info.accent }}></div>
                <div className="absolute inset-0 rounded-2xl sm:rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" style={{ border: `1px solid ${info.accent}` }}></div>

                {/* Neon top line */}
                <div className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-t-2xl sm:rounded-t-[2rem]"
                  style={{ background: `linear-gradient(90deg, transparent, ${info.accent}, transparent)` }} />

                <div className="flex sm:justify-between items-start sm:mb-8 w-auto sm:w-full">
                  <div className="w-12 h-12 sm:w-12 sm:h-12 shrink-0 rounded-[1rem] flex items-center justify-center text-lg sm:text-xl relative z-10"
                    style={{ border: '1px solid var(--color-border)', color: info.accent }}>
                    <div className="absolute inset-0 opacity-10 rounded-[1rem]" style={{ background: info.accent }}></div>
                    {info.icon}
                  </div>
                  <div className="hidden sm:flex w-8 h-8 rounded-full items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 relative z-10"
                    style={{ border: `1px solid var(--color-border)` }}>
                    <div className="absolute inset-0 opacity-10 rounded-full" style={{ background: info.accent }}></div>
                    <FiArrowUpRight style={{ color: info.accent }} />
                  </div>
                </div>

                <div className="relative z-10 flex-1 sm:flex-none">
                  <h3 className="text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-0.5 sm:mb-1.5 font-mono" style={{ color: 'var(--color-text-faint)' }}>{info.title}</h3>
                  <p className="text-sm sm:text-base font-bold break-words" style={{ color: 'var(--color-text)' }}>{info.details}</p>
                </div>
              </a>
            ))}

            {/* Location Placeholder (Hidden on Mobile) */}
            <div className="hidden sm:block sm:col-span-2 relative h-48 sm:h-60 rounded-[2rem] overflow-hidden"
              style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border-card)' }}>
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle, var(--cyan) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-5 sm:p-6 rounded-2xl shadow-xl" style={{ background: 'var(--color-bg)', border: '1px solid var(--color-border)' }}>
                  <div className="inline-flex p-2.5 sm:p-3 rounded-full mb-2 sm:mb-3 relative">
                    <div className="absolute inset-0 opacity-10 rounded-full" style={{ background: 'var(--cyan)' }}></div>
                    <FiMapPin className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: 'var(--cyan)' }} />
                  </div>
                  <h4 className="text-base sm:text-lg font-bold" style={{ color: 'var(--color-text)' }}>Kolkata, India</h4>
                  <p className="text-xs sm:text-sm font-mono mt-1" style={{ color: 'var(--color-text-muted)' }}>// serving clients worldwide</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-3 sm:space-y-5">

            {/* Availability (Hidden on Mobile) */}
            <div className="hidden sm:block p-6 sm:p-7 rounded-[2rem]" style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border-card)' }}>
              <div className="flex items-center gap-3 mb-6 sm:mb-7">
                <div className="p-2.5 rounded-xl relative">
                  <div className="absolute inset-0 opacity-10 rounded-xl" style={{ background: 'var(--cyan)' }}></div>
                  <FiClock className="w-5 h-5 relative z-10" style={{ color: 'var(--cyan)' }} />
                </div>
                <div>
                  <div className="text-[10px] sm:text-xs font-mono mb-0.5" style={{ color: 'var(--color-text-faint)' }}>// availability</div>
                  <h3 className="text-base sm:text-lg font-bold" style={{ color: 'var(--color-text)' }}>Office Hours</h3>
                </div>
              </div>

              <div className="space-y-3">
                {availability.map((slot, index) => (
                  <div key={index} className="flex items-center justify-between pb-3 border-b last:border-0 last:pb-0" style={{ borderColor: 'var(--color-border)' }}>
                    <span className="text-xs sm:text-sm font-mono" style={{ color: 'var(--color-text-muted)' }}>{slot.day}</span>
                    <span className="text-xs sm:text-sm font-bold text-right" style={{ color: 'var(--color-text)' }}>{slot.time}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t" style={{ borderColor: 'var(--color-border)' }}>
                <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold" style={{ color: 'var(--neon-green)' }}>
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ background: 'var(--neon-green)' }}></span>
                    <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: 'var(--neon-green)' }}></span>
                  </span>
                  Response within 24 hours
                </div>
              </div>
            </div>

            {/* Social Grid */}
            <div className="p-5 sm:p-7 rounded-2xl sm:rounded-[2rem]" style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border-card)' }}>
              <div className="flex items-center gap-3 mb-4 sm:mb-6">
                <div className="p-2.5 rounded-xl relative">
                  <div className="absolute inset-0 opacity-10 rounded-xl" style={{ background: 'var(--violet-bright)' }}></div>
                  <FiMessageCircle className="w-5 h-5 relative z-10" style={{ color: 'var(--violet-bright)' }} />
                </div>
                <div>
                  <div className="text-[10px] sm:text-xs font-mono mb-0.5" style={{ color: 'var(--color-text-faint)' }}>// socials</div>
                  <h3 className="text-base sm:text-lg font-bold" style={{ color: 'var(--color-text)' }}>Connect</h3>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col items-center justify-center p-3 sm:p-4 rounded-2xl transition-all duration-300 active:scale-95 hover:-translate-y-1 relative overflow-hidden"
                    style={{ background: 'var(--color-bg)', border: '1px solid var(--color-border)' }}
                  >
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none" style={{ background: social.accent }}></div>
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl" style={{ border: `1px solid ${social.accent}` }}></div>

                    <div className="text-xl sm:text-2xl mb-2 transition-colors duration-300 relative z-10" style={{ color: 'var(--color-text-faint)' }}>
                      <div className="group-hover:opacity-0 transition-opacity duration-300">{social.icon}</div>
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ color: social.accent }}>{social.icon}</div>
                    </div>
                    <span className="text-[10px] sm:text-xs font-semibold transition-colors duration-300 relative z-10 group-hover:text-[var(--color-text)]" style={{ color: 'var(--color-text-muted)' }}>{social.name}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Call Card */}
            <a href="tel:+917903337982" className="group block rounded-[2rem] p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 relative overflow-hidden"
              style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border-card)' }}>
              
              <div className="absolute inset-0 opacity-10" style={{ background: 'linear-gradient(135deg, var(--cyan), var(--violet-bright))' }}></div>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ border: '1px solid var(--cyan)', borderRadius: '2rem' }}></div>

              <div className="flex items-center justify-between relative z-10">
                <div>
                  <h3 className="text-sm sm:text-base font-bold mb-1" style={{ color: 'var(--color-text)' }}>Urgent Inquiry?</h3>
                  <p className="text-[10px] sm:text-sm font-mono" style={{ color: 'var(--color-text-muted)' }}>$ call now</p>
                </div>
                <div className="w-10 h-10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform relative">
                  <div className="absolute inset-0 opacity-10 rounded-full" style={{ background: 'var(--cyan)' }}></div>
                  <FiPhone style={{ color: 'var(--cyan)' }} />
                </div>
              </div>
            </a>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;