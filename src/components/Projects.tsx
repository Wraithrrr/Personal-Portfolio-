'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github, Server, Brain, Smartphone, Globe, Shield, Home } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Hospital Management System',
    description: 'A comprehensive healthcare management platform streamlining patient records, appointment scheduling, and medical workflow automation. Built with modern web technologies to improve healthcare delivery efficiency.',
    problem: 'Healthcare facilities struggled with fragmented patient data, inefficient appointment systems, and manual workflow processes that led to delays and errors.',
    solution: 'Developed an integrated platform that centralizes patient information, automates scheduling, and provides real-time analytics for better decision-making.',
    techStack: ['React', 'Node.js', 'PostgreSQL', 'Express.js', 'JWT Authentication', 'Chart.js'],
    features: [
      'Patient record management',
      'Appointment scheduling system',
      'Medical history tracking',
      'Real-time notifications',
      'Analytics dashboard',
      'Role-based access control'
    ],
    icon: Server,
    gradient: 'from-blue-600 to-purple-600'
  },
  {
    id: 2,
    title: 'Visitor Access Control Platform',
    description: 'An intelligent access control system for managing visitor entry and monitoring in corporate and residential environments. Enhances security through automated verification and real-time tracking.',
    problem: 'Traditional visitor management relied on manual processes, paper logs, and limited security oversight, creating vulnerabilities and inefficiencies.',
    solution: 'Created a digital platform with QR code generation, real-time notifications, and comprehensive visitor tracking to modernize access control.',
    techStack: ['Next.js', 'TypeScript', 'Firebase', 'QR Code API', 'Tailwind CSS', 'Socket.io'],
    features: [
      'QR code visitor passes',
      'Real-time visitor tracking',
      'Host notification system',
      'Security dashboard',
      'Visitor history logs',
      'Mobile-responsive design'
    ],
    icon: Shield,
    gradient: 'from-green-600 to-teal-600'
  },
  {
    id: 3,
    title: 'RAG Chatbot System (ChromaDB)',
    description: 'An advanced AI-powered chatbot leveraging Retrieval-Augmented Generation (RAG) architecture with ChromaDB for intelligent document querying and contextual responses.',
    problem: 'Organizations needed an AI system that could provide accurate, context-aware responses based on their specific documents and knowledge base.',
    solution: 'Built a RAG system that combines vector similarity search with large language models to deliver precise, source-backed answers from custom document collections.',
    techStack: ['Python', 'ChromaDB', 'LangChain', 'OpenAI API', 'FastAPI', 'Streamlit'],
    features: [
      'Document embedding and indexing',
      'Vector similarity search',
      'Context-aware responses',
      'Source citation',
      'Multi-format document support',
      'Real-time chat interface'
    ],
    icon: Brain,
    gradient: 'from-purple-600 to-pink-600'
  },
  {
    id: 4,
    title: 'Portfolio Website',
    description: 'A modern, responsive portfolio website showcasing professional projects and skills. Features futuristic design elements, smooth animations, and optimized performance.',
    problem: 'Need for a professional online presence that effectively showcases technical skills and projects while providing an engaging user experience.',
    solution: 'Developed a modern portfolio with responsive design, interactive animations, and optimized SEO to create a compelling digital presence.',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vercel', 'React Hook Form'],
    features: [
      'Responsive design',
      'Interactive animations',
      'Contact form integration',
      'SEO optimization',
      'Performance optimization',
      'Modern UI/UX'
    ],
    icon: Globe,
    gradient: 'from-orange-600 to-red-600'
  },
  {
    id: 5,
    title: 'Voice + Mobile Home Automation Project',
    description: 'An IoT-based home automation system integrating voice control and mobile app management for smart home devices. Combines hardware and software for seamless home control.',
    problem: 'Homeowners wanted centralized control over their smart devices with both voice commands and mobile accessibility, but existing solutions were fragmented.',
    solution: 'Created an integrated system combining IoT sensors, voice recognition, and mobile controls for comprehensive home automation management.',
    techStack: ['Python', 'React Native', 'Raspberry Pi', 'Arduino', 'Voice Recognition API', 'MQTT'],
    features: [
      'Voice command recognition',
      'Mobile app control',
      'IoT device integration',
      'Real-time monitoring',
      'Automated scheduling',
      'Energy consumption tracking'
    ],
    icon: Smartphone,
    gradient: 'from-indigo-600 to-blue-600'
  },
  {
    id: 6,
    title: 'ONDI Official Website',
    description: 'Official website for ONDI organization featuring modern design, content management, and user engagement features. Built to represent the organization professionally online.',
    problem: 'The organization needed a professional web presence that could effectively communicate their mission, services, and engage with their community.',
    solution: 'Designed and developed a comprehensive website with modern aesthetics, easy content management, and strong user engagement features.',
    techStack: ['Next.js', 'React', 'Tailwind CSS', 'Sanity CMS', 'Vercel', 'React Hook Form'],
    features: [
      'Content management system',
      'Responsive design',
      'SEO optimization',
      'Contact forms',
      'Event management',
      'Newsletter integration'
    ],
    icon: Home,
    gradient: 'from-teal-600 to-green-600'
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4 gradient-text">Featured Projects</h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto rounded-full mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A showcase of innovative solutions that blend cutting-edge technology with real-world problem solving
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="card-hover bg-navy-900/40 backdrop-blur-sm p-8 rounded-xl border border-orange-500/20 hover:border-orange-500/40 group"
            >
              {/* Project Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center">
                  <div className={`p-4 rounded-xl bg-gradient-to-r ${project.gradient} shadow-lg`}>
                    <project.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-2xl font-bold text-white group-hover:text-orange-100 transition-colors duration-300">
                      {project.title}
                    </h3>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button className="p-2 rounded-lg bg-orange-500/10 hover:bg-orange-500/20 text-orange-500 transition-colors duration-300">
                    <Github className="w-5 h-5" />
                  </button>
                  <button className="p-2 rounded-lg bg-orange-500/10 hover:bg-orange-500/20 text-orange-500 transition-colors duration-300">
                    <ExternalLink className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Project Description */}
              <p className="text-gray-300 mb-6 leading-relaxed">
                {project.description}
              </p>

              {/* Problem & Solution */}
              <div className="space-y-4 mb-6">
                <div>
                  <h4 className="text-orange-400 font-semibold mb-2">Problem:</h4>
                  <p className="text-gray-400 text-sm">{project.problem}</p>
                </div>
                <div>
                  <h4 className="text-orange-400 font-semibold mb-2">Solution:</h4>
                  <p className="text-gray-400 text-sm">{project.solution}</p>
                </div>
              </div>

              {/* Tech Stack */}
              <div className="mb-6">
                <h4 className="text-white font-semibold mb-3">Tech Stack:</h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-orange-500/10 text-orange-300 text-sm rounded-full border border-orange-500/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Key Features */}
              <div>
                <h4 className="text-white font-semibold mb-3">Key Features:</h4>
                <div className="grid grid-cols-2 gap-2">
                  {project.features.map((feature, featureIndex) => (
                    <motion.div
                      key={feature}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: featureIndex * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center text-gray-400 text-sm"
                    >
                      <div className="w-2 h-2 bg-orange-500 rounded-full mr-2 flex-shrink-0"></div>
                      <span>{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View More */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <button className="btn-primary px-8 py-4 rounded-lg font-semibold text-white flex items-center gap-2 mx-auto glow-orange">
            <Github className="w-5 h-5" />
            View All Projects on GitHub
          </button>
        </motion.div>
      </div>
    </section>
  );
}