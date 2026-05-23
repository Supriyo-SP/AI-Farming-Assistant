"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import UploadBox from '../../components/UploadBox';
import WeatherCard from '../../components/WeatherCard';
import { DiseaseCard, TreatmentCard } from '../../components/DiseaseCards';
import { diagnoseCrop, saveScanHistory } from '../../services/api';
import { swalAlert } from '../../utils/swalConfig';
import { FaLeaf, FaDownload, FaSave, FaRedo } from 'react-icons/fa';

export default function ScanPage() {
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
      
      // Save to history in background
      try {
        await saveScanHistory({
          disease: result.disease,
          severity: result.severity,
          confidence: result.confidence,
          organicTreatment: result.organicTreatment,
          inorganicTreatment: result.inorganicTreatment,
          chemicalTreatment: result.chemicalTreatment
        });
      } catch (e) {
        console.error("Failed to save scan history", e);
      }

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

  const resetScan = () => {
    setAnalysisResult(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#f3f8f2] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* 🌤️ HEADER SECTION */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#dbe7d8] shadow-sm text-[#166534] text-sm font-semibold">
            <FaLeaf /> Crop Analysis Dashboard
          </div>
          <h1 className="text-4xl lg:text-5xl font-extrabold text-[#14532d] tracking-tight">
            Scan & Analyze Your Crop
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Upload a clear image of the affected plant leaf, and our AI will instantly identify diseases and provide treatment guidance.
          </p>
        </div>

        {/* 📤 UPLOAD SECTION */}
        <div className="max-w-3xl mx-auto w-full">
          <UploadBox onUpload={handleUpload} isLoading={isLoading} resetTrigger={analysisResult} />
        </div>

        {/* 📊 RESULTS SECTION */}
        {analysisResult && (
          <motion.div 
            id="results-section"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="text-center mt-16 mb-8">
              <h2 className="text-3xl font-bold text-[#14532d]">Diagnosis Results</h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              <div className="space-y-8">
                <DiseaseCard data={analysisResult} />
                <WeatherCard />
              </div>
              <TreatmentCard data={analysisResult} />
            </div>

            {/* 💾 ACTION BUTTONS */}
            <div className="flex flex-wrap justify-center gap-4 mt-12 pt-8 border-t border-[#dbe7d8]">
              <button onClick={resetScan} className="flex items-center gap-2 px-6 py-3 rounded-full border-2 border-[#166534] text-[#166534] font-semibold hover:bg-[#f3f8f2] transition-colors">
                <FaRedo /> Scan Another Crop
              </button>
              <button className="flex items-center gap-2 px-6 py-3 rounded-full border-2 border-[#166534] text-[#166534] font-semibold hover:bg-[#f3f8f2] transition-colors">
                <FaDownload /> Download Report
              </button>
              <button className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#166534] text-white font-semibold hover:bg-[#14532d] transition-colors shadow-md">
                <FaSave /> Save Result
              </button>
            </div>
          </motion.div>
        )}

      </div>
    </div>
  );
}
