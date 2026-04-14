'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiNodedotjs,
  SiPython,
  SiPostgresql,
  SiMongodb,
  SiDocker,
  SiTailwindcss,
  SiGraphql,
  SiRedis,
} from 'react-icons/si';
import { FaAws } from 'react-icons/fa';

const skillCategories = [
  {
    category: 'Frontend',
    skills: [
      { name: 'React', icon: SiReact, color: '#61DAFB', level: 95 },
      { name: 'Next.js', icon: SiNextdotjs, color: '#ffffff', level: 90 },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178C6', level: 88 },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4', level: 92 },
    ],
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#339933', level: 85 },
      { name: 'Python', icon: SiPython, color: '#3776AB', level: 80 },
      { name: 'GraphQL', icon: SiGraphql, color: '#E10098', level: 78 },
      { name: 'Redis', icon: SiRedis, color: '#DC382D', level: 75 },
    ],
  },
  {
    category: 'Database & Cloud',
    skills: [
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1', level: 82 },
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248', level: 80 },
      { name: 'Docker', icon: SiDocker, color: '#2496ED', level: 78 },
      { name: 'AWS', icon: FaAws, color: '#FF9900', level: 70 },
    ],
  },
];

function SkillBar({ name, level, color }: { name: string; level: number; color: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between mb-1">
        <span className="text-slate-300 text-sm font-medium">{name}</span>
        <span className="text-slate-500 text-sm">{level}%</span>
      </div>
      <div className="h-2 bg-dark-700/50 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : {}}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="skills" className="py-24 bg-dark-800/30">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="text-center mb-16">
            <p className="text-primary-400 font-medium tracking-widest text-sm uppercase mb-3">My Skills</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white">Technical Expertise</h2>
          </div>

          {/* Tech Icons Grid */}
          <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-4 mb-16">
            {skillCategories.flatMap((cat) =>
              cat.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="flex flex-col items-center gap-2 p-3 rounded-xl bg-dark-800/50 border border-dark-700/50 hover:border-primary-500/30 transition-all duration-300 hover:-translate-y-1 group"
                  title={skill.name}
                >
                  <skill.icon size={28} style={{ color: skill.color }} className="opacity-80 group-hover:opacity-100 transition-opacity" />
                  <span className="text-xs text-slate-600 group-hover:text-slate-400 transition-colors hidden md:block">{skill.name}</span>
                </div>
              ))
            )}
          </div>

          {/* Skill Bars */}
          <div className="grid md:grid-cols-3 gap-8">
            {skillCategories.map((cat) => (
              <div key={cat.category} className="p-6 rounded-2xl bg-dark-800/50 border border-dark-700/50">
                <h3 className="text-white font-semibold text-lg mb-6 pb-3 border-b border-dark-700/50">{cat.category}</h3>
                {cat.skills.map((skill) => (
                  <SkillBar key={skill.name} name={skill.name} level={skill.level} color={skill.color} />
                ))}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
