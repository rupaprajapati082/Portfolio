import React from 'react';
import { motion } from 'framer-motion';
import { Award, Briefcase, Users, Code2, Coffee } from 'lucide-react';

const About = () => {
  const stats = [
    { label: "Years Experience", value: "6+", icon: <Briefcase className="text-primary" /> },
    { label: "Completed Projects", value: "50+", icon: <Award className="text-secondary" /> },
    { label: "Happy Clients", value: "15+", icon: <Users className="text-primary" /> },
    { label: "Cups of Coffee", value: "1.2k", icon: <Coffee className="text-secondary" /> }
  ];

  return (
    <section id="about" className="py-24 md:py-32 relative overflow-hidden">
      {/* Decorative blurred circle */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[30vw] h-[30vw] bg-primary/5 rounded-full blur-[120px] -z-10"></div>

      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <div className="flex items-center gap-6 mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white uppercase tracking-tighter shrink-0">
            About Me
          </h2>
          <div className="h-px bg-slate-200 dark:bg-slate-800 w-full"></div>
        </div>

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center lg:items-start">
          {/* Image Column */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-1/3 group"
          >
            <div className="relative aspect-[3/4] w-full max-w-[400px] mx-auto lg:mx-0">
              {/* Image Frame Decor */}
              <div className="absolute -inset-4 border-2 border-slate-200 dark:border-slate-800 rounded-3xl -z-10 group-hover:-inset-6 transition-all duration-500"></div>
              
              <div className="w-full h-full rounded-2xl overflow-hidden glass border-4 border-white/50 dark:border-slate-800/50 shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=2576&ixlib=rb-4.0.3" 
                  alt="About Rupa" 
                  className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-700"
                />
              </div>

              {/* Floating Badge */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-8 -right-8 glass p-6 rounded-2xl shadow-xl border border-white/40 dark:border-slate-800"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <Code2 size={20} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Specialist</p>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">Full Stack Dev</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Content Column */}
          <div className="w-full lg:w-2/3 flex flex-col gap-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col gap-8"
            >
              <h3 className="text-4xl lg:text-5xl font-bold leading-tight text-slate-900 dark:text-white">
                Designing <span className="text-gradient">high-end</span> solutions for the modern web.
              </h3>
              
              <div className="flex flex-col gap-6 text-lg lg:text-xl text-slate-600 dark:text-slate-400 font-light leading-relaxed">
                <p>
                  I'm <span className="font-bold text-slate-900 dark:text-white">Rupa Prajapati</span>, a senior developer with a mission to bridge the gap between complex engineering and beautiful, intuitive design. Over the past 6 years, I've helped startups and established companies turn their boldest ideas into reality.
                </p>
                <p>
                  My philosophy is simple: <span className="italic">"Code should be as elegant as the interface it powers."</span> I don't just build websites; I craft digital experiences that leave a lasting impression and solve real-world problems.
                </p>
              </div>
            </motion.div>

            {/* Stats Grid */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-6"
            >
              {stats.map((stat, idx) => (
                <div key={idx} className="flex flex-col gap-3 p-6 glass rounded-2xl hover:border-primary/30 transition-all duration-300">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-900 flex items-center justify-center">
                    {stat.icon}
                  </div>
                  <div>
                    <h4 className="text-2xl font-black text-slate-900 dark:text-white">{stat.value}</h4>
                    <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">{stat.label}</p>
                  </div>
                </div>
              ))}
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex items-center gap-8 pt-4"
            >
              <button className="btn btn-primary px-8 py-4 text-base">Download Resume</button>
              <a href="#contact" className="text-sm font-bold uppercase tracking-widest text-slate-400 hover:text-primary transition-colors">Hire Me Now</a>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
