import React, { useEffect } from 'react';
import Lenis from 'lenis';

// Import all section components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import CodingProfiles from './components/CodingProfiles';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIAssistant from './components/AIAssistant';

export default function App() {
  
  // Initialize Lenis Smooth Scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // standard Apple scroll ease
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen selection:bg-primary/30 selection:text-accent font-sans bg-[#0B0F19] dark:bg-[#0B0F19] light-mode:bg-white text-gray-100 transition-colors duration-300">
      {/* Floating global mesh backgrounds */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[20%] left-[-20%] w-[60%] aspect-square bg-[#7C3AED]/3 dark:bg-[#7C3AED]/3 light-mode:bg-[#7C3AED]/1 rounded-full blur-[160px]" />
        <div className="absolute bottom-[20%] right-[-20%] w-[60%] aspect-square bg-[#22D3EE]/3 dark:bg-[#22D3EE]/3 light-mode:bg-[#22D3EE]/1 rounded-full blur-[160px]" />
      </div>

      {/* Main UI Layout */}
      <div className="relative z-10">
        <Navbar />
        
        <main>
          <Hero />
          <About />
          <Education />
          <Experience />
          <Skills />
          <Projects />
          <Certifications />
          <CodingProfiles />
          <Contact />
        </main>

        <Footer />
        <AIAssistant />
      </div>
    </div>
  );
}
