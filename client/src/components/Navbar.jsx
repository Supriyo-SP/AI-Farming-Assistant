"use client";
import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { FaLeaf, FaGlobe } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function Navbar() {
  const { lang, changeLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 glassmorphism px-6 py-4 flex items-center justify-between">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center space-x-2"
      >
        <FaLeaf className="text-green-600 text-3xl" />
        <span className="text-2xl font-bold gradient-text">{t.navbar.title}</span>
      </motion.div>

      <div className="hidden md:flex items-center space-x-8">
        <a href="#" className="text-gray-700 hover:text-green-600 font-medium transition-colors">{t.navbar.home}</a>
        <a href="#diagnose" className="text-gray-700 hover:text-green-600 font-medium transition-colors">{t.navbar.diagnose}</a>
        <a href="#weather" className="text-gray-700 hover:text-green-600 font-medium transition-colors">{t.navbar.weather}</a>
        
        <div className="relative">
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="flex items-center space-x-1 text-gray-700 hover:text-green-600 focus:outline-none"
          >
            <FaGlobe />
            <span className="uppercase">{lang}</span>
          </button>
          
          {isOpen && (
            <div className="absolute right-0 mt-2 w-24 bg-white rounded-lg shadow-xl py-2 border border-gray-100">
              <button onClick={() => {changeLanguage('en'); setIsOpen(false)}} className="block w-full text-left px-4 py-2 hover:bg-green-50 text-sm">EN</button>
              <button onClick={() => {changeLanguage('hi'); setIsOpen(false)}} className="block w-full text-left px-4 py-2 hover:bg-green-50 text-sm">HI</button>
              <button onClick={() => {changeLanguage('ta'); setIsOpen(false)}} className="block w-full text-left px-4 py-2 hover:bg-green-50 text-sm">TA</button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
