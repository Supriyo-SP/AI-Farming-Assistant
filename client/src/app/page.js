"use client";
import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaArrowRight, FaCamera, FaCloudSun, FaHeartbeat, FaShieldAlt, FaLeaf, FaClock, FaCheckCircle, FaGlobe } from 'react-icons/fa';

export default function Home() {
  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <div className="flex flex-col items-center w-full overflow-hidden">
      
      {/* 🌟 HERO SECTION */}
      <section className="w-full max-w-7xl mx-auto px-6 py-20 lg:py-32 flex flex-col lg:flex-row items-center gap-16">
        <motion.div 
          className="lg:w-1/2 flex flex-col items-start text-left"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e8f5e9] border border-[#dbe7d8] text-[#166534] text-sm font-medium mb-6">
            <FaLeaf /> AI-Powered Farming
          </div>
          <h1 className="text-5xl lg:text-7xl font-extrabold text-[#14532d] leading-tight mb-6 tracking-tight">
            Smart AI Farming Assistant
          </h1>
          <p className="text-lg lg:text-xl text-gray-600 mb-8 leading-relaxed max-w-lg">
            Detect crop diseases using AI, get treatment suggestions, and weather-based farming advice instantly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mb-12 w-full sm:w-auto">
            <Link href="/scan" className="px-8 py-4 rounded-full bg-[#166534] text-white font-semibold flex items-center justify-center gap-2 hover:bg-[#14532d] transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              Scan Your Crop <FaArrowRight />
            </Link>
            <Link href="#how-it-works" className="px-8 py-4 rounded-full bg-white border border-[#dbe7d8] text-[#166534] font-semibold flex items-center justify-center gap-2 hover:bg-[#f3f8f2] transition-colors shadow-sm">
              Learn More
            </Link>
          </div>
          
          <div className="flex items-center gap-8 pt-6 border-t border-gray-200 w-full">
            <div>
              <p className="text-2xl font-bold text-[#14532d]">98%</p>
              <p className="text-sm text-gray-500">Accuracy</p>
            </div>
            <div className="w-px h-10 bg-gray-200"></div>
            <div>
              <p className="text-2xl font-bold text-[#14532d]">50k+</p>
              <p className="text-sm text-gray-500">Scans</p>
            </div>
            <div className="w-px h-10 bg-gray-200"></div>
            <div>
              <p className="text-2xl font-bold text-[#14532d]">12</p>
              <p className="text-sm text-gray-500">Languages</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="lg:w-1/2 w-full relative"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div 
            className="relative z-10 bg-white rounded-3xl border-[8px] border-[#166534] overflow-hidden shadow-2xl"
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
          >
            {/* Top Image Area */}
            <div className="h-64 relative bg-[#e8f5e9]">
              <img src="/leaf.jpeg" alt="Crop Preview" className="w-full h-full object-cover" />
              
              <div className="absolute top-4 right-4 bg-white px-4 py-2 rounded-full shadow-md flex items-center gap-2 text-[#0ea5e9] font-bold text-sm">
                <FaCloudSun className="text-lg" /> 24°C Sunny
              </div>
            </div>
            
            {/* Bottom Details Area */}
            <div className="p-6 bg-white">
              <h3 className="text-xl font-bold text-[#14532d] mb-4">Tomato Crop Analysis</h3>
              
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-[#f0fdf4] py-3 px-2 rounded-xl border border-[#dcfce7] flex flex-col items-center justify-center text-center">
                  <FaHeartbeat className="text-[#22c55e] text-xl mb-1" />
                  <span className="text-xs font-semibold text-gray-500 mb-1">Health</span>
                  <span className="text-base font-bold text-[#166534]">Good</span>
                </div>
                
                <div className="bg-[#fef2f2] py-3 px-2 rounded-xl border border-[#fee2e2] flex flex-col items-center justify-center text-center">
                  <FaShieldAlt className="text-red-500 text-xl mb-1" />
                  <span className="text-xs font-semibold text-gray-500 mb-1">Risk</span>
                  <span className="text-base font-bold text-red-600">Low</span>
                </div>
                
                <div className="bg-[#fefce8] py-3 px-2 rounded-xl border border-[#fef08a] flex flex-col items-center justify-center text-center">
                  <FaLeaf className="text-yellow-500 text-xl mb-1" />
                  <span className="text-xs font-semibold text-gray-500 mb-1">Yield</span>
                  <span className="text-base font-bold text-yellow-700">+12%</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* 🌱 HOW IT WORKS SECTION */}
      <section id="how-it-works" className="w-full bg-white py-24 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#14532d] mb-4">How It Works</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Get expert farming advice in four simple steps.</p>
          </div>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {[
              { title: "Upload Crop Image", desc: "Take a clear photo of your affected crop leaves.", icon: <FaCamera /> },
              { title: "AI Detects Disease", desc: "Our advanced vision models analyze the plant.", icon: <FaHeartbeat /> },
              { title: "Get Treatment Advice", desc: "Receive immediate organic & chemical remedies.", icon: <FaShieldAlt /> },
              { title: "Check Weather Planning", desc: "Plan treatments based on localized weather data.", icon: <FaCloudSun /> }
            ].map((step, idx) => (
              <motion.div key={idx} variants={fadeUp} className="bg-[#f3f8f2] rounded-2xl p-8 relative shadow-sm hover:shadow-md transition-shadow border border-[#dbe7d8]">
                <div className="w-12 h-12 bg-[#166534] text-white rounded-full flex items-center justify-center text-xl mb-6 shadow-lg">
                  {step.icon}
                </div>
                <div className="absolute top-8 right-8 text-6xl font-black text-[#166534]/5">
                  {idx + 1}
                </div>
                <h3 className="text-xl font-bold text-[#14532d] mb-3">{step.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 🌾 FEATURES SECTION */}
      <section className="w-full py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#14532d] mb-4">Powerful Features</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Everything you need to manage your farm efficiently and increase yields.</p>
          </div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {[
              { title: "AI Disease Detection", desc: "Instantly identify over 50+ crop diseases with high accuracy.", icon: <FaHeartbeat /> },
              { title: "Weather Advice", desc: "Hyper-local weather forecasts tailored to your exact farm location.", icon: <FaCloudSun /> },
              { title: "Treatment Guidance", desc: "Step-by-step organic and synthetic treatment recommendations.", icon: <FaShieldAlt /> },
              { title: "Multi-language Support", desc: "Available in 12 regional languages to support local farmers.", icon: <FaGlobe /> },
              { title: "Mobile Friendly", desc: "Take it to the field. Works perfectly on all mobile devices.", icon: <FaCamera /> },
              { title: "Instant Results", desc: "No waiting. Get your diagnosis and plan in less than 3 seconds.", icon: <FaClock /> }
            ].map((feat, idx) => (
              <motion.div key={idx} variants={fadeUp} className="bg-white rounded-xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-[#e8f5e9] flex items-center justify-center text-[#166534] text-xl shrink-0">
                  {feat.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#14532d] mb-2">{feat.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{feat.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 💚 WHY CHOOSE US SECTION */}
      <section className="w-full bg-[#14532d] py-20 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Accurate AI Prediction" },
              { title: "Farmer Friendly" },
              { title: "Fast Results" },
              { title: "Smart Farming Support" }
            ].map((item, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur-md rounded-xl p-6 flex items-center gap-4 hover:bg-white/20 transition-colors">
                <FaCheckCircle className="text-[#22c55e] text-2xl shrink-0" />
                <h4 className="font-semibold text-lg">{item.title}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 🚀 CTA SECTION */}
      <section className="w-full py-24 px-6">
        <motion.div 
          className="max-w-5xl mx-auto bg-gradient-to-br from-[#166534] to-[#22c55e] rounded-[3rem] p-12 lg:p-20 text-center text-white relative overflow-hidden shadow-2xl"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          {/* Decorative background circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full translate-x-1/3 -translate-y-1/3"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-10 rounded-full -translate-x-1/3 translate-y-1/3"></div>
          
          <div className="relative z-10">
            <h2 className="text-4xl lg:text-5xl font-extrabold mb-6">Ready to Scan Your Crop?</h2>
            <p className="text-lg lg:text-xl text-white/90 mb-10 max-w-2xl mx-auto font-light">
              Get instant AI-powered diagnosis and grow smarter today. Join thousands of farmers improving their yield.
            </p>
            <Link href="/scan" className="inline-flex items-center gap-2 px-10 py-5 bg-white text-[#166534] rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-lg">
              Start AI Scan <FaArrowRight />
            </Link>
          </div>
        </motion.div>
      </section>
      
    </div>
  );
}
