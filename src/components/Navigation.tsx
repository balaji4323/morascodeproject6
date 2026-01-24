import React from 'react';
import { motion } from 'motion/react';
import { useState } from 'react';

export function Navigation() {
  const [activeSection, setActiveSection] = useState('home');

  const navItems = ['HOME', 'ABOUT', 'SKILLS', 'WORK EXPERIENCE', 'PROJECT', 'CONTACT'];

  const scrollToSection = (item: string) => {
    const sectionId = item.toLowerCase().replace(/\s+/g, '-');
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0F0F0F]/95 backdrop-blur-md border-b border-[#333333]">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 cursor-pointer hover-scale"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-[#9d003d] to-[#6b0029] flex items-center justify-center transition-all duration-300 hover:shadow-lg hover:shadow-[#9d003d]/50">
              <span className="font-headline font-bold text-white text-lg">SB</span>
            </div>
            <span className="font-headline font-bold text-white text-xl tracking-tight">
              SRI BALAJI
            </span>
          </motion.div>

          {/* Navigation Links */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="hidden lg:flex items-center gap-8"
          >
            {navItems.map((item, index) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="cursor-pointer font-code text-xs font-medium text-[#888888] hover:text-white transition-all duration-300 relative group py-2"
              >
                {item}
                <motion.div
                  className="absolute -bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#9d003d] to-[#840033]"
                  initial={{ width: 0 }}
                  whileHover={{ width: '100%' }}
                  transition={{ duration: 0.3 }}
                />
                {/* Glow effect on hover */}
                <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm bg-[#9d003d]/20 -z-10" />
              </button>
            ))}
          </motion.div>

          {/* Mobile Menu Button */}
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="lg:hidden cursor-pointer text-white hover:text-[#9d003d] transition-colors duration-300"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </motion.button>
        </div>
      </div>
    </nav>
  );
}