import React from 'react';
import { motion } from 'framer-motion';
import { Award, Cloud, Cpu, Terminal, BookOpen, Database, Sparkles, Briefcase, ExternalLink } from 'lucide-react';

export default function Certifications() {
  const certificationsData = [
    {
      title: 'Gemini Certified Student',
      issuer: 'Google for Education',
      description: 'Demonstrated the core knowledge, skills, and basic competencies needed to utilize Google AI and Gemini LLM models for academic and professional developer workflows.',
      topics: ['Google AI', 'Gemini Models', 'AI Integration', 'Issued: Oct 13, 2025', 'Valid to Oct 2028'],
      icon: Sparkles,
      color: 'from-blue-500 via-purple-500 to-pink-500 border-accent/20',
      certificateUrl: '/certificates/Gemini_Certified_Student.jpg'
    },
    {
      title: 'GenAI Powered Data Analytics',
      issuer: 'Tata Group × Forage',
      description: 'Successfully completed the virtual job simulation on exploratory data analysis, AI delinquency forecasting, risk profiling, data visualization, and AI-driven collections strategy design.',
      topics: ['Data Analytics', 'Generative AI', 'Predictive Analytics', 'Exploratory Data Analysis', 'Issued: June 23, 2026', 'Code: tMmkj7Z67NTTj8Li7'],
      icon: Briefcase,
      color: 'from-orange-500 to-amber-400',
      certificateUrl: '/certificates/Tata_Data_Analytics_Forage.jpg'
    },
    {
      title: 'NodeJs + ExpressJs + MongoDB',
      issuer: 'KnowledgeGate',
      description: 'Successfully completed the backend engineering track with a score of 98%. Developed skills in RESTful routing, Express server handlers, and MongoDB schema design.',
      topics: ['Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Score: 98%', 'ID: CERT-1780655055602-B0201EEC', 'Issued: June 5, 2026'],
      icon: Database,
      color: 'from-emerald-600 to-green-400',
      certificateUrl: '/certificates/NodeJs_ExpressJs_MongoDB.jpg'
    },
    {
      title: 'Machine Learning using Python',
      issuer: 'Simplilearn SkillUp',
      description: 'Demonstrated professional initiative in machine learning models, covering data preprocessing, model selection, linear and logistic regression, and model validation.',
      topics: ['Machine Learning', 'Python Programming', 'Supervised Learning', 'Issued: Dec 13, 2025', 'Code: 9581039'],
      icon: Cpu,
      color: 'from-primary to-secondary',
      certificateUrl: '/certificates/Machine_Learning_using_Python.jpg'
    },
    {
      title: 'SynergiX Buildstation Appreciation',
      issuer: 'Builder Base & Codora.ai',
      description: 'Awarded for active participation as part of Team Street Crew 2.0. Contributed to event coordination, teamwork, and community engagement while practicing coordination skills.',
      topics: ['Team Leadership', 'Community Engagement', 'Event Coordination', 'Appreciation Cert'],
      icon: Award,
      color: 'from-amber-500 to-orange-400',
      certificateUrl: '/certificates/SynergiX_Buildstation_Appreciation.jpg'
    },
    {
      title: 'Technical Seminars & Workshops',
      issuer: 'AKTU College Seminars',
      description: 'Participated in workshops regarding emerging software methodologies, cloud infrastructure, AI model serving, and standard modern DevOps workflows.',
      topics: ['Software Architecture', 'Cloud Services', 'Modern Web Tech', 'AI Trends'],
      icon: BookOpen,
      color: 'from-emerald-500 to-teal-400',
    }
  ];

  return (
    <section id="certifications" className="py-24 relative overflow-hidden bg-[#0F1424] dark:bg-[#0F1424] light-mode:bg-slate-50 transition-colors duration-300">
      {/* Background Blobs */}
      <div className="absolute top-[30%] left-[-10%] w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-[30%] right-[-10%] w-80 h-80 bg-accent/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-white dark:text-white light-mode:text-slate-900 tracking-tight">
            Licenses & <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Certifications</span>
          </h2>
          <div className="mt-2 w-16 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
          <p className="mt-4 max-w-xl mx-auto text-sm sm:text-base text-gray-400 dark:text-gray-400 light-mode:text-slate-500">
            Professional credentials, course certifications, and specialized workshop records.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {certificationsData.map((cert, idx) => {
            const CertIcon = cert.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative glass rounded-3xl p-6 sm:p-8 border border-white/5 dark:border-white/5 light-mode:border-black/5 hover:border-white/10 dark:hover:border-white/10 light-mode:hover:border-primary/10 transition-all duration-300 shadow-md flex flex-col justify-between overflow-hidden"
              >
                {/* Holographic light sweep glow on hover */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />

                <div>
                  <div className="flex items-start justify-between mb-6">
                    <div className={`p-3 rounded-2xl bg-gradient-to-br ${cert.color} text-white shadow-md transform group-hover:rotate-12 transition-transform duration-300`}>
                      <CertIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <Award className="w-5 h-5 text-gray-600 dark:text-gray-600 light-mode:text-slate-300" />
                  </div>

                  <h3 className="text-lg sm:text-xl font-extrabold text-white dark:text-white light-mode:text-slate-800 font-heading leading-tight">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-bold text-accent dark:text-accent light-mode:text-primary mt-1 font-mono uppercase tracking-wide">
                    {cert.issuer}
                  </p>

                  <p className="text-xs sm:text-sm text-gray-400 dark:text-gray-400 light-mode:text-slate-500 mt-4 leading-relaxed">
                    {cert.description}
                  </p>

                  {cert.certificateUrl && (
                    <a
                      href={cert.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-accent hover:text-cyan-300 transition-colors w-max cursor-pointer"
                    >
                      View Certificate <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                {/* Subtopic Tags */}
                <div className="mt-6 pt-5 border-t border-white/5 dark:border-white/5 light-mode:border-black/5 flex flex-wrap gap-1.5">
                  {cert.topics.map((topic, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[9px] sm:text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/5 dark:bg-white/5 light-mode:bg-slate-100 text-gray-300 dark:text-gray-300 light-mode:text-slate-500 border border-white/5 dark:border-white/5 light-mode:border-black/5"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* View All Certificates CTA */}
        <div className="mt-16 text-center">
          <a
            href="/certificates/index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-primary via-secondary to-accent hover:shadow-lg hover:shadow-primary/30 text-white font-bold text-sm sm:text-base px-8 py-4 rounded-full transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer font-heading"
          >
            <BookOpen className="w-5 h-5" />
            View All Certificates
          </a>
        </div>

      </div>
    </section>
  );
}
