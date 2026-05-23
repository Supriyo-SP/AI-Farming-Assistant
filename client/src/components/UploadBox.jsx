"use client";
import React, { useState, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { FaCloudUploadAlt, FaTimes, FaCamera } from 'react-icons/fa';
import { motion } from 'framer-motion';

import { useEffect } from 'react';

export default function UploadBox({ onUpload, isLoading, resetTrigger = null }) {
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

  // Clear file/preview when parent signals a reset (e.g., analysis completed)
  useEffect(() => {
    if (resetTrigger) {
      clearFile();
    }
  }, [resetTrigger]);

  const submitUpload = () => {
    if (file) {
      onUpload(file);
    }
  };

  return (
    <div className="w-full bg-white rounded-3xl p-8 shadow-sm border border-[#dbe7d8]">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-[#14532d]">Upload Image</h2>
        <p className="text-gray-500 text-sm">Select or drag & drop a clear image of the crop.</p>
      </div>

      {!previewUrl ? (
        <form 
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onSubmit={(e) => e.preventDefault()}
          onClick={() => inputRef.current.click()}
          className={`relative flex flex-col items-center justify-center p-16 border-2 border-dashed rounded-3xl cursor-pointer transition-all duration-300 ${
            dragActive ? 'border-[#22c55e] bg-[#f3f8f2]' : 'border-[#dbe7d8] bg-[#f9fbf9] hover:bg-[#f3f8f2] hover:border-[#166534]'
          }`}
        >
          <input 
            ref={inputRef}
            type="file" 
            accept="image/*" 
            onChange={handleChange} 
            className="hidden" 
          />
          <div className="w-20 h-20 bg-white rounded-full shadow-sm flex items-center justify-center mb-6">
            <FaCloudUploadAlt className={`text-4xl ${dragActive ? 'text-[#22c55e]' : 'text-[#166534]'}`} />
          </div>
          <p className="text-[#14532d] font-semibold text-lg mb-2">Drag & Drop your image here</p>
          <p className="text-gray-500 text-sm mb-8">or click to browse from your device</p>
          
          <div className="flex gap-4">
            <button type="button" className="px-6 py-2 rounded-full bg-[#166534] text-white text-sm font-semibold hover:bg-[#14532d] transition-colors shadow-md">
              Upload File
            </button>
            <button type="button" className="px-6 py-2 rounded-full border border-[#166534] text-[#166534] flex items-center gap-2 text-sm font-semibold hover:bg-[#f3f8f2] transition-colors">
              <FaCamera /> Take Photo
            </button>
          </div>
        </form>
      ) : (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-[#f9fbf9] p-6 rounded-3xl border border-[#dbe7d8]"
        >
          <div className="relative rounded-2xl overflow-hidden mb-6 bg-gray-900 flex items-center justify-center h-80 shadow-inner">
            <img src={previewUrl} alt="Preview" className="object-contain max-h-full" />
            <button 
              onClick={(e) => { e.stopPropagation(); clearFile(); }}
              className="absolute top-4 right-4 bg-white/90 p-3 rounded-full text-red-500 hover:bg-red-50 transition-colors backdrop-blur-md shadow-lg"
              disabled={isLoading}
            >
              <FaTimes />
            </button>
          </div>
          
          <button
            onClick={submitUpload}
            disabled={isLoading}
            className={`w-full py-4 rounded-full font-bold text-white text-lg transition-all flex items-center justify-center gap-2 ${
              isLoading 
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-[#166534] hover:bg-[#14532d] shadow-lg hover:shadow-xl hover:-translate-y-1'
            }`}
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Analyzing Crop...
              </>
            ) : 'Scan Your Crop'}
          </button>
        </motion.div>
      )}
    </div>
  );
}
