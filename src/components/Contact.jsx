import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send, GitPullRequest, Link2, CheckCircle2 } from 'lucide-react';

const Contact = () => {
  const [result, setResult] = useState("");
  const [status, setStatus] = useState(null); // 'success', 'error', 'submitting'

  const onSubmit = async (event) => {
    event.preventDefault();
    setStatus("submitting");
    setResult("Sending...");
    
    const formData = new FormData(event.target);
    formData.append("access_key", "YOUR_ACCESS_KEY_HERE"); // User needs to replace this

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setStatus("success");
      setResult("Message sent successfully!");
      event.target.reset();
    } else {
      console.log("Error", data);
      setStatus("error");
      setResult(data.message);
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32 relative min-h-screen flex items-center overflow-hidden">
      {/* Background Cityscape with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
          alt="Cityscape" 
          className="w-full h-full object-cover grayscale opacity-20 dark:opacity-100"
        />
        <div className="absolute inset-0 bg-slate-50/95 dark:bg-slate-950/90 backdrop-blur-[2px] transition-colors duration-500"></div>
      </div>
      
      <div className="container relative z-10 mx-auto px-6 sm:px-12 lg:px-24">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4 transition-colors">
            Get In Touch
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-sm leading-relaxed transition-colors">
            I'm currently open for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left Side: Contact Info & Socials */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-12"
          >
            <div className="flex items-center gap-6">
              <div className="w-14 h-14 rounded-full bg-white dark:bg-slate-900 flex items-center justify-center shrink-0 shadow-lg border border-slate-100 dark:border-slate-800 transition-colors">
                <MapPin className="text-teal-500" size={24} />
              </div>
              <div className="flex flex-col">
                <h4 className="text-teal-600 dark:text-teal-400 font-bold uppercase tracking-wider text-sm mb-1">Address</h4>
                <p className="text-slate-900 dark:text-white font-medium leading-relaxed transition-colors">
                  New York, NY 10001
                </p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="w-14 h-14 rounded-full bg-white dark:bg-slate-900 flex items-center justify-center shrink-0 shadow-lg border border-slate-100 dark:border-slate-800 transition-colors">
                <Phone className="text-teal-500" size={24} />
              </div>
              <div className="flex flex-col">
                <h4 className="text-teal-600 dark:text-teal-400 font-bold uppercase tracking-wider text-sm mb-1">Phone</h4>
                <p className="text-slate-900 dark:text-white font-medium transition-colors">+1 (234) 567-890</p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="w-14 h-14 rounded-full bg-white dark:bg-slate-900 flex items-center justify-center shrink-0 shadow-lg border border-slate-100 dark:border-slate-800 transition-colors">
                <Mail className="text-teal-500" size={24} />
              </div>
              <div className="flex flex-col">
                <h4 className="text-teal-600 dark:text-teal-400 font-bold uppercase tracking-wider text-sm mb-1">Email</h4>
                <p className="text-slate-900 dark:text-white font-medium transition-colors">rupa@example.com</p>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex flex-col gap-6 pt-6 border-t border-slate-200 dark:border-slate-800 transition-colors">
              <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-500">Connect Socially</h4>
              <div className="flex gap-6">
                <a href="https://github.com/rupa" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-900 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-slate-900 hover:text-white dark:hover:bg-white dark:hover:text-slate-900 transition-all shadow-md group">
                  <GitPullRequest size={22} className="group-hover:rotate-12 transition-transform" />
                </a>
                <a href="https://linkedin.com/in/rupa" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-900 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-[#0A66C2] hover:text-white dark:hover:bg-[#0A66C2] transition-all shadow-md group">
                  <Link2 size={22} className="group-hover:-rotate-12 transition-transform" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Form Card */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white dark:bg-slate-900 rounded-2xl p-10 md:p-14 shadow-2xl transition-colors border border-slate-100 dark:border-slate-800"
          >
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-10 transition-colors">Send Message</h3>
            
            <form className="flex flex-col gap-8" onSubmit={onSubmit}>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Full Name</label>
                <input 
                  type="text" 
                  name="name"
                  required
                  placeholder="Enter your name"
                  className="w-full px-0 py-2 bg-transparent border-b-2 border-slate-200 dark:border-slate-800 focus:border-teal-500 focus:outline-none text-slate-900 dark:text-white transition-all font-medium"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Email</label>
                <input 
                  type="email" 
                  name="email"
                  required
                  placeholder="Enter your email"
                  className="w-full px-0 py-2 bg-transparent border-b-2 border-slate-200 dark:border-slate-800 focus:border-teal-500 focus:outline-none text-slate-900 dark:text-white transition-all font-medium"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Message</label>
                <textarea 
                  name="message"
                  required
                  rows="3"
                  placeholder="How can we help?"
                  className="w-full px-0 py-2 bg-transparent border-b-2 border-slate-200 dark:border-slate-800 focus:border-teal-500 focus:outline-none text-slate-900 dark:text-white transition-all font-medium resize-none"
                ></textarea>
              </div>

              <button 
                type="submit" 
                disabled={status === "submitting"}
                className={`bg-teal-500 hover:bg-teal-600 text-white font-bold py-3 px-10 rounded transition-all shadow-lg shadow-teal-200 dark:shadow-none uppercase tracking-widest text-sm self-start mt-4 flex items-center gap-3 ${status === "submitting" ? "opacity-70 cursor-not-allowed" : ""}`}
              >
                {status === "submitting" ? "Sending..." : "Send"}
                <Send size={18} />
              </button>

              {status === "success" && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 p-4 bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-xl flex items-center gap-3 text-sm font-medium"
                >
                  <CheckCircle2 size={18} />
                  {result}
                </motion.div>
              )}

              {status === "error" && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 p-4 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-xl text-sm font-medium"
                >
                  {result}
                </motion.div>
              )}
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
