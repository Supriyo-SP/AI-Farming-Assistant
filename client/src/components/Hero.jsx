"use client";
import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <div className="relative pt-24 pb-16 px-6 sm:px-12 lg:px-24 flex flex-col items-center text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl"
      >
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
          {t.hero.title.split(' ').map((word, i) => (
            word.length > 3 ? <span key={i} className="gradient-text pr-2">{word}</span> : <span key={i} className="pr-2">{word}</span>
          ))}
        </h1>
        <p className="text-xl text-gray-600 mb-10">
          {t.hero.subtitle}
        </p>

        <motion.a
          href="#diagnose"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center space-x-2 bg-gradient-to-r from-green-500 to-emerald-400 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all"
        >
          <span>{t.hero.cta}</span>
          <FaArrowRight />
        </motion.a>
      </motion.div>

      {/* Background blobs */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
    </div>
  );
}
