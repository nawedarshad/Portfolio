'use client';

import { useState, useEffect } from 'react';
import { useTheme } from '../ThemeProvider';
import { NAV_ITEMS } from '@/utils/constants';
import { FiSun, FiMoon, FiTerminal, FiHome, FiUser, FiBriefcase, FiCode, FiMail } from 'react-icons/fi';

const MOBILE_TABS = [
  { id: 'home',    label: 'Home',   href: '#home',    icon: <FiHome /> },
  { id: 'about',   label: 'About',  href: '#about',   icon: <FiUser /> },
  { id: 'resume',  label: 'Work',   href: '#resume',  icon: <FiBriefcase /> },
  { id: 'projects',label: 'Builds', href: '#projects',icon: <FiCode /> },
  { id: 'contact', label: 'Hi',     href: '#contact', icon: <FiMail /> },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = ['home','about','resume','services','skills','projects','contact'];
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) { setActiveTab(id); break; }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* ===== DESKTOP NAVBAR ===== */}
      <nav className={`fixed top-0 left-0 right-0 z-50 hidden md:block transition-all duration-300 ${scrolled ? 'backdrop-blur-md shadow-sm' : ''}`}
        style={{ 
          background: scrolled ? 'var(--nav-bg)' : 'transparent', 
          borderBottom: scrolled ? '1px solid var(--color-border)' : '1px solid transparent' 
        }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a href="#home" className="group flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-105" 
                   style={{ background: 'var(--cyan-dim)', border: '1px solid var(--color-border)' }}>
                <FiTerminal className="w-4 h-4" style={{ color: 'var(--cyan)' }} />
              </div>
              <span className="text-lg font-bold" style={{ color: 'var(--color-text)' }}>Nawed<span style={{ color: 'var(--cyan)' }}>.</span></span>
            </a>

            {/* Nav pills */}
            <div className="flex items-center gap-1 p-1.5 rounded-full backdrop-blur-sm" 
                 style={{ background: 'var(--nav-pill-bg)', border: '1px solid var(--color-border)' }}>
              {NAV_ITEMS.map((item) => (
                <a key={item.id} href={item.href} 
                   className="px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200"
                   style={{ color: 'var(--color-text-muted)' }}
                   onMouseEnter={e => {
                     (e.currentTarget as HTMLElement).style.color = 'var(--color-text)';
                     (e.currentTarget as HTMLElement).style.background = 'var(--nav-pill-hover)';
                   }}
                   onMouseLeave={e => {
                     (e.currentTarget as HTMLElement).style.color = 'var(--color-text-muted)';
                     (e.currentTarget as HTMLElement).style.background = 'transparent';
                   }}>
                  {item.label}
                </a>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <button onClick={toggleTheme} className="p-2.5 rounded-full transition-all duration-300 hover:scale-105" 
                      style={{ background: 'var(--nav-pill-bg)', border: '1px solid var(--color-border)' }} aria-label="Toggle theme">
                <div className="relative w-5 h-5">
                  <span className={`absolute inset-0 transform transition-all duration-500 ${theme === 'dark' ? 'rotate-90 opacity-0' : 'rotate-0 opacity-100'}`}><FiSun className="w-5 h-5 text-amber-500" /></span>
                  <span className={`absolute inset-0 transform transition-all duration-500 ${theme === 'dark' ? 'rotate-0 opacity-100' : '-rotate-90 opacity-0'}`}><FiMoon className="w-5 h-5" style={{ color: 'var(--cyan)' }} /></span>
                </div>
              </button>
              <a href="mailto:nawedarshad25@gmail.com" className="relative px-5 py-2.5 rounded-full text-sm font-bold overflow-hidden group transition-all duration-300 hover:scale-105"
                style={{ background: 'var(--cyan-dim)', border: '1px solid var(--color-border-card)', color: 'var(--cyan)' }}>
                <span className="relative z-10">Partner With Me</span>
                <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity" style={{ background: 'var(--cyan)' }} />
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* ===== MOBILE TOP BAR ===== */}
      <div className={`fixed top-0 left-0 right-0 z-50 md:hidden transition-all duration-300 ${scrolled ? 'backdrop-blur-md shadow-sm' : ''}`}
        style={{ background: scrolled ? 'var(--nav-bg)' : 'transparent', borderBottom: scrolled ? '1px solid var(--color-border)' : '1px solid transparent' }}>
        <div className="flex items-center justify-between px-5 py-3">
          <a href="#home" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 active:scale-95" 
                 style={{ background: 'var(--cyan-dim)', border: '1px solid var(--color-border)' }}>
              <FiTerminal className="w-3.5 h-3.5" style={{ color: 'var(--cyan)' }} />
            </div>
            <span className="text-base font-bold" style={{ color: 'var(--color-text)' }}>Nawed<span style={{ color: 'var(--cyan)' }}>.</span></span>
          </a>
          <div className="flex items-center gap-2">
            <button onClick={toggleTheme} className="p-2 rounded-full transition-all duration-300 active:scale-95" 
                    style={{ background: 'var(--nav-pill-bg)', border: '1px solid var(--color-border)' }} aria-label="Toggle theme">
              {theme === 'dark' ? <FiMoon className="w-4 h-4" style={{ color: 'var(--cyan)' }} /> : <FiSun className="w-4 h-4 text-amber-500" />}
            </button>
            <a href="mailto:nawedarshad25@gmail.com" className="px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-300 active:scale-95" 
               style={{ background: 'var(--cyan-dim)', border: '1px solid var(--color-border-card)', color: 'var(--cyan)' }}>
              Hire Me
            </a>
          </div>
        </div>
      </div>

      {/* ===== MOBILE BOTTOM TAB BAR ===== */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
        <div className="mx-4 mb-4 rounded-2xl overflow-hidden backdrop-blur-md shadow-lg"
          style={{ background: 'var(--nav-bg)', border: '1px solid var(--color-border)' }}>
          <div className="flex items-center justify-around px-2 py-2">
            {MOBILE_TABS.map((tab) => {
              const isActive = activeTab === tab.id || (tab.id === 'resume' && ['resume','services','skills'].includes(activeTab));
              return (
                <a key={tab.id} href={tab.href} onClick={() => setActiveTab(tab.id)}
                  className="flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all duration-300 relative min-w-[52px]"
                  style={{ background: isActive ? 'var(--nav-pill-bg)' : 'transparent' }}>
                  {isActive && <div className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-6 h-0.5 rounded-full" style={{ background: 'var(--cyan)' }} />}
                  <span className="text-lg transition-all duration-300" style={{ color: isActive ? 'var(--cyan)' : 'var(--color-text-faint)' }}>{tab.icon}</span>
                  <span className="text-[10px] font-bold" style={{ color: isActive ? 'var(--cyan)' : 'var(--color-text-faint)', fontFamily: 'var(--font-mono)' }}>{tab.label}</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;