'use client';

import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-950/90 backdrop-blur-sm border-t border-orange-500/20 py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center md:text-left"
          >
            <h3 className="text-2xl font-bold gradient-text mb-2">Farouk Mahmoud</h3>
            <p className="text-gray-400">Full Stack & AI Developer</p>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex justify-center space-x-6"
          >
            <a
              href="https://github.com/Wraithrrr"
              className="text-gray-400 hover:text-orange-500 transition-colors duration-300 p-3 rounded-full hover:bg-orange-500/10"
              aria-label="GitHub"
            >
              <Github className="w-6 h-6" />
            </a>
            <a
              href="https://www.linkedin.com/in/farouk-mahmoud"
              className="text-gray-400 hover:text-orange-500 transition-colors duration-300 p-3 rounded-full hover:bg-orange-500/10"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-6 h-6" />
            </a>
            <a
              href="mailto:farukmahmud84@gmail.com"
              className="text-gray-400 hover:text-orange-500 transition-colors duration-300 p-3 rounded-full hover:bg-orange-500/10"
              aria-label="Email"
            >
              <Mail className="w-6 h-6" />
            </a>
          </motion.div>

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center md:text-right"
          >
            <p className="text-gray-400 flex items-center justify-center md:justify-end gap-1">
              © {currentYear} Farouk Mahmoud. Made with 
              <Heart className="w-4 h-4 text-orange-500 fill-current" />
              and code.
            </p>
          </motion.div>
        </div>

        {/* Additional Links */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-8 pt-8 border-t border-orange-500/10 text-center"
        >
          <p className="text-gray-500 text-sm">
            Designed and built from scratch with Next.js, TypeScript, Tailwind CSS, and Framer Motion.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}