import React, { useState, useEffect, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Qualifications from './components/Qualifications';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';

// Lazy-loaded routes & components for fast initial load speed
const ProjectsPage = lazy(() => import('./components/ProjectsPage'));
const Chatbot = lazy(() => import('./components/Chatbot'));

const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-pink-50 dark:bg-[#020617]">
    <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
  </div>
);

const Home = ({ isDark }) => (
  <main className="relative z-10">
    <Hero isDark={isDark} />
    <About />
    <Skills />
    <Qualifications />
    <Projects />
    <Contact />
    <Footer />
  </main>
);

const App = () => {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  return (
    <Router>
      <div className="relative min-h-screen transition-colors duration-500 selection:bg-indigo-500 selection:text-white bg-pink-50 dark:bg-[#020617]">
        <CustomCursor />
        <Navbar isDark={isDark} setIsDark={setIsDark} />
        
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home isDark={isDark} />} />
            <Route path="/projects" element={<ProjectsPage />} />
          </Routes>
        </Suspense>
        
        <Suspense fallback={null}>
          <Chatbot />
        </Suspense>
      </div>
    </Router>
  );
}

export default App;
