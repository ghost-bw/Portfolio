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
      // Heading animation - text reveal & smooth float
      gsap.fromTo(headingRef.current, 
        { y: 50, opacity: 0, letterSpacing: "-0.02em" },
        {
          y: 0,
          opacity: 1,
          letterSpacing: "0em",
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          }
        }
      );

      // Cards 3D perspective reveal animation
      gsap.fromTo(".about-card", 
        { 
          y: 80, 
          opacity: 0, 
          rotationY: 20, 
          transformPerspective: 1000,
          scale: 0.9
        },
        {
          y: 0,
          opacity: 1,
          rotationY: 0,
          scale: 1,
          duration: 1.1,
          stagger: 0.18,
          ease: "back.out(1.4)",
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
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
            Code. Data. Intelligence.
          </p>
          <p className="mt-6 max-w-3xl text-sm sm:text-base text-gray-700 dark:text-gray-200 mx-auto leading-relaxed font-medium px-4">
            I'm a Computer Science undergraduate at NIT Meghalaya (CGPA: 9.45) with hands-on experience as a Software Development Intern and Full-Stack Developer. I design and ship production-grade MERN applications, build LLM-powered AI agents, and extract actionable insights from data using Python, SQL, and Power BI — bridging all four disciplines of SDE, Full-Stack, AI/ML, and Data Analytics.
          </p>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 max-w-6xl mx-auto">
          <div className="about-card group relative p-6 sm:p-8 rounded-2xl bg-white/40 dark:bg-white/5 backdrop-blur-md border border-white/40 dark:border-white/10 transition-all duration-500 hover:bg-white/60 dark:hover:bg-white/10 shadow-lg">
            <div className="flex items-center justify-center h-12 w-12 sm:h-14 sm:w-14 rounded-xl bg-indigo-600 text-white font-bold text-lg sm:text-xl shadow-lg mb-5">
              {'SDE'}
            </div>
            <h3 className="text-lg sm:text-xl font-black text-gray-900 dark:text-white font-playfair mb-3">Software Engineer</h3>
            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed font-medium">
              Strong foundations in DSA, OOP, and system design. Interning at Vir SofTech, building and optimising production software with clean, scalable architecture.
            </p>
          </div>

          <div className="about-card group relative p-6 sm:p-8 rounded-2xl bg-white/40 dark:bg-white/5 backdrop-blur-md border border-white/40 dark:border-white/10 transition-all duration-500 hover:bg-white/60 dark:hover:bg-white/10 shadow-lg">
            <div className="flex items-center justify-center h-12 w-12 sm:h-14 sm:w-14 rounded-xl bg-purple-600 text-white font-bold text-lg sm:text-xl shadow-lg mb-5">
              {'</>'}
            </div>
            <h3 className="text-lg sm:text-xl font-black text-gray-900 dark:text-white font-playfair mb-3">Full-Stack Dev</h3>
            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed font-medium">
              End-to-end MERN stack development — from REST APIs and MongoDB to responsive React UIs. Shipped multiple production apps with auth, admin panels, and real-time features.
            </p>
          </div>

          <div className="about-card group relative p-6 sm:p-8 rounded-2xl bg-white/40 dark:bg-white/5 backdrop-blur-md border border-white/40 dark:border-white/10 transition-all duration-500 hover:bg-white/60 dark:hover:bg-white/10 shadow-lg">
            <div className="flex items-center justify-center h-12 w-12 sm:h-14 sm:w-14 rounded-xl bg-pink-600 text-white font-bold text-lg sm:text-xl shadow-lg mb-5">
              {'AI'}
            </div>
            <h3 className="text-lg sm:text-xl font-black text-gray-900 dark:text-white font-playfair mb-3">AI / ML</h3>
            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed font-medium">
              Building LLM-powered agentic systems with LangChain and LangGraph. Hands-on with scikit-learn, ML pipelines, RAG architectures, and Streamlit deployments.
            </p>
          </div>

          <div className="about-card group relative p-6 sm:p-8 rounded-2xl bg-white/40 dark:bg-white/5 backdrop-blur-md border border-white/40 dark:border-white/10 transition-all duration-500 hover:bg-white/60 dark:hover:bg-white/10 shadow-lg">
            <div className="flex items-center justify-center h-12 w-12 sm:h-14 sm:w-14 rounded-xl bg-emerald-600 text-white font-bold text-lg sm:text-xl shadow-lg mb-5">
              {'DA'}
            </div>
            <h3 className="text-lg sm:text-xl font-black text-gray-900 dark:text-white font-playfair mb-3">Data Analyst</h3>
            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed font-medium">
              Skilled in SQL, Python (Pandas, NumPy), and Power BI for end-to-end data pipelines, EDA, and interactive dashboards. Analysed real datasets at IOCL internship.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
