import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, CheckCircle2, X, Download, Share2, CreditCard } from 'lucide-react';

const ChargingSimulation = ({ station, onClose }) => {
  const [progress, setProgress] = useState(0);
  const [energy, setEnergy] = useState(0);
  const [cost, setCost] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (progress < 100) {
      const timer = setTimeout(() => {
        setProgress(prev => Math.min(prev + 1, 100));
        setEnergy(prev => prev + 0.42);
        setCost(prev => prev + 0.15);
      }, 100);
      return () => clearTimeout(timer);
    } else {
      setTimeout(() => setIsComplete(true), 500);
    }
  }, [progress]);

  if (isComplete) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-6"
      >
        <div className="absolute inset-0 bg-background/90 backdrop-blur-2xl" onClick={onClose} />
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          className="relative w-full max-w-md bg-surface border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl"
        >
          <div className="p-12 flex flex-col items-center text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", damping: 12, stiffness: 200, delay: 0.2 }}
              className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mb-8 shadow-[0_0_40px_rgba(34,197,94,0.3)]"
            >
              <CheckCircle2 size={48} className="text-white" />
            </motion.div>

            <h2 className="text-3xl font-bold text-white mb-2 italic">Charging Success</h2>
            <p className="text-slate-400 mb-8 font-medium">Session completed at {station.name}</p>

            <div className="w-full grid grid-cols-2 gap-4 mb-10">
              <div className="p-6 bg-white/5 rounded-3xl border border-white/5">
                <div className="text-slate-500 text-[10px] uppercase font-bold tracking-widest mb-1">Energy Delivered</div>
                <div className="text-2xl font-bold text-alabaster">{energy.toFixed(1)} kWh</div>
              </div>
              <div className="p-6 bg-white/5 rounded-3xl border border-white/5">
                <div className="text-slate-500 text-[10px] uppercase font-bold tracking-widest mb-1">Final Cost</div>
                <div className="text-2xl font-bold text-primary">${cost.toFixed(2)}</div>
              </div>
            </div>

            <div className="w-full flex flex-col gap-3">
              <button onClick={onClose} className="btn-premium py-4 font-bold tracking-wide">
                View Transaction History
              </button>
              <div className="flex gap-3">
                <button className="flex-1 py-3 bg-white/5 hover:bg-white/10 text-white rounded-2xl border border-white/10 flex items-center justify-center gap-2 text-sm font-bold transition-all">
                  <Download size={16} /> Receipt
                </button>
                <button className="flex-1 py-3 bg-white/5 hover:bg-white/10 text-white rounded-2xl border border-white/10 flex items-center justify-center gap-2 text-sm font-bold transition-all">
                  <Share2 size={16} /> Share
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-6"
    >
      <div className="absolute inset-0 bg-background/90 backdrop-blur-2xl" />
      
      <div className="relative w-full max-w-lg flex flex-col items-center">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute -top-12 right-0 text-slate-500 hover:text-white transition-colors"
        >
          <X size={32} />
        </button>

        {/* Circular Progress */}
        <div className="relative w-80 h-80 mb-12">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="160"
              cy="160"
              r="140"
              className="stroke-slate-800 fill-none"
              strokeWidth="4"
            />
            <motion.circle
              cx="160"
              cy="160"
              r="140"
              className="stroke-primary fill-none shadow-lg"
              strokeWidth="6"
              strokeDasharray="880"
              strokeDashoffset={880 - (880 * progress) / 100}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-primary mb-2"
            >
              <Zap size={48} fill="currentColor" />
            </motion.div>
            <span className="text-6xl font-black text-white italic tracking-tighter">{progress}%</span>
            <span className="text-slate-500 font-mono tracking-widest text-xs uppercase mt-2">Charging in progress</span>
          </div>
        </div>

        {/* Real-time Stats */}
        <div className="w-full grid grid-cols-3 gap-4">
          <div className="p-6 rounded-3xl bg-surface border border-white/5 items-center flex flex-col shadow-xl">
            <CreditCard size={20} className="text-primary mb-3" />
            <div className="text-[10px] text-slate-500 font-bold uppercase mb-1">Cost</div>
            <div className="text-xl font-bold text-white">${cost.toFixed(2)}</div>
          </div>
          <div className="p-6 rounded-3xl bg-surface border border-white/5 items-center flex flex-col shadow-xl">
            <Zap size={20} className="text-primary mb-3" />
            <div className="text-[10px] text-slate-500 font-bold uppercase mb-1">Energy</div>
            <div className="text-xl font-bold text-white">{energy.toFixed(1)} kWh</div>
          </div>
          <div className="p-6 rounded-3xl bg-surface border border-white/5 items-center flex flex-col shadow-xl">
            <div className="w-5 h-5 rounded-full border-2 border-primary border-t-transparent animate-spin mb-3" />
            <div className="text-[10px] text-slate-500 font-bold uppercase mb-1">Power</div>
            <div className="text-xl font-bold text-white">{station.power}</div>
          </div>
        </div>

        <motion.div
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="mt-12 text-slate-500 text-sm font-medium italic"
        >
          Ensuring optimal battery health...
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ChargingSimulation;
