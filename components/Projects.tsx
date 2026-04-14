'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description:
      'A full-featured e-commerce platform with real-time inventory management, payment processing, and an admin dashboard.',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Stripe', 'Tailwind CSS'],
    category: 'Full Stack',
    github: 'https://github.com',
    live: 'https://example.com',
    gradient: 'from-blue-500/20 to-cyan-500/20',
    featured: true,
  },
  {
    id: 2,
    title: 'AI Chat Application',
    description:
      'Real-time chat application powered by OpenAI GPT-4 with conversation history, multiple AI personas, and export functionality.',
    tags: ['React', 'Node.js', 'Socket.io', 'OpenAI API', 'MongoDB'],
    category: 'Full Stack',
    github: 'https://github.com',
    live: 'https://example.com',
    gradient: 'from-purple-500/20 to-pink-500/20',
    featured: true,
  },
  {
    id: 3,
    title: 'DevOps Dashboard',
    description:
      'Monitoring dashboard for microservices with real-time metrics, alerts, log aggregation, and deployment automation.',
    tags: ['React', 'Python', 'Docker', 'Kubernetes', 'Grafana'],
    category: 'Backend',
    github: 'https://github.com',
    live: 'https://example.com',
    gradient: 'from-green-500/20 to-emerald-500/20',
    featured: false,
  },
  {
    id: 4,
    title: 'Design System',
    description:
      'A comprehensive component library and design system with 50+ components, Storybook integration, and full accessibility support.',
    tags: ['React', 'TypeScript', 'Storybook', 'Tailwind CSS'],
    category: 'Frontend',
    github: 'https://github.com',
    live: 'https://example.com',
    gradient: 'from-orange-500/20 to-yellow-500/20',
    featured: false,
  },
  {
    id: 5,
    title: 'Analytics Platform',
    description:
      'Data analytics platform with interactive visualizations, custom dashboards, and automated reporting for business intelligence.',
    tags: ['Next.js', 'Python', 'PostgreSQL', 'D3.js', 'AWS'],
    category: 'Full Stack',
    github: 'https://github.com',
    live: 'https://example.com',
    gradient: 'from-indigo-500/20 to-blue-500/20',
    featured: false,
  },
  {
    id: 6,
    title: 'Mobile Fitness App',
    description:
      'Cross-platform fitness tracking app with workout plans, progress analytics, social features, and wearable device integration.',
    tags: ['React Native', 'Node.js', 'MongoDB', 'Redux'],
    category: 'Mobile',
    github: 'https://github.com',
    live: 'https://example.com',
    gradient: 'from-red-500/20 to-rose-500/20',
    featured: false,
  },
];

const categories = ['All', 'Full Stack', 'Frontend', 'Backend', 'Mobile'];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const filtered =
    activeCategory === 'All' ? projects : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 bg-dark-900">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="text-center mb-16">
            <p className="text-primary-400 font-medium tracking-widest text-sm uppercase mb-3">My Work</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white">Featured Projects</h2>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-primary-500 text-white'
                    : 'bg-dark-800/50 border border-dark-700/50 text-slate-400 hover:border-primary-500/30 hover:text-primary-400'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className={`relative p-6 rounded-2xl bg-gradient-to-br ${project.gradient} border border-white/5 hover:border-primary-500/30 transition-all duration-300 hover:-translate-y-1 group`}
              >
                {project.featured && (
                  <span className="absolute top-4 right-4 px-2 py-1 rounded-md bg-primary-500/20 border border-primary-500/30 text-primary-400 text-xs font-medium">
                    Featured
                  </span>
                )}
                <h3 className="text-white font-bold text-xl mb-3 pr-16">{project.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-5">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-dark-900/50 text-slate-400 text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors duration-200 text-sm font-medium"
                  >
                    <FaGithub size={16} />
                    Code
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-slate-500 hover:text-primary-400 transition-colors duration-200 text-sm font-medium"
                  >
                    <FaExternalLinkAlt size={14} />
                    Live Demo
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
