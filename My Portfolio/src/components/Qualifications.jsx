import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const qualifications = [
  {
    type: 'experience',
    title: 'Full Stack Development Intern',
    organization: 'Ransh Innovations',
    date: 'Present',
    description: 'Developing projects based on the MERN Stack, focusing on scalable web architectures.',
  },
  {
    type: 'experience',
    title: 'Winter Internship',
    organization: 'IOCL, Barauni',
    date: 'Dec 2025 – Jan 2026',
    description: 'Analyzed tank-truck loading datasets to determine optimal loading time windows.',
  },
  {
    type: 'education',
    title: 'B.Tech in Computer Science',
    organization: 'National Institute of Technology, Meghalaya',
    date: '2023 – 2027',
    description: 'CGPA: 9.41/10. Active member of Robotics Club and Web Dev coordinator.',
  },
  {
    type: 'education',
    title: 'Higher Secondary Education',
    organization: 'Vidya Bhawan, Balika Vidyapith',
    date: '2022',
    description: 'CBSE - 89.8%. Focus on Physics, Chemistry, and Mathematics.',
  },
];

const Qualifications = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".timeline-item", 
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      id="qualifications" 
      className="py-20 px-4 relative"
      style={{
        backgroundImage: 'radial-gradient(#d1d5db 1.5px, transparent 1.5px)',
        backgroundSize: '40px 40px',
      }}
    >
      <div className="dark:absolute dark:inset-0 dark:bg-[#020617] dark:-z-10" />
      <div className="dark:absolute dark:inset-0 dark:pointer-events-none dark:-z-10" 
        style={{
          backgroundImage: 'radial-gradient(#334155 1.5px, transparent 1.5px)',
          backgroundSize: '40px 40px',
        }} 
      />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-xs sm:text-sm text-indigo-600 dark:text-indigo-400 font-black tracking-widest uppercase mb-3 px-2">Journey</h2>
          <p className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-white font-playfair leading-tight px-2">
            Education & Experience
          </p>
        </div>

        <div className="relative border-l-2 border-indigo-600/30 dark:border-indigo-400/20 ml-4 sm:ml-8 pl-8 sm:pl-12 space-y-12">
          {qualifications.map((item, index) => (
            <div key={index} className="timeline-item relative">
              <div className="absolute -left-[41px] sm:-left-[57px] top-0 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-indigo-600 dark:bg-indigo-500 border-4 border-white dark:border-[#020617] shadow-xl" />
              
              <div className="p-6 sm:p-8 rounded-3xl bg-white/40 dark:bg-white/5 backdrop-blur-md border border-white/40 dark:border-white/10 shadow-lg hover:bg-white/60 dark:hover:bg-white/10 transition-all duration-500">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full w-fit ${item.type === 'experience' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'}`}>
                    {item.type}
                  </span>
                  <span className="text-sm font-bold text-gray-500 dark:text-gray-400">{item.date}</span>
                </div>
                
                <h3 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white font-playfair mb-1">{item.title}</h3>
                <p className="text-indigo-600 dark:text-indigo-400 font-bold mb-4">{item.organization}</p>
                <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed font-medium">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Qualifications;
