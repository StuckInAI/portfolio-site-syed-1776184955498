'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { HiCode, HiLightBulb, HiHeart } from 'react-icons/hi';

const stats = [
  { value: '5+', label: 'Years Experience' },
  { value: '50+', label: 'Projects Completed' },
  { value: '30+', label: 'Happy Clients' },
  { value: '10+', label: 'Open Source Contributions' },
];

const values = [
  {
    icon: HiCode,
    title: 'Clean Code',
    description: 'I write maintainable, scalable code following best practices and design patterns.',
  },
  {
    icon: HiLightBulb,
    title: 'Creative Solutions',
    description: 'I approach every problem with creativity and find elegant, efficient solutions.',
  },
  {
    icon: HiHeart,
    title: 'Passion Driven',
    description: 'I love what I do and put my heart into every project I work on.',
  },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-24 bg-dark-900">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="text-center mb-16">
            <p className="text-primary-400 font-medium tracking-widest text-sm uppercase mb-3">About Me</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white">Who I Am</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
            {/* Avatar / Image */}
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-72 h-72 rounded-2xl bg-gradient-to-br from-primary-500/20 to-indigo-500/20 border border-primary-500/20 flex items-center justify-center">
                  <div className="w-64 h-64 rounded-xl bg-gradient-to-br from-primary-600/30 to-indigo-600/30 flex items-center justify-center">
                    <span className="text-8xl">👨‍💻</span>
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary-500/10 rounded-full border border-primary-500/20 blur-sm" />
                <div className="absolute -top-4 -left-4 w-16 h-16 bg-indigo-500/10 rounded-full border border-indigo-500/20 blur-sm" />
              </div>
            </div>

            {/* Text */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">Full Stack Developer based in San Francisco</h3>
              <p className="text-slate-400 leading-relaxed mb-4">
                I&apos;m a passionate full-stack developer with over 5 years of experience building modern web applications.
                I specialize in creating seamless user experiences with React and Next.js on the frontend, backed by
                robust Node.js and Python services.
              </p>
              <p className="text-slate-400 leading-relaxed mb-8">
                When I&apos;m not coding, I contribute to open-source projects, write technical articles, and mentor
                aspiring developers. I believe in continuous learning and staying at the forefront of technology.
              </p>
              <a
                href="/resume.pdf"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary-500/10 border border-primary-500/30 text-primary-400 hover:bg-primary-500/20 transition-colors duration-200 font-medium"
              >
                Download Resume
              </a>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="text-center p-6 rounded-2xl bg-dark-800/50 border border-dark-700/50 hover:border-primary-500/30 transition-colors duration-300"
              >
                <p className="text-4xl font-bold bg-gradient-to-r from-primary-400 to-indigo-400 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </p>
                <p className="text-slate-500 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Values */}
          <div className="grid md:grid-cols-3 gap-6">
            {values.map((val) => (
              <div
                key={val.title}
                className="p-6 rounded-2xl bg-dark-800/50 border border-dark-700/50 hover:border-primary-500/30 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center mb-4">
                  <val.icon className="text-primary-400" size={22} />
                </div>
                <h4 className="text-white font-semibold text-lg mb-2">{val.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
