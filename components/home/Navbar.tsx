'use client';

import { useState, useEffect } from 'react';
import { useTheme } from '../ThemeProvider';
import { NAV_ITEMS } from '@/utils/constants';
import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out border-b ${
        scrolled 
          ? 'bg-white/70 dark:bg-black/70 backdrop-blur-xl saturate-150 border-black/5 dark:border-white/5 shadow-sm' 
          : 'bg-transparent border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20 transition-all duration-300">
          
          {/* Logo - Modern & Crisp */}
          <a 
            href="#home" 
            className="group relative z-50 text-2xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400 hover:to-blue-600 transition-all duration-300"
          >
            Nawed
            {/* Subtle dot indicator commonly used in modern design */}
            <span className="absolute -right-1.5 bottom-1.5 w-1.5 h-1.5 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
          </a>

          {/* Desktop Navigation - Apple Style Pill Layout */}
          <div className="hidden md:flex items-center gap-1 bg-black/5 dark:bg-white/5 p-1.5 rounded-full border border-black/5 dark:border-white/5 backdrop-blur-md">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="px-4 py-2 text-sm font-medium rounded-full text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white hover:bg-white dark:hover:bg-white/10 transition-all duration-200 ease-out"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Theme Toggle - Minimalist Switch */}
            <button
              onClick={toggleTheme}
              className="group p-2.5 rounded-full bg-gray-100/50 dark:bg-gray-800/50 hover:bg-gray-200 dark:hover:bg-gray-700 border border-transparent hover:border-gray-300 dark:hover:border-gray-600 transition-all duration-300 active:scale-95"
              aria-label="Toggle theme"
            >
              <div className="relative w-5 h-5">
                <span className={`absolute inset-0 transform transition-transform duration-500 ${theme === 'dark' ? 'rotate-90 opacity-0' : 'rotate-0 opacity-100'}`}>
                   <FiSun className="w-5 h-5 text-amber-500" />
                </span>
                <span className={`absolute inset-0 transform transition-transform duration-500 ${theme === 'dark' ? 'rotate-0 opacity-100' : '-rotate-90 opacity-0'}`}>
                   <FiMoon className="w-5 h-5 text-blue-400" />
                </span>
              </div>
            </button>
            
            {/* Hire Me Button - iOS Style CTA */}
            <a
              href="mailto:nawedarshad25@gmail.com"
              className="px-6 py-2.5 bg-gray-900 dark:bg-white text-white dark:text-black rounded-full text-sm font-semibold tracking-wide shadow-lg shadow-gray-900/20 dark:shadow-white/20 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all duration-300"
            >
              Hire Me
            </a>
          </div>

          {/* Mobile Actions */}
          <div className="flex items-center space-x-4 md:hidden">
            
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-gray-900 dark:text-white active:scale-90 transition-transform"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <FiX className="w-6 h-6" />
              ) : (
                <FiMenu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu - Frosted Glass Overlay */}
      <div 
        className={`md:hidden overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.32,0.725,0.25,1)] ${
          isOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-6 pb-8 pt-2 bg-white/80 dark:bg-black/80 backdrop-blur-xl border-b border-gray-100 dark:border-white/10 space-y-1">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="block px-4 py-3 text-base font-medium text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white hover:bg-gray-50 dark:hover:bg-white/5 rounded-xl transition-all duration-200"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-4 mt-4 border-t border-gray-100 dark:border-white/10">
            <a
              href="mailto:nawedarshad25@gmail.com"
              className="flex items-center justify-center w-full px-6 py-3 bg-gray-900 dark:bg-white text-white dark:text-black rounded-xl text-sm font-bold tracking-wide active:scale-95 transition-all duration-200"
            >
              Hire Me
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;