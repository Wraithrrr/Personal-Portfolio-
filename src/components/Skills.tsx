'use client';

import { motion } from 'framer-motion';
import { 
  Code, 
  Globe, 
  Database, 
  Wrench, 
  Brain, 
  Cog,
  ChevronRight
} from 'lucide-react';

const skillCategories = [
  {
    title: 'Programming Languages',
    icon: Code,
    skills: ['Python', 'JavaScript', 'TypeScript', 'C++', 'SQL', 'HTML/CSS']
  },
  {
    title: 'Frontend Development',
    icon: Globe,
    skills: ['React', 'Next.js', 'Tailwind CSS', 'Chakra UI', 'Framer Motion', 'Redux']
  },
  {
    title: 'Backend Development',
    icon: Database,
    skills: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'GraphQL', 'PostgreSQL']
  },
  {
    title: 'Tools & Technologies',
    icon: Wrench,
    skills: ['Git', 'Linux', 'Docker', 'Postman', 'VS Code', 'Figma']
  },
  {
    title: 'AI & Machine Learning',
    icon: Brain,
    skills: ['RAG Models', 'Embeddings', 'Inference Pipelines', 'ChromaDB', 'LangChain', 'OpenAI API']
  },
  {
    title: 'Engineering & IoT',
    icon: Cog,
    skills: ['IoT Systems', 'Sensors', 'Embedded Systems', 'Automation', 'Robotics', 'Control Systems']
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4 gradient-text">Skills & Expertise</h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto rounded-full mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A comprehensive toolkit spanning full-stack development, AI/ML, and engineering disciplines
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="card-hover bg-navy-900/40 backdrop-blur-sm p-8 rounded-xl border border-orange-500/20 hover:border-orange-500/40 group"
            >
              {/* Category Header */}
              <div className="flex items-center mb-6">
                <div className="p-3 rounded-lg bg-orange-500/10 group-hover:bg-orange-500/20 transition-colors duration-300">
                  <category.icon className="w-6 h-6 text-orange-500" />
                </div>
                <h3 className="text-xl font-semibold text-white ml-4 group-hover:text-orange-100 transition-colors duration-300">
                  {category.title}
                </h3>
              </div>

              {/* Skills List */}
              <div className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: (index * 0.1) + (skillIndex * 0.05) }}
                    viewport={{ once: true }}
                    className="flex items-center text-gray-300 hover:text-orange-300 transition-colors duration-300 group/skill"
                  >
                    <ChevronRight className="w-4 h-4 text-orange-500 mr-3 group-hover/skill:translate-x-1 transition-transform duration-300" />
                    <span className="font-medium">{skill}</span>
                  </motion.div>
                ))}
              </div>

              {/* Skill Level Indicator */}
              <motion.div
                className="mt-6 h-1 bg-navy-800 rounded-full overflow-hidden"
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                transition={{ duration: 1, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <motion.div
                  className="h-full bg-gradient-to-r from-orange-600 to-orange-400 rounded-full"
                  initial={{ width: '0%' }}
                  whileInView={{ width: `${75 + Math.random() * 25}%` }}
                  transition={{ duration: 1.5, delay: index * 0.2 + 0.5 }}
                  viewport={{ once: true }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Continuously learning and adapting to new technologies to stay at the forefront of innovation. 
            Always ready to tackle new challenges and expand my expertise.
          </p>
        </motion.div>
      </div>
    </section>
  );
}