import { motion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  tech: string[];
  links: {
    demo?: string;
    github?: string;
  };
}

export function ProjectSection() {
  const projects: Project[] = [
    {
      title: 'MorasTute Catalog Engine',
      description: 'Engineered the reusable CSS Grid components that adapt from 4 columns (Desktop) to 1 column (Mobile) for the product archives.',
      tech: ['CSS Grid', 'Flexbox', 'PHP Loop Logic'],
      links: {
       
        github: 'https://github.com/balaji4323/morascodeproject1',
      },
    },
    {
      title: 'Transactional UI Engine for VDICE',
      description: 'The most critical part of any product is the checkout. My role was to build the "Conversion Layer"—designing the pricing tables and cart drawers that facilitate revenue for VDICE and MorasTute.',
      tech: ['JavaScript (ES6)',' HTML5','CSS Transitions', 'GitHub'],
      links: {
        
        github: 'https://github.com/balaji4323/morascodeproject2',
      },
    },
    {
      title: 'Interaction Layer for Moras DashPro',
      description: 'I developed the "Book a Consultation forms and "Settings Panels." My focus was on input validation and providing instant visual feedback (Green/Red borders).',
      tech: ['JavaScript DOM','Form Validation API'],
      links: {
        
        github: 'https://github.com/balaji4323/morascodeproject3',
      },
    },
    {
      title: 'Local Al Data Widget',
      description: 'Created a local react web app dashboard that fetches text from an offline Al model to summarize data. I focused on the JSON parsing and display logic.',
      tech: ['REST API','Local LLM','JSON Parsing'],
      links: {
        
        github: 'https://github.com/balaji4323/morascodeproject4',
      },
    },
    {
      title: 'Product Alert Email Template',
      description: ' Coded a "Product Grid" email template. The challenge was making a 2-column image grid stack correctly on mobile using only inline CSS and tables.',
      tech: ['Nested HTML Tables','Cross-Client Testing'],
      links: {
        
        github: 'https://github.com/balaji4323/morascodeproject5',
      },
    },
    {
      title: 'React Portfolio & Shop Demo',
      description: 'A live React website that serves as my resume. I included a "Services" section that uses e-commerce logic (Select Service -> Add to Quote) to showcase my specialized skills.',
      tech: ['React.js','Component Logic','Live Hosting'],
      links: {
        
        github: 'https://github.com/balaji4323/morascodeproject6',
      },
    },

  ];

  return (
    <section id="project" className="py-20 px-6 bg-[#0F0F0F]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-5xl font-headline font-bold text-white mb-4">
            PROJECT
          </h2>
          <div className="space-y-2">
            <p className="text-lg text-[#CCCCCC]">
              Featured projects showcasing my technical expertise and problem-solving abilities
            </p>
            <p className="font-code text-sm text-[#888888]">
              // Building scalable solutions with modern technologies
            </p>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="group cursor-pointer"
            >
              <div className="bg-[#1A1A1A] border border-[#333333] h-full flex flex-col transition-all duration-300 hover:border-[#6E0D25] relative overflow-hidden">
                {/* Project Image/Preview Area */}
                <div className="h-48 bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] flex items-center justify-center border-b border-[#333333] relative overflow-hidden">
                  <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAgTSAwIDIwIEwgNDAgMjAgTSAyMCAwIEwgMjAgNDAgTSAwIDMwIEwgNDAgMzAgTSAzMCAwIEwgMzAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzMzMyIgb3BhY2l0eT0iMC4xIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-20" />
                  <motion.div
                    className="text-6xl font-headline font-bold text-[#333333] group-hover:text-[#6E0D25]/30 transition-colors duration-500"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </motion.div>
                  {/* Hover gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#FF1F4B]/0 to-[#6E0D25]/0 group-hover:from-[#FF1F4B]/10 group-hover:to-[#6E0D25]/10 transition-all duration-500" />
                </div>

                {/* Project Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-headline font-bold text-white group-hover:text-[#FF1F4B] transition-colors duration-300">
                      {project.title}
                    </h3>
                    <div className="flex gap-2">
                      {project.links.demo && (
                        <a
                          href={project.links.demo}
                          className="cursor-pointer text-[#888888] hover:text-white transition-colors duration-300"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                      {project.links.github && (
                        <a
                          href={project.links.github}
                          className="cursor-pointer text-[#888888] hover:text-white transition-colors duration-300"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  <p className="text-sm text-[#888888] mb-4 flex-grow leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Stack Tags */}
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-[#333333]">
                    {project.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="font-code text-xs px-3 py-1 bg-[#0F0F0F] border border-[#333333] text-[#888888] group-hover:border-[#6E0D25] group-hover:text-white transition-all duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Hover glow effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-[#FF1F4B]/20 to-[#6E0D25]/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
