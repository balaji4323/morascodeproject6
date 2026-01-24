import { motion } from 'motion/react';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: <Github className="w-5 h-5" />, label: 'GitHub', href: 'https://github.com/balaji4323' },
    { icon: <Linkedin className="w-5 h-5" />, label: 'LinkedIn', href: 'https://www.linkedin.com/in/sri-balaji-805423358' },
    { icon: <Mail className="w-5 h-5" />, label: 'Email', href: 'sribalaji382006@gmail.com' },
  ];

  return (
    <footer className="border-t border-[#333333] py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Left - Copyright */}
          <div className="flex flex-col items-center md:items-start">
            <p className="font-code text-sm text-[#888888]">
              © {currentYear} Sri Balaji . All rights reserved.
            </p>
            <p className="font-code text-xs text-[#444444] mt-1">
              Built with React + Motion + Tailwind
            </p>
          </div>

          {/* Center - Links */}
          <nav className="flex gap-8">
            {['Home', 'About', 'Contact'].map((item, index) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="cursor-pointer font-code text-sm text-[#888888] hover:text-white transition-colors duration-300"
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
              >
                {item}
              </motion.a>
            ))}
          </nav>

          {/* Right - Social Links */}
          <div className="flex gap-4">
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                className="cursor-pointer w-10 h-10 bg-[#1A1A1A] border border-[#333333] flex items-center justify-center text-[#888888] hover:text-white hover:border-[#6E0D25] transition-all duration-300 relative overflow-hidden group"
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                aria-label={social.label}
              >
                {social.icon}
                <div className="absolute inset-0 bg-[#6E0D25] opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
              </motion.a>
            ))}
          </div>
        </div>

        {/* Bottom - Status Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 pt-8 border-t border-[#333333]"
        >
          <div className="flex items-center justify-between font-code text-xs">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#00CA4E] animate-pulse" />
              <span className="text-[#888888]">Available for new projects</span>
            </div>
            <span className="text-[#444444]">
              Last updated: January 2026
            </span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
