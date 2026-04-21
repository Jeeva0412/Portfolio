import React, { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Mail, ExternalLink, Terminal, Shield, Activity, Cpu, Code2, Lock } from "lucide-react";

const projects = [
  {
    title: "QUIC_Auditor",
    role: "Primary Developer",
    stack: "Python",
    description: "A robust auditor designed for network protocol analysis, focusing on session security and state-machine logic within QUIC implementations.",
    icon: <Shield className="w-6 h-6 text-accent" />
  },
  {
    title: "Network-Anomaly-Detector",
    role: "Machine Learning / Security Developer",
    stack: "Python (Jupyter Notebook)",
    description: "Advanced anomaly detection tool built to parse network traffic data and identify potential malicious patterns and intrusions.",
    icon: <Activity className="w-6 h-6 text-accent" />
  },
  {
    title: "Chill-Arai",
    role: "Full-Stack Developer",
    stack: "TypeScript",
    description: "A highly efficient Progressive Web App (PWA) engineered to manage daily income and expenses securely and seamlessly.",
    icon: <Code2 className="w-6 h-6 text-accent" />
  },
  {
    title: "Register-Allocation-Compiler",
    role: "Systems Programmer",
    stack: "Python",
    description: "Low-level systems programming project demonstrating deep understanding of compiler design and resource optimization.",
    icon: <Cpu className="w-6 h-6 text-accent" />
  },
  {
    title: "Cyber_Forensics & CTFWriteups",
    role: "Cybersecurity Analyst",
    stack: "Python, Bash, Various InfoSec Tools",
    description: "A collection of practical digital forensic investigations, OSINT challenges, and Capture The Flag (CTF) write-ups demonstrating applied security skills.",
    icon: <Terminal className="w-6 h-6 text-accent" />
  }
];

const skills = [
  { name: "Cryptography", icon: <Lock className="w-5 h-5" /> },
  { name: "Digital Forensics", icon: <Shield className="w-5 h-5" /> },
  { name: "Functional Programming (Haskell/Rust)", icon: <Code2 className="w-5 h-5" /> },
  { name: "Microcontrollers (ESP32)", icon: <Cpu className="w-5 h-5" /> },
  { name: "React", icon: <Terminal className="w-5 h-5" /> }
];

const App = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-background relative selection:bg-accent/30 selection:text-white">
      <div 
        className="fixed inset-0 pointer-events-none z-0 opacity-40 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(0, 240, 255, 0.08), transparent 40%)`
        }}
      />

      <nav className="fixed top-0 w-full z-50 glass-panel border-t-0 border-x-0">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-xl font-bold tracking-tighter text-white"
          >
            JJ<span className="text-accent">.</span>
          </motion.span>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="flex gap-6 text-sm font-medium text-textSecondary"
          >
            <a href="#work" className="hover:text-accent transition-colors">Work</a>
            <a href="#skills" className="hover:text-accent transition-colors">Skills</a>
            <a href="#contact" className="hover:text-accent transition-colors">Contact</a>
          </motion.div>
        </div>
      </nav>

      <main className="relative z-10 max-w-6xl mx-auto px-6 pt-32 pb-24">
        <motion.section 
          style={{ opacity, scale }}
          className="min-h-[80vh] flex flex-col justify-center items-start"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-accent font-medium tracking-wide mb-4 flex items-center gap-2">
              <Terminal className="w-5 h-5" />
              SYSTEMS & SECURITY ENGINEER
            </h2>
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-6 leading-tight">
              Architecting secure <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-blue-500 text-glow">
                computational systems.
              </span>
            </h1>
            <p className="max-w-2xl text-lg text-textSecondary leading-relaxed mb-10">
              Specializing in deep technical investigations, low-level optimizations, and modern web architectures. Building robust solutions from machine learning anomaly detectors to protocol-level auditors.
            </p>
            <div className="flex gap-4">
              <a href="#work" className="px-6 py-3 bg-accent text-dark font-medium rounded-sm hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all flex items-center gap-2">
                View Projects
              </a>
              <a href="#contact" className="px-6 py-3 glass-panel text-white font-medium rounded-sm hover:-translate-y-0.5 hover-glow transition-all flex items-center gap-2 border border-white/10">
                Contact Me
              </a>
            </div>
          </motion.div>
        </motion.section>

        <section id="work" className="py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="mb-16"
          >
            <h3 className="text-3xl font-bold text-white mb-2">Featured Work</h3>
            <div className="w-12 h-1 bg-accent rounded-full"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project, idx) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="glass-panel p-8 rounded-xl group relative overflow-hidden flex flex-col h-full hover:border-accent/30 transition-colors"
              >
                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity transform group-hover:scale-110 duration-500">
                  {project.icon}
                </div>
                <div className="flex items-start justify-between mb-4 relative z-10">
                  <div>
                    <h4 className="text-xl font-bold text-white mb-1 group-hover:text-accent transition-colors">
                      {project.title}
                    </h4>
                    <p className="text-sm font-medium text-accent/80 mb-2">{project.role}</p>
                  </div>
                  <a href="#" className="text-textSecondary hover:text-accent transition-colors">
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
                <p className="text-textSecondary text-sm mb-6 flex-grow relative z-10 leading-relaxed">
                  {project.description}
                </p>
                <div className="mt-auto relative z-10">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 text-xs font-medium text-textSecondary border border-white/5">
                    {project.stack}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="skills" className="py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="mb-16 text-center"
          >
            <h3 className="text-3xl font-bold text-white mb-2">Technical Arsenal</h3>
            <div className="w-12 h-1 bg-accent rounded-full mx-auto"></div>
          </motion.div>
          
          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
            {skills.map((skill, idx) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="glass-panel hover:bg-white/5 px-6 py-4 rounded-lg flex items-center gap-3 border border-white/5 hover:border-accent/20 cursor-default transition-all"
              >
                <div className="text-accent">
                  {skill.icon}
                </div>
                <span className="text-white font-medium">{skill.name}</span>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="contact" className="py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel rounded-2xl p-12 text-center max-w-3xl mx-auto border-accent/20 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-accent/5 to-transparent pointer-events-none"></div>
            <h3 className="text-3xl font-bold text-white mb-6 relative z-10">Let's build secure infrastructure.</h3>
            <p className="text-textSecondary mb-10 text-lg relative z-10">
              Open to internship opportunities in systems programming, security engineering, and functional development domains.
            </p>
            <div className="flex justify-center gap-6 relative z-10">
              <a href="mailto:contact@example.com" className="p-4 bg-surface rounded-full text-white hover:text-accent hover:bg-white/5 border border-white/5 transition-all hover-glow">
                <Mail className="w-6 h-6" />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="p-4 bg-surface rounded-full text-white hover:text-accent hover:bg-white/5 border border-white/5 transition-all hover-glow">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.04c3.7-.36 7.5-1.84 7.5-8.08 0-1.9-.6-3.4-1.6-4.6.2-.5.7-2.2-.2-4.5-1-.3-3.4 1.3-3.4 1.3C11.8 1.4 9.2 1.4 7.2 1.8 7.2 1.8 4.8.2 3.8.5c-.9 2.3-.4 4-.2 4.5-1 1.2-1.6 2.7-1.6 4.6 0 6.2 3.8 7.7 7.5 8.08-.8.8-1 2.2-1 3.04V22"/><path d="M9 20c-5 1.5-5-2.5-7-3"/></svg>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-4 bg-surface rounded-full text-white hover:text-accent hover:bg-white/5 border border-white/5 transition-all hover-glow">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
            </div>
          </motion.div>
        </section>
      </main>
    </div>
  );
};

export default App;
