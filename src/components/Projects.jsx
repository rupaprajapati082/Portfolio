import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ArrowUpRight, X, CheckCircle2, GitPullRequest, FolderPlus, Play, Code, FileText, AlertCircle, Upload } from 'lucide-react';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [showLiveRunner, setShowLiveRunner] = useState(false);
  const [files, setFiles] = useState([]);
  const [activeFile, setActiveFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const fileInputRef = useRef(null);

  const projects = [
    {
      id: 1,
      title: "Nova Workspace",
      problem: "Remote teams lack a unified, distraction-free environment for collaborative deep work.",
      solution: "Engineered a real-time collaborative workspace with integrated focus timers and document sharing.",
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "Socket.io"],
      live: "playground",
      github: "https://github.com",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=2072&ixlib=rb-4.0.3",
      details: {
        overview: "Nova is a productivity powerhouse designed for modern remote teams.",
        features: ["Real-time document sync", "Shared Pomodoro timers"],
        results: "Boosted team productivity by 40%."
      }
    },
    {
      id: 2,
      title: "Lumina Analytics",
      problem: "E-commerce owners struggle to understand complex customer journey data.",
      solution: "Built a dashboard that visualizes predictive customer behavior.",
      tech: ["React", "Python", "FastAPI", "Recharts"],
      live: "playground",
      github: "https://github.com",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2070&ixlib=rb-4.0.3",
      details: {
        overview: "Lumina transforms raw e-commerce data into actionable insights.",
        features: ["Predictive churn analysis", "Customer LTV tracking"],
        results: "Helped early adopters increase conversion rates by 15%."
      }
    },
    {
      id: 3,
      title: "Aura Health",
      problem: "Patients find it difficult to maintain consistent mental health journaling.",
      solution: "Created an AI-assisted journaling app.",
      tech: ["React Native", "Node.js", "MongoDB", "OpenAI"],
      live: "playground",
      github: "https://github.com",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=2070&ixlib=rb-4.0.3",
      details: {
        overview: "Aura is a compassionate digital companion.",
        features: ["AI Mood Detection", "Smart Journaling Prompts"],
        results: "Reached 10,000+ active users within 3 months."
      }
    }
  ];

  const handleFolderUpload = (e) => {
    const uploadedFiles = Array.from(e.target.files);
    if (uploadedFiles.length === 0) return;

    const fileList = uploadedFiles.map(file => ({
      name: file.webkitRelativePath || file.name,
      content: "",
      rawFile: file,
      type: file.type
    }));

    setFiles(fileList);
    setActiveFile(fileList.find(f => f.name.toLowerCase().includes('index.html')) || fileList[0]);

    // Create a temporary preview for the entry point
    const entryFile = uploadedFiles.find(f => f.name.toLowerCase().includes('index.html')) || uploadedFiles[0];
    if (entryFile) {
      const url = URL.createObjectURL(entryFile);
      setPreviewUrl(url);
    }
  };

  return (
    <section id="projects" className="py-24 md:py-32 relative">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <div className="flex items-center gap-6 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white shrink-0">
            Selected Work
          </h2>
          <div className="h-px bg-slate-200 dark:bg-slate-800 w-full"></div>
        </div>

        <div className="flex flex-col gap-24">
          {projects.map((project, index) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className={`flex flex-col gap-10 ${index % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center`}
            >
              {/* Image Side */}
              <div className="w-full lg:w-3/5 group relative cursor-pointer" onClick={() => setSelectedProject(project)}>
                <div className="absolute inset-0 bg-primary/10 dark:bg-primary/20 rounded-3xl blur-2xl transform group-hover:scale-105 transition-transform duration-700 -z-10"></div>
                <div className="aspect-[4/3] rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 relative">
                  <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
                </div>
              </div>

              {/* Content Side */}
              <div className="w-full lg:w-2/5 flex flex-col gap-6">
                <div className="flex flex-wrap gap-2 mb-2">
                  {project.tech.map(t => (
                    <span key={t} className="text-xs font-semibold px-3 py-1.5 rounded-full bg-primary/5 dark:bg-primary/10 text-primary dark:text-primary-400 border border-primary/10">{t}</span>
                  ))}
                </div>
                <h3 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white">{project.title}</h3>
                <div className="flex flex-col gap-5 mt-2">
                  <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2 flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-red-400"></span>The Challenge</h4>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">{project.problem}</p>
                  </div>
                  <div className="p-5 rounded-2xl bg-primary/5 border border-primary/10">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2 flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-400"></span>The Solution</h4>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">{project.solution}</p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-4 pt-4 mt-4">
                  <button onClick={() => setShowLiveRunner(true)} className="btn btn-primary px-6 py-3 text-sm gap-2">Live Demo <Play size={16} /></button>
                  <button onClick={() => setSelectedProject(project)} className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-primary transition-colors">Read Case Study</button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Advanced Live Folder Runner Modal */}
      <AnimatePresence>
        {showLiveRunner && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 lg:p-10">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowLiveRunner(false)} className="absolute inset-0 bg-slate-950/80 backdrop-blur-md" />
            
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="relative w-full max-w-7xl h-[90vh] bg-slate-900 rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col border border-slate-800">
              <div className="flex items-center justify-between p-6 border-b border-slate-800 bg-slate-950/50">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-teal-500/20 flex items-center justify-center"><FolderPlus className="text-teal-400" size={20} /></div>
                  <div><h3 className="text-lg font-bold text-white">Full Project Simulator</h3><p className="text-xs text-slate-500">Upload a project folder to run live web experiences</p></div>
                </div>
                <div className="flex items-center gap-4">
                  <input type="file" webkitdirectory="" directory="" multiple onChange={handleFolderUpload} className="hidden" ref={fileInputRef} />
                  <button onClick={() => fileInputRef.current.click()} className="btn bg-teal-600 text-white hover:bg-teal-700 px-6 py-2 text-xs gap-2 rounded-xl transition-all shadow-lg shadow-teal-900/20"><Upload size={14} /> Upload Project Folder</button>
                  <button onClick={() => setShowLiveRunner(false)} className="p-2 rounded-full hover:bg-slate-800 text-slate-400"><X size={20} /></button>
                </div>
              </div>

              <div className="flex-1 flex overflow-hidden">
                {/* File Explorer */}
                <div className="w-64 bg-slate-950/30 border-r border-slate-800 overflow-y-auto p-4 hidden md:block">
                  <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Files</h4>
                  <div className="flex flex-col gap-1">
                    {files.length > 0 ? files.map((file, i) => (
                      <button key={i} onClick={() => setActiveFile(file)} className={`flex items-center gap-3 px-3 py-2 rounded-lg text-xs transition-colors ${activeFile === file ? 'bg-slate-800 text-teal-400' : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'}`}>
                        {file.name.endsWith('.html') ? <Code size={14} /> : <FileText size={14} />}
                        <span className="truncate">{file.name.split('/').pop()}</span>
                      </button>
                    )) : <p className="text-[10px] text-slate-600 italic">No project uploaded yet.</p>}
                  </div>
                </div>

                {/* Main View Area */}
                <div className="flex-1 flex flex-col bg-slate-900">
                  {files.length > 0 ? (
                    <div className="flex-1 flex flex-col">
                      <div className="flex items-center gap-2 px-6 py-2 bg-slate-950/20 text-[10px] text-slate-500 font-mono">
                        <span className="text-teal-500 font-bold">RUNNING:</span> {activeFile?.name}
                      </div>
                      <div className="flex-1 bg-white relative">
                        <iframe title="Project Output" src={previewUrl} className="w-full h-full border-none" sandbox="allow-scripts" />
                      </div>
                    </div>
                  ) : (
                    <div className="flex-1 flex flex-col items-center justify-center p-12 text-center gap-6">
                      <div className="w-24 h-24 rounded-full bg-slate-800 flex items-center justify-center animate-pulse"><Upload size={40} className="text-slate-600" /></div>
                      <div className="max-w-md">
                        <h4 className="text-xl font-bold text-white mb-2">Ready to Simulate</h4>
                        <p className="text-slate-400 text-sm mb-6">Upload a folder containing an <strong>index.html</strong> file. Our engine will automatically detect the entry point and run your project live.</p>
                        <div className="flex items-center gap-3 justify-center text-[10px] text-slate-500 uppercase tracking-widest">
                          <span className="flex items-center gap-1"><CheckCircle2 size={12} /> HTML/CSS/JS</span>
                          <span className="flex items-center gap-1"><CheckCircle2 size={12} /> React Build Folders</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2 text-red-400 text-[10px] font-bold">
                  <AlertCircle size={14} /> NO BACKEND REQUIRED
                </div>
                <p className="text-[10px] text-slate-500 font-bold">Powered by Rups Virtual Engine v2.0</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
