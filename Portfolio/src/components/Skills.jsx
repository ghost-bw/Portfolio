import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { 
  SiC, SiCplusplus, SiPython, SiJavascript, SiHtml5, SiCss, SiGnubash,
  SiLangchain, SiStreamlit, SiNumpy, SiPandas, SiScikitlearn, SiJupyter,
  SiReact, SiNodedotjs, SiExpress, SiTailwindcss, SiGreensock, SiSupabase, SiThreedotjs,
  SiMysql, SiMongodb, SiSqlite, SiCloudinary,
  SiGit, SiLinux, SiN8N, SiFigma, SiVercel, SiNetlify,
  SiOllama, SiLanggraph
} from 'react-icons/si';
import { FaAws, FaDatabase, FaChartBar, FaFileExcel, FaSync, FaJava } from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  {
    title: 'Programming',
    skills: [
      { name: 'C', icon: <SiC /> },
      { name: 'C++', icon: <SiCplusplus /> },
      { name: 'Python', icon: <SiPython /> },
      { name: 'JavaScript', icon: <SiJavascript /> },
      { name: 'Java', icon: <FaJava /> },
      { name: 'HTML', icon: <SiHtml5 /> },
      { name: 'CSS', icon: <SiCss /> },
      { name: 'bash', icon: <SiGnubash /> }
    ],
    color: 'from-blue-500 to-indigo-700',
  },
  {
    title: 'AI & ML',
    skills: [
      { name: 'Langchain', icon: <SiLangchain /> },
      { name: 'LangGraph', icon: <SiLanggraph /> },
      { name: 'Ollama', icon: <SiOllama /> },
      { name: 'scikit-learn', icon: <SiScikitlearn /> },
      { name: 'Streamlit', icon: <SiStreamlit /> },
      { name: 'NumPy', icon: <SiNumpy /> },
      { name: 'Pandas', icon: <SiPandas /> },
      { name: 'Jupyter', icon: <SiJupyter /> }
    ],
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Web Stack',
    skills: [
      { name: 'ReactJS', icon: <SiReact /> },
      { name: 'NodeJS', icon: <SiNodedotjs /> },
      { name: 'ExpressJS', icon: <SiExpress /> },
      { name: 'Tailwind CSS', icon: <SiTailwindcss /> },
      { name: 'GSAP', icon: <SiGreensock /> },
      { name: 'Supabase', icon: <SiSupabase /> },
      { name: 'ThreeJS', icon: <SiThreedotjs /> }
    ],
    color: 'from-emerald-500 to-teal-500',
  },
  {
    title: 'Databases',
    skills: [
      { name: 'MySQL', icon: <SiMysql /> },
      { name: 'MongoDB', icon: <SiMongodb /> },
      { name: 'SQLite3', icon: <SiSqlite /> },
      { name: 'AWS', icon: <FaAws /> },
      { name: 'Pinecone', icon: <FaDatabase /> },
      { name: 'Cloudinary', icon: <SiCloudinary /> }
    ],
    color: 'from-orange-500 to-amber-500',
  },
  {
    title: 'Tools & Systems',
    skills: [
      { name: 'Git', icon: <SiGit /> },
     
      { name: 'Linux', icon: <SiLinux /> },
      { name: 'PowerBI', icon: <FaChartBar /> },
      { name: 'Excel', icon: <FaFileExcel /> },
      { name: 'SDLC', icon: <FaSync /> },
      { name: 'n8n', icon: <SiN8N /> },
      { name: 'Figma', icon: <SiFigma /> },
      { name: 'Vercel', icon: <SiVercel /> },
      { name: 'Netlify', icon: <SiNetlify /> }
    ],
    color: 'from-gray-600 to-slate-700',
  },
  {
    title: 'Soft Skills ',
    skills: [
      { name: 'Communication' },
      { name: 'Teamwork' },
      { name: 'Problem-solving' },
      { name: 'Adaptability' },
      { name: 'Leadership' }
    ],
    color: 'from-gray-600 to-slate-700',
  },
];

const Skills = () => {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const headingRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(headingRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 88%",
            toggleActions: "play none none reverse",
          }
        }
      );

      // Staggered 3D tilt wave animation
      gsap.fromTo(".skill-card", 
        { y: 70, opacity: 0, rotateX: -15, scale: 0.88, transformPerspective: 800 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          scale: 1,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 82%",
            toggleActions: "play none none reverse",
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="skills" className="py-20 bg-transparent px-4">
      <div className="max-w-7xl mx-auto">
        <div ref={headingRef} className="text-center mb-16">
          <h2 className="text-xs sm:text-sm text-indigo-600 dark:text-indigo-400 font-black tracking-widest uppercase mb-3 px-2">Tech Stack</h2>
          <p className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-white font-playfair leading-tight px-2">
            Skills & Expertise
          </p>
        </div>

        <div ref={containerRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div 
              key={index} 
              className={`skill-card p-8 rounded-3xl bg-white/40 dark:bg-white/5 backdrop-blur-md border border-white/40 dark:border-white/10 shadow-lg hover:shadow-2xl transition-all duration-500 group relative overflow-hidden`}
            >
              <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${category.color} opacity-10 blur-2xl group-hover:opacity-20 transition-opacity`} />
              
              <h3 className="text-xl font-black text-gray-900 dark:text-white mb-6 font-playfair">{category.title}</h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, sIndex) => (
                  category.title.trim() === 'Soft Skills' ? (
                    <span 
                      key={sIndex} 
                      className="px-4 py-2 rounded-xl bg-white/60 dark:bg-white/10 text-gray-800 dark:text-gray-200 text-sm font-bold border border-white/40 dark:border-white/5 transition-all duration-300 hover:scale-110 hover:-translate-y-0.5 cursor-default shadow-sm"
                    >
                      {skill.name}
                    </span>
                  ) : (
                    <span 
                      key={sIndex} 
                      title={skill.name}
                      className="p-3 rounded-xl bg-white/60 dark:bg-white/10 text-gray-800 dark:text-gray-200 text-2xl border border-white/40 dark:border-white/5 transition-all duration-300 hover:scale-125 hover:-translate-y-1 hover:rotate-6 hover:text-indigo-600 dark:hover:text-indigo-400 cursor-default flex items-center justify-center shadow-sm"
                    >
                      {skill.icon}
                    </span>
                  )
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
