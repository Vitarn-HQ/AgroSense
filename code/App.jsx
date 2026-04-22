import React, { useState } from 'react';
import { Sprout, Droplets, Thermometer, CloudRain, Wind, AlertCircle, Sun, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

function App() {
  const [data, setData] = useState({
    moisture: 42,
    temp: 28,
    humidity: 55,
    ph: 6.8
  });

  return (
    <div className="min-h-screen bg-[#fcfdfc] text-slate-700 p-8 font-sans">
      <header className="flex justify-between items-center mb-12 max-w-6xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-600/20">
            <Sprout className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">AGROSENSE</h1>
            <p className="text-[10px] text-emerald-600 uppercase tracking-widest font-bold">Precision Agriculture</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 rounded-full border border-emerald-100 text-emerald-700">
            <Sun size={16} />
            <span className="text-sm font-medium">Clear Skies</span>
          </div>
        </div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {/* Metric Cards */}
        {[
          { label: 'Soil Moisture', value: `${data.moisture}%`, icon: <Droplets />, color: 'text-blue-500', bg: 'bg-blue-50' },
          { label: 'Temperature', value: `${data.temp}°C`, icon: <Thermometer />, color: 'text-orange-500', bg: 'bg-orange-50' },
          { label: 'Humidity', value: `${data.humidity}%`, icon: <CloudRain />, color: 'text-indigo-500', bg: 'bg-indigo-50' },
          { label: 'pH Level', value: data.ph, icon: <Activity />, color: 'text-emerald-500', bg: 'bg-emerald-50' },
        ].map((item, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <div className={`w-10 h-10 ${item.bg} ${item.color} rounded-xl flex items-center justify-center mb-4`}>
              {item.icon}
            </div>
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-1 block">{item.label}</span>
            <p className="text-2xl font-black text-slate-900">{item.value}</p>
          </motion.div>
        ))}

        <div className="lg:col-span-3 bg-white rounded-[40px] shadow-sm border border-slate-100 p-10 flex flex-col gap-8 min-h-[400px]">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-slate-900 text-lg">Yield Prediction Analysis</h3>
            <div className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full uppercase">94% Confidence</div>
          </div>
          
          <div className="flex-1 flex items-end gap-4 px-4">
            {[40, 60, 45, 80, 55, 70, 90, 65, 50, 75, 60, 45].map((h, i) => (
              <motion.div 
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                className="flex-1 bg-gradient-to-t from-emerald-100 to-emerald-500 rounded-t-xl"
              ></motion.div>
            ))}
          </div>
        </div>

        <div className="bg-emerald-900 rounded-[40px] p-8 text-white flex flex-col gap-8">
          <div className="flex items-center gap-2">
            <AlertCircle className="text-emerald-400" size={20} />
            <h3 className="text-sm font-bold uppercase tracking-widest">Harvest AI</h3>
          </div>
          <p className="text-sm text-emerald-100/70 leading-relaxed italic">
            "Based on soil trends and upcoming weather, we recommend initiating the harvest for Zone A in 48 hours."
          </p>
          <div className="mt-auto space-y-4">
            <div className="flex justify-between items-center text-xs font-bold">
              <span>Irrigation</span>
              <span className="text-emerald-400">Optimized</span>
            </div>
            <div className="flex justify-between items-center text-xs font-bold">
              <span>Fertilizer</span>
              <span className="text-emerald-400">Balanced</span>
            </div>
          </div>
          <button className="w-full py-4 bg-white text-emerald-900 rounded-2xl font-bold text-sm hover:bg-emerald-50 transition">
            Apply Insights
          </button>
        </div>
      </main>
    </div>
  );
}

export default App;
