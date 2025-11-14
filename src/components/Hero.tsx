'use client';

import { motion } from 'framer-motion';
import { ChevronDown, Github, Linkedin, Mail } from 'lucide-react';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-tech-grid opacity-5"></div>
      
      {/* Floating particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-orange-500 rounded-full opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Name with glow effect */}
          <motion.h1 
            className="text-6xl md:text-8xl font-bold mb-4 gradient-text"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            Farouk Mahmoud
          </motion.h1>
          
          {/* Title */}
          <motion.h2 
            className="text-2xl md:text-4xl text-gray-300 mb-6 font-light"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            Full Stack & AI Developer
          </motion.h2>
          
          {/* Tagline */}
          <motion.p 
            className="text-lg md:text-xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
          >
            Building intelligent, scalable software systems that blend engineering principles 
            with modern full-stack development. Creating solutions that solve real-world problems at scale.
          </motion.p>
          
          {/* CTA Buttons */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
          >
            <button className="btn-primary px-8 py-4 rounded-lg font-semibold text-white flex items-center gap-2 glow-orange">
              <Mail className="w-5 h-5" />
              Get In Touch
            </button>
            <button className="border border-orange-500 text-orange-500 px-8 py-4 rounded-lg font-semibold hover:bg-orange-500 hover:text-white transition-all duration-300 flex items-center gap-2">
              View My Work
              <ChevronDown className="w-5 h-5" />
            </button>
          </motion.div>
          
          {/* Social Links */}
          <motion.div 
            className="flex justify-center space-x-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1.7 }}
          >
            <a 
              href="https://github.com/Wraithrrr" 
              className="text-gray-400 hover:text-orange-500 transition-colors duration-300 p-3 rounded-full hover:bg-orange-500/10"
            >
              <Github className="w-6 h-6" />
            </a>
            <a 
              href="https://www.linkedin.com/in/farouk-mahmoud" 
              className="text-gray-400 hover:text-orange-500 transition-colors duration-300 p-3 rounded-full hover:bg-orange-500/10"
            >
              <Linkedin className="w-6 h-6" />
            </a>
            <a 
              href="mailto:farukmahmud84@gmail.com" 
              className="text-gray-400 hover:text-orange-500 transition-colors duration-300 p-3 rounded-full hover:bg-orange-500/10"
            >
              <Mail className="w-6 h-6" />
            </a>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown className="w-8 h-8 text-orange-500" />
      </motion.div>
    </section>
  );
}