import React from 'react';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';

const Footer = () => {
  return (
    <footer className="bg-transparent relative z-10">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 md:flex md:items-center md:justify-between lg:px-8 border-t border-white/20 dark:border-white/10">
        <div className="flex justify-center space-x-6 md:order-2">
          <a href="https://github.com/ghost-bw/" target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-white transition-colors text-xl">
            <span className="sr-only">GitHub</span>
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/raunak-prabhakar-76891a288/" target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-white transition-colors text-xl">
            <span className="sr-only">LinkedIn</span>
            <FaLinkedin />
          </a>
          <a href="https://instagram.com/raunakprabhakar5" target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-pink-600 dark:hover:text-white transition-colors text-xl">
            <span className="sr-only">Instagram</span>
            <FaInstagram />
          </a>
          <a href="https://leetcode.com/u/Raunak_Prabhakar/" target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors text-xl">
            <span className="sr-only">LeetCode</span>
            <SiLeetcode />
          </a>
        </div>
        <div className="mt-8 md:mt-0 md:order-1">
          <p className="text-center text-sm font-medium text-gray-600 dark:text-gray-400">&copy; {new Date().getFullYear()} Raunak Prabhakar. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
