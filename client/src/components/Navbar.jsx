"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaLeaf, FaGlobe, FaUser } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const { lang, changeLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // initialize
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('navbar_home') || 'Home', path: '/' },
    { name: t('navbar_diagnose') || 'Scan Crop', path: '/scan' },
    { name: t('navbar_dashboard') || 'Dashboard', path: '/dashboard' },
    { name: t('navbar_contact') || 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'py-2' : 'py-4'} px-4 sm:px-6 lg:px-8 w-full`}>
      <div className={`max-w-7xl mx-auto rounded-full px-6 py-3 flex justify-between items-center transition-all duration-300 ${
        scrolled 
          ? 'bg-white shadow-md border border-gray-200' 
          : 'glassmorphism'
      }`}>
        
        {/* Left: Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-[#166534] text-white p-2 rounded-full group-hover:bg-[#22c55e] transition-colors shadow-md">
            <FaLeaf className="text-xl" />
          </div>
          <span className="font-bold text-xl tracking-tight text-[#14532d] hidden sm:block">
            {t('navbar_title') || 'AI Farm Assistant'}
          </span>
        </Link>

        {/* Center: Navigation Links */}
        <div className="hidden md:flex items-center space-x-2">
          {navLinks.map((link) => {
            const isActive = pathname === link.path;
            return (
              <Link 
                key={link.name} 
                href={link.path}
                className="relative px-5 py-2 rounded-full text-sm font-medium transition-colors"
              >
                <span className={`relative z-10 ${isActive ? 'text-[#14532d]' : 'text-gray-600 hover:text-[#166534]'}`}>
                  {link.name}
                </span>
                {isActive && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute inset-0 bg-[#f3f8f2] border border-[#dbe7d8] rounded-full z-0"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center bg-gray-50 rounded-full px-2 py-1 border border-gray-200 hover:border-gray-300 transition-colors">
            <FaGlobe className="text-gray-500 ml-2" />
            <select 
              value={lang}
              onChange={(e) => changeLanguage(e.target.value)}
              className="bg-transparent text-gray-700 text-sm font-medium py-1 px-2 outline-none appearance-none cursor-pointer pr-4"
              style={{ minWidth: '100px' }}
            >
              <option value="en">English</option>
              <option value="hi">हिंदी (Hindi)</option>
              <option value="bn">বাংলা (Bengali)</option>
              <option value="te">తెలుగు (Telugu)</option>
              <option value="mr">मराठी (Marathi)</option>
              <option value="ta">தமிழ் (Tamil)</option>
              <option value="gu">ગુજરાતી (Gujarati)</option>
              <option value="ur">اردو (Urdu)</option>
              <option value="kn">ಕನ್ನಡ (Kannada)</option>
              <option value="or">ଓଡ଼ିଆ (Odia)</option>
              <option value="ml">മലയാളം (Malayalam)</option>
              <option value="pa">ਪੰਜਾਬੀ (Punjabi)</option>
              <option value="as">অসমীয়া (Assamese)</option>
            </select>
          </div>
        </div>
      </div>
    </nav>
  );
}
