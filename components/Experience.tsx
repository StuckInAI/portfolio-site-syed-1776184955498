'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { HiBriefcase, HiAcademicCap } from 'react-icons/hi';

const experiences = [
  {
    type: 'work',
    role: 'Senior Full Stack Developer',
    company: 'TechCorp Inc.',
    period: '2022 – Present',
    description:
      'Leading development of microservices architecture serving 1M+ users. Mentoring junior developers and driving technical decisions.',
    technologies: ['Next.js', 'Node.js', 'PostgreSQL', 'AWS', 'Docker'],
  },
  {
    type: 'work',
    role: 'Full Stack Developer',
    company: 'StartupXYZ',
    period: '2020 – 2022',
    description:
      'Built and shipped multiple product features from conception to production. Collaborated closely with design and product teams.',
    technologies: ['React', 'Python', 'MongoDB', 'GraphQL'],
  },
  {
    type: 'work',
    role: 'Frontend Developer',
    company: 'Digital Agency',
    period: '2019 – 2020',
    description:
      'Developed responsive web applications for enterprise clients. Improved page load performance by 40% through optimization techniques.',
    technologies: ['React', 'TypeScript', 'Sass', 'REST APIs'],
  },
  {
    type: 'education',
    role: 'B.Sc. Computer Science',
    company: 'University of California, Berkeley',
    period: '2015 – 2019',
    description:
      'Graduated with honors. Focused on software engineering, algorithms, and distributed systems. Dean\'s list all 4 years.',
    technologies: ['Algorithms', 'Data Structures', 'System Design', 'ML'],
  },
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="experience" className="py-24 bg-dark-800/30">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="text-center mb-16">
            <p className="text-primary-400 font-medium tracking-widest text-sm uppercase mb-3">My Journey</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white">Experience & Education</h2>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary-500/50 via-primary-500/20 to-transparent transform md:-translate-x-px" />

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className={`relative flex flex-col md:flex-row gap-8 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Content */}
                  <div className="md:w-1/2 pl-16 md:pl-0">
                    <div
                      className={`p-6 rounded-2xl bg-dark-800/50 border border-dark-700/50 hover:border-primary-500/30 transition-all duration-300 ${
                        index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-xs font-medium text-primary-400 bg-primary-500/10 px-2.5 py-1 rounded-md">
                          {exp.period}
                        </span>
                      </div>
                      <h3 className="text-white font-bold text-lg mb-1">{exp.role}</h3>
                      <p className="text-primary-400 font-medium text-sm mb-3">{exp.company}</p>
                      <p className="text-slate-400 text-sm leading-relaxed mb-4">{exp.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-md bg-dark-900/50 text-slate-500 text-xs"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Timeline dot */}
                  <div className="absolute left-0 md:left-1/2 top-6 md:-translate-x-1/2 w-12 h-12 rounded-full bg-dark-900 border-2 border-primary-500/50 flex items-center justify-center">
                    {exp.type === 'work' ? (
                      <HiBriefcase className="text-primary-400" size={18} />
                    ) : (
                      <HiAcademicCap className="text-primary-400" size={18} />
                    )}
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block md:w-1/2" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
