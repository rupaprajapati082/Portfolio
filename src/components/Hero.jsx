import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center pt-20 pb-16">
      <div className="w-full flex flex-col-reverse lg:flex-row items-center justify-between gap-16">
        
        {/* Text Content */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="flex-1 flex flex-col gap-8 text-center lg:text-left"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium w-max mx-auto lg:mx-0 text-slate-600 dark:text-slate-300">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary/60 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Available for new opportunities
          </div>

          <div className="flex flex-col gap-4">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
              Hi, I'm <span className="text-gradient">Rupa Prajapati.</span><br />
            </h1>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-slate-500 dark:text-slate-400">
              Full Stack Developer.
            </h2>
          </div>

          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            I craft clean, high-performance web applications with a focus on intuitive user experiences and elegant code architectures.
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
            <a href="#projects" className="btn btn-primary group">
              View Projects 
              <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#contact" className="btn btn-outline group">
              Contact Me
            </a>
          </div>
        </motion.div>

        {/* Minimal Image / Graphic Area */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1 w-full max-w-md lg:max-w-lg relative flex justify-center"
        >
          <div className="relative aspect-square w-full max-w-[400px]">
            {/* Soft backdrop glow */}
            <div className="absolute inset-0 bg-primary/10 dark:bg-primary/20 rounded-full blur-[80px]"></div>
            
            {/* Minimalist Image Container */}
            <div className="absolute inset-4 rounded-[2rem] overflow-hidden glass border border-white/40 dark:border-white/10 shadow-2xl z-10 flex items-center justify-center bg-slate-50/50 dark:bg-slate-900/50">
              {/* Placeholder abstract shape if no photo */}
              <div className="w-2/3 h-2/3 rounded-full bg-gradient-to-tr from-primary/20 to-secondary/20 blur-xl absolute"></div>
              
              <img 
                src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=2400&ixlib=rb-4.0.3" 
                alt="Rupa Prajapati" 
                className="w-full h-full object-cover relative z-10 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700 opacity-90"
              />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
