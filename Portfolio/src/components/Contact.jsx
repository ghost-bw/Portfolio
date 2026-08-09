import React, { useEffect, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const formRef = useRef();
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(containerRef.current, 
        { y: 70, opacity: 0, scale: 0.88, rotateX: 12, transformPerspective: 1000 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          rotateX: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      .then(() => {
          setStatus({ type: 'success', message: 'Message sent successfully! I will get back to you soon.' });
          formRef.current.reset();
      }, (error) => {
          console.error('EmailJS Error Object:', error);
          setStatus({ 
            type: 'error', 
            message: `Failed to send message: ${error?.text || 'Unknown error'}. Please check your console or email me at b23cs041@nitm.ac.in` 
          });
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <section ref={sectionRef} id="contact" className="py-20 bg-transparent px-4">
      <div ref={containerRef} className="max-w-7xl mx-auto">
        <div className="lg:text-center mb-16">
          <h2 className="text-sm text-indigo-600 dark:text-indigo-400 font-black tracking-widest uppercase mb-3 px-2">Get In Touch</h2>
          <p className="text-3xl md:text-5xl font-black text-gray-900 dark:text-white font-playfair leading-tight px-2">
            Let's work together
          </p>
        </div>
        
        <div className="max-w-xl mx-auto">
          <form 
            ref={formRef} 
            onSubmit={sendEmail}
            className="grid grid-cols-1 gap-y-6 p-8 rounded-[2rem] bg-white/30 dark:bg-white/5 backdrop-blur-md border border-white/20 dark:border-white/10 shadow-2xl"
          >
            {status.message && (
              <div className={`p-4 rounded-xl text-sm font-bold ${status.type === 'success' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}`}>
                {status.message}
              </div>
            )}

            <div>
              <label htmlFor="user_name" className="block text-xs font-black text-gray-700 dark:text-white uppercase tracking-widest mb-2">Name</label>
              <input 
                type="text" 
                name="user_name" 
                id="user_name" 
                required
                className="py-3 px-5 block w-full bg-white/50 dark:bg-black/20 border border-gray-200 dark:border-white/10 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none text-gray-900 dark:text-white font-medium" 
                placeholder="Your name" 
              />
            </div>
            <div>
              <label htmlFor="user_email" className="block text-xs font-black text-gray-700 dark:text-white uppercase tracking-widest mb-2">Email</label>
              <input 
                type="email" 
                name="user_email" 
                id="user_email" 
                required
                className="py-3 px-5 block w-full bg-white/50 dark:bg-black/20 border border-gray-200 dark:border-white/10 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none text-gray-900 dark:text-white font-medium" 
                placeholder="you@example.com" 
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-xs font-black text-gray-700 dark:text-white uppercase tracking-widest mb-2">Message</label>
              <textarea 
                id="message" 
                name="message" 
                rows={4} 
                required
                className="py-3 px-5 block w-full bg-white/50 dark:bg-black/20 border border-gray-200 dark:border-white/10 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none text-gray-900 dark:text-white font-medium" 
                placeholder="Your message" 
              />
            </div>
            <div>
              <button 
                type="submit" 
                disabled={loading}
                className={`w-full inline-flex justify-center py-4 px-8 border border-transparent text-lg font-bold rounded-xl text-white bg-indigo-600 hover:bg-indigo-700 shadow-xl hover:shadow-indigo-500/30 transition-all transform hover:-translate-y-1 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
