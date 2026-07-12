import React, { useState } from 'react';
import { HiOutlineSun, HiOutlineMoon, HiOutlineMenuAlt3, HiOutlineX } from 'react-icons/hi';
import { Link } from 'react-router-dom';

const Navbar = ({ isDark, setIsDark }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '/#home' },
    { name: 'About', href: '/#about' },
    { name: 'Skills', href: '/#skills' },
    { name: 'Journey', href: '/#qualifications' },
    { name: 'Projects', href: '/projects' },
    { name: 'Contact', href: '/#contact' },
  ];

  const handleLinkClick = (href) => {
    setIsMenuOpen(false);
    if (href.startsWith('/#')) {
      const id = href.split('#')[1];
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  return (
    <nav className="fixed top-0 w-full bg-white/30 dark:bg-black/40 backdrop-blur-xl z-50 border-b border-white/40 dark:border-white/10 transition-all duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-xl font-bold text-gray-900 dark:text-white font-playfair tracking-tigh">Raunak Prabhakar</Link>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <Link 
                key={link.name}
                to={link.href}
                onClick={() => handleLinkClick(link.href)}
                className="text-gray-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 px-3 py-2 text-xs font-black uppercase tracking-widest transition-colors"
              >
                {link.name}
              </Link>
            ))}
            
            <button 
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded-xl bg-white/60 dark:bg-white/10 hover:bg-white/80 dark:hover:bg-white/20 transition-all duration-300 shadow-sm border border-white/20"
              aria-label="Toggle dark mode"
            >
              {isDark ? <HiOutlineSun className="text-yellow-400" size={20} /> : <HiOutlineMoon className="text-indigo-600" size={20} />}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-4">
            <button 
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded-xl bg-white/60 dark:bg-white/10"
            >
              {isDark ? <HiOutlineSun className="text-yellow-400" size={20} /> : <HiOutlineMoon className="text-indigo-600" size={20} />}
            </button>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-900 dark:text-white p-2"
            >
              {isMenuOpen ? <HiOutlineX size={28} /> : <HiOutlineMenuAlt3 size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-white/95 dark:bg-gray-900/95 backdrop-blur-2xl border-b border-gray-200 dark:border-gray-800 py-6 px-4 space-y-4">
          {navLinks.map((link) => (
            <Link 
              key={link.name}
              to={link.href} 
              onClick={() => handleLinkClick(link.href)}
              className="block text-gray-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 text-lg font-black uppercase tracking-widest text-center py-2"
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
