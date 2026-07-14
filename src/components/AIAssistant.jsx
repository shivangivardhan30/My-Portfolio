import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquareCode, Send, X, Bot, User, Sparkles } from 'lucide-react';

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { 
      sender: 'bot', 
      text: "Hi! I'm Shivangi's portfolio assistant. Ask me anything about her skills, projects, certifications, or professional experience!" 
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  // Auto-scroll to bottom of conversation
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const presetQuestions = [
    { label: '🛠 What is her tech stack?', text: 'What is your technology stack and core programming languages?' },
    { label: '💼 Experience with Wipro?', text: 'Tell me about your server collaboration work at Wipro.' },
    { label: '☁️ Google Cloud skills?', text: 'What GCP tools did you learn in Google Cloud Arcade?' },
    { label: '🐍 Showcase projects', text: 'Can you summarize your featured programming projects?' },
  ];

  // Helper response router
  const getAIResponse = (query) => {
    const q = query.toLowerCase();

    if (q.includes('wipro') || q.includes('server') || q.includes('maintenance')) {
      return "Shivangi collaborated with a Wipro employee (Nov 2024 - Mar 2025) on server management. Her key achievements include: \n\n• Configuring & deploying Node.js backend microservices.\n• Resolving critical uptime/downtime incidents by monitoring port logs.\n• Implementing terminal automation scripts for server recovery.";
    }
    
    if (q.includes('cloud') || q.includes('google') || q.includes('gcp') || q.includes('arcade')) {
      return "Shivangi is an active Google Cloud Arcade Learner (Aug 2025 - Present). She has:\n\n• Completed 35+ GCP labs covering virtual machine configuration, IAM access control, and storage quotas.\n• Experience utilizing BigQuery for analysis, Linux CLI administration, and Google Cloud Shell terminal tasks.";
    }

    if (q.includes('project') || q.includes('snake') || q.includes('student') || q.includes('game')) {
      return "Shivangi has developed two key featured projects:\n\n1. **Python Snake Game**: An interactive retro game featuring score mechanics, collision triggers, keyboard/mobile buttons, and custom synth SFX.\n2. **Student Record System**: A CRUD web app (React, Node.js, Express, MongoDB) allowing recruiters to insert, delete, search, and update records in real-time.";
    }

    if (q.includes('skill') || q.includes('tech') || q.includes('stack') || q.includes('language') || q.includes('code')) {
      return "Shivangi's primary technical stack includes:\n\n• **Languages**: Python, C/C++, JavaScript, HTML5/CSS3\n• **Libraries/Frameworks**: React.js, Next.js, Node.js, Express, Tailwind CSS\n• **Databases**: MongoDB, MySQL, Supabase\n• **Dev Tools**: Linux, Git, GitHub, GitLab, VS Code, Google Cloud Platform (GCP)";
    }

    if (q.includes('education') || q.includes('college') || q.includes('aktu') || q.includes('school')) {
      return "Shivangi is pursuing her **B.Tech in Computer Science Engineering (specializing in AI & ML)** at Dr. APJ Abdul Kalam Technical University (2024-Present). Prior to that, she completed her 12th standard (2024) and 10th standard (2022) at Springer Loreto Girls School, Gorakhpur.";
    }

    if (q.includes('contact') || q.includes('hire') || q.includes('phone') || q.includes('email') || q.includes('mail')) {
      return "You can get in touch with Shivangi via the following methods:\n\n• **Phone**: +91 9569652191\n• **Email**: shivangiv372@gmail.com\n• **Location**: Greater Noida, Uttar Pradesh, India\n• You can also use the form in the Contact section!";
    }

    return "Thank you for asking! Shivangi is an aspiring AI & Machine Learning engineer skilled in Python, cloud systems (GCP), and full-stack React/Node.js development. For specific information, try clicking one of the preset quick links or asking about her 'experience', 'projects', 'education', or 'contact details'!";
  };

  const handleSendMessage = (textToSend) => {
    if (!textToSend.trim()) return;

    // Add user message
    setMessages(prev => [...prev, { sender: 'user', text: textToSend }]);
    setInputValue('');
    setIsTyping(true);

    // Simulated bot delay
    setTimeout(() => {
      setIsTyping(false);
      const reply = getAIResponse(textToSend);
      setMessages(prev => [...prev, { sender: 'bot', text: reply }]);
    }, 7000 / (textToSend.length + 10) + 400); // dynamic delay based on length
  };

  return (
    <div className="fixed bottom-6 left-6 z-40 select-none">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 30 }}
            className="w-[330px] sm:w-[360px] h-[480px] rounded-3xl glass border border-white/10 dark:border-white/10 light-mode:border-black/10 shadow-2xl flex flex-col justify-between overflow-hidden mb-4"
          >
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-primary to-secondary flex items-center justify-between text-white">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 bg-white/15 rounded-lg">
                  <Bot className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h4 className="text-sm font-heading font-extrabold flex items-center gap-1">
                    Shivangi's Agent <Sparkles className="w-3.5 h-3.5 text-accent" />
                  </h4>
                  <p className="text-[10px] text-white/70 font-mono">Always active client chatbot</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-full bg-white/10 hover:bg-white/20 transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Conversation Messages */}
            <div className="flex-grow p-4 overflow-y-auto space-y-3.5 bg-black/10 dark:bg-black/10 light-mode:bg-white/40">
              {messages.map((msg, idx) => (
                <div 
                  key={idx} 
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex gap-2 max-w-[85%] ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className={`p-1.5 rounded-lg flex-shrink-0 self-end ${msg.sender === 'user' ? 'bg-primary/20 text-primary' : 'bg-accent/20 text-accent'}`}>
                      {msg.sender === 'user' ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
                    </div>
                    <div 
                      className={`p-3 rounded-2xl text-xs leading-relaxed font-sans whitespace-pre-line shadow-sm border ${
                        msg.sender === 'user'
                          ? 'bg-primary border-primary/20 text-white rounded-br-none'
                          : 'glass border-white/5 dark:text-gray-200 light-mode:text-slate-800 rounded-bl-none'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                </div>
              ))}
              
              {/* Simulated typing state */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex gap-2 items-center">
                    <div className="p-1.5 rounded-lg bg-accent/20 text-accent">
                      <Bot className="w-3.5 h-3.5" />
                    </div>
                    <div className="p-3.5 rounded-2xl glass border border-white/5 flex gap-1 items-center justify-center h-8">
                      <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                      <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.15s' }} />
                      <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.3s' }} />
                    </div>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Chips Row */}
            {messages.length === 1 && (
              <div className="p-3 border-t border-white/5 flex flex-wrap gap-1.5 bg-black/5 dark:bg-black/5 light-mode:bg-slate-50">
                {presetQuestions.map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(q.text)}
                    className="text-[10px] font-semibold px-2 py-1 rounded-lg bg-white/5 hover:bg-white/10 dark:bg-white/5 dark:hover:bg-white/10 light-mode:bg-slate-200 light-mode:hover:bg-slate-300 text-gray-300 dark:text-gray-300 light-mode:text-slate-600 border border-white/10 dark:border-white/10 light-mode:border-black/5 transition-all cursor-pointer"
                  >
                    {q.label}
                  </button>
                ))}
              </div>
            )}

            {/* Message Input Box */}
            <form
              onSubmit={(e) => { e.preventDefault(); handleSendMessage(inputValue); }}
              className="p-3 border-t border-white/5 flex gap-2 items-center bg-black/20 dark:bg-black/20 light-mode:bg-white flex-shrink-0"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about her skills, contact, Wipro..."
                className="flex-grow bg-white/5 dark:bg-white/5 light-mode:bg-slate-100 border border-white/10 dark:border-white/10 light-mode:border-black/10 focus:border-accent focus:bg-white/8 dark:focus:bg-white/8 rounded-xl px-3 py-2.5 text-xs text-white dark:text-white light-mode:text-slate-800 outline-none transition-all duration-200"
              />
              <button
                type="submit"
                className="p-2.5 bg-primary hover:bg-secondary text-white rounded-xl cursor-pointer hover:shadow-lg transition-all flex-shrink-0"
                aria-label="Send query"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-3.5 bg-primary hover:bg-secondary text-white rounded-full hover:shadow-lg hover:shadow-primary/30 border border-white/10 hover:-translate-y-1 transition-all active:scale-95 cursor-pointer flex items-center justify-center shadow-lg relative group"
        aria-label="Toggle AI Assistant"
      >
        <MessageSquareCode className="w-5 h-5 sm:w-6 sm:h-6 animate-pulse" />
        
        {/* Helper tooltip */}
        <span className="absolute left-14 whitespace-nowrap bg-black/80 text-[10px] text-accent font-mono border border-white/10 px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          Ask me about Shivangi!
        </span>
      </button>
    </div>
  );
}
