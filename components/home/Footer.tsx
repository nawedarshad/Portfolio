import { FiFacebook, FiTwitter, FiInstagram, FiLinkedin, FiGithub, FiHeart, FiArrowUp } from 'react-icons/fi';
// Assuming Next.js, but using <a> tags to match your original logic for anchors
import Link from 'next/link'; 

const Footer = () => {
  const footerLinks = {
    Quick: [
      { name: 'Home', href: '#home' },
      { name: 'About', href: '#about' },
      { name: 'Services', href: '#services' },
      { name: 'Projects', href: '#projects' },
      { name: 'Contact', href: '#contact' }
    ],
    Services: [
      { name: 'Web Design', href: '#' },
      { name: 'Web Development', href: '#' },
      { name: 'Full Stack', href: '#' },
      { name: 'WordPress', href: '#' },
      { name: 'UI/UX Design', href: '#' }
    ],
    Resources: [
      { name: 'Blog', href: '#' },
      { name: 'Case Studies', href: '#' },
      { name: 'Portfolio', href: '#' },
      { name: 'Documentation', href: '#' },
      { name: 'Support', href: '#' }
    ]
  };

  const socialLinks = [
    { icon: <FiGithub />, href: 'https://github.com/nawedarshad', label: 'GitHub' },
    { icon: <FiLinkedin />, href: 'https://linkedin.com/in/nawedarshad', label: 'LinkedIn' },
    { icon: <FiTwitter />, href: 'https://twitter.com/nawedarshad', label: 'Twitter' },
    { icon: <FiInstagram />, href: 'https://instagram.com/nawedarshad', label: 'Instagram' },
    { icon: <FiFacebook />, href: '#', label: 'Facebook' }
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#F5F5F7] dark:bg-black text-gray-600 dark:text-gray-400 border-t border-gray-200 dark:border-white/10 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">
          
          {/* Brand & Newsletter Column */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <a href="#home" className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">
                Nawed<span className="text-blue-600 dark:text-blue-500">.</span>
              </a>
              <p className="mt-4 text-base leading-relaxed max-w-sm font-light">
                Full Stack Developer passionate about creating exceptional digital experiences. 
                Let's build something amazing together.
              </p>
            </div>

            {/* Newsletter Input - Sleek Pill Shape */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-widest text-gray-900 dark:text-white">Stay Updated</h4>
              <div className="flex max-w-sm">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full px-5 py-3 rounded-l-full bg-white dark:bg-white/10 border border-gray-200 dark:border-transparent text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all text-sm"
                />
                <button className="px-6 py-3 bg-gray-900 dark:bg-white text-white dark:text-black rounded-r-full font-medium text-sm hover:opacity-90 transition-opacity">
                  Subscribe
                </button>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-white dark:bg-white/10 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/20 transition-all duration-300 border border-gray-200 dark:border-transparent"
                  aria-label={social.label}
                >
                  <div className="w-4 h-4">
                    {social.icon}
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns - Apple Style Lists */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-xs font-bold uppercase tracking-widest text-gray-900 dark:text-white mb-6">
                {category}
              </h4>
              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-sm hover:text-gray-900 dark:hover:text-white transition-colors duration-200 block"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 dark:border-white/10" />

        {/* Contact Info Bar */}
        <div className="grid md:grid-cols-3 gap-6 py-8 text-sm">
          <div className="flex flex-col">
             <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-1">Email</span>
             <a href="mailto:nawedarshad25@gmail.com" className="text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors">nawedarshad25@gmail.com</a>
          </div>
          <div className="flex flex-col">
             <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-1">Phone</span>
             <a href="tel:+917903337982" className="text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors">+91 7903337982</a>
          </div>
          <div className="flex flex-col">
             <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-1">Location</span>
             <span className="text-gray-900 dark:text-white">Kolkata, West Bengal, India</span>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 dark:border-white/10 mb-8" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* Copyright & Love */}
          <div className="flex flex-col md:flex-row items-center gap-1 md:gap-4 text-xs text-gray-500">
            <p>&copy; {currentYear} Nawed Arshad. All rights reserved.</p>
            <span className="hidden md:block w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-700" />
            <p className="flex items-center">
              Made with <FiHeart className="mx-1 text-red-500 fill-current" size={10} /> by Nawed Arshad
            </p>
          </div>

          <div className="flex items-center gap-6">
            {/* Legal Links */}

            {/* Back to Top Button */}
            <a
              href="#home"
              className="p-3 rounded-full bg-gray-900 dark:bg-white text-white dark:text-black hover:scale-110 active:scale-95 transition-all shadow-lg"
              aria-label="Back to top"
            >
              <FiArrowUp size={16} />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;