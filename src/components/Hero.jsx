import React, { useEffect, useRef, useState } from 'react';
import { Download, ArrowRight, Github, Linkedin, Mail, Code2, BrainCircuit, Cpu, Cloud } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  
  // Role Typing Animation State
  const roles = [
    'AI Engineer',
    'Machine Learning Enthusiast',
    'Cloud Learner',
    'Full Stack Developer'
  ];
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const typingSpeed = 100;
  const deletingSpeed = 50;
  const pauseDuration = 1800;

  useEffect(() => {
    let timer;
    const currentFullText = roles[currentRoleIndex];

    if (!isDeleting) {
      // Typing
      if (displayedText.length < currentFullText.length) {
        timer = setTimeout(() => {
          setDisplayedText(currentFullText.substring(0, displayedText.length + 1));
        }, typingSpeed);
      } else {
        // Wait, then start deleting
        timer = setTimeout(() => setIsDeleting(true), pauseDuration);
      }
    } else {
      // Deleting
      if (displayedText.length > 0) {
        timer = setTimeout(() => {
          setDisplayedText(currentFullText.substring(0, displayedText.length - 1));
        }, deletingSpeed);
      } else {
        setIsDeleting(false);
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, currentRoleIndex]);

  // Canvas Starry/Particle Background Effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles = [];
    const particleCount = Math.min(60, Math.floor((width * height) / 25000));
    
    // Mouse coords
    const mouse = { x: null, y: null, radius: 150 };

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.radius = Math.random() * 2 + 1;
        this.alpha = Math.random() * 0.5 + 0.3;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce on boundaries
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(34, 211, 238, ${this.alpha})`; // Accent cyan glow
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw subtle gradient blobs in background (simulating parallax mountains/space)
      const grad = ctx.createRadialGradient(width * 0.7, height * 0.3, 50, width * 0.7, height * 0.3, 400);
      grad.addColorStop(0, 'rgba(124, 58, 237, 0.08)'); // Primary violet
      grad.addColorStop(1, 'rgba(11, 15, 25, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      const grad2 = ctx.createRadialGradient(width * 0.2, height * 0.7, 50, width * 0.2, height * 0.7, 400);
      grad2.addColorStop(0, 'rgba(34, 211, 238, 0.05)'); // Accent cyan
      grad2.addColorStop(1, 'rgba(11, 15, 25, 0)');
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, width, height);

      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      // Draw web lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            const alpha = (1 - dist / 120) * 0.15;
            ctx.strokeStyle = `rgba(139, 92, 246, ${alpha})`; // Violet connections
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }

        // Draw connections to mouse
        if (mouse.x !== null && mouse.y !== null) {
          const dx = particles[i].x - mouse.x;
          const dy = particles[i].y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouse.radius) {
            const alpha = (1 - dist / mouse.radius) * 0.35;
            ctx.strokeStyle = `rgba(34, 211, 238, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark-bg dark:bg-[#0B0F19] light-mode:bg-[#F9FAFB] pt-20"
    >
      {/* Stars Canvas Background */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-auto block" />

      {/* Floating Space Blobs & Mountains (Pure CSS Vector shapes for Parallax feel) */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[25%] left-[10%] w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-[20%] right-[10%] w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '12s' }} />
        
        {/* Floating Icons (Parallax-like floating) */}
        <div className="absolute top-[20%] right-[20%] text-primary/20 dark:text-primary/20 light-mode:text-primary/10 animate-float" style={{ animationDelay: '0s' }}>
          <BrainCircuit className="w-12 h-12 md:w-16 md:h-16" />
        </div>
        <div className="absolute bottom-[25%] left-[15%] text-accent/20 dark:text-accent/20 light-mode:text-accent/15 animate-float" style={{ animationDelay: '1.5s' }}>
          <Code2 className="w-10 h-10 md:w-14 md:h-14" />
        </div>
        <div className="absolute top-[45%] left-[25%] text-secondary/15 dark:text-secondary/15 light-mode:text-secondary/10 animate-float" style={{ animationDelay: '3s' }}>
          <Cpu className="w-8 h-8 md:w-10 md:h-10" />
        </div>
        <div className="absolute top-[30%] right-[40%] text-accent/10 dark:text-accent/10 light-mode:text-accent/5 animate-float" style={{ animationDelay: '4.5s' }}>
          <Cloud className="w-10 h-10" />
        </div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        {/* Animated Headline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-4"
        >
          <h1 className="font-heading font-extrabold text-4xl sm:text-6xl md:text-8xl tracking-tight text-white dark:text-white light-mode:text-slate-900 leading-tight">
            Hi, I'm <br className="sm:hidden" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">
              Shivangi Vardhan
            </span>
          </h1>
        </motion.div>

        {/* Dynamic Typing Subtitle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-6 h-10 flex items-center justify-center text-lg sm:text-2xl md:text-3xl font-mono tracking-tight text-gray-300 dark:text-gray-300 light-mode:text-slate-600"
        >
          <span>I'm a&nbsp;</span>
          <span className="text-accent dark:text-accent light-mode:text-primary font-bold border-r-2 border-accent dark:border-accent light-mode:border-primary pr-1.5 animate-pulse">
            {displayedText}
          </span>
        </motion.div>

        {/* Short Statement */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-6 max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-gray-400 dark:text-gray-400 light-mode:text-slate-500 font-sans"
        >
          "Building Intelligent Solutions with Code & Creativity." Crafting high-performance models and responsive, gorgeous frontends.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-10 flex flex-wrap gap-4 items-center justify-center"
        >
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 bg-gradient-to-r from-primary to-secondary hover:shadow-lg hover:shadow-primary/30 text-white font-semibold text-sm sm:text-base px-6 py-3.5 rounded-full transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer font-heading"
          >
            View Projects 
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
          </a>
          <a
            href="/resume.pdf"
            download="Shivangi_Vardhan_Resume.pdf"
            className="group inline-flex items-center gap-2 glass hover:bg-white/10 dark:hover:bg-white/10 light-mode:hover:bg-black/5 text-white dark:text-white light-mode:text-slate-800 font-semibold text-sm sm:text-base px-6 py-3.5 rounded-full border border-white/15 dark:border-white/15 light-mode:border-black/10 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer font-heading"
          >
            Download Resume 
            <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform duration-300" />
          </a>
          <a
            href="#contact"
            className="group inline-flex items-center gap-1.5 hover:text-accent text-gray-400 dark:text-gray-400 light-mode:text-slate-500 font-bold text-xs uppercase tracking-wider px-4 py-2 transition-all duration-200 cursor-pointer"
          >
            Hire Me
          </a>
        </motion.div>

        {/* Social Icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.6 }}
          className="mt-12 flex gap-6 items-center justify-center text-gray-400 dark:text-gray-400 light-mode:text-slate-400"
        >
          <a href="https://github.com/shivangivardhan30" target="_blank" rel="noopener noreferrer" className="hover:text-primary hover:scale-125 transition-all duration-300">
            <Github className="w-5 h-5 sm:w-6 sm:h-6" />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary hover:scale-125 transition-all duration-300">
            <Linkedin className="w-5 h-5 sm:w-6 sm:h-6" />
          </a>
          <a href="https://leetcode.com/u/Shivangivardhan30/" target="_blank" rel="noopener noreferrer" className="hover:text-primary hover:scale-125 transition-all duration-300 font-mono font-bold tracking-tight">
            LC
          </a>
          <a href="mailto:shivangiv372@gmail.com" className="hover:text-primary hover:scale-125 transition-all duration-300">
            <Mail className="w-5 h-5 sm:w-6 sm:h-6" />
          </a>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none opacity-60">
        <span className="text-[10px] tracking-widest uppercase text-gray-400 font-mono mb-2">SCROLL DOWN</span>
        <div className="w-[18px] h-[32px] rounded-full border-2 border-gray-500 flex justify-center p-[4px]">
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            className="w-[4px] h-[6px] rounded-full bg-accent"
          />
        </div>
      </div>
    </section>
  );
}
