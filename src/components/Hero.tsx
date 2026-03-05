import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 text-center md:text-left"
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wider text-primary uppercase bg-primary/10 rounded-full">
              Available for Work
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6 text-slate-900 dark:text-white">
              Hi, I'm <span className="text-primary">Lovelu Khan</span>
            </h1>
            <p className="text-xl md:text-2xl font-medium text-slate-600 dark:text-slate-300 mb-8 max-w-2xl">
              Web Developer / Digital Marketer / IT Enthusiast
            </p>
            <p className="text-lg text-slate-500 dark:text-slate-400 mb-10 max-w-xl leading-relaxed">
              I build modern, high-performance web solutions and help businesses grow through strategic digital marketing and innovative IT solutions.
            </p>
            
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-12">
              <a 
                href="#projects" 
                className="px-8 py-4 bg-primary hover:bg-primary-dark text-white font-semibold rounded-xl transition-all shadow-lg shadow-primary/25 flex items-center gap-2"
              >
                View Projects <ArrowRight size={20} />
              </a>
              <a 
                href="#contact" 
                className="px-8 py-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 transition-all"
              >
                Contact Me
              </a>
            </div>

            <div className="flex items-center justify-center md:justify-start space-x-6 text-slate-400 dark:text-slate-500">
              <a href="#" className="hover:text-primary transition-colors"><Github size={24} /></a>
              <a href="#" className="hover:text-primary transition-colors"><Linkedin size={24} /></a>
              <a href="#" className="hover:text-primary transition-colors"><Mail size={24} /></a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 relative"
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96 mx-auto">
              {/* Profile Photo Placeholder */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary to-indigo-600 rounded-3xl rotate-6 opacity-20"></div>
              <div className="absolute inset-0 bg-slate-200 dark:bg-slate-800 rounded-3xl overflow-hidden border-4 border-white dark:border-slate-900 shadow-2xl">
                <img 
                  src="https://picsum.photos/seed/lovelu/800/800" 
                  alt="Lovelu Khan" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Floating badges */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-6 -right-6 bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center text-green-600">
                    🚀
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase">Experience</p>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">3+ Years</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
