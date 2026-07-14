import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Calculate scroll progress percentage
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
      
      // Add background shade on scroll
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Education', href: '#education' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Profiles', href: '#profiles' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-dark-bg/85 dark:bg-[#0B0F19]/85 light-mode:bg-white/80 backdrop-blur-md border-b border-white/5 dark:border-white/5 light-mode:border-black/5 shadow-lg' 
          : 'bg-transparent'
      }`}
    >
      {/* Scroll Progress Bar */}
      <div 
        className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-primary via-secondary to-accent transition-all duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo Branding */}
          <a href="#" className="flex flex-col select-none group">
            <span className="font-heading font-extrabold text-lg sm:text-xl tracking-tight text-white dark:text-white light-mode:text-slate-900 group-hover:text-primary transition-colors duration-300">
              SHIVANGI VARDHAN
            </span>
            <span className="text-[10px] sm:text-xs tracking-wider text-accent font-mono">
              AI & ML Portfolio
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium tracking-wide text-gray-300 dark:text-gray-300 light-mode:text-slate-600 hover:text-white dark:hover:text-white light-mode:hover:text-primary transition-all duration-200 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-accent after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-left"
              >
                {link.name}
              </a>
            ))}
            <div className="h-5 w-[1px] bg-gray-700/50 dark:bg-gray-700/50 light-mode:bg-slate-300" />
            <ThemeToggle />
            <a
              href="#contact"
              className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider bg-primary hover:bg-secondary text-white px-4 py-2 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-primary/25 cursor-pointer"
            >
              Hire Me <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </nav>

          {/* Mobile Actions and Hamburger Toggle */}
          <div className="flex items-center gap-4 lg:hidden">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-1.5 rounded-lg text-gray-400 hover:text-white light-mode:text-slate-600 light-mode:hover:text-slate-900 hover:bg-white/5 dark:hover:bg-white/5 light-mode:hover:bg-black/5 transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        className={`lg:hidden fixed inset-x-0 top-[64px] sm:top-[80px] bg-[#0B0F19]/95 dark:bg-[#0B0F19]/95 light-mode:bg-white/95 backdrop-blur-lg border-b border-white/5 dark:border-white/5 light-mode:border-black/5 transition-all duration-300 ease-in-out ${
          isOpen ? 'opacity-100 translate-y-0 h-[calc(100vh-64px)] overflow-y-auto' : 'opacity-0 -translate-y-4 pointer-events-none h-0'
        }`}
      >
        <div className="px-6 py-8 flex flex-col space-y-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-lg font-semibold tracking-wide text-gray-200 dark:text-gray-200 light-mode:text-slate-700 hover:text-accent dark:hover:text-accent light-mode:hover:text-primary transition-colors py-2 border-b border-white/5 dark:border-white/5 light-mode:border-black/5"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="w-full flex items-center justify-center gap-1.5 font-bold uppercase tracking-wider bg-primary hover:bg-secondary text-white py-3 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-primary/25 cursor-pointer text-center"
          >
            Hire Me <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </header>
  );
}
