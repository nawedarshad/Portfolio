'use client';

import { FiMail, FiPhone, FiMapPin, FiGlobe, FiClock, FiMessageCircle, FiArrowUpRight } from 'react-icons/fi';
import { FaLinkedin, FaGithub, FaTwitter, FaInstagram } from 'react-icons/fa';

const Contact = () => {
  const contactInfo = [
    {
      icon: <FiMapPin />,
      title: 'Address',
      details: 'Salt Lake, Kolkata, West Bengal, India',
      link: '#',
      color: 'bg-blue-500' // Simplified to solid colors for cleaner Apple look
    },
    {
      icon: <FiPhone />,
      title: 'Contact Number',
      details: '+91-7903337982',
      link: 'tel:+917903337982',
      color: 'bg-green-500'
    },
    {
      icon: <FiMail />,
      title: 'Email Address',
      details: 'nawedarshad25@gmail.com',
      link: 'mailto:nawedarshad25@gmail.com',
      color: 'bg-purple-500'
    },
    {
      icon: <FiGlobe />,
      title: 'Website',
      details: 'nawedarshad.vercel.app',
      link: 'https://nawedarshad.vercel.app',
      color: 'bg-orange-500'
    }
  ];

  const socialLinks = [
    {
      icon: <FaGithub />,
      name: 'GitHub',
      url: 'https://github.com/nawedarshad',
      color: 'hover:text-black dark:hover:text-white'
    },
    {
      icon: <FaLinkedin />,
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/nawedarshad',
      color: 'hover:text-[#0077b5]'
    },
    {
      icon: <FaTwitter />,
      name: 'Twitter',
      url: 'https://twitter.com/nawedarshad',
      color: 'hover:text-[#1DA1F2]'
    },
    {
      icon: <FaInstagram />,
      name: 'Instagram',
      url: 'https://instagram.com/nawedarshad',
      color: 'hover:text-[#E1306C]'
    }
  ];

  const availability = [
    {
      day: 'Monday - Friday',
      time: '9:00 AM - 6:00 PM IST'
    },
    {
      day: 'Saturday',
      time: '10:00 AM - 2:00 PM IST'
    },
    {
      day: 'Sunday',
      time: 'Available by appointment'
    }
  ];

  return (
    <section id="contact" className="py-24 sm:py-32 bg-[#F5F5F7] dark:bg-black transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-20 max-w-2xl">
          <span className="inline-flex items-center px-3 py-1 rounded-full border border-gray-200 bg-white text-gray-900 dark:border-white/10 dark:bg-white/10 dark:text-white text-xs font-bold tracking-wider uppercase mb-6 shadow-sm">
            Contact
          </span>
          <h2 className="text-4xl sm:text-6xl font-bold tracking-tighter text-gray-900 dark:text-white mb-6">
            Get In Touch.
          </h2>
          <p className="text-xl text-gray-500 dark:text-gray-400 font-light leading-relaxed">
            Ready to start your next project? Feel free to reach out through any of these channels.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Main Contact Cards - Left Column */}
          <div className="lg:col-span-2 grid md:grid-cols-2 gap-6 h-fit">
            {contactInfo.map((info, index) => (
              <a
                key={index}
                href={info.link}
                className="group relative flex flex-col justify-between p-8 rounded-[2rem] bg-white dark:bg-[#1c1c1e] shadow-sm hover:shadow-xl hover:shadow-gray-200/50 dark:hover:shadow-none border border-transparent hover:border-gray-200 dark:hover:border-white/10 transition-all duration-300 hover:-translate-y-1 active:scale-[0.98]"
              >
                <div className="flex justify-between items-start mb-8">
                  <div className={`w-12 h-12 rounded-2xl ${info.color} flex items-center justify-center text-white text-xl shadow-lg`}>
                    {info.icon}
                  </div>
                  <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                     <FiArrowUpRight className="text-gray-900 dark:text-white" />
                  </div>
                </div>
                
                <div>
                  <h3 className="text-sm font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wide mb-2">
                    {info.title}
                  </h3>
                  <p className="text-lg font-bold text-gray-900 dark:text-white break-words">
                    {info.details}
                  </p>
                </div>
              </a>
            ))}
            
            {/* Location Map Visual */}
            <div className="md:col-span-2 relative h-64 rounded-[2rem] overflow-hidden bg-gray-200 dark:bg-[#1c1c1e] border border-gray-100 dark:border-white/5 group">
                {/* Abstract Map Grid Pattern */}
                <div className="absolute inset-0 opacity-20 dark:opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #888 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center p-6 bg-white/80 dark:bg-black/60 backdrop-blur-md rounded-3xl border border-white/20 shadow-xl transform group-hover:scale-105 transition-transform duration-500">
                        <div className="inline-flex p-3 rounded-full bg-blue-500 text-white mb-3 shadow-lg shadow-blue-500/30">
                           <FiMapPin className="w-5 h-5" />
                        </div>
                        <h4 className="text-lg font-bold text-gray-900 dark:text-white">Kolkata, India</h4>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Serving clients worldwide</p>
                    </div>
                </div>
            </div>
          </div>

          {/* Sidebar - Right Column */}
          <div className="space-y-6">
            
            {/* Availability Widget */}
            <div className="p-8 rounded-[2rem] bg-white dark:bg-[#1c1c1e] shadow-sm border border-gray-100 dark:border-white/5">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2.5 rounded-xl bg-gray-100 dark:bg-white/10 text-gray-900 dark:text-white">
                  <FiClock className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">
                  Availability
                </h3>
              </div>
              
              <div className="space-y-4">
                {availability.map((slot, index) => (
                  <div key={index} className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-white/5 last:border-0 last:pb-0">
                    <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      {slot.day}
                    </span>
                    <span className="text-sm font-bold text-gray-900 dark:text-white text-right">
                      {slot.time}
                    </span>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 pt-6 border-t border-gray-100 dark:border-white/5">
                 <div className="flex items-center gap-2 text-sm font-semibold text-green-600 dark:text-green-400">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                    </span>
                    Response time: Within 24 hours
                 </div>
              </div>
            </div>

            {/* Social Links Widget */}
            <div className="p-8 rounded-[2rem] bg-white dark:bg-[#1c1c1e] shadow-sm border border-gray-100 dark:border-white/5">
              <div className="flex items-center gap-3 mb-6">
                 <div className="p-2.5 rounded-xl bg-gray-100 dark:bg-white/10 text-gray-900 dark:text-white">
                    <FiMessageCircle className="w-5 h-5" />
                 </div>
                 <h3 className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">Connect</h3>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col items-center justify-center p-4 rounded-2xl bg-gray-50 dark:bg-black border border-transparent hover:border-gray-200 dark:hover:border-white/10 transition-all duration-200 active:scale-95"
                  >
                    <div className={`text-2xl text-gray-400 ${social.color} transition-colors duration-300 mb-2`}>
                      {social.icon}
                    </div>
                    <span className="text-xs font-semibold text-gray-900 dark:text-white">
                      {social.name}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Call Action */}
            <a
              href="tel:+917903337982"
              className="group block p-1 rounded-[2rem] bg-gradient-to-br from-gray-900 to-black dark:from-white dark:to-gray-200 shadow-xl transition-transform hover:-translate-y-1 active:scale-[0.98]"
            >
               <div className="relative px-8 py-6 rounded-[1.8rem] bg-transparent flex items-center justify-between">
                  <div>
                      <h3 className="text-lg font-bold text-white dark:text-black mb-1">Urgent Inquiry?</h3>
                      <p className="text-sm text-gray-400 dark:text-gray-600">Call Now</p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-white/20 dark:bg-black/10 flex items-center justify-center text-white dark:text-black group-hover:scale-110 transition-transform">
                      <FiPhone />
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