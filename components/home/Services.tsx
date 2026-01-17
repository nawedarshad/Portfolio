'use client';
import { FiLayout, FiCode, FiActivity, FiSmartphone, FiSearch, FiServer, FiArrowUpRight } from 'react-icons/fi';

const Services = () => {
  const services = [
    {
      icon: <FiLayout />,
      title: 'App Development',
      description: 'Creating visually appealing and user-friendly mobile applications'
    },
    {
      icon: <FiCode />,
      title: 'Full Stack Development',
      description: 'End-to-end web application development with modern technologies'
    },
    {
      icon: <FiActivity />,
      title: 'Graphic Designing',
      description: 'Creative visual designs for branding and marketing materials'
    },
    {
      icon: <FiSmartphone />,
      title: 'WordPress Developer',
      description: 'Custom WordPress themes and plugins development'
    },
    {
      icon: <FiServer />,
      title: 'Software Development',
      description: 'Building robust and scalable software solutions'
    },
    {
      icon: <FiSearch />,
      title: 'SEO',
      description: 'Optimizing websites for better search engine rankings'
    }
  ];

  return (
    <section id="services" className="py-24 sm:py-32 bg-white dark:bg-black transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-24">
          <span className="inline-flex items-center px-3 py-1 rounded-full border border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-400 text-xs font-bold tracking-wider uppercase mb-6">
            Services
          </span>
          <h2 className="text-4xl sm:text-6xl font-bold tracking-tighter text-gray-900 dark:text-white mb-6">
            What I Offer.
          </h2>
          <p className="text-xl text-gray-500 dark:text-gray-400 font-light leading-relaxed">
            Comprehensive web development and design services to bring your digital vision to life.
          </p>
        </div>

        {/* The "Bento" Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group relative flex flex-col items-start p-8 rounded-[2rem] bg-gray-50 dark:bg-white/5 border border-transparent hover:border-gray-200 dark:hover:border-white/10 transition-all duration-500 hover:shadow-2xl hover:shadow-gray-200/50 dark:hover:shadow-none hover:-translate-y-1 overflow-hidden"
            >
              
              {/* Hover Gradient Effect (Subtle Apple Style) */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50/0 via-blue-50/0 to-blue-50/50 dark:from-blue-900/0 dark:via-blue-900/0 dark:to-blue-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Icon Container - "App Icon" Style */}
              <div className="relative z-10 w-16 h-16 rounded-2xl bg-white dark:bg-white/10 border border-gray-100 dark:border-white/5 shadow-sm flex items-center justify-center text-3xl text-gray-900 dark:text-white mb-8 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 cubic-bezier(0.34, 1.56, 0.64, 1)">
                {service.icon}
              </div>
              
              {/* Content */}
              <div className="relative z-10">
                <h3 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-base text-gray-500 dark:text-gray-400 leading-relaxed font-medium">
                  {service.description}
                </p>
              </div>

              {/* Action Indicator - Only visible on hover */}
              <div className="absolute top-8 right-8 opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300">
                <FiArrowUpRight className="w-6 h-6 text-gray-400 dark:text-gray-500" />
              </div>

            </div>
          ))}
        </div>

        {/* Bottom CTA (Optional Polish) */}
        <div className="mt-20 text-center">
            <p className="text-sm text-gray-400 dark:text-gray-500">
                Need a custom service? <a href="mailto:nawedarshad25@gmail.com" className="text-gray-900 dark:text-white font-semibold underline underline-offset-4 decoration-1 decoration-gray-300 dark:decoration-gray-700 hover:decoration-blue-500 transition-all">Let&apos;s Talk</a>
            </p>
        </div>

      </div>
    </section>
  );
};

export default Services;