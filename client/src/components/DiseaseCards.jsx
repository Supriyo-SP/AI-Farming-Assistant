"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { FaBug, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';

export function DiseaseCard({ data }) {
  if (!data) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-3xl p-6 shadow-lg border border-red-50 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-red-100 rounded-full -mr-10 -mt-10 opacity-50"></div>
      
      <div className="flex items-center space-x-3 mb-4">
        <div className="p-3 bg-red-100 text-red-500 rounded-2xl">
          <FaBug className="text-xl" />
        </div>
        <h3 className="text-2xl font-bold text-gray-800">Disease Detected</h3>
      </div>
      
      <div className="space-y-4">
        <div>
          <p className="text-sm text-gray-500 font-medium">Disease Name</p>
          <p className="text-xl font-bold text-red-600">{data.disease}</p>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
            <p className="text-xs text-gray-500 mb-1">Confidence</p>
            <p className="font-bold text-gray-800 flex items-center">
              <FaCheckCircle className="text-green-500 mr-1" />
              {data.confidence}
            </p>
          </div>
          <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
            <p className="text-xs text-gray-500 mb-1">Severity</p>
            <p className="font-bold text-gray-800 flex items-center">
              <FaExclamationTriangle className="text-yellow-500 mr-1" />
              {data.severity}
            </p>
          </div>
        </div>
        
        <div>
          <p className="text-sm text-gray-500 font-medium mb-1">Description</p>
          <p className="text-gray-700 bg-red-50/50 p-3 rounded-xl text-sm leading-relaxed border border-red-50">
            {data.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export function TreatmentCard({ data }) {
  if (!data) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="bg-white rounded-3xl p-6 shadow-lg border border-green-50 relative overflow-hidden h-full"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-green-100 rounded-full -mr-10 -mt-10 opacity-50"></div>
      
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-green-100 text-green-600 rounded-2xl">
          <FaCheckCircle className="text-xl" />
        </div>
        <h3 className="text-2xl font-bold text-gray-800">Treatment Plan</h3>
      </div>
      
      <div className="space-y-5 relative z-10">
        <div className="bg-green-50/50 p-4 rounded-2xl border border-green-100">
          <p className="text-sm text-green-700 font-bold mb-1">🌿 Organic Treatment</p>
          <p className="text-gray-700 text-sm">{data.organicTreatment}</p>
        </div>
        
        <div className="bg-blue-50/50 p-4 rounded-2xl border border-blue-100">
          <p className="text-sm text-blue-700 font-bold mb-1">🧪 Chemical Treatment</p>
          <p className="text-gray-700 text-sm">{data.chemicalTreatment}</p>
          <div className="mt-2 inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded font-semibold">
            Dosage: {data.dosage}
          </div>
        </div>

        <div className="bg-orange-50/50 p-4 rounded-2xl border border-orange-100">
          <p className="text-sm text-orange-700 font-bold mb-1">🛡️ Prevention Tips</p>
          <p className="text-gray-700 text-sm">{data.prevention}</p>
        </div>
      </div>
    </motion.div>
  );
}
