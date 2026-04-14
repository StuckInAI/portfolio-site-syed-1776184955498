import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-dark-800/30 border-t border-dark-700/50 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <a href="#" className="text-2xl font-bold text-white">
              Alex<span className="text-primary-400">.</span>
            </a>
            <p className="text-slate-500 text-sm mt-1">Full Stack Developer</p>
          </div>

          <div className="flex gap-6 text-sm text-slate-500">
            <a href="#about" className="hover:text-primary-400 transition-colors duration-200">About</a>
            <a href="#skills" className="hover:text-primary-400 transition-colors duration-200">Skills</a>
            <a href="#projects" className="hover:text-primary-400 transition-colors duration-200">Projects</a>
            <a href="#experience" className="hover:text-primary-400 transition-colors duration-200">Experience</a>
            <a href="#contact" className="hover:text-primary-400 transition-colors duration-200">Contact</a>
          </div>

          <div className="flex gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-white transition-colors duration-200"
            >
              <FaGithub size={18} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-primary-400 transition-colors duration-200"
            >
              <FaLinkedin size={18} />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-sky-400 transition-colors duration-200"
            >
              <FaTwitter size={18} />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-dark-700/50 text-center">
          <p className="text-slate-600 text-sm">
            &copy; {year} Alex Morgan. All rights reserved. Built with Next.js &amp; Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}
