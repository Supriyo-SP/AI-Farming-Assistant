"use client";
import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { getWeatherData } from '../services/api';
import { motion } from 'framer-motion';
import { FaCloudSun, FaSearch, FaThermometerHalf, FaTint, FaWind, FaCloudRain, FaMapMarkerAlt } from 'react-icons/fa';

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
      setWeatherData({ ...data, rainChance: '15%' }); // Mocking rain chance for UI if not from API
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDetectLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }

    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          const data = await getWeatherData(null, lat, lon);
          if (data.city) setCity(data.city);
          setWeatherData({ ...data, rainChance: '15%' });
        } catch (error) {
          console.error(error);
          alert("Failed to fetch weather for your location.");
        } finally {
          setLoading(false);
        }
      },
      (error) => {
        console.error(error);
        alert("Unable to retrieve your location. Please check your browser permissions.");
        setLoading(false);
      }
    );
  };

  return (
    <div className="w-full bg-white rounded-3xl p-8 shadow-sm border border-[#dbe7d8]">
      <div className="mb-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-[#e0f2fe] text-[#0ea5e9] rounded-full flex items-center justify-center text-lg">
          <FaCloudSun />
        </div>
        <div>
          <h2 className="text-xl font-bold text-[#14532d]">Farm Weather</h2>
          <p className="text-gray-500 text-xs">Plan your farming activities</p>
        </div>
      </div>

      <div className="bg-[#f9fbf9] rounded-2xl p-1.5 shadow-inner border border-[#dbe7d8] mb-3 flex items-center">
        <FaSearch className="text-gray-400 ml-3 mr-2" />
        <form onSubmit={fetchWeather} className="flex w-full relative">
          <input 
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter your city..."
            className="w-full bg-transparent outline-none text-gray-700 font-medium py-2 placeholder-gray-400"
          />
          <button 
            type="submit"
            disabled={loading}
            className="bg-[#166534] hover:bg-[#14532d] text-white px-5 py-2 rounded-xl text-sm font-bold transition-colors flex items-center shadow-md"
          >
            {loading ? <span className="animate-pulse">...</span> : 'Check'}
          </button>
        </form>
      </div>

      <button 
        onClick={handleDetectLocation}
        disabled={loading}
        className="w-full mb-8 flex items-center justify-center gap-2 bg-[#e0f2fe] text-[#0ea5e9] hover:bg-[#bae6fd] py-2.5 rounded-xl text-sm font-bold transition-colors"
      >
        <FaMapMarkerAlt /> Detect Current Location
      </button>

      {weatherData && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-[#0ea5e9] to-[#0284c7] rounded-3xl p-6 shadow-xl text-white relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
          
          <div className="relative z-10 text-center mb-6">
            <h3 className="text-2xl font-bold capitalize mb-1">{city}</h3>
            <p className="text-sky-100 text-sm font-medium capitalize">{weatherData.forecast}</p>
          </div>
          
          <div className="relative z-10 grid grid-cols-2 gap-3">
            {/* Temp Card */}
            <div className="bg-white/20 backdrop-blur-md border border-white/20 p-4 rounded-2xl text-center">
              <FaThermometerHalf className="mx-auto mb-2 text-xl text-white" />
              <p className="text-xs text-sky-100 mb-1">Temperature</p>
              <p className="font-bold text-xl">{weatherData.temperature}</p>
            </div>
            
            {/* Humidity Card */}
            <div className="bg-white/20 backdrop-blur-md border border-white/20 p-4 rounded-2xl text-center">
              <FaTint className="mx-auto mb-2 text-xl text-white" />
              <p className="text-xs text-sky-100 mb-1">Humidity</p>
              <p className="font-bold text-xl">{weatherData.humidity}</p>
            </div>

            {/* Rain Chance */}
            <div className="bg-white/20 backdrop-blur-md border border-white/20 p-4 rounded-2xl text-center">
              <FaCloudRain className="mx-auto mb-2 text-xl text-white" />
              <p className="text-xs text-sky-100 mb-1">Rain Chance</p>
              <p className="font-bold text-xl">{weatherData.rainChance}</p>
            </div>

            {/* Wind Speed */}
            <div className="bg-white/20 backdrop-blur-md border border-white/20 p-4 rounded-2xl text-center">
              <FaWind className="mx-auto mb-2 text-xl text-white" />
              <p className="text-xs text-sky-100 mb-1">Wind Speed</p>
              <p className="font-bold text-xl">{weatherData.windSpeed}</p>
            </div>
          </div>
          
          <div className="relative z-10 mt-4 bg-white/10 p-4 rounded-2xl backdrop-blur-sm border border-white/20">
            <p className="text-xs text-sky-100 uppercase tracking-wider font-bold mb-1">💡 Smart Advice</p>
            <p className="text-sm font-medium leading-relaxed">{weatherData.recommendation}</p>
          </div>
        </motion.div>
      )}
    </div>
  );
}
