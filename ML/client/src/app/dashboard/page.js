"use client";
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { getScanHistory, getHistoryPrediction } from '../../services/api';
import { format } from 'date-fns';
import { FaCalendarAlt, FaChartLine, FaRobot } from 'react-icons/fa';

export default function DashboardPage() {
  const [history, setHistory] = useState([]);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(true);

  const [rawHistory, setRawHistory] = useState([]);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const histData = await getScanHistory();
        
        // Group data by date for BarChart
        const scanCounts = {};
        histData.forEach(item => {
          const date = format(new Date(item.scannedAt), 'MMM dd');
          scanCounts[date] = (scanCounts[date] || 0) + 1;
        });

        const chartData = Object.keys(scanCounts).map(date => ({
          displayDate: date,
          scanCount: scanCounts[date]
        }));
        
        setHistory(chartData);
        setRawHistory(histData);
      } catch (error) {
        console.error("Failed to load history data", error);
      } finally {
        setLoading(false);
      }
    };

    const fetchPrediction = async () => {
      try {
        const predData = await getHistoryPrediction();
        setPrediction(predData);
      } catch (error) {
        console.error("Failed to load prediction", error);
      }
    };

    fetchHistory();
    fetchPrediction();
  }, []);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-green-700 font-bold text-xl">Loading Dashboard...</div>;
  }

  return (
    <div className="min-h-screen bg-[#f3f8f2] pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-4xl font-extrabold text-[#14532d] mb-8">Crop Health Dashboard</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Chart Section */}
          <div className="lg:col-span-2 space-y-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-6 rounded-3xl shadow-sm border border-[#dbe7d8]"
            >
              <div className="flex items-center gap-3 mb-6">
                <FaChartLine className="text-[#166534] text-xl" />
                <h2 className="text-2xl font-bold text-gray-800">1-Month Health Trend</h2>
              </div>
              
              <div className="h-80 w-full">
                {history.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={history} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                      <CartesianGrid stroke="#ccc" strokeDasharray="5 5" vertical={false} />
                      <XAxis dataKey="displayDate" tick={{fill: '#6b7280'}} tickLine={false} axisLine={false} />
                      <YAxis tick={{fill: '#6b7280'}} tickLine={false} axisLine={false} allowDecimals={false} />
                      <Tooltip 
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        labelStyle={{ color: '#166534', fontWeight: 'bold' }}
                        cursor={{fill: '#f3f8f2'}}
                      />
                      <Bar dataKey="scanCount" fill="#166534" radius={[4, 4, 0, 0]} barSize={40} />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full flex items-center justify-center text-gray-500">
                    No scan history available for the past month.
                  </div>
                )}
              </div>
            </motion.div>

            {/* AI Prediction Section */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-[#166534] to-[#14532d] p-8 rounded-3xl shadow-lg text-white"
            >
              <div className="flex items-center gap-3 mb-6">
                <FaRobot className="text-3xl text-green-200" />
                <h2 className="text-2xl font-bold">AI Predictive Analysis</h2>
              </div>
              
              {prediction ? (
                prediction.success && prediction.data ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white/10 p-5 rounded-2xl border border-white/20 backdrop-blur-sm">
                      <p className="text-green-200 text-sm font-semibold mb-2">Before & After Progress</p>
                      <p className="text-lg font-bold mb-2">Status: {prediction.data.progressStatus}</p>
                      <p className="text-sm leading-relaxed">{prediction.data.beforeAndAfterSummary}</p>
                    </div>
                    <div className="bg-white/10 p-5 rounded-2xl border border-white/20 backdrop-blur-sm">
                      <p className="text-green-200 text-sm font-semibold mb-2">Future Prediction</p>
                      <p className="text-sm leading-relaxed mb-4">{prediction.data.futurePrediction}</p>
                      <p className="text-green-200 text-sm font-semibold mb-2">Adjusted Treatments</p>
                      <p className="text-sm leading-relaxed">{prediction.data.adjustedTreatments}</p>
                    </div>
                  </div>
                ) : (
                  <div className="bg-white/10 p-5 rounded-2xl border border-white/20">
                    <p>{prediction.message || "Not enough data to generate an AI prediction. Perform scans over time to see insights."}</p>
                  </div>
                )
              ) : (
                <div className="flex items-center justify-center h-32">
                  <div className="animate-pulse flex items-center gap-3 text-green-200">
                    <div className="w-4 h-4 bg-green-200 rounded-full"></div>
                    <div className="w-4 h-4 bg-green-200 rounded-full animation-delay-200"></div>
                    <div className="w-4 h-4 bg-green-200 rounded-full animation-delay-400"></div>
                    <span className="ml-2 font-semibold">AI is analyzing your history...</span>
                  </div>
                </div>
              )}
            </motion.div>
          </div>

          {/* Calendar / Log Section */}
          <div className="lg:col-span-1">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white p-6 rounded-3xl shadow-sm border border-[#dbe7d8] h-full"
            >
              <div className="flex items-center gap-3 mb-6">
                <FaCalendarAlt className="text-[#166534] text-xl" />
                <h2 className="text-xl font-bold text-gray-800">Scan Calendar</h2>
              </div>
              
              <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
                {rawHistory.length > 0 ? (
                  rawHistory.slice().reverse().map((scan, i) => (
                    <div key={i} className="border-l-4 border-[#166534] pl-4 py-2">
                      <p className="text-sm font-bold text-gray-800">{format(new Date(scan.scannedAt), 'MMMM do, yyyy')}</p>
                      <p className="text-xs text-gray-500 mb-1">{format(new Date(scan.scannedAt), 'h:mm a')}</p>
                      <div className="bg-gray-50 rounded-lg p-3 border border-gray-100 mt-2">
                        <p className="font-semibold text-[#14532d]">{scan.disease}</p>
                        <p className="text-xs text-gray-600">Severity: {scan.severity} | Confidence: {scan.confidence || 'N/A'}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-gray-500">No scans logged this month.</p>
                )}
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </div>
  );
}
