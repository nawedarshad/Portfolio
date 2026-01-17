'use client';

import { useState, useEffect } from 'react';
import { FiAward, FiBriefcase, FiUsers, FiCoffee } from 'react-icons/fi';

const Stats = () => {
  const [counters, setCounters] = useState({
    awards: 0,
    projects: 0,
    clients: 0,
    coffee: 0
  });

  const stats = [
    {
      icon: <FiAward />,
      end: 10,
      label: 'Awards',
      suffix: '+',
      key: 'awards',
      // Added specific text colors for the icons to ensure visibility
      iconColor: 'text-blue-500 dark:text-blue-400',
      gradient: 'from-blue-500 to-blue-600'
    },
    {
      icon: <FiBriefcase />,
      end: 10,
      label: 'Complete Projects',
      suffix: '+',
      key: 'projects',
      iconColor: 'text-purple-500 dark:text-purple-400',
      gradient: 'from-purple-500 to-purple-600'
    },
    {
      icon: <FiUsers />,
      end: 10,
      label: 'Happy Clients',
      suffix: '+',
      key: 'clients',
      iconColor: 'text-green-500 dark:text-green-400',
      gradient: 'from-green-500 to-green-600'
    },
    {
      icon: <FiCoffee />,
      end: 500,
      label: 'Cups of Coffee',
      suffix: '+',
      key: 'coffee',
      iconColor: 'text-orange-500 dark:text-orange-400',
      gradient: 'from-orange-500 to-orange-600'
    }
  ];

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;

    const intervals = stats.map((stat, index) => {
      let step = 0;
      const increment = stat.end / steps;

      return setInterval(() => {
        step++;
        const value = Math.min(Math.floor(increment * step), stat.end);

        setCounters(prev => ({
          ...prev,
          [stat.key]: value
        }));

        if (step >= steps) {
          clearInterval(intervals[index]);
        }
      }, stepDuration);
    });

    return () => intervals.forEach(interval => clearInterval(interval));
  }, []);

  return (
    <section className="py-24 sm:py-32 bg-white dark:bg-black transition-colors duration-500 relative overflow-hidden">
      
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gray-50 dark:bg-white/5 rounded-full blur-[120px] pointer-events-none opacity-50" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Main Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-16">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="group relative flex flex-col items-center p-8 rounded-[2rem] bg-gray-50 dark:bg-white/5 border border-transparent hover:border-gray-200 dark:hover:border-white/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-gray-200/50 dark:hover:shadow-none"
            >
              {/* Icon Container */}
              <div className={`relative mb-6 p-4 rounded-2xl bg-white dark:bg-white/10 shadow-sm ring-1 ring-gray-900/5 dark:ring-white/10 group-hover:scale-110 transition-transform duration-300`}>
                 {/* Background Glow */}
                 <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300`} />
                 
                 {/* FIXED: Icon is now solid color, not transparent gradient */}
                 <div className={`text-2xl ${stat.iconColor}`}>
                   {stat.icon}
                 </div>
              </div>

              {/* Counter with Gradient Text */}
              <div className="mb-2 text-center">
                <span className={`text-4xl sm:text-5xl font-bold tracking-tight tabular-nums text-transparent bg-clip-text bg-gradient-to-br ${stat.gradient}`}>
                  {counters[stat.key as keyof typeof counters]}
                  {stat.suffix}
                </span>
              </div>

              {/* Label */}
              <div className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Success Metrics Strip */}
        <div className="relative rounded-[2.5rem] bg-gray-900 dark:bg-white/10 overflow-hidden">
          {/* Glass Overlay */}
          <div className="absolute inset-0 bg-white/5 backdrop-blur-sm" />
          
          <div className="relative z-10 grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10 dark:divide-white/5">
            {[
              { value: '100%', label: 'Client Satisfaction' },
              { value: '24/7', label: 'Support Available' },
              { value: '99.9%', label: 'Uptime Guarantee' }
            ].map((metric, i) => (
              <div key={i} className="p-8 text-center group cursor-default">
                <div className="text-3xl sm:text-4xl font-bold text-white mb-2 tracking-tight group-hover:scale-105 transition-transform duration-300">
                  {metric.value}
                </div>
                <div className="text-gray-400 dark:text-gray-300 font-medium text-sm sm:text-base">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Stats;