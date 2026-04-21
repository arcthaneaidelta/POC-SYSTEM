import React from 'react';
import { motion } from 'framer-motion';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { Zap, TrendingUp, Users, Activity, ToggleLeft as Toggle, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { usageStats, stations } from '../data/mockData';

const StatCard = ({ title, value, change, trend, icon: Icon, color }) => (
  <div className="p-6 rounded-3xl bg-surface border border-white/5 hover:border-white/10 transition-all duration-300">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-2xl ${color} bg-opacity-20`}>
        <Icon size={24} className={color.replace('bg-', 'text-')} />
      </div>
      <div className={`flex items-center gap-1 text-xs font-bold ${trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
        {trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
        {change}
      </div>
    </div>
    <div className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">{title}</div>
    <div className="text-3xl font-black text-white italic tracking-tighter">{value}</div>
  </div>
);

const AdminPanel = () => {
  return (
    <div className="p-8 space-y-8 pb-20">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 italic">Network Analytics</h1>
          <p className="text-slate-500 font-medium">Real-time performance across VoltEdge grid.</p>
        </div>
        <div className="flex gap-4">
          <button className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-bold text-sm tracking-wide hover:bg-white/10 transition-all">
            Export JSON
          </button>
          <button className="btn-premium px-8">
            Add New Hub
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Energy Delivered" 
          value="1,284 MWh" 
          change="+12.5%" 
          trend="up"
          icon={Zap} 
          color="bg-primary"
        />
        <StatCard 
          title="Active Sessions" 
          value="482" 
          change="+5.2%" 
          trend="up"
          icon={Activity} 
          color="bg-green-500"
        />
        <StatCard 
          title="Grid Efficiency" 
          value="98.2%" 
          change="-0.4%" 
          trend="down"
          icon={TrendingUp} 
          color="bg-yellow-500"
        />
        <StatCard 
          title="Unique Users" 
          value="12,401" 
          change="+22.1%" 
          trend="up"
          icon={Users} 
          color="bg-purple-500"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 p-8 rounded-[2.5rem] bg-surface border border-white/5 h-[450px] flex flex-col">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-xl font-bold text-white italic">Weekly Energy Consumption</h2>
            <div className="flex gap-2 p-1 bg-white/5 rounded-lg border border-white/5">
              <button className="px-3 py-1 text-[10px] font-bold uppercase bg-primary text-white rounded-md shadow-lg">Daily</button>
              <button className="px-3 py-1 text-[10px] font-bold uppercase text-slate-500 hover:text-white">Weekly</button>
            </div>
          </div>
          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={usageStats}>
                <defs>
                  <linearGradient id="colorEnergy" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="#64748b" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false}
                />
                <YAxis 
                  stroke="#64748b" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false}
                  tickFormatter={(value) => `${value}kWh`}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1A1C1E', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', color: '#fff' }}
                  itemStyle={{ color: '#3B82F6', fontWeight: 'bold' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="energy" 
                  stroke="#3B82F6" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorEnergy)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="p-8 rounded-[2.5rem] bg-surface border border-white/5 h-[450px] flex flex-col">
          <h2 className="text-xl font-bold text-white italic mb-8">Station Performance</h2>
          <div className="flex-1 space-y-6 overflow-y-auto pr-2 scrollbar-hide">
            {stations.map((s, idx) => (
              <div key={s.id} className="flex flex-col gap-3 group">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-xs font-black text-slate-500 group-hover:bg-primary/20 group-hover:text-primary transition-colors">
                      {idx + 1}
                    </div>
                    <span className="text-sm font-bold text-white truncate w-40">{s.name}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-mono text-slate-500">89% Load</span>
                    <button className="text-primary hover:text-white transition-colors">
                      <Toggle size={24} className="rotate-90" />
                    </button>
                  </div>
                </div>
                <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${80 + idx * 5}%` }}
                    className="h-full bg-primary"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
