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
    description: 'Engineering a Document Management System with optimised backend performance. Improving query efficiency, system reliability, and code maintainability in a production environment.',
  },
  {
    type: 'experience',
    title: 'Full Stack Development Intern',
    organization: 'Ransh Innovations',
    date: 'Jan 2026 – Jun 2026',
    description: 'Built and deployed scalable MERN stack web applications. Designed RESTful APIs, implemented authentication flows, and developed responsive React dashboards used in production.',
  },
  {
    type: 'experience',
    title: 'Data Analysis Intern',
    organization: 'IOCL, Barauni Refinery',
    date: 'Dec 2025 – Jan 2026',
    description: 'Analysed tank-truck loading datasets using Python and SQL to identify optimal loading time windows, reducing operational bottlenecks and improving logistics scheduling efficiency.',
  },
  {
    type: 'education',
    title: 'B.Tech in Computer Science & Engineering',
    organization: 'National Institute of Technology, Meghalaya',
    date: '2023 – 2027',
    description: 'CGPA: 9.41 / 10. Coursework in DSA, OS, DBMS, ML, and Computer Networks. Web Dev Coordinator · Robotics Club Member · Technical Event Organiser.',
  },
];

const Qualifications = () => {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Timeline vertical line drawing animation
      gsap.fromTo(lineRef.current,
        { scaleY: 0, transformOrigin: "top center" },
        {
          scaleY: 1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            end: "bottom 85%",
            scrub: 1,
          }
        }
      );

      // Timeline items staggered slide & dot pop
      const items = gsap.utils.toArray(".timeline-item");
      items.forEach((item) => {
        const dot = item.querySelector(".timeline-dot");
        const card = item.querySelector(".timeline-card");

        gsap.fromTo(dot,
          { scale: 0, opacity: 0 },
          {
            scale: 1.2,
            opacity: 1,
            duration: 0.6,
            ease: "back.out(2)",
            scrollTrigger: {
              trigger: item,
              start: "top 85%",
              toggleActions: "play none none reverse",
            }
          }
        );

        gsap.fromTo(card,
          { x: -60, opacity: 0, rotate: -2 },
          {
            x: 0,
            opacity: 1,
            rotate: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 85%",
              toggleActions: "play none none reverse",
            }
          }
        );
      });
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

        <div className="relative ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-8">
          {/* Animated Growing Vertical Line */}
          <div ref={lineRef} className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500 via-purple-500 to-pink-500 dark:from-indigo-400 dark:via-purple-400 dark:to-pink-400 opacity-60" />

          {qualifications.map((item, index) => (
            <div key={index} className="timeline-item relative">
              <div className="timeline-dot absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 sm:w-6 sm:h-6 rounded-full bg-indigo-600 dark:bg-indigo-500 border-4 border-white dark:border-[#020617] shadow-xl" />
              
              <div className="timeline-card p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#0f172a] border border-gray-200 dark:border-white/10 shadow-md hover:shadow-xl transition-all duration-300 hover:scale-[1.015] hover:-translate-y-0.5">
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
