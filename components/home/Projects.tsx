'use client';

import { FiArrowUpRight, FiLayers, FiZap, FiBox } from 'react-icons/fi';

const Projects = () => {
  const projects = [
    {
      title: 'Edulama',
      category: 'Currently Working',
      link: 'https://www.edulama.com',
      description: 'Architecting a next-generation educational platform. Focus on scalability and immersive user experience.',
      status: 'In Development',
      color: 'from-blue-600 to-indigo-600',
      icon: <FiLayers />,
      large: true // This will make it span full width
    },
    {
      title: 'Kangril',
      category: 'Recent Launch',
      link: 'https://kangril.vercel.app',
      description: 'A modern, high-performance web application built with the latest stack.',
      status: 'New Arrival',
      color: 'from-purple-600 to-pink-600',
      icon: <FiZap />,
      large: false
    },
    {
      title: 'Safe Plus Academy',
      category: 'First Project',
      link: 'https://www.safeplusacademy.com',
      description: 'The foundation. A robust learning management system that started it all.',
      status: 'Legacy',
      color: 'from-emerald-600 to-teal-600',
      icon: <FiBox />,
      large: false
    }
  ];

  return (
    <section id="projects" className="py-24 sm:py-32 bg-white dark:bg-black transition-colors duration-500 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center px-3 py-1 rounded-full border border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-400 text-xs font-bold tracking-wider uppercase mb-6">
              Portfolio
            </span>
            <h2 className="text-4xl sm:text-6xl font-bold tracking-tighter text-gray-900 dark:text-white mb-4">
              Selected Work.
            </h2>
            <p className="text-xl text-gray-500 dark:text-gray-400 font-light leading-relaxed">
              A curated selection of projects demonstrating evolution, versatility, and technical depth.
            </p>
          </div>
          
          <a 
            href="https://github.com/nawedarshad" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center justify-center px-6 py-3 rounded-full border border-gray-200 dark:border-white/10 text-sm font-semibold hover:bg-gray-50 dark:hover:bg-white/5 transition-all duration-300"
          >
            View GitHub Profile <FiArrowUpRight className="ml-2" />
          </a>
        </div>

        {/* The Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <a 
              key={index}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative rounded-[2.5rem] bg-gray-50 dark:bg-[#121212] border border-gray-100 dark:border-white/5 overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-gray-200/50 dark:hover:shadow-none hover:scale-[1.01] active:scale-[0.99] ${
                project.large ? 'md:col-span-2 aspect-[16/9] md:aspect-[21/9]' : 'aspect-[4/5] md:aspect-[4/3]'
              }`}
            >
              
              {/* Dynamic Abstract Background (Replaces Screenshots) */}
              <div className="absolute inset-0">
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-500`} />
                
                {/* Abstract shapes mimicking UI elements */}
                <div className="absolute top-[20%] left-[10%] w-[80%] h-[80%] rounded-t-3xl bg-white dark:bg-[#1A1A1A] shadow-2xl shadow-black/5 transform translate-y-8 group-hover:translate-y-4 transition-transform duration-700 ease-out border border-gray-100 dark:border-white/5">
                  <div className="w-full h-full p-8 flex flex-col">
                     {/* Skeleton UI Lines */}
                     <div className="w-1/3 h-4 bg-gray-100 dark:bg-white/5 rounded-full mb-6" />
                     <div className="w-full h-32 bg-gray-50 dark:bg-black/40 rounded-xl mb-4" />
                     <div className="w-2/3 h-4 bg-gray-100 dark:bg-white/5 rounded-full" />
                  </div>
                </div>
              </div>

              {/* Content Overlay */}
              <div className="absolute inset-0 p-8 sm:p-12 flex flex-col justify-between z-20">
                
                <div className="flex justify-between items-start">
                  <div className={`w-14 h-14 rounded-2xl bg-white dark:bg-white/10 backdrop-blur-md border border-gray-100 dark:border-white/10 flex items-center justify-center text-2xl shadow-sm text-gray-900 dark:text-white group-hover:rotate-12 transition-transform duration-500 ${project.large ? 'scale-100' : ''}`}>
                    {project.icon}
                  </div>
                  
                  {/* Status Badge */}
                  <span className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-wide backdrop-blur-md border ${
                    project.status === 'In Development' 
                      ? 'bg-blue-100/80 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-200/50 dark:border-blue-500/20 animate-pulse' 
                      : 'bg-white/80 dark:bg-white/10 text-gray-700 dark:text-white border-white/50 dark:border-white/10'
                  }`}>
                    {project.status}
                  </span>
                </div>

                <div>
                  <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-3 tracking-tight group-hover:translate-x-2 transition-transform duration-300">
                    {project.title}
                  </h3>
                  <p className="text-lg text-gray-600 dark:text-gray-400 font-medium mb-6 max-w-xl leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex items-center text-sm font-bold text-gray-900 dark:text-white">
                    <span className="border-b border-gray-300 dark:border-white/30 pb-0.5 group-hover:border-black dark:group-hover:border-white transition-colors">
                      Visit Website
                    </span>
                    <FiArrowUpRight className="ml-2 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                  </div>
                </div>

              </div>
            </a>
          ))}
        </div>

        {/* Mobile Github Link */}
        <div className="mt-12 text-center md:hidden">
           <a 
            href="https://github.com/nawedarshad" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-gray-100 dark:bg-white/10 text-sm font-semibold text-gray-900 dark:text-white"
          >
            View GitHub Profile <FiArrowUpRight className="ml-2" />
          </a>
        </div>

      </div>
    </section>
  );
};

export default Projects;