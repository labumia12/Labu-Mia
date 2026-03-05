import React from 'react';
import { Github, Linkedin, Twitter, Facebook, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-900">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <a href="#home" className="text-2xl font-display font-bold tracking-tight text-primary">
              Lovelu<span className="text-slate-900 dark:text-white">Khan</span>
            </a>
            <p className="mt-2 text-slate-500 dark:text-slate-400 max-w-xs">
              Building digital experiences that matter. Web Developer & Digital Marketer.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end gap-4">
            <div className="flex gap-6">
              <a href="#" className="text-slate-400 hover:text-primary transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-primary transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-primary transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-primary transition-colors"><Github size={20} /></a>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1">
              &copy; {currentYear} Lovelu Khan. Made with <Heart size={14} className="text-red-500 fill-red-500" /> in Bangladesh.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
