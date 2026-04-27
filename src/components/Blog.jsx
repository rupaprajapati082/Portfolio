import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Calendar, Clock } from 'lucide-react';

const Blog = () => {
  const posts = [
    {
      id: 1,
      title: "The Future of Web Development: What to Expect in 2025",
      excerpt: "From AI-driven coding to the rise of edge computing, let's explore the trends shaping our industry.",
      date: "Oct 12, 2024",
      readTime: "5 min read",
      category: "Trends"
    },
    {
      id: 2,
      title: "Mastering Framer Motion for Smooth UI Animations",
      excerpt: "Animations can make or break a user experience. Learn how to create professional transitions.",
      date: "Sep 28, 2024",
      readTime: "8 min read",
      category: "Tutorial"
    },
    {
      id: 3,
      title: "Why We Switched from REST to GraphQL",
      excerpt: "A deep dive into how GraphQL improved our frontend performance and developer experience.",
      date: "Aug 15, 2024",
      readTime: "6 min read",
      category: "Engineering"
    }
  ];

  return (
    <section id="blog" className="py-24 md:py-32">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 mb-16">
          <div className="flex items-center gap-6 w-full sm:w-auto flex-1">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white shrink-0">
              Latest Insights
            </h2>
            <div className="hidden sm:block h-px bg-slate-200 dark:bg-slate-800 w-full"></div>
          </div>
          <a href="#" className="group flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white hover:text-primary transition-colors shrink-0">
            View All Posts <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, idx) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group flex flex-col glass p-8 rounded-3xl cursor-pointer hover:-translate-y-2 transition-all duration-300"
            >
              <div className="flex items-center gap-4 text-xs font-medium text-slate-500 dark:text-slate-400 mb-6">
                <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  {post.category}
                </span>
                <span className="flex items-center gap-1"><Calendar size={14} /> {post.date}</span>
              </div>

              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 group-hover:text-primary transition-colors leading-snug">
                {post.title}
              </h3>
              
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-8 flex-1 leading-relaxed">
                {post.excerpt}
              </p>
              
              <div className="mt-auto flex items-center justify-between border-t border-slate-100 dark:border-slate-800/50 pt-6">
                <span className="flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <Clock size={14} /> {post.readTime}
                </span>
                <span className="w-8 h-8 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-400 group-hover:bg-primary group-hover:border-primary group-hover:text-white transition-all duration-300">
                  <ArrowUpRight size={16} />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Blog;
