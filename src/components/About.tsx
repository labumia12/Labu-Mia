import React from 'react';
import { motion } from 'motion/react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/20 rounded-full blur-2xl"></div>
              <h2 className="text-4xl font-display font-bold mb-8 text-slate-900 dark:text-white">
                About <span className="text-primary">Me</span>
              </h2>
              <div className="space-y-6 text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                <p>
                  I am passionate about technology, web development, and digital solutions. I enjoy building websites and helping businesses grow online.
                </p>
                <p>
                  With a strong foundation in both technical development and digital marketing, I bridge the gap between complex technology and business growth. My goal is to create digital experiences that are not only visually stunning but also highly functional and results-driven.
                </p>
                <p>
                  When I'm not coding, you'll find me exploring the latest AI tools, analyzing marketing trends, or contributing to IT communities. I believe in continuous learning and staying ahead of the curve in this fast-paced digital world.
                </p>
              </div>
              
              <div className="mt-10 grid grid-cols-2 gap-6">
                <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
                  <h4 className="text-primary font-bold text-2xl mb-1">50+</h4>
                  <p className="text-sm text-slate-500">Projects Completed</p>
                </div>
                <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
                  <h4 className="text-primary font-bold text-2xl mb-1">30+</h4>
                  <p className="text-sm text-slate-500">Happy Clients</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 grid grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <div className="h-48 bg-slate-200 dark:bg-slate-800 rounded-3xl overflow-hidden">
                <img src="https://picsum.photos/seed/tech1/400/400" alt="Tech" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="h-64 bg-primary rounded-3xl flex items-center justify-center p-8 text-white">
                <p className="text-xl font-display font-bold text-center italic">"Turning ideas into digital reality."</p>
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="h-64 bg-slate-800 dark:bg-slate-700 rounded-3xl overflow-hidden">
                <img src="https://picsum.photos/seed/marketing/400/400" alt="Marketing" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="h-48 bg-slate-200 dark:bg-slate-800 rounded-3xl overflow-hidden">
                <img src="https://picsum.photos/seed/code/400/400" alt="Code" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
