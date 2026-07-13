import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const qualifications = [
  {
    type: 'experience',
    title: 'Software Development Intern',
    organization: 'Vir SofTech Pvt Ltd',
    date: 'Present',
    description: 'Working on Document Management System and optimising the product performance.',
  },
  {
    type: 'experience',
    title: 'Full Stack Development Intern',
    organization: 'Ransh Innovations',
    date: 'Jan 2026-June 2026',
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

        <div className="relative border-l-2 border-indigo-600/30 dark:border-indigo-400/20 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-8">
          {qualifications.map((item, index) => (
            <div key={index} className="timeline-item relative">
              <div className="absolute -left-[35px] sm:-left-[49px] top-1.5 w-4 h-4 sm:w-6 sm:h-6 rounded-full bg-indigo-600 dark:bg-indigo-500 border-4 border-white dark:border-[#020617] shadow-xl" />
              
              <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#0f172a] border border-gray-200 dark:border-white/10 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-[1.01] hover:-translate-y-0.5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-3">
                  <span className={`text-[9px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full w-fit ${item.type === 'experience' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'}`}>
                    {item.type}
                  </span>
                  <span className="text-xs font-bold text-gray-500 dark:text-gray-400">{item.date}</span>
                </div>
                
                <h3 className="text-lg sm:text-xl font-black text-gray-900 dark:text-white font-playfair mb-0.5">{item.title}</h3>
                <p className="text-indigo-600 dark:text-indigo-400 text-sm font-bold mb-3">{item.organization}</p>
                <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 leading-relaxed font-medium">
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
