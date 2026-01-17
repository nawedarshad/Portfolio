'use client';

import { FiMail, FiCalendar, FiArrowRight } from 'react-icons/fi';

const CTA = () => {
  return (
    <section className="py-24 sm:py-32 bg-white dark:bg-black transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* The Monolithic Card */}
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gray-900 dark:bg-[#121212] shadow-2xl shadow-blue-900/20 dark:shadow-none ring-1 ring-gray-200/10 dark:ring-white/10 isolate">
          
          {/* 1. Cinematic Background Effects */}
          <div className="absolute inset-0 -z-10">
            {/* Noise Texture for Premium Feel */}
            <div className="absolute inset-0 opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"></div>
            
            {/* The "Aurora" Gradients */}
            <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-[600px] h-[600px] bg-purple-500/30 rounded-full blur-[120px] opacity-40 mix-blend-screen" />
            <div className="absolute bottom-0 left-0 translate-y-12 -translate-x-12 w-[600px] h-[600px] bg-blue-500/30 rounded-full blur-[120px] opacity-40 mix-blend-screen" />
          </div>

          <div className="relative z-10 py-24 px-6 sm:px-12 lg:px-20 text-center">
            
            {/* 2. Status Badge - Apple System Style */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-10 transition-transform hover:scale-105 cursor-default">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
              </span>
              <span className="text-xs font-bold text-white tracking-widest uppercase">
                Available for Work
              </span>
            </div>

            {/* 3. Main Heading - Hero Typography */}
            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-8 tracking-tighter leading-[1.1]">
              Let's Build Something{' '}
              <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 animate-gradient bg-300%">
                Amazing
              </span>{' '}
              Together.
            </h2>

            {/* Description */}
            <p className="text-lg sm:text-xl text-gray-400 mb-12 max-w-2xl mx-auto font-light leading-relaxed antialiased">
              I'm currently available for freelance projects and full-time opportunities. 
              Let's discuss how we can create something exceptional.
            </p>

            {/* 4. Action Buttons - High Contrast & Tactile */}
            <div className="flex flex-col sm:flex-row gap-5 justify-center items-center mb-20">
              <a
                href="mailto:nawedarshad25@gmail.com"
                className="group relative inline-flex items-center justify-center px-8 py-4 bg-white text-black rounded-full text-lg font-bold tracking-wide hover:bg-gray-100 transition-all duration-300 transform hover:-translate-y-1 active:scale-95 shadow-lg shadow-white/10"
              >
                <FiMail className="mr-3 text-xl" />
                Hire Me Now
                <FiArrowRight className="ml-3 group-hover:translate-x-1 transition-transform duration-300" />
              </a>
              
              <a
                href="#contact"
                className="group inline-flex items-center justify-center px-8 py-4 bg-white/5 border border-white/10 text-white rounded-full text-lg font-bold tracking-wide hover:bg-white/10 transition-all duration-300 active:scale-95 backdrop-blur-sm"
              >
                <FiCalendar className="mr-3 text-xl" />
                Schedule a Call
              </a>
            </div>

            {/* 5. Stats Strip - Glassmorphism Divider */}
            <div className="border-t border-white/10 pt-12 max-w-4xl mx-auto">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-0 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
                <div className="text-center px-4">
                  <div className="text-4xl font-bold text-white mb-1 tracking-tight">2+</div>
                  <div className="text-sm font-medium text-gray-500 uppercase tracking-wider">Years Experience</div>
                </div>
                <div className="text-center px-4">
                  <div className="text-4xl font-bold text-white mb-1 tracking-tight">100%</div>
                  <div className="text-sm font-medium text-gray-500 uppercase tracking-wider">Client Satisfaction</div>
                </div>
                <div className="text-center px-4">
                  <div className="text-4xl font-bold text-white mb-1 tracking-tight">24/7</div>
                  <div className="text-sm font-medium text-gray-500 uppercase tracking-wider">Support</div>
                </div>
              </div>
            </div>

            {/* 6. Social Proof - Subtle & Trusted */}
            <div className="mt-16">
              <p className="text-gray-500 text-xs font-semibold uppercase tracking-widest mb-6 opacity-60">Trusted by companies worldwide</p>
              <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-40 hover:opacity-100 transition-opacity duration-500 grayscale">
                {['Edulama', 'ERP', 'Anshaana', 'Tech Corp', 'Kuber Technologies'].map((company) => (
                  <div key={company} className="text-white text-lg font-bold font-serif tracking-tight">
                    {company}
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Animation Styles */}
      <style jsx global>{`
        .bg-300% {
          background-size: 300% auto;
        }
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          animation: gradient 4s ease infinite;
        }
      `}</style>
    </section>
  );
};

export default CTA;