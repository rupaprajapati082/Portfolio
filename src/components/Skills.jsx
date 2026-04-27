import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Skills = () => {
  const [activeTab, setActiveTab] = useState('All');

  const skillsData = [
    // Frontend
    { name: 'React', category: 'Frontend', demand: 95, trend: '🔥 Hot' },
    { name: 'Next.js', category: 'Frontend', demand: 90, trend: '📈 Rising' },
    { name: 'TypeScript', category: 'Frontend', demand: 88, trend: '⭐ High' },
    { name: 'Tailwind CSS', category: 'Frontend', demand: 85, trend: '📈 Rising' },
    { name: 'Vue.js', category: 'Frontend', demand: 75, trend: '⚖️ Stable' },
    
    // Backend
    { name: 'Node.js', category: 'Backend', demand: 92, trend: '🔥 Hot' },
    { name: 'Python', category: 'Backend', demand: 89, trend: '⭐ High' },
    { name: 'Go (Golang)', category: 'Backend', demand: 82, trend: '📈 Rising' },
    { name: 'Express', category: 'Backend', demand: 80, trend: '⚖️ Stable' },
    { name: 'GraphQL', category: 'Backend', demand: 78, trend: '📈 Rising' },
    
    // Database & DevOps
    { name: 'PostgreSQL', category: 'Database', demand: 85, trend: '⭐ High' },
    { name: 'MongoDB', category: 'Database', demand: 80, trend: '⚖️ Stable' },
    { name: 'Docker', category: 'DevOps', demand: 88, trend: '⭐ High' },
    { name: 'AWS', category: 'DevOps', demand: 90, trend: '🔥 Hot' },
    { name: 'Kubernetes', category: 'DevOps', demand: 84, trend: '📈 Rising' },
  ];

  const categories = ['All', 'Frontend', 'Backend', 'Database', 'DevOps'];

  const filteredSkills = activeTab === 'All' 
    ? skillsData 
    : skillsData.filter(skill => skill.category === activeTab);

  return (
    <section id="skills" className="py-24 md:py-32 overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <div className="flex flex-col items-center mb-16">
          <div className="flex items-center gap-6 w-full mb-8">
            <div className="h-px bg-slate-200 dark:bg-slate-800 w-full"></div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white shrink-0">
              Market Demand & Skills
            </h2>
            <div className="h-px bg-slate-200 dark:bg-slate-800 w-full"></div>
          </div>
          <p className="text-slate-500 dark:text-slate-400 text-center max-w-2xl">
            Showing current market trends and demand percentages for 2024-2025. 
            Filter by category to see specific technology insights.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeTab === cat 
                ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-105' 
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:border-primary/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 max-w-5xl mx-auto px-4">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="glass p-6 rounded-2xl relative group hover:border-primary/30 transition-colors"
              >
                <div className="flex justify-between items-end mb-4">
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-primary mb-1 uppercase tracking-wider">{skill.category}</span>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">{skill.name}</h3>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-xs font-medium text-slate-500 mb-1">{skill.trend}</span>
                    <span className="text-xl font-black text-slate-900 dark:text-white">{skill.demand}%</span>
                  </div>
                </div>

                {/* Progress Bar Container */}
                <div className="h-3 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.demand}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                    className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                  />
                </div>
                
                <div className="mt-3 text-[10px] font-medium text-slate-400 dark:text-slate-500 uppercase tracking-widest text-right">
                  Market Adoption Rate
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;
