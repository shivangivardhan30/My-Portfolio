import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GraduationCap, Code, BrainCircuit, ShieldAlert } from 'lucide-react';

function CountUp({ to, duration = 1.5, suffix = '' }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const isInView = useInView(elementRef, { once: true, margin: '-100px 0px' });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = parseInt(to);
    if (start === end) {
      setCount(end);
      return;
    }

    const totalMiliseconds = duration * 1000;
    const incrementTime = Math.max(10, Math.floor(totalMiliseconds / end));
    
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) {
        clearInterval(timer);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isInView, to, duration]);

  return <span ref={elementRef}>{count}{suffix}</span>;
}

export default function About() {
  const learningItems = [
    { title: 'Machine Learning', description: 'Regression, Classification, NLP, & Model Pipelines' },
    { title: 'Cloud Computing', description: 'Google Cloud Platform (GCP), Linux, and Cloud Shell' },
    { title: 'Generative AI', description: 'LLM Prompt Engineering, Vector Search, & API integrations' },
    { title: 'Full Stack Development', description: 'React, Node.js, Express, MongoDB, & Supabase' },
    { title: 'Statistics', description: 'Data representation, hypothesis testing, & probability' },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-dark-bg dark:bg-[#0B0F19] light-mode:bg-white transition-colors duration-300">
      {/* Background radial highlight */}
      <div className="absolute top-[30%] right-[-10%] w-80 h-80 bg-accent/5 dark:bg-accent/5 light-mode:bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-[20%] left-[-10%] w-80 h-80 bg-primary/5 dark:bg-primary/5 light-mode:bg-accent/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-white dark:text-white light-mode:text-slate-900 tracking-tight">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Myself</span>
          </h2>
          <div className="mt-2 w-16 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
          <p className="mt-4 max-w-xl mx-auto text-sm sm:text-base text-gray-400 dark:text-gray-400 light-mode:text-slate-500">
            A glance into my academic specialization, background, and what drives my code.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Profile Image Column (5 Cols) */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6 }}
              className="relative group cursor-pointer"
            >
              {/* Decorative Glow Ring */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-primary via-secondary to-accent opacity-60 blur group-hover:opacity-100 group-hover:scale-102 transition-all duration-500" />
              
              {/* Profile Image Wrapper */}
              <div className="relative rounded-3xl overflow-hidden aspect-square w-72 sm:w-80 md:w-96 bg-gray-950/40 border border-white/10 dark:border-white/10 light-mode:border-black/10">
                <img 
                  src="/profile.png" 
                  alt="Shivangi Vardhan" 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 select-none"
                />
              </div>
            </motion.div>
          </div>

          {/* Bio and Stats Column (7 Cols) */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6 }}
              className="glass p-6 sm:p-8 rounded-3xl space-y-6 shadow-xl"
            >
              <h3 className="text-xl sm:text-2xl font-bold font-heading text-white dark:text-white light-mode:text-slate-800">
                Hello! I'm Shivangi Vardhan.
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-gray-300 dark:text-gray-300 light-mode:text-slate-600">
                I am a computer science engineering student specializing in <strong className="text-accent dark:text-accent light-mode:text-primary">Artificial Intelligence & Machine Learning</strong>. I love solving problems, exploring cloud environments, and developing scalable full-stack applications.
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-gray-300 dark:text-gray-300 light-mode:text-slate-600">
                With experience in server maintenance and cloud labs, I build systems that merge intelligent backend computations with fluid, intuitive frontends.
              </p>

              {/* Stats Counters */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-white/5 dark:border-white/5 light-mode:border-black/5">
                <div className="text-center sm:text-left">
                  <div className="text-3xl font-extrabold font-heading text-primary dark:text-primary light-mode:text-primary">
                    <CountUp to="2" suffix="+" />
                  </div>
                  <div className="text-xs text-gray-400 dark:text-gray-400 light-mode:text-slate-500 font-medium mt-1">Projects Completed</div>
                </div>

                <div className="text-center sm:text-left">
                  <div className="text-3xl font-extrabold font-heading text-accent dark:text-accent light-mode:text-primary">
                    <CountUp to="15" suffix="+" />
                  </div>
                  <div className="text-xs text-gray-400 dark:text-gray-400 light-mode:text-slate-500 font-medium mt-1">Skills Mastered</div>
                </div>

                <div className="text-center sm:text-left">
                  <div className="text-sm font-extrabold font-heading text-white dark:text-white light-mode:text-slate-800 leading-tight">
                    Google Cloud
                  </div>
                  <div className="text-xs text-gray-400 dark:text-gray-400 light-mode:text-slate-500 font-medium mt-1">Arcade Learner</div>
                </div>

                <div className="text-center sm:text-left">
                  <div className="text-sm font-extrabold font-heading text-white dark:text-white light-mode:text-slate-800 leading-tight">
                    AI & ML
                  </div>
                  <div className="text-xs text-gray-400 dark:text-gray-400 light-mode:text-slate-500 font-medium mt-1">B.Tech Student</div>
                </div>
              </div>
            </motion.div>

            {/* Learning Grid */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-accent dark:text-accent light-mode:text-primary font-mono">
                🚀 CURRENT AREAS OF EXPLORATION
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {learningItems.map((item, idx) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-20px' }}
                    transition={{ delay: idx * 0.1, duration: 0.4 }}
                    className="p-4 rounded-2xl glass border border-white/5 dark:border-white/5 light-mode:border-black/5 flex items-start gap-3 hover:-translate-y-0.5 hover:border-white/10 dark:hover:border-white/10 light-mode:hover:border-primary/10 transition-all duration-300"
                  >
                    <div className="mt-1 flex-shrink-0 p-1.5 rounded-lg bg-primary/10 text-primary">
                      {idx % 2 === 0 ? <BrainCircuit className="w-4 h-4" /> : <Code className="w-4 h-4" />}
                    </div>
                    <div>
                      <h5 className="text-sm font-bold text-gray-200 dark:text-gray-200 light-mode:text-slate-800 font-heading">
                        {item.title}
                      </h5>
                      <p className="text-xs text-gray-400 dark:text-gray-400 light-mode:text-slate-500 mt-0.5 leading-snug">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
