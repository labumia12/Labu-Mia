import React from 'react';
import { motion } from 'motion/react';
import { Github, ExternalLink, ArrowUpRight } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Business Website",
      description: "A modern, responsive business website built with React and Tailwind CSS, optimized for conversion and performance.",
      image: "https://picsum.photos/seed/business/800/600",
      github: "#",
      live: "#",
      tags: ["React", "Tailwind", "SEO"]
    },
    {
      title: "Facebook Marketing Campaign",
      description: "A comprehensive digital marketing strategy and campaign that increased engagement by 150% for a local brand.",
      image: "https://picsum.photos/seed/marketing-campaign/800/600",
      github: "#",
      live: "#",
      tags: ["Marketing", "Ads", "Analytics"]
    },
    {
      title: "AI Tools Website",
      description: "An innovative platform showcasing various AI tools and their applications, built with a focus on user experience.",
      image: "https://picsum.photos/seed/ai-tools/800/600",
      github: "#",
      live: "#",
      tags: ["AI", "Next.js", "UI/UX"]
    }
  ];

  return (
    <section id="projects" className="py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
          <div className="flex-1">
            <h2 className="text-4xl font-display font-bold mb-4 text-slate-900 dark:text-white">
              Featured <span className="text-primary">Projects</span>
            </h2>
            <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl">
              A selection of my recent work, showcasing my skills in web development and digital marketing.
            </p>
          </div>
          <a href="#" className="flex items-center gap-2 text-primary font-bold hover:underline">
            View All Projects <ArrowUpRight size={20} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div 
              key={project.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white dark:bg-slate-800 rounded-3xl overflow-hidden border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-2xl hover:shadow-primary/10 transition-all"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <div className="flex gap-4">
                    <a href={project.github} className="p-3 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40 transition-colors">
                      <Github size={20} />
                    </a>
                    <a href={project.live} className="p-3 bg-primary rounded-full text-white hover:bg-primary-dark transition-colors">
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="p-8">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-bold rounded-full uppercase tracking-wider">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
                  {project.description}
                </p>
                <div className="flex items-center gap-6">
                  <a href={project.github} className="flex items-center gap-2 text-sm font-bold text-slate-600 dark:text-slate-400 hover:text-primary transition-colors">
                    <Github size={18} /> GitHub
                  </a>
                  <a href={project.live} className="flex items-center gap-2 text-sm font-bold text-primary hover:underline">
                    Live Demo <ExternalLink size={18} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
