import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, ArrowUp, Code2 } from 'lucide-react';

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const checkScrollTop = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', checkScrollTop);
    return () => window.removeEventListener('scroll', checkScrollTop);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="relative bg-[#0B0F19] dark:bg-[#0B0F19] light-mode:bg-slate-100 border-t border-white/5 dark:border-white/5 light-mode:border-black/5 py-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        
        {/* Branding Title */}
        <h3 className="font-heading font-extrabold text-sm tracking-widest uppercase text-white dark:text-white light-mode:text-slate-800">
          SHIVANGI VARDHAN
        </h3>

        {/* Social Icons */}
        <div className="flex justify-center gap-6 text-gray-400 dark:text-gray-400 light-mode:text-slate-500">
          <a
            href="https://github.com/shivangivardhan30"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary hover:scale-115 transition-all duration-200"
            aria-label="GitHub Profile"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="https://leetcode.com/u/Shivangivardhan30/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary hover:scale-115 transition-all duration-200"
            aria-label="LeetCode Profile"
          >
            <Code2 className="w-5 h-5" />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary hover:scale-115 transition-all duration-200"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href="mailto:shivangiv372@gmail.com"
            className="hover:text-primary hover:scale-115 transition-all duration-200"
            aria-label="Send Email"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>


        {/* Legal Text */}
        <p className="text-xs text-gray-500 dark:text-gray-500 light-mode:text-slate-400 font-mono">
          Made with ❤️ by Shivangi Vardhan. All rights reserved &copy; {new Date().getFullYear()}.
        </p>
      </div>

      {/* Floating Back to Top Button */}
      <div 
        className={`fixed bottom-6 right-6 z-40 transition-all duration-300 ${
          showScrollTop ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-75 pointer-events-none'
        }`}
      >
        <button
          onClick={scrollToTop}
          className="p-3 bg-primary hover:bg-secondary text-white rounded-full hover:shadow-lg hover:shadow-primary/20 border border-white/10 dark:border-white/10 light-mode:border-black/5 hover:-translate-y-1 transition-all active:scale-95 cursor-pointer"
          aria-label="Scroll back to top"
        >
          <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5 animate-pulse" />
        </button>
      </div>
    </footer>
  );
}
