"use client";
import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { getWeatherData } from '../services/api';
import { motion } from 'framer-motion';
import { FaCloudSun, FaSearch, FaThermometerHalf, FaTint, FaWind } from 'react-icons/fa';

export default function WeatherCard() {
  const { t } = useLanguage();
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchWeather = async (e) => {
    e.preventDefault();
    if (!city) return;
    
    setLoading(true);
    try {
      const data = await getWeatherData(city);
      setWeatherData(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="weather" className="max-w-2xl mx-auto w-full px-4 mb-20">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800">{t.weather.title}</h2>
      </div>

      <div className="bg-white rounded-3xl p-2 shadow-sm border border-gray-100 mb-8 max-w-md mx-auto flex">
        <form onSubmit={fetchWeather} className="flex w-full relative">
          <input 
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder={t.weather.placeholder}
            className="w-full pl-6 pr-4 py-3 rounded-2xl bg-transparent outline-none text-gray-700 font-medium"
          />
          <button 
            type="submit"
            disabled={loading}
            className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-2xl font-bold transition-colors flex items-center"
          >
            {loading ? <span className="animate-pulse">...</span> : <FaSearch />}
          </button>
        </form>
      </div>

      {weatherData && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl p-8 shadow-xl text-white relative overflow-hidden"
        >
          <FaCloudSun className="absolute -right-10 -bottom-10 text-9xl text-white/10" />
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
              <p className="text-6xl font-extrabold mb-2">{weatherData.temperature}</p>
              <p className="text-xl text-blue-100 font-medium capitalize">{weatherData.forecast}</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
              <div className="bg-white/20 backdrop-blur-md p-4 rounded-2xl text-center">
                <FaTint className="mx-auto mb-2 text-2xl" />
                <p className="text-sm text-blue-100 mb-1">Humidity</p>
                <p className="font-bold text-xl">{weatherData.humidity}</p>
              </div>
              <div className="bg-white/20 backdrop-blur-md p-4 rounded-2xl text-center">
                <FaWind className="mx-auto mb-2 text-2xl" />
                <p className="text-sm text-blue-100 mb-1">Wind</p>
                <p className="font-bold text-xl">{weatherData.windSpeed}</p>
              </div>
            </div>
          </div>
          
          <div className="relative z-10 mt-8 bg-white/10 p-5 rounded-2xl backdrop-blur-sm border border-white/20">
            <p className="text-sm text-blue-100 uppercase tracking-wider font-bold mb-2 text-center md:text-left">👨‍🌾 Farming Recommendation</p>
            <p className="text-lg leading-relaxed">{weatherData.recommendation}</p>
          </div>
        </motion.div>
      )}
    </div>
  );
}
