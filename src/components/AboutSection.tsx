import React from 'react';
import { motion } from 'motion/react';

export function AboutSection() {
  return (
    <section id="about" className="py-20 px-6 bg-[#0F0F0F]">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - About Me Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h2 className="text-5xl font-headline font-bold text-white mb-8">
              ABOUT ME
            </h2>
            
            <div className="space-y-4 text-[#CCCCCC] leading-relaxed">
              <p>
                I am a dedicated B.Tech student specializing in Artificial Intelligence & Machine Learning, with a passion for bridging the gap between complex data and intuitive user experiences. As a Data Analyst and Web Developer, I don't just build websites; I build data-driven digital solutions.
              </p>
              <p>
               My journey is fueled by a curiosity for how things work—whether it's optimizing a machine learning model or crafting a pixel-perfect UI. I thrive on turning raw data into actionable insights and translating those insights into functional, high-performance web applications. When I'm not coding or analyzing datasets, I'm exploring the latest advancements in AI to see how they can be integrated into modern web workflows.
              </p>
            </div>

            {/* What I Focus On */}
            <div className="mt-12 pt-8 border-t border-[#333333]">
              <h3 className="text-2xl font-headline font-bold text-white mb-6">
                WHAT I FOCUS ON
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  'Data Analysis & Visualization',
                  'Python',
                  'Web Development',
                  'AI & Automation',
                  'SQL',
                ].map((focus, index) => (
                  <motion.div
                    key={focus}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="bg-[#1A1A1A] border border-[#333333] px-4 py-3 font-code text-sm text-[#888888] hover:border-[#6E0D25] hover:text-white transition-all duration-300"
                  >
                    {focus}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* My Strength */}
            <div className="mt-12 pt-8 border-t border-[#333333]">
              <h3 className="text-2xl font-headline font-bold text-white mb-6">
                MY STRENGTH
              </h3>
              <div className="space-y-3">
                {[
                  'Quick learner and adaptable to new technologies',
                  'Strong problem-solving and analytical skills',
                  'Excellent team collaboration',
                  'Detail-oriented with focus on quality',
                  'Passionate about continuous improvement',
                ].map((strength, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-2 h-2 bg-[#6E0D25] mt-2 flex-shrink-0" />
                    <p className="text-[#CCCCCC]">{strength}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right - Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative h-[600px]"
          >
            <div className="w-full h-full bg-[#1A1A1A] border border-[#333333] overflow-hidden relative group bg-gradient-to-br from-[#9d003d]/10 to-[#51001f]/10">
              <img
                src="/images/about.png.png"
                alt="Workspace"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                onError={(e) => {
                  console.error('About image failed to load from /images/about.png');
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                }}
                onLoad={() => {
                  console.log('About image loaded successfully');
                }}
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-transparent to-transparent opacity-60 bg-[rgba(0,0,0,0)]" />
            </div>
            {/* Glow Effect */}
            <div className="absolute -inset-2 bg-gradient-to-br from-[#FF1F4B]/10 to-[#6E0D25]/10 blur-2xl -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}