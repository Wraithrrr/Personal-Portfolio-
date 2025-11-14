'use client';

import { motion } from 'framer-motion';
import { User, Target, Lightbulb } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4 gradient-text">About Me</h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Profile Image Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="w-80 h-80 mx-auto bg-gradient-to-br from-navy-800 to-navy-900 rounded-full border-4 border-orange-500 flex items-center justify-center glow-orange">
              <User className="w-32 h-32 text-orange-500" />
            </div>
            
            {/* Floating elements */}
            <motion.div
              className="absolute -top-4 -right-4 w-16 h-16 bg-orange-500 rounded-full opacity-20"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute -bottom-4 -left-4 w-12 h-12 bg-orange-600 rounded-full opacity-30"
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            />
          </motion.div>

          {/* About Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-lg text-gray-300 leading-relaxed">
              Farouk Mahmoud is a Full Stack and AI Developer with a strong background in Mechatronics Engineering. 
              His unique blend of engineering principles and modern software development expertise allows him to 
              create innovative solutions that bridge the physical and digital worlds.
            </p>
            
            <p className="text-lg text-gray-300 leading-relaxed">
              With a passion for building intelligent, scalable software systems, Farouk specializes in developing 
              web applications, AI-powered systems, IoT integrations, and automation tools. His work focuses on 
              solving complex real-world problems through elegant, efficient code and cutting-edge technology.
            </p>
            
            <p className="text-lg text-gray-300 leading-relaxed">
              His expertise spans across multiple domains, from frontend development with React and Next.js to 
              backend systems with Node.js and Python, complemented by his deep understanding of AI/ML technologies 
              and embedded systems. This comprehensive skill set enables him to deliver end-to-end solutions that 
              make a meaningful impact.
            </p>

            {/* Key Highlights */}
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="card-hover bg-navy-900/50 backdrop-blur-sm p-6 rounded-lg text-center"
              >
                <Target className="w-8 h-8 text-orange-500 mx-auto mb-3" />
                <h3 className="font-semibold text-white mb-2">Problem Solver</h3>
                <p className="text-gray-400 text-sm">Tackling complex challenges with innovative solutions</p>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="card-hover bg-navy-900/50 backdrop-blur-sm p-6 rounded-lg text-center"
              >
                <Lightbulb className="w-8 h-8 text-orange-500 mx-auto mb-3" />
                <h3 className="font-semibold text-white mb-2">Innovator</h3>
                <p className="text-gray-400 text-sm">Bringing creative ideas to life through technology</p>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="card-hover bg-navy-900/50 backdrop-blur-sm p-6 rounded-lg text-center"
              >
                <User className="w-8 h-8 text-orange-500 mx-auto mb-3" />
                <h3 className="font-semibold text-white mb-2">Leader</h3>
                <p className="text-gray-400 text-sm">Guiding projects from concept to deployment</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}