import { motion } from "motion/react";
import { Terminal, Shield, Code, Github, Linkedin, Mail, Phone } from "lucide-react";
import { useState, useEffect } from "react";
import { FloatingIcons } from "./FloatingIcons";
import { MatrixRain } from "./MatrixRain";

export function HeroSection() {
  const [displayText, setDisplayText] = useState("");
  const fullText = "root@abhigna:~$ whoami";
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    let index = 0;
    const typingInterval = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(typingInterval);
      }
    }, 100);

    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 500);

    return () => {
      clearInterval(typingInterval);
      clearInterval(cursorInterval);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-black to-gray-900">
      {/* Matrix Rain Effect */}
      <MatrixRain />
      
      {/* Floating Cybersecurity Icons */}
      <FloatingIcons />

      {/* Animated Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
      
      {/* Glowing Orbs */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-emerald-500/20 rounded-full filter blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-500/20 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-400/10 rounded-full filter blur-3xl"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Terminal Header */}
          <div className="mb-8 inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 rounded-lg backdrop-blur-sm">
            <Terminal className="w-4 h-4 text-emerald-400" />
            <span className="text-emerald-400 font-mono text-sm">ethical_hacker.sh</span>
          </div>

          {/* Typing Animation */}
          <div className="mb-6 font-mono text-emerald-400 text-lg md:text-xl">
            <span>{displayText}</span>
            <span className={`${showCursor ? 'opacity-100' : 'opacity-0'}`}>▊</span>
          </div>

          {/* Main Title */}
          <motion.h1
            className="mb-4 bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            Abhigna M N
          </motion.h1>

          {/* Glitch Text Effect */}
          <motion.div
            className="mb-6 text-gray-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <p className="text-xl md:text-2xl">
              <span className="text-emerald-400 font-mono">{"<"}</span>
              Logistic Coder & Cyber Security Enthusiast
              <span className="text-emerald-400 font-mono">{"/>"}</span>
            </p>
          </motion.div>

          {/* Icons */}
          <motion.div
            className="flex items-center justify-center gap-4 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <Shield className="w-8 h-8 text-cyan-400 animate-pulse" />
            <Code className="w-8 h-8 text-emerald-400" />
            <Terminal className="w-8 h-8 text-cyan-400 animate-pulse" />
          </motion.div>

          {/* Contact Links */}
          <motion.div
            className="flex flex-wrap items-center justify-center gap-6 text-gray-400"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            <a
              href="mailto:abhigna2324@gmail.com"
              className="flex items-center gap-2 hover:text-emerald-400 transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span className="text-sm">abhigna2324@gmail.com</span>
            </a>
            <a
              href="tel:+919880923307"
              className="flex items-center gap-2 hover:text-emerald-400 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="text-sm">+91 9880923307</span>
            </a>
            <a
              href="https://github.com/abhigna"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-emerald-400 transition-colors"
            >
              <Github className="w-4 h-4" />
              <span className="text-sm">GitHub</span>
            </a>
            <a
              href="https://linkedin.com/in/abhigna"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-emerald-400 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              <span className="text-sm">LinkedIn</span>
            </a>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            className="mt-16"
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <div className="w-6 h-10 border-2 border-emerald-400/50 rounded-full mx-auto flex items-start justify-center p-2">
              <motion.div
                className="w-1.5 h-1.5 bg-emerald-400 rounded-full"
                animate={{ y: [0, 12, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
