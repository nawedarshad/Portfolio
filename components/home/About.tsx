'use client';

import { FiUser, FiCalendar, FiMapPin, FiMail, FiPhone } from 'react-icons/fi';
import { FaGraduationCap } from 'react-icons/fa';
import Image from 'next/image';

const About = () => {
  const aboutInfo = [
    { icon: <FiUser />, label: 'Name', value: 'Mohammad Nawed Arshad' },
    { icon: <FiCalendar />, label: 'Date of birth', value: 'February 10, 2002' },
    { icon: <FiMapPin />, label: 'Address', value: 'Kolkata, West Bengal India' },
    { icon: <FiMail />, label: 'Email', value: 'nawedarshad25@gmail.com' },
    { icon: <FiPhone />, label: 'Phone', value: '+91-7903337982' },
    { icon: <FaGraduationCap />, label: 'Education', value: 'B.Tech in Computer Science & AI' },
  ];

  return (
    <section id="about" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white/95 to-white dark:from-black dark:via-black/95 dark:to-black" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-flex items-center px-3 py-1 rounded-full border border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-400 text-xs font-bold tracking-wider uppercase mb-6">
            About Me
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 dark:text-white mb-6">
            Professional Profile.
          </h2>
          <p className="text-xl text-gray-500 dark:text-gray-400 font-light leading-relaxed">
            Passionate web developer with expertise in modern technologies, creating
            dynamic and user-friendly web applications.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Image Card */}
          <div className="lg:col-span-5 relative group">
            <div className="relative w-full aspect-[4/5] rounded-[2.5rem] overflow-hidden border border-gray-200 dark:border-white/10 shadow-xl bg-gray-100 dark:bg-gray-800 transition-all duration-500">
              
              {/* Main Profile Image */}
              <Image 
                src="/profile.png"
                alt="Mohammad Nawed Arshad - Full Stack Developer"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                priority
              />
              
              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent dark:from-black/40" />

              {/* Floating Widget */}
              <div className="absolute bottom-8 right-8 left-8 p-6 bg-white/80 dark:bg-black/60 backdrop-blur-xl border border-white dark:border-white/10 rounded-2xl shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">10+</div>
                    <div className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide mt-1">Projects</div>
                  </div>
                  <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center text-white shadow-lg">
                     <span className="text-lg">⚡️</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Bento Grid Info */}
          <div className="lg:col-span-7 space-y-12">
            
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed font-light">
              I am a passionate web developer skilled in HTML, CSS, JavaScript, and modern frameworks. 
              Currently pursuing my B.Tech in Computer Science & Artificial Intelligence.
            </p>

            {/* Grid Items */}
            <div className="grid sm:grid-cols-2 gap-4">
              {aboutInfo.map((info, index) => (
                <div 
                  key={index}
                  className="group flex items-start p-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-transparent hover:border-gray-200 dark:hover:border-white/10 transition-all duration-300"
                >
                  <div className="flex-shrink-0 p-2.5 rounded-xl bg-white dark:bg-white/10 text-gray-900 dark:text-white shadow-sm ring-1 ring-gray-900/5 dark:ring-white/10">
                    {info.icon}
                  </div>
                  <div className="ml-4">
                    <dt className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                      {info.label}
                    </dt>
                    <dd className="mt-1 text-sm font-bold text-gray-900 dark:text-white tracking-wide">
                      {info.value}
                    </dd>
                  </div>
                </div>
              ))}
            </div>

            {/* Skills & Button */}
            <div className="pt-6 border-t border-gray-100 dark:border-white/10">
              <h4 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-6">
                Core Expertise
              </h4>
              
              <div className="flex flex-wrap gap-2 mb-10">
                {['React', 'Next.js', 'TypeScript', 'Node.js', 'MongoDB', 'Tailwind', 'WordPress', 'UI/UX'].map((skill) => (
                  <span 
                    key={skill}
                    className="px-4 py-1.5 rounded-full bg-gray-100 dark:bg-white/10 text-gray-800 dark:text-gray-200 text-sm font-semibold"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;