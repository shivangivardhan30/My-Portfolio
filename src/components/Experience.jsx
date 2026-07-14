import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, CloudLightning, Server, Terminal, Shield, CheckCircle2, ExternalLink } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      company: 'Tata Group × Forage',
      role: 'GenAI Data Analytics Intern (Virtual)',
      duration: 'June 2026',
      location: 'Virtual Job Simulation',
      color: 'from-orange-500 to-amber-400',
      glowColor: 'rgba(245, 158, 11, 0.15)',
      icon: Briefcase,
      description: 'Successfully completed Tata Group\'s GenAI Powered Data Analytics Virtual Job Simulation on Forage, solving real-world corporate analytics challenges.',
      bulletPoints: [
        'Performed Exploratory Data Analysis (EDA) and risk profiling to extract key business insights from active tables.',
        'Applied AI-assisted predictive analytics techniques for customer delinquency forecasting and delinquency scoring.',
        'Developed business reports and data storytelling dashboards to communicate recommendations to stakeholders.',
        'Designed an AI-driven automated collection strategy leveraging predictive insights to optimize business collections.',
        'Applied Generative AI tools to solve practical business intelligence and predictive modeling challenges.'
      ],
      tags: ['Generative AI', 'Data Analytics', 'Exploratory Data Analysis (EDA)', 'Predictive Analytics', 'Business Intelligence', 'Data Storytelling', 'Data Visualization', 'Microsoft Excel'],
      certificateUrl: '/certificates/Tata_Data_Analytics_Forage.jpg',
      completionDate: 'June 23, 2026'
    },
    {
      company: 'Google Cloud Arcade',
      role: 'Cloud Arcade Learner (Part-time)',
      duration: 'Aug 2025 - Present',
      location: 'Remote | Greater Noida, UP',
      color: 'from-blue-500 to-cyan-400',
      glowColor: 'rgba(59, 130, 246, 0.15)',
      icon: CloudLightning,
      description: 'Completing hands-on cloud labs to develop proficiency in Google Cloud Platform (GCP) and cloud operations.',
      bulletPoints: [
        'Finished 35+ cloud computing labs utilizing Google Cloud Platform services including Compute Engine and Cloud Storage.',
        'Wrote SQL scripts in BigQuery to parse and analyze large datasets.',
        'Acquired practical commands in Linux terminal environments, server setups, and secure SSH tunnels.',
        'Explored GCP AI/ML services and Generative AI Studio setups to test and evaluate foundational prompt designs.'
      ],
      tags: ['Google Cloud (GCP)', 'Compute Engine', 'BigQuery', 'Cloud Storage', 'Linux', 'Generative AI']
    },
    {
      company: 'Wipro',
      role: 'Server Management & Development Collaboration (Part-time)',
      duration: 'Nov 2024 - Mar 2025',
      location: 'Remote | Greater Noida, UP',
      color: 'from-primary to-secondary',
      glowColor: 'rgba(124, 58, 237, 0.15)',
      icon: Server,
      description: 'Worked directly under a Wipro engineer to configure, maintain, and troubleshoot server deployments.',
      bulletPoints: [
        'Supported server setup and deployment of Node.js based server microservices.',
        'Resolved critical downtime occurrences by auditing system log triggers and restarting active server ports.',
        'Implemented scheduled backup protocols using automated terminal Cron commands to prevent data loss.',
        'Gained concrete industry exposure to enterprise-level troubleshooting pipelines and team collaboration.'
      ],
      tags: ['Node.js', 'Server Deployment', 'Troubleshooting', 'Debugging', 'Server Maintenance']
    }
  ];

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-dark-bg dark:bg-[#0B0F19] light-mode:bg-white transition-colors duration-300">
      {/* Background visual graphics */}
      <div className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-white dark:text-white light-mode:text-slate-900 tracking-tight">
            Work <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Experience</span>
          </h2>
          <div className="mt-2 w-16 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
          <p className="mt-4 max-w-xl mx-auto text-sm sm:text-base text-gray-400 dark:text-gray-400 light-mode:text-slate-500">
            Professional collaborations, virtual simulations, and cloud systems experience.
          </p>
        </div>

        {/* Experience Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12 items-stretch">
          {experiences.map((exp, idx) => {
            const IconComponent = exp.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="group relative rounded-3xl p-[1px] bg-gradient-to-b from-white/10 to-transparent dark:from-white/10 dark:to-transparent light-mode:from-slate-200 light-mode:to-transparent overflow-hidden flex flex-col justify-between"
              >
                {/* Glow Backdrop */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl z-0 pointer-events-none"
                  style={{ backgroundColor: exp.glowColor }}
                />

                {/* Card Main Body */}
                <div className="relative glass rounded-[23px] p-6 sm:p-8 z-10 h-full flex flex-col justify-between">
                  <div>
                    {/* Header */}
                    <div className="flex flex-col gap-4 border-b border-white/5 dark:border-white/5 light-mode:border-black/5 pb-5">
                      <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-2xl bg-gradient-to-br ${exp.color} text-white shadow-md flex-shrink-0`}>
                          <IconComponent className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="text-lg font-extrabold text-white dark:text-white light-mode:text-slate-800 font-heading leading-tight">
                            {exp.company}
                          </h3>
                          <p className="text-xs font-semibold text-accent dark:text-accent light-mode:text-primary mt-1">
                            {exp.role}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="inline-block font-mono font-bold px-3 py-1 rounded-full bg-white/5 dark:bg-white/5 light-mode:bg-slate-100 text-gray-300 dark:text-gray-300 light-mode:text-slate-600 border border-white/10 dark:border-white/10 light-mode:border-black/5">
                          {exp.duration}
                        </span>
                        <span className="text-[10px] text-gray-500 dark:text-gray-500 light-mode:text-slate-400 font-mono">{exp.location}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-gray-300 dark:text-gray-300 light-mode:text-slate-600 mt-5 leading-relaxed italic">
                      "{exp.description}"
                    </p>

                    {/* Bullet Achievements */}
                    <ul className="mt-5 space-y-3">
                      {exp.bulletPoints.map((point, bulletIdx) => (
                        <li key={bulletIdx} className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-gray-400 dark:text-gray-400 light-mode:text-slate-500">
                          <CheckCircle2 className="w-4 h-4 text-accent dark:text-accent light-mode:text-primary mt-0.5 flex-shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Tags and Certificate Actions */}
                  <div className="mt-8 pt-5 border-t border-white/5 dark:border-white/5 light-mode:border-black/5 flex flex-col gap-4">
                    <div className="flex flex-wrap gap-2">
                      {exp.tags.map((tag, tagIdx) => (
                        <span
                          key={tagIdx}
                          className="text-[10px] sm:text-xs font-semibold px-2 py-0.5 rounded-md bg-white/5 dark:bg-white/5 light-mode:bg-slate-100 text-gray-300 dark:text-gray-300 light-mode:text-slate-500 border border-white/5 dark:border-white/5 light-mode:border-black/5 hover:border-accent/30 dark:hover:border-accent/30 light-mode:hover:border-primary/30 transition-colors duration-250 select-none"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    {exp.certificateUrl && (
                      <div className="flex items-center justify-between gap-2 pt-3 border-t border-white/5 dark:border-white/5 light-mode:border-black/5 flex-wrap">
                        <span className="text-[10px] text-gray-500 dark:text-gray-500 light-mode:text-slate-400 font-mono">
                          Completed: {exp.completionDate}
                        </span>
                        <a
                          href={exp.certificateUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 bg-accent hover:bg-cyan-500 text-black font-extrabold text-[10px] px-3.5 py-2 rounded-xl transition-all shadow-md shadow-accent/15 cursor-pointer uppercase tracking-wider font-heading"
                        >
                          View Certificate <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
