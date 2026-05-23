"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaLeaf, FaGlobe, FaUser } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // initialize
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Scan Crop', path: '/scan' },
    { name: 'Contact', path: '/contact' },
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
            AI Farm Assistant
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
          <button className="flex items-center gap-2 px-3 py-2 rounded-full hover:bg-gray-100 transition-colors text-gray-600 text-sm font-medium">
            <FaGlobe />
            <span className="hidden sm:inline">EN</span>
          </button>
          <div className="w-px h-6 bg-gray-200 mx-1"></div>
          <button className="flex items-center gap-2 pl-2 pr-4 py-1.5 rounded-full bg-[#f3f8f2] border border-[#dbe7d8] hover:border-[#166534] transition-all text-[#166534]">
            <div className="bg-white p-1.5 rounded-full shadow-sm">
              <FaUser className="text-[#166534]" />
            </div>
            <span className="text-sm font-medium hidden sm:inline">Profile</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
