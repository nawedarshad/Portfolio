'use client';

import { FiBriefcase, FiCalendar } from 'react-icons/fi';

const Resume = () => {
  const education = [
    {
      date: '2020',
      title: 'Intermediate',
      institution: 'ST Mary\'s English High School',
      description: 'Completed 12th standard with strong academic foundation and valuable skills for future endeavors.'
    },
    {
      date: '2021-2025',
      title: 'B.Tech in Computer Science and Artificial Intelligence',
      institution: 'Techno India University',
      description: 'Currently pursuing Bachelor of Technology in Computer Science & AI.'
    }
  ];

  const experience = [
    {
      date: '2025',
      title: 'Android Developer',
      company: 'Kuber Teachnologies',
      description: 'Gained valuable experience in Web Development and Content Management.'
    },
    {
      date: '2024',
      title: 'MERN Stack Developer',
      company: 'Anshaana',
      description: 'Working on Frontend and Backend development for Learning Management System.'
    },
    {
      date: '2024',
      title: 'Full Stack Developer',
      company: 'Safe Plus Academy',
      description: 'Worked on both Frontend and Backend development projects.'
    },
    {
      date: '2023-2024',
      title: 'UI/UX and Graphics Designer',
      company: 'Eduvoy',
      description: 'Gained valuable experience in the field of designing.'
    }
  ];

  return (
    <section id="resume" className="py-24 sm:py-32 bg-white dark:bg-black transition-colors duration-500 relative overflow-hidden">
      
      {/* Background Gradients (Subtle) */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] bg-blue-50 dark:bg-blue-900/10 rounded-full blur-[100px] opacity-60" />
        <div className="absolute bottom-[10%] right-[-10%] w-[500px] h-[500px] bg-purple-50 dark:bg-purple-900/10 rounded-full blur-[100px] opacity-60" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-flex items-center px-3 py-1 rounded-full border border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-400 text-xs font-bold tracking-wider uppercase mb-6">
            Resume
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 dark:text-white mb-6">
            Education & Experience.
          </h2>
          <p className="text-xl text-gray-500 dark:text-gray-400 font-light leading-relaxed">
            Experienced web developer with strong background in modern web technologies, 
            committed to continuous learning and professional growth.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Education Column */}
          <div>
            <div className="flex items-center mb-12">
              <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-gray-100 dark:bg-white/10 text-gray-900 dark:text-white shadow-sm ring-1 ring-gray-900/5 dark:ring-white/10 mr-6">
                <FiCalendar className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Education</h3>
            </div>
            
            <div className="space-y-12 relative">
              {/* Continuous Line */}
              <div className="absolute left-[23px] top-4 bottom-4 w-px border-l-2 border-dashed border-gray-200 dark:border-white/10" />

              {education.map((item, index) => (
                <div key={index} className="relative pl-16 group">
                  {/* Timeline Dot */}
                  <div className="absolute left-[14px] top-6 w-5 h-5 rounded-full bg-white dark:bg-black border-[3px] border-blue-500 dark:border-blue-400 z-10 group-hover:scale-125 transition-transform duration-300 shadow-sm" />
                  
                  {/* Card Widget */}
                  <div className="p-8 rounded-[2rem] bg-gray-50 dark:bg-white/5 border border-transparent hover:border-gray-200 dark:hover:border-white/10 transition-all duration-300 hover:shadow-lg hover:shadow-gray-200/50 dark:hover:shadow-none hover:-translate-y-1">
                    <span className="inline-block px-3 py-1 rounded-full bg-white dark:bg-white/10 text-blue-600 dark:text-blue-300 text-xs font-bold tracking-wide mb-4 shadow-sm">
                      {item.date}
                    </span>
                    <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2 tracking-tight">
                      {item.title}
                    </h4>
                    <div className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">
                      {item.institution}
                    </div>
                    <p className="text-base text-gray-600 dark:text-gray-300 leading-relaxed font-light">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Experience Column */}
          <div>
            <div className="flex items-center mb-12">
              <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-gray-100 dark:bg-white/10 text-gray-900 dark:text-white shadow-sm ring-1 ring-gray-900/5 dark:ring-white/10 mr-6">
                <FiBriefcase className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Experience</h3>
            </div>
            
            <div className="space-y-12 relative">
              {/* Continuous Line */}
              <div className="absolute left-[23px] top-4 bottom-4 w-px border-l-2 border-dashed border-gray-200 dark:border-white/10" />

              {experience.map((item, index) => (
                <div key={index} className="relative pl-16 group">
                   {/* Timeline Dot */}
                  <div className="absolute left-[14px] top-6 w-5 h-5 rounded-full bg-white dark:bg-black border-[3px] border-purple-500 dark:border-purple-400 z-10 group-hover:scale-125 transition-transform duration-300 shadow-sm" />
                  
                  {/* Card Widget */}
                  <div className="p-8 rounded-[2rem] bg-gray-50 dark:bg-white/5 border border-transparent hover:border-gray-200 dark:hover:border-white/10 transition-all duration-300 hover:shadow-lg hover:shadow-gray-200/50 dark:hover:shadow-none hover:-translate-y-1">
                    <span className="inline-block px-3 py-1 rounded-full bg-white dark:bg-white/10 text-purple-600 dark:text-purple-300 text-xs font-bold tracking-wide mb-4 shadow-sm">
                      {item.date}
                    </span>
                    <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2 tracking-tight">
                      {item.title}
                    </h4>
                    <div className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">
                      {item.company}
                    </div>
                    <p className="text-base text-gray-600 dark:text-gray-300 leading-relaxed font-light">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Resume;