import React from 'react';
import { motion } from 'framer-motion';
import { 
  Zap, 
  MapPin, 
  Calendar, 
  CreditCard, 
  ChevronRight, 
  PlusCircle, 
  Battery, 
  Car, 
  Award,
  History
} from 'lucide-react';
import { userProfile } from '../data/mockData';

const HistoryItem = ({ item }) => (
  <div className="flex items-center justify-between p-6 bg-white/5 rounded-3xl border border-white/5 hover:bg-white/10 transition-all duration-300 group">
    <div className="flex items-center gap-6">
      <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center text-primary">
        <Zap size={24} fill="currentColor" />
      </div>
      <div>
        <h4 className="text-white font-bold tracking-tight">{item.station}</h4>
        <div className="flex items-center gap-4 text-xs text-slate-500 font-medium mt-1">
          <span className="flex items-center gap-1"><Calendar size={12} /> {item.date}</span>
          <span className="flex items-center gap-1"><History size={12} /> {item.energy} delivered</span>
        </div>
      </div>
    </div>
    <div className="flex items-center gap-6">
      <div className="text-right">
        <p className="text-white font-black italic">{item.cost}</p>
        <p className="text-[10px] text-green-500 font-bold uppercase tracking-widest mt-1">Paid via Mastercard</p>
      </div>
      <button className="p-3 rounded-xl bg-white/5 text-slate-500 group-hover:text-white group-hover:bg-primary transition-all">
        <ChevronRight size={18} />
      </button>
    </div>
  </div>
);

const ProfileView = () => {
  return (
    <div className="p-8 space-y-8 max-w-6xl mx-auto pb-20">
      <div className="flex items-center justify-between mb-12">
        <div className="flex items-center gap-8">
          <div className="relative">
            <div className="w-32 h-32 rounded-[2.5rem] bg-slate-800 border-2 border-primary overflow-hidden p-1 shadow-2xl">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alexander" alt="Alexander" className="w-full h-full rounded-[2rem]" />
            </div>
            <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-primary rounded-2xl flex items-center justify-center border-4 border-background text-white shadow-lg">
              <PlusCircle size={20} />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-4xl font-black text-white italic tracking-tighter">{userProfile.name}</h1>
              <span className="px-3 py-1 bg-primary/20 text-primary text-[10px] font-black uppercase tracking-widest rounded-lg border border-primary/20">Pro Member</span>
            </div>
            <p className="text-slate-500 font-medium mt-2 flex items-center gap-2 italic">
              Member since Jan 2024 <span className="w-1 h-1 bg-slate-700 rounded-full" /> 2,450 XP
            </p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="p-4 rounded-3xl bg-surface border border-white/5 text-center px-10">
            <div className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-1 italic">Saved CO2</div>
            <div className="text-2xl font-black text-green-500 italic">42.5kg</div>
          </div>
          <div className="p-4 rounded-3xl bg-surface border border-white/5 text-center px-10">
            <div className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-1 italic">Free Sessions</div>
            <div className="text-2xl font-black text-primary italic">2 left</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Vehicle & Status */}
        <div className="space-y-6">
          <div className="p-8 rounded-[2.5rem] bg-surface border border-white/5 space-y-8">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-white italic">Active Vehicle</h3>
              <button className="text-primary text-xs font-bold uppercase">Change</button>
            </div>
            
            <div className="flex flex-col items-center py-6">
              <Car size={64} className="text-primary mb-6 animate-pulse-slow" />
              <h4 className="text-2xl font-black text-white tracking-tight">{userProfile.car}</h4>
              <p className="text-slate-500 text-sm font-medium uppercase tracking-widest mt-1">VIN: ...87XL2</p>
            </div>

            <div className="space-y-6">
              <div>
                <div className="flex justify-between mb-3 text-xs font-bold italic tracking-wide">
                  <span className="text-slate-400">BATTERY LEVEL</span>
                  <span className="text-white">{userProfile.battery}%</span>
                </div>
                <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden border border-white/5">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${userProfile.battery}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-primary to-green-500 shadow-[0_0_15px_rgba(59,130,246,0.3)]"
                  />
                </div>
              </div>
              
              <div className="flex justify-between p-6 bg-white/5 rounded-3xl border border-white/5">
                <div className="flex items-center gap-3">
                  <Battery size={20} className="text-primary" />
                  <span className="text-sm font-bold text-white italic">Estimated Range</span>
                </div>
                <span className="text-xl font-black text-primary italic">{userProfile.range}</span>
              </div>
            </div>
          </div>

          <div className="p-8 rounded-[2.5rem] bg-primary border border-white/10 text-white flex justify-between items-center group cursor-pointer overflow-hidden relative">
             <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[0%] transition-transform duration-500" />
             <div className="relative">
               <h4 className="font-black italic text-lg leading-tight">Link New EV</h4>
               <p className="text-white/60 text-xs font-bold uppercase tracking-widest">Connect via Bluetooth/API</p>
             </div>
             <Award size={32} className="relative opacity-50" />
          </div>
        </div>

        {/* Right Column: Sessions History */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xl font-bold text-white italic flex items-center gap-3">
              <History size={20} className="text-primary" /> Recent Sessions
            </h3>
            <button className="text-slate-500 text-xs font-bold uppercase hover:text-white transition-colors">See all</button>
          </div>
          
          <div className="space-y-4">
            {userProfile.history.map((h, i) => (
              <HistoryItem key={i} item={h} />
            ))}
            
            <div className="p-8 border-2 border-dashed border-white/5 rounded-[2.5rem] flex flex-col items-center justify-center text-slate-500 gap-3 group hover:border-primary/30 transition-all cursor-pointer">
              <div className="p-3 rounded-2xl bg-white/5 group-hover:text-primary transition-colors">
                <PlusCircle size={24} />
              </div>
              <p className="text-sm font-bold uppercase tracking-widest italic">Add missing session</p>
            </div>
          </div>

          <div className="p-8 rounded-[2.5rem] bg-surface border border-white/5">
            <h3 className="text-lg font-bold text-white italic mb-6">Linked Payment Methods</h3>
            <div className="flex gap-4">
              <div className="flex-1 p-6 bg-white/5 rounded-3xl border border-primary/50 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-8 bg-[#1434CB] rounded-lg flex items-center justify-center text-white font-black italic shadow-lg">VISA</div>
                  <div>
                    <p className="text-white font-bold">•••• 4821</p>
                    <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Default</p>
                  </div>
                </div>
                <CreditCard size={18} className="text-primary" />
              </div>
              <div className="flex-1 p-6 bg-white/5 rounded-3xl border border-white/5 flex items-center justify-between opacity-50 grayscale">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-8 bg-black rounded-lg border border-white/20 flex items-center justify-center text-white font-bold text-xs italic">Apple Pay</div>
                  <p className="text-white font-bold">Alexander's iPhone</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileView;
