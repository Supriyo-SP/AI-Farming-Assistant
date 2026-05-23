"use client";
import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import UploadBox from '../components/UploadBox';
import { DiseaseCard, TreatmentCard } from '../components/DiseaseCards';
import WeatherCard from '../components/WeatherCard';
import { diagnoseCrop } from '../services/api';
import { swalAlert } from '../utils/swalConfig';
import { motion } from 'framer-motion';

export default function Home() {
  const [analysisResult, setAnalysisResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleUpload = async (file) => {
    setIsLoading(true);
    swalAlert.loading('Analyzing your crop image...');
    
    try {
      const result = await diagnoseCrop(file);
      setAnalysisResult(result);
      swalAlert.close();
      swalAlert.success('Analysis Complete', 'We have diagnosed the issue and generated a treatment plan.');
      
      // Scroll to results smoothly
      setTimeout(() => {
        document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 500);

    } catch (error) {
      console.error(error);
      swalAlert.close();
      swalAlert.error('Analysis Failed', 'There was an error processing your image. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen">
      <Navbar />
      
      <Hero />

      <div className="container mx-auto px-4">
        <UploadBox onUpload={handleUpload} isLoading={isLoading} />

        {analysisResult && (
          <motion.div 
            id="results-section"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto mb-24"
          >
            <DiseaseCard data={analysisResult} />
            <TreatmentCard data={analysisResult} />
          </motion.div>
        )}

        <WeatherCard />
      </div>

      <footer className="bg-white border-t border-gray-100 py-12 mt-20 text-center text-gray-500">
        <p className="font-medium">© {new Date().getFullYear()} AI Farming Assistant. Empowering farmers with AI.</p>
      </footer>
    </main>
  );
}
