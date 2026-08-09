import React from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { HiArrowNarrowLeft } from 'react-icons/hi';
import { Link } from 'react-router-dom';

// Image Imports
import roboticsImg1 from '../assets/Roobtics Site/image.png';
import roboticsImg2 from '../assets/Roobtics Site/image1.png';
import roboticsImg3 from '../assets/Roobtics Site/image2.png';

import taskMgmtImg1 from '../assets/Task Management Agent/image.png';
import taskMgmtImg2 from '../assets/Task Management Agent/image copy.png';

import nexawearImg1 from '../assets/Nexawear/image.png';
import nexawearImg2 from '../assets/Nexawear/image copy.png';
import nexawearImg3 from '../assets/Nexawear/image copy 2.png';

import stockmanImg1 from '../assets/Stcokman/image.png';
import stockmanImg2 from '../assets/Stcokman/image copy.png';
import stockmanImg3 from '../assets/Stcokman/image copy 2.png';
import stockmanImg4 from '../assets/Stcokman/image copy 3.png';
import stockmanImg5 from '../assets/Stcokman/image copy 4.png';

import qrImg1 from '../assets/QR Code/image.png';
import qrImg2 from '../assets/QR Code/image copy.png';
import qrImg3 from '../assets/QR Code/image copy 2.png';

import studyrathaImg1 from '../assets/Studyratha/image.png';
import studyrathaImg2 from '../assets/Studyratha/image copy.png';
import studyrathaImg3 from '../assets/Studyratha/image copy 2.png';

import resumeProImg1 from '../assets/RProfile.ai/image.png';

import flappyBirdImg1 from '../assets/FlappyBird/image.png';
import flappyBirdImg2 from '../assets/FlappyBird/image copy.png';
import incidentBotImg1 from '../assets/IncidentBot/image.png';

import churnImg1 from '../assets/ChurnLens/image.png';
import churnImg2 from '../assets/ChurnLens/image copy.png';
import churnImg3 from '../assets/ChurnLens/image copy 2.png';

const allProjects = [
  {
    title: 'Customer Churn Intelligence Platform',
    description: 'End-to-end Customer Churn Intelligence Platform built with SQL, Python, scikit-learn, Power BI, and Streamlit. Covers data preprocessing, business analytics, ML-based churn prediction, and an interactive web app for real-time predictions and customer retention insights.',
    tech: ['Python', 'SQL', 'scikit-learn', 'Power BI', 'Streamlit', 'Pandas'],
    categories: ['AI/ML', 'Data Analyst'],
    github: 'https://github.com/ghost-bw/Churn_Analysis_and_Prediction',
    live: 'https://churn--lens.streamlit.app',
    images: [churnImg1, churnImg2, churnImg3]
  },
  {
    title: 'ResumePro',
    description: 'An AI-powered career preparation platform combining ATS resume optimization, mock interviews, speech-to-text feedback, and coding challenge assessments.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'LangChain', 'OpenAI', 'Tailwind'],
    categories: ['Full Stack', 'GenAI', 'Agentic Workflow'],
    github: 'https://github.com/ghost-bw/RProfile.ai',
    images: [resumeProImg1]
  },
  {
    title: 'AutoIncident-Bot',
    description: 'An event-driven automation pipeline that detects CI/CD build/deployment failures via GitHub webhooks, diagnoses root causes using LLM agents, and creates deduplicated Jira tickets with Slack alerts.',
    tech: ['n8n', 'Jira API', 'Slack API', 'Supabase', 'GitHub Webhooks'],
    categories: ['Agentic Workflow', 'GenAI'],
    github: 'https://github.com/ghost-bw/AutoIncident-Bot',
    images: [incidentBotImg1]
  },
  {
    title: 'studyratha',
    description: 'A personal and group task management application designed to organize workflow tasks, set deadlines, and track collaborative project progress.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    categories: ['Full Stack'],
    github: 'https://github.com/ghost-bw/studyratha',
    live: 'https://studyratha.vercel.app/',
    images: [studyrathaImg1, studyrathaImg2, studyrathaImg3]
  },
  {
    title: 'Nexawear',
    description: 'MERN Stack clothing brand featuring an AI-powered virtual trial system, WhatsApp automation, and an admin dashboard.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Gemini API', 'Tailwind'],
    categories: ['Full Stack', 'GenAI'],
    github: 'https://github.com/ghost-bw/AI-POWERED-CLOTHINGBRAND',
    images: [nexawearImg1, nexawearImg2, nexawearImg3]
  },
  {
    title: 'Task Management Agent',
    description: 'LLM-Powered Text-to-SQL Assistant using LangChain and LangGraph for dynamic natural language to SQL conversion with memory.',
    tech: ['LangChain', 'LangGraph', 'Groq API', 'SQLite', 'Streamlit', 'Python'],
    categories: ['Agentic Workflow', 'GenAI', 'AI/ML'],
    github: 'https://github.com/ghost-bw/SQL_AGENT',
    images: [taskMgmtImg1, taskMgmtImg2]
  },
  {
    title: 'StockMan',
    description: 'Stock simulation platform with virtual cash, real-time market news APIs, and competitive investment performance contests.',
    tech: ['Node.js', 'Express', 'SQLite3', 'JavaScript', 'HTML/CSS'],
    categories: ['Full Stack'],
    github: 'https://github.com/ghost-bw/STOCKMAN',
    images: [stockmanImg1, stockmanImg2, stockmanImg3, stockmanImg4, stockmanImg5]
  },
  {
    title: 'Gait Recognition & Activity Checker',
    description: 'A sophisticated system that identifies individuals based on their walking patterns (gait) and classifies various human activities using advanced deep learning architectures for high-precision motion analysis.',
    tech: ['Deep Learning', 'ML models', 'GenAI', 'Kaggle', 'Python'],
    categories: ['AI/ML'],
  },
  {
    title: 'RAG PDF Chatbot',
    description: 'An intelligent chatbot that allows users to upload PDFs and ask context-aware questions using RAG (Retrieval-Augmented Generation).',
    tech: ['LangChain', 'Groq LLM', 'HuggingFace', 'Streamlit', 'Python'],
    categories: ['GenAI', 'Agentic Workflow'],
    github: 'https://github.com/ghost-bw/RAG_PDFBOT',
    live: 'https://rag-pdf-bot.streamlit.app/'
  },
  {
    title: 'QR Code Generator',
    description: 'A React & Python-based platform to generate customized QR codes with logos and color personalization.',
    tech: ['React', 'TypeScript', 'Python', 'FastAPI'],
    categories: ['Full Stack'],
    github: 'https://github.com/ghost-bw/QR-CODE-GENERATOR',
    live: 'https://qr-code-generator-ten-lemon.vercel.app/',
    images: [qrImg1, qrImg2, qrImg3]
  },
  {
    title: 'Flappy Bird Game',
    description: 'A fully functional clone of the Flappy Bird game with smooth physics, collision detection, and dynamic background.',
    tech: ['Java', 'Swing', 'AWT'],
    categories: [],
    github: 'https://github.com/ghost-bw/FLAPPYBIRD-GAME',
    images: [flappyBirdImg1, flappyBirdImg2]
  },
  {
    title: 'Movie Recommender',
    description: 'A content-based recommendation system that suggests movies based on user preferences and movie metadata.',
    tech: ['Python', 'Jupyter', 'Pandas', 'Scikit-Learn'],
    categories: ['AI/ML', 'Data Analyst'],
    github: 'https://github.com/ghost-bw/MOVIE_RECOMMENDER',
  },
  {
    title: 'Robotics Club Website',
    description: 'The official website for the Robotics Club, showcasing events, workshops, and project achievements.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    categories: ['Full Stack'],
    github: 'https://github.com/ghost-bw/ROBOTICSSITE',
    live: 'https://yabhakriti-nitm.netlify.app/',
    images: [roboticsImg1, roboticsImg2, roboticsImg3]
  },
  {
    title: 'Hostel Management System',
    description: 'A MERN stack system for managing hostel registrations, room allocations, fee tracking, student complaints, and notice board announcements.',
    tech: ['React', 'Redux', 'Node.js', 'Express', 'MongoDB', 'Tailwind'],
    categories: ['Full Stack'],
    github: 'https://github.com/ghost-bw/Hostel_Management_System'
  }
];

import { DotBackground } from './lightswind/grid-dot-backgrounds';
import Footer from './Footer';

const ProjectImageSlider = ({ images, title, onImageClick }) => {
  const [currentIndex, setCurrentIndex] = React.useState(0);

  React.useEffect(() => {
    if (!images || images.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [images]);

  if (!images || images.length === 0) return null;

  return (
    <div 
      className="relative w-full h-full cursor-zoom-in" 
      onClick={() => onImageClick && onImageClick(images[currentIndex])}
    >
      {images.map((img, idx) => {
        const isCurrent = idx === currentIndex;
        const isNext = idx === (currentIndex + 1) % images.length;
        if (!isCurrent && !isNext) return null;
        return (
          <img
            key={idx}
            src={img}
            alt={`${title} screenshot ${idx + 1}`}
            loading="lazy"
            decoding="async"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
              isCurrent ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          />
        );
      })}
    </div>
  );
};

const FILTERS = ['All', 'AI/ML', 'Data Analyst', 'GenAI', 'Agentic Workflow', 'Full Stack'];

const filterColors = {
  'All':              'from-indigo-500 to-purple-600',
  'AI/ML':            'from-blue-500 to-cyan-500',
  'Data Analyst':     'from-emerald-500 to-teal-500',
  'GenAI':            'from-violet-500 to-purple-600',
  'Agentic Workflow': 'from-orange-500 to-amber-500',
  'Full Stack':       'from-pink-500 to-rose-500',
};

const ProjectsPage = () => {
  const [selectedImage, setSelectedImage] = React.useState(null);
  const [activeFilter, setActiveFilter] = React.useState('All');

  const filteredProjects = activeFilter === 'All'
    ? allProjects
    : allProjects.filter(p => p.categories && p.categories.includes(activeFilter));

  React.useEffect(() => {
    window.scrollTo(0, 0);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedImage(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <div className="min-h-screen bg-pink-50 dark:bg-[#020617] pt-20 pb-20 px-4 md:pt-24 md:pb-32 md:px-8">
        <div className="max-w-7xl mx-auto">
          <Link to="/" className="inline-flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-black uppercase tracking-widest text-sm mb-12 group">
            <HiArrowNarrowLeft size={20} className="transition-transform group-hover:-translate-x-2" />
            Back to Home
          </Link>

          <div className="mb-10">
            <h1 className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white mb-4">All Projects</h1>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl font-medium">
              A comprehensive collection of my work spanning AI, Web Development, and Software Engineering.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-3 mb-10">
            {FILTERS.map((f) => {
              const count = f === 'All' ? allProjects.length : allProjects.filter(p => p.categories?.includes(f)).length;
              const isActive = activeFilter === f;
              return (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`relative flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all duration-300 border ${
                    isActive
                      ? `bg-gradient-to-r ${filterColors[f]} text-white border-transparent shadow-lg scale-105`
                      : 'bg-white dark:bg-white/5 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-white/10 hover:border-indigo-400 dark:hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 hover:scale-105'
                  }`}
                >
                  {f}
                  <span className={`text-[10px] font-black px-1.5 py-0.5 rounded-full ${
                    isActive ? 'bg-white/25 text-white' : 'bg-gray-100 dark:bg-white/10 text-gray-500 dark:text-gray-400'
                  }`}>{count}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 auto-rows-fr">
            {filteredProjects.map((project, index) => (
              <div key={index} className="group bg-white dark:bg-slate-900 overflow-hidden rounded-2xl border border-gray-200 dark:border-white/10 hover:shadow-2xl transition-all duration-300 hover:scale-[1.03] hover:-translate-y-1 flex flex-col h-full">
                <div className="h-32 bg-gray-100 dark:bg-gray-800 flex items-center justify-center relative overflow-hidden shrink-0">
                  {project.images && project.images.length > 0 ? (
                    <ProjectImageSlider 
                      images={project.images} 
                      title={project.title} 
                      onImageClick={setSelectedImage}
                    />
                  ) : project.image ? (
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 cursor-zoom-in" 
                      onClick={() => setSelectedImage(project.image)}
                    />
                  ) : (
                    <div className="text-gray-300 dark:text-gray-600">
                      <FaGithub size={48} />
                    </div>
                  )}
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-3 gap-4">
                    <h3 className="text-xl font-black text-gray-900 dark:text-white leading-tight">{project.title}</h3>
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
                  <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed mb-4 font-medium flex-grow">{project.description}</p>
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

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 backdrop-blur-sm cursor-zoom-out"
          onClick={() => setSelectedImage(null)}
        >
          <button 
            className="absolute top-4 right-4 md:top-6 md:right-6 text-white hover:text-gray-300 transition-colors bg-white/10 hover:bg-white/20 p-3 rounded-full cursor-pointer"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image view"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          
          <img 
            src={selectedImage} 
            alt="Project Preview" 
            className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl transition-all duration-300"
            onClick={(e) => e.stopPropagation()} 
          />
        </div>
      )}

      <Footer />
    </>
  );
};

export default ProjectsPage;