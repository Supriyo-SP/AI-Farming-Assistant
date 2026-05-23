"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaLeaf, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaClock, FaPaperPlane } from 'react-icons/fa';
import { swalAlert } from '../../utils/swalConfig';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Mock API call
    setTimeout(() => {
      setIsSubmitting(false);
      swalAlert.success('Message Sent!', 'We will get back to you shortly.');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  const contactInfo = [
    {
      title: 'Email Us',
      desc: 'contact@aifarm.com',
      icon: <FaEnvelope />,
      bg: 'bg-[#e8f5e9]'
    },
    {
      title: 'Call Us',
      desc: '+1 (555) 123-4567',
      icon: <FaPhoneAlt />,
      bg: 'bg-[#e0f2fe]'
    },
    {
      title: 'Visit Us',
      desc: '123 Agri Valley Road, Silicon Valley, CA 94000',
      icon: <FaMapMarkerAlt />,
      bg: 'bg-[#fef3c7]'
    },
    {
      title: 'Support Hours',
      desc: 'Mon-Fri: 8AM - 6PM EST',
      icon: <FaClock />,
      bg: 'bg-[#f3e8ff]'
    }
  ];

  return (
    <div className="min-h-screen bg-[#f3f8f2] py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* 🌿 CONTACT HERO */}
        <div className="text-center mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#dbe7d8] shadow-sm text-[#166534] text-sm font-semibold">
            <FaLeaf /> Get In Touch
          </div>
          <h1 className="text-4xl lg:text-5xl font-extrabold text-[#14532d] tracking-tight">
            Contact Our Team
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            We're here to help farmers grow smarter with AI. Reach out to us for support, partnerships, or any questions.
          </p>
        </div>

        {/* 📬 CONTACT LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20 items-start max-w-6xl mx-auto">
          
          {/* LEFT SIDE → CONTACT FORM */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-3 bg-white rounded-[2rem] p-8 lg:p-12 shadow-xl shadow-gray-200/50 border border-[#dbe7d8]"
          >
            <h2 className="text-2xl font-bold text-[#14532d] mb-8">Send us a message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">Full Name</label>
                  <input 
                    type="text" 
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-5 py-3 rounded-xl bg-[#f9fbf9] border border-[#dbe7d8] focus:border-[#22c55e] focus:ring-4 focus:ring-[#22c55e]/10 outline-none transition-all text-gray-800"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">Email Address</label>
                  <input 
                    type="email" 
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-5 py-3 rounded-xl bg-[#f9fbf9] border border-[#dbe7d8] focus:border-[#22c55e] focus:ring-4 focus:ring-[#22c55e]/10 outline-none transition-all text-gray-800"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">Subject</label>
                <input 
                  type="text" 
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-5 py-3 rounded-xl bg-[#f9fbf9] border border-[#dbe7d8] focus:border-[#22c55e] focus:ring-4 focus:ring-[#22c55e]/10 outline-none transition-all text-gray-800"
                  placeholder="How can we help you?"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">Message</label>
                <textarea 
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-5 py-3 rounded-xl bg-[#f9fbf9] border border-[#dbe7d8] focus:border-[#22c55e] focus:ring-4 focus:ring-[#22c55e]/10 outline-none transition-all text-gray-800 resize-none"
                  placeholder="Write your message here..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl bg-[#166534] text-white font-bold text-lg hover:bg-[#14532d] transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message <FaPaperPlane />
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* RIGHT SIDE → CONTACT INFO CARDS */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2 space-y-6"
          >
            {contactInfo.map((info, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 shadow-sm border border-[#dbe7d8] flex items-center gap-6 hover:shadow-md transition-shadow group">
                <div className={`w-14 h-14 rounded-full ${info.bg} flex items-center justify-center text-xl text-[#14532d] group-hover:scale-110 transition-transform`}>
                  {info.icon}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-1">{info.title}</h4>
                  <p className="text-[#14532d] font-semibold">{info.desc}</p>
                </div>
              </div>
            ))}

            <div className="mt-12 bg-[#14532d] rounded-2xl p-8 text-white relative overflow-hidden shadow-xl">
              <FaLeaf className="absolute -right-8 -bottom-8 text-9xl text-white/10" />
              <h3 className="text-xl font-bold mb-4 relative z-10">Follow Our Journey</h3>
              <p className="text-gray-300 text-sm mb-6 relative z-10">
                Join our community of modern farmers and get the latest updates on agricultural AI.
              </p>
              <div className="flex gap-4 relative z-10">
                {/* Social placeholders */}
                <div className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 cursor-pointer flex items-center justify-center transition-colors">🌐</div>
                <div className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 cursor-pointer flex items-center justify-center transition-colors">📱</div>
                <div className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 cursor-pointer flex items-center justify-center transition-colors">💼</div>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </div>
  );
}
