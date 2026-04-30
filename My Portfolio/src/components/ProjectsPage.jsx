import React from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { HiArrowNarrowLeft } from 'react-icons/hi';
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
    title: 'StockMan',
    description: 'Stock simulation platform with virtual cash, real-time market news APIs, and competitive investment performance contests.',
    tech: ['Node.js', 'Express', 'SQLite3', 'JavaScript', 'HTML/CSS'],
    github: 'https://github.com/ghost-bw/STOCKMAN',
  },
  {
    title: 'Gait Recognition & Activity Checker',
    description: 'A sophisticated system that identifies individuals based on their walking patterns (gait) and classifies various human activities using advanced deep learning architectures for high-precision motion analysis.',
    tech: ['Deep Learning', 'ML models', 'GenAI', 'Kaggle', 'Python'],
  },
  {
    title: 'RAG PDF Chatbot',
    description: 'An intelligent chatbot that allows users to upload PDFs and ask context-aware questions using RAG (Retrieval-Augmented Generation).',
    tech: ['LangChain', 'Groq LLM', 'HuggingFace', 'Streamlit', 'Python'],
    github: 'https://github.com/ghost-bw/RAG_PDFBOT',
    live: 'https://rag-pdf-bot.streamlit.app/'
  },
  {
    title: 'QR Code Generator',
    description: 'A React & Python-based platform to generate customized QR codes with logos and color personalization.',
    tech: ['React', 'TypeScript', 'Python', 'FastAPI'],
    github: 'https://github.com/ghost-bw/QR-CODE-GENERATOR',
    live: 'https://qr-gen-pro.vercel.app/'
  },
  {
    title: 'Flappy Bird Game',
    description: 'A fully functional clone of the Flappy Bird game with smooth physics, collision detection, and dynamic background.',
    tech: ['Java', 'Swing', 'AWT'],
    github: 'https://github.com/ghost-bw/FLAPPYBIRD-GAME'
  },
  {
    title: 'Movie Recommender',
    description: 'A content-based recommendation system that suggests movies based on user preferences and movie metadata.',
    tech: ['Python', 'Jupyter', 'Pandas', 'Scikit-Learn'],
    github: 'https://github.com/ghost-bw/MOVIE_RECOMMENDER',
    live: 'https://movie-rec-sys.streamlit.app/'
  },
  {
    title: 'Careers Website',
    description: 'A dedicated platform for job listings, career guidance, and recruitment management.',
    tech: ['Python', 'Flask/Django', 'SQLite', 'HTML/CSS'],
    github: 'https://github.com/ghost-bw/CAREERS_WEBSITE'
  },
  {
    title: 'Robotics Club Website',
    description: 'The official website for the Robotics Club, showcasing events, workshops, and project achievements.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/ghost-bw/ROBOTICSSITE',
    live: 'https://robotics-nitm.vercel.app/'
  },
];

import { DotBackground } from './lightswind/grid-dot-backgrounds';
import Footer from './Footer';

const ProjectsPage = () => {
  return (
    <>
      <div className="min-h-screen bg-white dark:bg-[#020617] pt-24 pb-32 px-4">
        <div className="max-w-7xl mx-auto">
          <Link to="/" className="inline-flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-black uppercase tracking-widest text-sm mb-12 group">
            <HiArrowNarrowLeft size={20} className="transition-transform group-hover:-translate-x-2" />
            Back to Home
          </Link>

          <div className="mb-16">
            <h1 className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white mb-4">All Projects</h1>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl font-medium">
              A comprehensive collection of my work spanning AI, Web Development, and Software Engineering.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-fr">
            {allProjects.map((project, index) => (
              <div key={index} className="group bg-white dark:bg-slate-900 overflow-hidden rounded-3xl border border-gray-200 dark:border-white/10 hover:shadow-2xl transition-shadow duration-300 flex flex-col h-full">
                <div className="h-48 bg-gray-100 dark:bg-gray-800 flex items-center justify-center relative overflow-hidden shrink-0">
                  <div className="text-gray-300 dark:text-gray-600">
                    <FaGithub size={64} />
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-4 gap-4">
                    <h3 className="text-2xl font-black text-gray-900 dark:text-white leading-tight">{project.title}</h3>
                    <div className="flex gap-2 shrink-0">
                      {project.live && (
                        <a href={project.live} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-500 transition-colors" title="Live Link">
                          <FaExternalLinkAlt size={16} />
                        </a>
                      )}
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-gray-100 dark:bg-white/5 text-gray-900 dark:text-white hover:bg-indigo-600 hover:text-white transition-colors" title="GitHub Repository">
                          <FaGithub size={18} />
                        </a>
                      )}
                    </div>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6 font-medium flex-grow">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tech.map((techItem, techIndex) => (
                      <span key={techIndex} className="px-3 py-1 rounded-lg text-[10px] font-bold bg-gray-100 dark:bg-white/10 text-indigo-700 dark:text-indigo-300 border border-gray-200 dark:border-indigo-900/50 uppercase tracking-wider">
                        {techItem}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ProjectsPage;