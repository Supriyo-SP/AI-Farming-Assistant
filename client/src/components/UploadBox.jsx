"use client";
import React, { useState, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { FaCloudUploadAlt, FaTimes } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function UploadBox({ onUpload, isLoading }) {
  const { t } = useLanguage();
  const [dragActive, setDragActive] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [file, setFile] = useState(null);
  const inputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (file) => {
    setFile(file);
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
  };

  const clearFile = () => {
    setFile(null);
    setPreviewUrl(null);
  };

  const submitUpload = () => {
    if (file) {
      onUpload(file);
    }
  };

  return (
    <div id="diagnose" className="max-w-2xl mx-auto w-full px-4 mb-16">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800">{t.upload.title}</h2>
      </div>

      {!previewUrl ? (
        <form 
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onSubmit={(e) => e.preventDefault()}
          onClick={() => inputRef.current.click()}
          className={`relative flex flex-col items-center justify-center p-12 border-2 border-dashed rounded-3xl cursor-pointer transition-all ${
            dragActive ? 'border-green-500 bg-green-50' : 'border-gray-300 bg-white hover:bg-gray-50'
          }`}
        >
          <input 
            ref={inputRef}
            type="file" 
            accept="image/*" 
            onChange={handleChange} 
            className="hidden" 
          />
          <FaCloudUploadAlt className={`text-6xl mb-4 ${dragActive ? 'text-green-500' : 'text-gray-400'}`} />
          <p className="text-gray-600 font-medium text-center">{t.upload.dragDrop}</p>
        </form>
      ) : (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-6 rounded-3xl shadow-lg border border-gray-100"
        >
          <div className="relative rounded-2xl overflow-hidden mb-6 bg-gray-100 flex items-center justify-center h-64">
            <img src={previewUrl} alt="Preview" className="object-contain max-h-full" />
            <button 
              onClick={clearFile}
              className="absolute top-4 right-4 bg-white/80 p-2 rounded-full text-red-500 hover:bg-red-50 transition-colors backdrop-blur-sm"
              disabled={isLoading}
            >
              <FaTimes />
            </button>
          </div>
          
          <button
            onClick={submitUpload}
            disabled={isLoading}
            className={`w-full py-4 rounded-xl font-bold text-white text-lg transition-all ${
              isLoading 
                ? 'bg-green-300 cursor-not-allowed' 
                : 'bg-green-500 hover:bg-green-600 shadow-md hover:shadow-lg'
            }`}
          >
            {isLoading ? t.upload.analyzing : t.upload.analyzeBtn}
          </button>
        </motion.div>
      )}
    </div>
  );
}
