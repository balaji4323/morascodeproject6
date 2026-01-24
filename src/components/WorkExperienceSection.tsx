import React from 'react';
import { motion } from 'motion/react';
import { Briefcase } from 'lucide-react';

interface Experience {
  year: string;
  title: string;
  company: string;
  description: string;
  achievements: string[];
}

export function WorkExperienceSection() {
  const experiences: Experience[] = [

    {
      year: '2026',
      title: 'E-Commerce Frontend Engineer Intern',
      company: 'Morascode Vision Labs',
      description: 'Specialized in "conversion &transaction"for the VDICE and MorasTute platforms. Engineered the critical UI elements that drive sales and subscriptions.',
      achievements: [
        'Conversion UI',
        'AI Sales Assistant',
        'Invoice Email System',
        'React Portfolio',
      ],
    },
  ];

  return (
    <section id="work-experience" className="py-20 px-6 bg-[#0F0F0F]">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-5xl font-headline font-bold text-white mb-4">
            WORK EXPERIENCE
          </h2>
          <p className="font-code text-sm text-[#888888]">
            // Professional journey and key achievements
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-[#333333]" />

          <div className="space-y-16">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.year}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Year Badge */}
                <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 -translate-y-1">
                  <div className="bg-[#6E0D25] text-white px-4 py-2 rounded-full font-code text-sm font-medium border-2 border-[#0F0F0F]">
                    {exp.year}
                  </div>
                </div>

                {/* Empty space for timeline alignment */}
                <div className="hidden md:block md:w-1/2" />

                {/* Content Card */}
                <div className="md:w-1/2 ml-8 md:ml-0">
                  <div className="bg-[#1A1A1A] border border-[#333333] p-6 hover:border-[#6E0D25] transition-all duration-300 group relative">
                    {/* Connector dot */}
                    <div className="absolute -left-[41px] md:-left-[25px] top-8 w-4 h-4 bg-[#6E0D25] border-4 border-[#0F0F0F] group-hover:scale-125 transition-transform duration-300" />

                    <div className="flex items-start gap-3 mb-4">
                      <div className="w-12 h-12 bg-[#0F0F0F] border border-[#333333] flex items-center justify-center flex-shrink-0 group-hover:border-[#6E0D25] transition-colors duration-300">
                        <Briefcase className="w-5 h-5 text-[#888888] group-hover:text-[#FF1F4B] transition-colors duration-300" />
                      </div>
                      <div className="flex-grow">
                        <h3 className="text-xl font-headline font-bold text-white mb-1">
                          {exp.title}
                        </h3>
                        <p className="font-code text-sm text-[#888888]">{exp.company}</p>
                      </div>
                    </div>

                    <p className="text-[#CCCCCC] mb-4">{exp.description}</p>

                    {/* Achievements */}
                    <div className="space-y-2 pt-4 border-t border-[#333333]">
                      <p className="font-code text-xs text-[#888888] mb-3">Key Responsibility:</p>
                      {exp.achievements.map((achievement, achIndex) => (
                        <div key={achIndex} className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-[#6E0D25] mt-2 flex-shrink-0" />
                          <p className="text-sm text-[#CCCCCC]">{achievement}</p>
                        </div>
                      ))}
                    </div>

                    {/* Hover glow */}
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-[#FF1F4B]/10 to-[#6E0D25]/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
