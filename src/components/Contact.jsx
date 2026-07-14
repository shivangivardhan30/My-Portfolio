import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, CheckCircle2, AlertCircle, Linkedin, Github } from 'lucide-react';
import canvasConfetti from 'canvas-confetti';

export default function Contact() {
  const canvasRef = useRef(null);
  
  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState({ type: null, text: '' });
  const [loading, setLoading] = useState(false);

  // Synthesized audio feedback
  const playClick = () => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.setValueAtTime(600, ctx.currentTime);
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.08);
      osc.start();
      osc.stop(ctx.currentTime + 0.08);
    } catch(e) {}
  };

  // Submit Handler with Simulated EmailJS fallback
  const handleSubmit = (e) => {
    e.preventDefault();
    playClick();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus({ type: 'error', text: 'Please fill in all form inputs.' });
      return;
    }

    setLoading(true);
    setStatus({ type: null, text: '' });

    // Simulate sending delay
    setTimeout(() => {
      setLoading(false);
      setStatus({ 
        type: 'success', 
        text: 'Thank you! Your message has been sent successfully. (Simulated Mode)' 
      });
      
      // Trigger canvas confetti on successful contact!
      canvasConfetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#7C3AED', '#8B5CF6', '#22D3EE']
      });

      // Clear Form
      setName('');
      setEmail('');
      setMessage('');
    }, 1800);
  };

  // High performance Canvas 3D Rotating Dotted Sphere (Earth)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = 300);
    let height = (canvas.height = 300);

    const points = [];
    const numPoints = 180;
    const radius = 100;

    // Generate coordinates mapped to a sphere
    for (let i = 0; i < numPoints; i++) {
      const theta = Math.acos(Math.random() * 2 - 1);
      const phi = Math.random() * Math.PI * 2;

      points.push({
        x: radius * Math.sin(theta) * Math.cos(phi),
        y: radius * Math.sin(theta) * Math.sin(phi),
        z: radius * Math.cos(theta)
      });
    }

    let angleY = 0.005; // speed of rotation

    const project = (x, y, z) => {
      // Simple perspective projection
      const distance = 300;
      const scale = distance / (distance + z);
      const projX = x * scale + width / 2;
      const projY = y * scale + height / 2;
      return { x: projX, y: projY, scale };
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw subtle background glow
      const radialGrad = ctx.createRadialGradient(width/2, height/2, 20, width/2, height/2, radius + 20);
      radialGrad.addColorStop(0, 'rgba(34, 211, 238, 0.03)');
      radialGrad.addColorStop(1, 'rgba(11, 15, 25, 0)');
      ctx.fillStyle = radialGrad;
      ctx.beginPath();
      ctx.arc(width/2, height/2, radius + 20, 0, Math.PI * 2);
      ctx.fill();

      // Rotate and draw points
      points.forEach((p) => {
        // Y-axis rotation
        const cosY = Math.cos(angleY);
        const sinY = Math.sin(angleY);
        
        const xRot = p.x * cosY - p.z * sinY;
        const zRot = p.z * cosY + p.x * sinY;
        
        p.x = xRot;
        p.z = zRot;

        const proj = project(p.x, p.y, p.z);

        // Map colors - front particles glow bright cyan, back particles fade dark purple
        const alpha = (p.z + radius) / (2 * radius); // 0 to 1
        
        ctx.beginPath();
        ctx.arc(proj.x, proj.y, proj.scale * 2.5, 0, Math.PI * 2);
        
        if (p.z > 0) {
          // Front hemisphere (closer, brighter cyan)
          ctx.fillStyle = `rgba(34, 211, 238, ${0.3 + alpha * 0.7})`;
        } else {
          // Back hemisphere (further, dimmer purple)
          ctx.fillStyle = `rgba(139, 92, 246, ${alpha * 0.4})`;
        }
        
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight || 300;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-[#0F1424] dark:bg-[#0F1424] light-mode:bg-slate-50 transition-colors duration-300">
      {/* Background visual shapes */}
      <div className="absolute top-[30%] left-[-5%] w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-[30%] right-[-5%] w-72 h-72 bg-accent/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-white dark:text-white light-mode:text-slate-900 tracking-tight">
            Contact <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Details</span>
          </h2>
          <div className="mt-2 w-16 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
          <p className="mt-4 max-w-xl mx-auto text-sm sm:text-base text-gray-400 dark:text-gray-400 light-mode:text-slate-500">
            Let's build something beautiful together. Reach out for collaborations or opportunities!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch mt-12">
          
          {/* Info Card column (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 glass rounded-3xl p-6 sm:p-8 border border-white/5 dark:border-white/5 light-mode:border-black/5 flex flex-col justify-between hover:border-primary/10 transition-all duration-300 shadow-xl"
          >
            <div>
              <h3 className="text-xl font-extrabold font-heading text-white dark:text-white light-mode:text-slate-800 mb-6">
                Get In Touch
              </h3>
              
              <div className="space-y-6 text-sm text-gray-300 dark:text-gray-300 light-mode:text-slate-600">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-2xl bg-primary/10 text-primary">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest font-mono block">Call Direct</span>
                    <a href="tel:9569652191" className="font-bold font-mono hover:text-accent transition-colors">+91 9569652191</a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-2xl bg-accent/10 text-accent">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest font-mono block">Write Email</span>
                    <a href="mailto:shivangiv372@gmail.com" className="font-bold hover:text-primary transition-colors">shivangiv372@gmail.com</a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest font-mono block">Office Location</span>
                    <span className="font-bold">Greater Noida, Uttar Pradesh, India</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Canvas rotating sphere container */}
            <div className="relative h-48 w-full mt-8 overflow-hidden rounded-2xl flex items-center justify-center bg-black/10 border border-white/5">
              <canvas ref={canvasRef} className="w-full h-full block" />
              <div className="absolute bottom-2.5 right-3 text-[9px] font-mono text-gray-500 bg-[#0B0F19]/80 px-2 py-0.5 rounded border border-white/5">
                3D Sphere Projection
              </div>
            </div>
          </motion.div>

          {/* Form Card column (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 glass rounded-3xl p-6 sm:p-8 border border-white/5 dark:border-white/5 light-mode:border-black/5 hover:border-accent/10 transition-all duration-300 shadow-xl"
          >
            <h3 className="text-xl font-extrabold font-heading text-white dark:text-white light-mode:text-slate-800 mb-6">
              Send Message
            </h3>

            {/* Form Response Banner */}
            {status.text && (
              <div 
                className={`mb-6 p-4 rounded-xl flex items-start gap-2.5 text-xs sm:text-sm font-semibold border ${
                  status.type === 'success' 
                    ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
                    : 'bg-red-500/10 border-red-500/20 text-red-400'
                }`}
              >
                {status.type === 'success' ? <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" /> : <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />}
                <span>{status.text}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5 text-left text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. John Doe"
                    className="w-full bg-white/5 dark:bg-white/5 light-mode:bg-slate-100 border border-white/10 dark:border-white/10 light-mode:border-black/10 focus:border-accent focus:bg-white/8 dark:focus:bg-white/8 rounded-xl p-3.5 text-white dark:text-white light-mode:text-slate-800 outline-none transition-all duration-200"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                    Your Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. john@example.com"
                    className="w-full bg-white/5 dark:bg-white/5 light-mode:bg-slate-100 border border-white/10 dark:border-white/10 light-mode:border-black/10 focus:border-accent focus:bg-white/8 dark:focus:bg-white/8 rounded-xl p-3.5 text-white dark:text-white light-mode:text-slate-800 outline-none transition-all duration-200"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                  Message Body
                </label>
                <textarea
                  rows="4"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hello Shivangi, I would love to talk about a potential role at..."
                  className="w-full bg-white/5 dark:bg-white/5 light-mode:bg-slate-100 border border-white/10 dark:border-white/10 light-mode:border-black/10 focus:border-accent focus:bg-white/8 dark:focus:bg-white/8 rounded-xl p-3.5 text-white dark:text-white light-mode:text-slate-800 outline-none transition-all duration-200 resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-secondary disabled:bg-primary/50 text-white font-bold py-4 rounded-xl cursor-pointer hover:shadow-lg hover:shadow-primary/20 transition-all active:scale-98 font-heading uppercase text-xs sm:text-sm tracking-wider"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Transmitting Data...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
