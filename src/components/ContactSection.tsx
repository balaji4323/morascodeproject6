import React from 'react';
import { motion } from 'motion/react';
import { useState, useRef } from 'react';
import { Mail, Phone, Linkedin, Github, Send } from 'lucide-react';
import emailjs from '@emailjs/browser';

export function ContactSection() {
  const form = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!form.current) return;

    setIsSubmitting(true);

    emailjs
      .sendForm('service_qem3lfp', 'template_ptncbip', form.current, {
        publicKey: 'y0_9D6uDIW3aNzGEh',
      })
      .then(
        () => {
          alert('Message sent successfully!');
          setFormData({ name: '', email: '', message: '' });
          setIsSubmitting(false);
        },
        (error) => {
          console.log('FAILED...', error.text);
          alert('Failed to send message. Please try again.');
          setIsSubmitting(false);
        }
      );
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    // Map EmailJS field names to formData state
    const fieldMap: Record<string, keyof typeof formData> = {
      from_name: 'name',
      user_email: 'email',
      message: 'message',
    };
    
    const stateKey = fieldMap[name] || name;
    setFormData({
      ...formData,
      [stateKey]: value,
    });
  };

  const contactInfo = [
    {
      icon: <Mail className="w-5 h-5" />,
      label: 'Email',
      value: 'sribalaji382006@gmail.com',
      href: 'mailto:sribalaji382006@gmail.com',
    },
    {
      icon: <Phone className="w-5 h-5" />,
      label: 'Phone',
      value: '+91 9363902584',
      href: 'tel:+91 9363902584',
    },
    {
      icon: <Linkedin className="w-5 h-5" />,
      label: 'LinkedIn',
      value: 'Sri Balaji',
      href: 'https://www.linkedin.com/in/sri-balaji-805423358',
    },
    {
      icon: <Github className="w-5 h-5" />,
      label: 'GitHub',
      value: 'balaji4323',
      href: 'https://github.com/balaji4323',
    },
  ];

  return (
    <section id="contact" className="py-20 px-6 bg-[#0F0F0F]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-5xl font-headline font-bold text-white mb-4">
            CONTACT
          </h2>
          <p className="text-lg text-[#CCCCCC] mb-2">
            Let's build something amazing together
          </p>
          <p className="font-code text-sm text-[#888888]">
            // Open for new opportunities and collaborations
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Left - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <motion.a
                  key={info.label}
                  href={info.href}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="cursor-pointer flex items-start gap-4 bg-[#1A1A1A] border border-[#333333] p-4 hover:border-[#6E0D25] transition-all duration-300 group"
                >
                  <div className="w-12 h-12 bg-[#0F0F0F] border border-[#333333] flex items-center justify-center flex-shrink-0 text-[#888888] group-hover:text-[#FF1F4B] group-hover:border-[#6E0D25] transition-all duration-300">
                    {info.icon}
                  </div>
                  <div>
                    <p className="font-code text-xs text-[#888888] mb-1">{info.label}</p>
                    <p className="text-white font-medium">{info.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="pt-8 border-t border-[#333333]"
            >
              <p className="font-code text-sm text-[#888888] mb-4">Connect with me:</p>
              <div className="flex gap-3">
                {[
                  { icon: <Github className="w-5 h-5" />, href: 'https://github.com/balaji4323' },
                  { icon: <Linkedin className="w-5 h-5" />, href: 'https://www.linkedin.com/in/sri-balaji-805423358' },
                  { icon: <Mail className="w-5 h-5" />, href: 'sribalaji382006@gmail.com' },
                ].map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.2 }}
                    className="cursor-pointer w-12 h-12 bg-[#1A1A1A] border border-[#333333] flex items-center justify-center text-[#888888] hover:text-white hover:border-[#6E0D25] hover:bg-[#6E0D25]/10 transition-all duration-300"
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <form ref={form} onSubmit={sendEmail} className="space-y-6">
              <div>
                <label htmlFor="from_name" className="block font-code text-sm text-[#888888] mb-2">
                  YOUR NAME
                </label>
                <input
                  type="text"
                  id="from_name"
                  name="from_name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#1A1A1A] border border-[#333333] px-4 py-3 text-white focus:border-[#6E0D25] focus:outline-none transition-colors duration-300"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label htmlFor="user_email" className="block font-code text-sm text-[#888888] mb-2">
                  YOUR E-MAIL
                </label>
                <input
                  type="email"
                  id="user_email"
                  name="user_email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#1A1A1A] border border-[#333333] px-4 py-3 text-white focus:border-[#6E0D25] focus:outline-none transition-colors duration-300"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label htmlFor="message" className="block font-code text-sm text-[#888888] mb-2">
                  MESSAGE
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full bg-[#1A1A1A] border border-[#333333] px-4 py-3 text-white focus:border-[#6E0D25] focus:outline-none transition-colors duration-300 resize-none"
                  placeholder="Your message here..."
                />
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="cursor-pointer w-full md:w-auto bg-[#6E0D25] text-white px-12 py-4 font-code font-medium transition-all duration-300 hover:bg-[#8B1130] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 group"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    SENDING...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                    SUBMIT
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
