'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 right-0 z-50 bg-navy-950/80 backdrop-blur-md border-b border-orange-500/20"
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-2xl font-bold gradient-text cursor-pointer"
          >
            FM
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-gray-300 hover:text-orange-500 transition-colors duration-300 font-medium relative group"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-500 group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </div>

          {/* Desktop Social Links */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href="https://github.com/Wraithrrr"
              className="text-gray-400 hover:text-orange-500 transition-colors duration-300 p-2 rounded-full hover:bg-orange-500/10"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/farouk-mahmoud"
              className="text-gray-400 hover:text-orange-500 transition-colors duration-300 p-2 rounded-full hover:bg-orange-500/10"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="mailto:farukmahmud84@gmail.com"
              className="text-gray-400 hover:text-orange-500 transition-colors duration-300 p-2 rounded-full hover:bg-orange-500/10"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white p-2 rounded-lg hover:bg-orange-500/10 transition-colors duration-300"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <motion.div
          initial={false}
          animate={{
            height: isOpen ? 'auto' : 0,
            opacity: isOpen ? 1 : 0,
          }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="md:hidden overflow-hidden"
        >
          <div className="py-4 space-y-4">
            {navItems.map((item, index) => (
              <motion.a
                key={item.name}
                href={item.href}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: isOpen ? 1 : 0, x: isOpen ? 0 : -20 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                onClick={() => setIsOpen(false)}
                className="block text-gray-300 hover:text-orange-500 transition-colors duration-300 font-medium py-2 px-4 rounded-lg hover:bg-orange-500/10"
              >
                {item.name}
              </motion.a>
            ))}
            
            {/* Mobile Social Links */}
            <div className="flex items-center space-x-4 px-4 pt-4 border-t border-orange-500/20">
              <a
                href="https://github.com/Wraithrrr"
                className="text-gray-400 hover:text-orange-500 transition-colors duration-300 p-2 rounded-full hover:bg-orange-500/10"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/farouk-mahmoud"
                className="text-gray-400 hover:text-orange-500 transition-colors duration-300 p-2 rounded-full hover:bg-orange-500/10"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:farukmahmud84@gmail.com"
                className="text-gray-400 hover:text-orange-500 transition-colors duration-300 p-2 rounded-full hover:bg-orange-500/10"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.nav>
  );
}