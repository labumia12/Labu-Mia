import React from 'react';
import { motion } from 'motion/react';
import { Code2, Globe, Layout, Share2, Cpu, Cloud } from 'lucide-react';

const Skills = () => {
  const skills = [
    { name: 'HTML', level: 95, icon: <Code2 className="text-orange-500" /> },
    { name: 'CSS', level: 90, icon: <Layout className="text-blue-500" /> },
    { name: 'JavaScript', level: 85, icon: <Cpu className="text-yellow-500" /> },
    { name: 'GitHub', level: 80, icon: <Share2 className="text-slate-900 dark:text-white" /> },
    { name: 'Vercel Deployment', level: 85, icon: <Cloud className="text-slate-900 dark:text-white" /> },
    { name: 'Facebook Marketing', level: 90, icon: <Globe className="text-blue-600" /> },
    { name: 'Google AI Tools', level: 85, icon: <Cpu className="text-green-500" /> },
  ];

  return (
    <section id="skills" className="py-24 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-display font-bold mb-4 text-slate-900 dark:text-white">
            My <span className="text-primary">Skills</span>
          </h2>
          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            I've developed a diverse skill set that combines technical expertise with strategic marketing insights.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <motion.div 
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-6 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 hover:shadow-xl hover:shadow-primary/5 transition-all group"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-white dark:bg-slate-800 rounded-xl shadow-sm group-hover:scale-110 transition-transform">
                  {skill.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{skill.name}</h3>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm font-semibold mb-1">
                  <span className="text-slate-500 uppercase tracking-wider">Proficiency</span>
                  <span className="text-primary">{skill.level}%</span>
                </div>
                <div className="h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full bg-primary rounded-full"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
