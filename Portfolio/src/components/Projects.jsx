import React from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { HiArrowNarrowRight } from 'react-icons/hi';
import { Link } from 'react-router-dom';

const allProjects = [
  {
    title: 'Task Management Agent',
    description: 'LLM-Powered Text-to-SQL Assistant using LangChain and LangGraph for dynamic natural language to SQL conversion with memory.',
    tech: ['LangChain', 'LangGraph', 'Groq API', 'SQLite', 'Streamlit', 'Python'],
    github: 'https://github.com/ghost-bw/SQL_AGENT',
    live: 'https://sql-agent-demo.streamlit.app/'
  },
  {
    title: 'Nexawear',
    description: 'MERN Stack clothing brand featuring an AI-powered virtual trial system, WhatsApp automation, and an admin dashboard.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Gemini API', 'Tailwind'],
    github: 'https://github.com/ghost-bw/AI-POWERED-CLOTHINGBRAND',
  },
  {
    title: 'Gait Recognition & Activity Checker',
    description: 'A sophisticated system that identifies individuals based on their walking patterns (gait) and classifies various human activities using advanced deep learning architectures for high-precision motion analysis.',
    tech: ['Deep Learning', 'ML models', 'GenAI', 'Kaggle', 'Python'],
  },
];

const Projects = () => {

  return (
    <section id="projects" className="py-20 bg-transparent px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-12 sm:mb-16 gap-6 text-center md:text-left">
          <div className="w-full">
            <h2 className="text-xs sm:text-sm text-indigo-600 dark:text-indigo-400 font-black tracking-widest uppercase mb-3 px-2">Portfolio</h2>
            <p className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-white font-playfair leading-tight px-2">
              Selected Works
            </p>
          </div>
          
          <Link 
            to="/projects"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-indigo-400/30 text-indigo-600 dark:text-indigo-400 font-bold text-base sm:text-lg hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-400 dark:hover:text-gray-900 transition-all shadow-md group"
          >
            <span>View All</span>
            <HiArrowNarrowRight className="transition-transform duration-500 group-hover:translate-x-1" size={20} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {allProjects.map((project, index) => (
            <div key={index} className="group relative bg-white dark:bg-slate-900 overflow-hidden rounded-3xl border border-gray-200 dark:border-white/10 transition-all duration-700 hover:shadow-2xl flex flex-col h-full">
              <div className="h-48 sm:h-56 bg-gray-100 dark:bg-gray-800 flex items-center justify-center relative overflow-hidden shrink-0">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="text-gray-300 dark:text-gray-600 opacity-30 group-hover:opacity-100 transition-opacity">
                   <FaGithub size={56} />
                </div>
              </div>
              <div className="p-6 sm:p-8 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-3 gap-4">
                  <h3 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white font-playfair leading-tight">{project.title}</h3>
                  <div className="flex gap-2 shrink-0">
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-500 transition-all">
                        <FaExternalLinkAlt size={14} />
                      </a>
                    )}
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-gray-100 dark:bg-white/5 text-gray-900 dark:text-white hover:bg-indigo-600 hover:text-white transition-all">
                        <FaGithub size={16} />
                      </a>
                    )}
                  </div>
                </div>
                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed mb-6 font-medium">{project.description}</p>
                <div className="mt-auto flex flex-wrap gap-2">
                  {project.tech.map((techItem, techIndex) => (
                    <span key={techIndex} className="px-3 py-1 rounded-lg text-[9px] font-black bg-gray-100 dark:bg-white/10 text-indigo-700 dark:text-indigo-300 border border-gray-200 dark:border-indigo-900/50 uppercase tracking-wider">
                      {techItem}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
