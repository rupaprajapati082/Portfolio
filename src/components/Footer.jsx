import React from 'react';

const Footer = () => {
  return (
    <footer className="py-8 mt-12 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          &copy; {new Date().getFullYear()} Rupa Prajapati. All rights reserved.
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1">
          Crafted with care & precision.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
