import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';

export default function Education() {
  const containerRef = useRef(null);
  
  // Track scroll progress for the timeline drawing animation
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const timelineData = [
    {
      year: '2024 - Present',
      degree: 'Bachelor of Technology (B.Tech)',
      specialization: 'Computer Science Engineering (Artificial Intelligence & Machine Learning)',
      institution: 'Dr. APJ Abdul Kalam Technical University (AKTU)',
      location: 'Greater Noida, Uttar Pradesh, India',
      achievements: [
        'Expected Graduation: 2028',
        'Academic Performance: 8.5 / 10 CGPA (Placeholder)',
        'Focus on Machine Learning models, cloud computing infrastructure, and programming fundamentals.'
      ],
      icon: GraduationCap,
    },
    {
      year: '2024',
      degree: 'Senior Secondary (12th Grade)',
      specialization: 'Science & Mathematics (PCM)',
      institution: 'Springer Loreto Girls School',
      location: 'Gorakhpur, Uttar Pradesh, India',
      achievements: [
        'Completed with academic focus in advanced mathematics and physics.',
        'Actively led team activities and local events.'
      ],
      icon: Award,
    },
    {
      year: '2022',
      degree: 'Secondary Education (10th Grade)',
      specialization: 'General Curriculum',
      institution: 'Springer Loreto Girls School',
      location: 'Gorakhpur, Uttar Pradesh, India',
      achievements: [
        'Graduated with distinction.',
        'Engaged in regional science fairs and creative arts.'
      ],
      icon: Award,
    },
  ];

  return (
    <section 
      id="education" 
      ref={containerRef}
      className="py-24 relative overflow-hidden bg-[#0F1424] dark:bg-[#0F1424] light-mode:bg-slate-50 transition-colors duration-300"
    >
      {/* Background blobs */}
      <div className="absolute top-[20%] left-[-5%] w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-[25%] right-[-5%] w-72 h-72 bg-accent/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Heading */}
        <div className="text-center mb-20">
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-white dark:text-white light-mode:text-slate-900 tracking-tight">
            Academic <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Timeline</span>
          </h2>
          <div className="mt-2 w-16 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
          <p className="mt-4 max-w-xl mx-auto text-sm sm:text-base text-gray-400 dark:text-gray-400 light-mode:text-slate-500">
            Education credentials and foundational milestones in my technical journey.
          </p>
        </div>

        {/* Timeline container */}
        <div className="relative mt-12">
          
          {/* Vertical line drawing on scroll */}
          <motion.div 
            style={{ scaleY }}
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[3px] bg-gradient-to-b from-primary via-secondary to-accent origin-top -translate-x-1/2 hidden sm:block" 
          />
          {/* Static fall-back line for mobile */}
          <div className="absolute left-6 top-0 bottom-0 w-[2px] bg-white/10 dark:bg-white/10 light-mode:bg-slate-200 -translate-x-1/2 sm:hidden" />

          {timelineData.map((item, idx) => {
            const Icon = item.icon;
            const isEven = idx % 2 === 0;

            return (
              <div 
                key={idx} 
                className={`relative flex flex-col sm:flex-row items-start sm:items-center justify-between mb-16 sm:mb-20 last:mb-0`}
              >
                {/* Timeline node */}
                <div className="absolute left-6 sm:left-1/2 top-1.5 sm:top-auto w-6 h-6 rounded-full bg-[#0B0F19] dark:bg-[#0B0F19] light-mode:bg-white border-4 border-primary z-20 -translate-x-1/2 shadow-[0_0_15px_rgba(124,58,237,0.4)] animate-pulse" />

                {/* Left side spacing card */}
                <div className={`w-full sm:w-[45%] pl-12 sm:pl-0 ${isEven ? 'sm:order-1 sm:text-right' : 'sm:order-3 sm:text-left'}`}>
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.6, type: 'spring', bounce: 0.15 }}
                    className="glass p-6 sm:p-8 rounded-3xl shadow-xl hover:-translate-y-1 transition-all duration-300 border border-white/5 hover:border-primary/10 hover:shadow-primary/5 group relative overflow-hidden"
                  >
                    {/* Hover border highlights */}
                    <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary to-accent scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top" />
                    
                    <div className={`flex items-center gap-3 mb-4 ${isEven ? 'sm:justify-end' : 'sm:justify-start'}`}>
                      <div className="p-2 rounded-xl bg-primary/10 text-primary">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono font-bold tracking-wider text-accent dark:text-accent light-mode:text-primary px-3 py-1 rounded-full bg-accent/10">
                        {item.year}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-extrabold text-white dark:text-white light-mode:text-slate-800 font-heading">
                      {item.degree}
                    </h3>
                    
                    {item.specialization && (
                      <h4 className="text-xs font-bold font-heading text-gray-300 dark:text-gray-300 light-mode:text-slate-600 mt-1">
                        {item.specialization}
                      </h4>
                    )}

                    <div className={`flex flex-col gap-1 mt-3 text-xs text-gray-400 dark:text-gray-400 light-mode:text-slate-500 ${isEven ? 'sm:items-end' : 'sm:items-start'}`}>
                      <div className="flex items-center gap-1.5 font-medium">
                        <MapPin className="w-3.5 h-3.5 flex-shrink-0 text-primary" />
                        <span>{item.institution}</span>
                      </div>
                      <div className="text-[10px] opacity-75">{item.location}</div>
                    </div>

                    <ul className={`mt-5 space-y-2.5 text-xs text-gray-400 dark:text-gray-400 light-mode:text-slate-500 leading-relaxed border-t border-white/5 pt-4 ${isEven ? 'sm:text-right' : 'sm:text-left'}`}>
                      {item.achievements.map((ach, aIdx) => (
                        <li key={aIdx} className="flex gap-2">
                          <span className={`text-accent ${isEven ? 'sm:order-2 ml-1.5' : 'sm:order-1 mr-1.5'}`}>•</span>
                          <span className={isEven ? 'sm:order-1 flex-grow' : 'sm:order-2 flex-grow'}>{ach}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>

                {/* Empty block on the opposite side to keep grid spacing */}
                <div className="w-[45%] hidden sm:block" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
