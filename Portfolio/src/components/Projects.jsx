import React from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { HiArrowNarrowRight } from 'react-icons/hi';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Image Imports
import resumeProImg1 from '../assets/RProfile.ai/image.png';
import incidentBotImg1 from '../assets/IncidentBot/image.png';
import nexawearImg1 from '../assets/Nexawear/image.png';
import nexawearImg2 from '../assets/Nexawear/image copy.png';
import nexawearImg3 from '../assets/Nexawear/image copy 2.png';
import taskMgmtImg1 from '../assets/Task Management Agent/image.png';
import taskMgmtImg2 from '../assets/Task Management Agent/image copy.png';

const allProjects = [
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
  }
];

const FILTERS = ['All', 'AI/ML', 'Data Analyst', 'GenAI', 'Agentic Workflow', 'Full Stack'];

const filterColors = {
  'All':              'from-indigo-500 to-purple-600',
  'AI/ML':            'from-blue-500 to-cyan-500',
  'Data Analyst':     'from-emerald-500 to-teal-500',
  'GenAI':            'from-violet-500 to-purple-600',
  'Agentic Workflow': 'from-orange-500 to-amber-500',
  'Full Stack':       'from-pink-500 to-rose-500',
};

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

const Projects = () => {
  const [selectedImage, setSelectedImage] = React.useState(null);
  const sectionRef = React.useRef(null);
  const gridRef = React.useRef(null);

  React.useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".project-card",
        { y: 85, opacity: 0, scale: 0.92 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          stagger: 0.16,
          ease: "power3.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  React.useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedImage(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section ref={sectionRef} id="projects" className="py-20 bg-transparent px-4">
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
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white dark:bg-slate-900 border border-gray-200 dark:border-indigo-400/30 text-indigo-600 dark:text-indigo-400 font-bold text-sm hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-400 dark:hover:text-gray-900 transition-all shadow-sm group whitespace-nowrap"
          >
            <span>View All</span>
            <HiArrowNarrowRight className="transition-transform duration-500 group-hover:translate-x-1" size={16} />
          </Link>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 auto-rows-fr">
          {allProjects.map((project, index) => (
            <div key={index} className="project-card group bg-white dark:bg-slate-900 overflow-hidden rounded-2xl border border-gray-200 dark:border-white/10 hover:shadow-2xl transition-all duration-300 hover:scale-[1.03] hover:-translate-y-1 flex flex-col h-full">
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
    </section>
  );
};

export default Projects;
