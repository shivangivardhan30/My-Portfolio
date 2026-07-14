import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Code2, Server, Database, Hammer, Check } from 'lucide-react';

function CircularProgress({ percentage, label, index }) {
  const [progress, setProgress] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1500; // ms
    const increment = Math.max(1, Math.floor(percentage / 30));
    const stepTime = duration / (percentage / increment);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= percentage) {
        setProgress(percentage);
        clearInterval(timer);
      } else {
        setProgress(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, percentage]);

  // SVG Calculations
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div ref={ref} className="flex flex-col items-center p-4 glass rounded-2xl border border-white/5 dark:border-white/5 light-mode:border-black/5 hover:border-primary/20 dark:hover:border-primary/20 light-mode:hover:border-primary/20 transition-all duration-300">
      <div className="relative w-24 h-24 sm:w-28 sm:h-28">
        {/* Track circle */}
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="50%"
            cy="50%"
            r={radius}
            className="stroke-white/5 dark:stroke-white/5 light-mode:stroke-slate-200 fill-none"
            strokeWidth="8"
          />
          {/* Progress circle */}
          <circle
            cx="50%"
            cy="50%"
            r={radius}
            className="stroke-primary fill-none transition-all duration-75 ease-out"
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
          />
        </svg>
        {/* Percentage text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-lg sm:text-xl font-extrabold text-white dark:text-white light-mode:text-slate-800 font-heading">
            {progress}%
          </span>
        </div>
      </div>
      <span className="text-xs sm:text-sm font-bold font-heading text-gray-300 dark:text-gray-300 light-mode:text-slate-600 mt-3 text-center">
        {label}
      </span>
    </div>
  );
}

export default function Skills() {
  const coreCompetencies = [
    { label: 'Python & Data Stack', percentage: 90 },
    { label: 'JavaScript & React', percentage: 80 },
    { label: 'Node.js Backend', percentage: 80 },
    { label: 'React Native & Web', percentage: 75 },
    { label: 'MongoDB & SQL', percentage: 75 },
    { label: 'AI/ML Engineering', percentage: 70 },
  ];

  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: Code2,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      skills: ['Python', 'JavaScript', 'C++', 'C', 'HTML5', 'CSS3']
    },
    {
      title: 'Frameworks & Libraries',
      icon: Server,
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      skills: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'Tailwind CSS']
    },
    {
      title: 'Databases & Storage',
      icon: Database,
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-500/10',
      skills: ['MySQL', 'MongoDB', 'Supabase', 'Cloud Storage']
    },
    {
      title: 'Tools & Platforms',
      icon: Hammer,
      color: 'text-amber-400',
      bgColor: 'bg-amber-500/10',
      skills: ['Git', 'GitHub', 'GitLab', 'Linux', 'VS Code', 'BigQuery', 'Vercel']
    }
  ];

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-[#0F1424] dark:bg-[#0F1424] light-mode:bg-slate-50 transition-colors duration-300">
      {/* Background blobs */}
      <div className="absolute top-[10%] right-[-10%] w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-[10%] left-[-10%] w-72 h-72 bg-accent/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-white dark:text-white light-mode:text-slate-900 tracking-tight">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Skills</span>
          </h2>
          <div className="mt-2 w-16 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
          <p className="mt-4 max-w-xl mx-auto text-sm sm:text-base text-gray-400 dark:text-gray-400 light-mode:text-slate-500">
            Technical competencies, toolkits, and software proficiencies.
          </p>
        </div>

        {/* Circular Skills Dials */}
        <div className="mb-16">
          <h3 className="text-xs font-bold uppercase tracking-wider text-accent dark:text-accent light-mode:text-primary font-mono text-center mb-8">
            ⚡ CORE PROFICIENCIES
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 justify-center">
            {coreCompetencies.map((comp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <CircularProgress percentage={comp.percentage} label={comp.label} index={idx} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Categorized Skills Grid */}
        <div className="mt-16">
          <h3 className="text-xs font-bold uppercase tracking-wider text-primary dark:text-primary light-mode:text-primary font-mono text-center mb-8">
            🛠 CATEGORIZED SKILLSET
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skillCategories.map((cat, idx) => {
              const CategoryIcon = cat.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="glass rounded-3xl p-6 sm:p-8 border border-white/5 dark:border-white/5 light-mode:border-black/5 hover:border-white/10 dark:hover:border-white/10 light-mode:hover:border-primary/10 transition-all duration-300 relative overflow-hidden group shadow-lg"
                >
                  <div className="flex items-center gap-3.5 mb-6">
                    <div className={`p-2.5 rounded-xl ${cat.bgColor} ${cat.color} group-hover:scale-110 transition-transform duration-300`}>
                      <CategoryIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <h4 className="text-base sm:text-lg font-extrabold text-white dark:text-white light-mode:text-slate-800 font-heading">
                      {cat.title}
                    </h4>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {cat.skills.map((skill, sIdx) => (
                      <div
                        key={sIdx}
                        className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 dark:bg-white/5 light-mode:bg-slate-100 text-xs sm:text-sm font-semibold tracking-wide text-gray-300 dark:text-gray-300 light-mode:text-slate-600 border border-white/5 dark:border-white/5 light-mode:border-black/5 hover:-translate-y-0.5 hover:bg-white/10 dark:hover:bg-white/10 light-mode:hover:bg-primary/5 hover:border-accent/35 dark:hover:border-accent/35 light-mode:hover:border-primary/35 transition-all duration-200 cursor-default select-none shadow-sm"
                      >
                        <Check className="w-3.5 h-3.5 text-accent dark:text-accent light-mode:text-primary flex-shrink-0" />
                        <span>{skill}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
