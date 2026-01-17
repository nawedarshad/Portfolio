'use client';

import { FiMail, FiDownload } from 'react-icons/fi';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-white dark:bg-black transition-colors duration-500">
      
      {/* 1. Ambient Background Lighting (The "Aurora" Effect) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[70vw] h-[70vw] bg-blue-100/40 dark:bg-blue-900/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] animate-blob" />
        <div className="absolute top-[20%] -right-[10%] w-[60vw] h-[60vw] bg-purple-100/40 dark:bg-purple-900/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000" />
        <div className="absolute -bottom-[20%] left-[20%] w-[60vw] h-[60vw] bg-pink-100/40 dark:bg-indigo-900/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] animate-blob animation-delay-4000" />
        
        {/* Subtle Grain Texture for "Premium" Feel */}
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 pt-20">
        <div className="flex flex-col items-center text-center">
          
          {/* 2. Glass Pill Badge */}
          <span className="inline-flex items-center px-4 py-1.5 rounded-full border border-gray-200/50 dark:border-white/10 bg-white/50 dark:bg-white/5 backdrop-blur-xl text-sm font-medium text-gray-600 dark:text-gray-300 shadow-sm mb-8 hover:scale-105 transition-transform duration-300 cursor-default">
            <span className="mr-2">👋</span> Hello!
          </span>
          
          {/* 3. Main Typography - Apple System Style */}
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tighter mb-8 text-gray-900 dark:text-white leading-[1.1]">
            I&apos;m{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 dark:from-blue-400 dark:via-purple-400 dark:to-blue-400 animate-gradient bg-300%">
              Nawed Arshad
            </span>
          </h1>
          
          <h2 className="text-2xl sm:text-3xl lg:text-4xl text-gray-500 dark:text-gray-400 mb-8 font-medium tracking-tight">
            A Freelance <span className="text-gray-900 dark:text-white">Full Stack Developer</span>
          </h2>
          
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed antialiased font-light">
            Crafting exceptional digital experiences with modern web technologies. 
            Passionate about creating clean, efficient, and user-friendly applications.
          </p>
          
          {/* 4. Action Buttons - Tactile & High Contrast */}
          <div className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto">
            <a
              href="mailto:nawedarshad25@gmail.com"
              className="group relative inline-flex items-center justify-center px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-full text-lg font-semibold tracking-wide hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 hover:-translate-y-1 active:scale-95 active:translate-y-0"
            >
              <FiMail className="mr-2.5 w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
              Hire Me
            </a>
          </div>
          
          {/* 5. Refined Scroll Indicator */}
          <div className="mt-20 lg:mt-32 opacity-50 hover:opacity-100 transition-opacity duration-300">
            <div className="w-[30px] h-[50px] border-2 border-gray-300 dark:border-gray-600 rounded-full flex justify-center p-2 box-border">
              <div className="w-1.5 h-1.5 bg-gray-400 dark:bg-gray-400 rounded-full animate-scroll-down" />
            </div>
          </div>

        </div>
      </div>
      
      {/* CSS for custom animations required for that "smooth" feel */}
      <style jsx global>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        @keyframes scroll-down {
          0% { transform: translateY(0); opacity: 1; }
          100% { transform: translateY(12px); opacity: 0; }
        }
        .animate-scroll-down {
          animation: scroll-down 1.5s infinite;
        }
        .bg-300% {
          background-size: 300% auto;
        }
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          animation: gradient 6s ease infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;