import { motion } from 'motion/react';
import { Monitor, Smartphone, Database, Cloud, Code2, GitBranch } from 'lucide-react';

interface Skill {
  name: string;
  percentage: number;
  icon?: React.ReactNode;
}

export function SkillsSection() {
  const technicalSkills: Skill[] = [
    { name: 'Python', percentage: 90, icon: <Code2 className="w-4 h-4" /> },
    { name: 'MySQL', percentage: 95, icon: <Database className="w-4 h-4" /> },
    { name: 'React & Next.js', percentage: 90, icon: <Code2 className="w-4 h-4" /> },
    { name: 'TypeScript', percentage: 86, icon: <Monitor className="w-4 h-4" /> },
    { name: 'Node.js & APIs', percentage: 90, icon: <Database className="w-4 h-4" /> },
  ];

  const softSkills: Skill[] = [
    { name: 'Problem Solving', percentage: 88 },
    { name: 'Critical Thinking', percentage: 90 },
    { name: 'Logical Thinking', percentage: 85 },
    { name: 'Work Ethics', percentage: 85 },
    { name: 'Team Work', percentage: 90 },
  ];

  const tools: Skill[] = [
    { name: 'Git & GitHub', percentage: 86, icon: <GitBranch className="w-4 h-4" /> },
    { name: 'VS Code', percentage: 90, icon: <Monitor className="w-4 h-4" /> },
    { name: 'Figma', percentage: 90, icon: <Smartphone className="w-4 h-4" /> },
  ];

  const SkillBar = ({ skill, index }: { skill: Skill; index: number }) => (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="space-y-2"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {skill.icon && <span className="text-[#6E0D25]">{skill.icon}</span>}
          <span className="font-code text-sm text-[#CCCCCC]">{skill.name}</span>
        </div>
        <span className="font-code text-sm text-[#888888]">{skill.percentage}%</span>
      </div>
      <div className="h-2 bg-[#1A1A1A] border border-[#333333] overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.percentage}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
          className="h-full bg-gradient-to-r from-[#6E0D25] to-[#FF1F4B] relative"
        >
          {/* Animated shine effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shine" />
        </motion.div>
      </div>
    </motion.div>
  );

  return (
    <section id="skills" className="py-20 px-6 bg-[#0F0F0F]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-5xl font-headline font-bold text-white mb-4">
            SKILLS
          </h2>
          <p className="font-code text-sm text-[#888888]">
            // Technical expertise and professional capabilities
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Technical Skills */}
          <div className="space-y-6">
            <h3 className="text-2xl font-headline font-bold text-white mb-6 flex items-center gap-3">
              <div className="w-1 h-6 bg-[#6E0D25]" />
              TECHNICAL SKILLS
            </h3>
            <div className="space-y-6">
              {technicalSkills.map((skill, index) => (
                <SkillBar key={skill.name} skill={skill} index={index} />
              ))}
            </div>
          </div>

          {/* Soft Skills */}
          <div className="space-y-6">
            <h3 className="text-2xl font-headline font-bold text-white mb-6 flex items-center gap-3">
              <div className="w-1 h-6 bg-[#6E0D25]" />
              SOFT SKILLS
            </h3>
            <div className="space-y-6">
              {softSkills.map((skill, index) => (
                <SkillBar key={skill.name} skill={skill} index={index} />
              ))}
            </div>
          </div>
        </div>

        {/* Tools Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 pt-12 border-t border-[#333333]"
        >
          <h3 className="text-2xl font-headline font-bold text-white mb-8 flex items-center gap-3">
            <div className="w-1 h-6 bg-[#6E0D25]" />
            TOOLS
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {tools.map((tool, index) => (
              <SkillBar key={tool.name} skill={tool} index={index} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
