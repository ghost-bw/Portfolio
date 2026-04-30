import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const cardsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(headingRef.current, 
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 90%",
            toggleActions: "play none none none",
          }
        }
      );

      // Cards animation
      gsap.fromTo(".about-card", 
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="py-20 bg-transparent px-4">
      <div className="max-w-7xl mx-auto">
        <div ref={headingRef} className="text-center mb-12 sm:mb-16">
          <h2 className="text-xs sm:text-sm text-indigo-600 dark:text-indigo-400 font-black tracking-widest uppercase mb-3 px-2">About Me</h2>
          <p className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-white font-playfair leading-tight px-2">
            Bridging Logic and Creativity.
          </p>
          <p className="mt-6 max-w-2xl text-sm sm:text-base text-gray-700 dark:text-gray-200 mx-auto leading-relaxed font-medium px-4">
            I am a Computer Science student at NIT Meghalaya (CGPA: 9.41) with a passion for building intelligent, scalable digital solutions. From MERN stack applications to LLM-powered agents, I thrive on solving complex problems with elegant code.
          </p>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto">
          <div className="about-card group relative p-6 sm:p-8 rounded-2xl bg-white/40 dark:bg-white/5 backdrop-blur-md border border-white/40 dark:border-white/10 transition-all duration-500 hover:bg-white/60 dark:hover:bg-white/10 shadow-lg">
            <div className="flex items-center justify-center h-12 w-12 sm:h-16 sm:w-16 rounded-xl bg-indigo-600 text-white font-bold text-xl sm:text-2xl shadow-lg mb-6">
              {'AI'}
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white font-playfair mb-4">AI & ML</h3>
            <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed font-medium">
              Developing autonomous agents using LangChain, LangGraph, and various LLMs. Experienced in data analysis with NumPy, Pandas, and Matplotlib.
            </p>
          </div>

          <div className="about-card group relative p-6 sm:p-8 rounded-2xl bg-white/40 dark:bg-white/5 backdrop-blur-md border border-white/40 dark:border-white/10 transition-all duration-500 hover:bg-white/60 dark:hover:bg-white/10 shadow-lg">
            <div className="flex items-center justify-center h-12 w-12 sm:h-16 sm:w-16 rounded-xl bg-purple-600 text-white font-bold text-xl sm:text-2xl shadow-lg mb-6">
              {'</>'}
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white font-playfair mb-4">Web Development</h3>
            <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed font-medium">
              Building full-stack MERN applications. Focused on responsive design with Tailwind CSS and smooth interactions using GSAP and Framer Motion.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
