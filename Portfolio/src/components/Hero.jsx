import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import VantaBackground from './VantaBackground';

gsap.registerPlugin(ScrollTrigger);

const Hero = ({ isDark }) => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const nameRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      // Entrance animation
      tl.from(titleRef.current.children, {
        y: 100,
        opacity: 0,
        duration: 1.2,
        stagger: 0.1,
      })
      .from(subtitleRef.current, {
        y: 20,
        opacity: 0,
        duration: 1,
      }, '-=0.8')
      .from(ctaRef.current.children, {
        scale: 0.8,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
      }, '-=0.6');

      // Scroll-driven zoom effect on "Raunak Prabhakar"
      gsap.to(nameRef.current, {
        scale: 1.35,
        letterSpacing: '0.05em',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.5,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="home" className="relative min-h-[80vh] sm:min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden px-4">
      {/* Vanta Background restricted to Hero Section */}
      <VantaBackground isDark={isDark} />
      
      <div className="max-w-7xl mx-auto relative z-10 w-full">
        <div className="text-center">
          <div ref={titleRef}>
            <h1 className="text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-gray-900 dark:text-white font-playfair mb-4 leading-tight text-balance">
              Hi, I'm
            </h1>
            <h1 ref={nameRef} className="hero-name-animated text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-tight text-balance mb-8 cursor-pointer select-none">
              Raunak Prabhakar
            </h1>
          </div>
          
          <p ref={subtitleRef} className="mt-4 max-w-2xl mx-auto text-base sm:text-lg md:text-xl text-gray-700 dark:text-gray-200 leading-relaxed font-medium px-2">
            CS Undergraduate at NIT Meghalaya (CGPA 9.41) · Software Developer · Full-Stack Engineer · AI/ML Builder · Data Analyst — turning complex data and business logic into scalable, intelligent systems.
          </p>
          
          <div ref={ctaRef} className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 px-4">
            <a href="#projects" className="w-full sm:w-auto group relative px-8 py-4 bg-indigo-600 text-white text-lg font-bold rounded-xl shadow-xl hover:bg-indigo-700 transition-all transform hover:-translate-y-1 overflow-hidden text-center">
              <span className="relative z-10">View My Work</span>
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
            <a href="#contact" className="w-full sm:w-auto px-8 py-4 bg-white/50 dark:bg-white/10 backdrop-blur-md text-gray-900 dark:text-white text-lg font-bold rounded-xl border border-white/30 dark:border-white/20 hover:bg-white/80 dark:hover:bg-white/20 transition-all transform hover:-translate-y-1 text-center">
              Let's Talk
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
