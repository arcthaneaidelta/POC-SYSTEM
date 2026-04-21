import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Map as MapIcon, 
  BarChart3, 
  User, 
  Zap, 
  Settings, 
  Menu, 
  X, 
  Bell,
  Search,
  ChevronRight
} from 'lucide-react';
import MapExplorer from '../views/MapExplorer';
import AdminPanel from '../views/AdminPanel';
import ProfileView from '../views/ProfileView';

const SidebarItem = ({ icon: Icon, label, active, onClick, isOpen }) => (
  <button
    onClick={onClick}
    title={!isOpen ? label : ''}
    className={`w-full flex items-center transition-all duration-300 group relative
      ${active ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-400 hover:text-white hover:bg-white/5'}
      ${isOpen ? 'gap-3 px-4 py-3 rounded-xl' : 'justify-center p-3 rounded-2xl'}`}
  >
    <Icon size={isOpen ? 20 : 22} className={active ? 'text-white' : 'group-hover:text-primary transition-colors'} />
    <AnimatePresence mode="popLayout">
      {isOpen && (
        <motion.span 
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          className="font-medium text-sm tracking-wide whitespace-nowrap overflow-hidden"
        >
          {label}
        </motion.span>
      )}
    </AnimatePresence>
    {active && isOpen && (
      <motion.div 
        layoutId="activeTab"
        className="ml-auto w-1 h-4 bg-white rounded-full"
      />
    )}
  </button>
);

const DashboardLayout = () => {
  const [activeTab, setActiveTab] = useState('explorer');
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  const renderContent = () => {
    switch (activeTab) {
      case 'explorer': return <MapExplorer />;
      case 'admin': return <AdminPanel />;
      case 'profile': return <ProfileView />;
      default: return <MapExplorer />;
    }
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden font-sans">
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: isSidebarOpen ? 260 : 80 }}
        className="glass border-r border-white/5 flex flex-col z-50 h-full relative"
      >
        <div className={`p-6 mb-4 flex items-center transition-all duration-300 ${isSidebarOpen ? 'gap-3' : 'justify-center'}`}>
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg shadow-primary/20">
            <Zap size={18} className="text-white fill-current" />
          </div>
          <AnimatePresence>
            {isSidebarOpen && (
              <motion.span 
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                className="font-bold text-xl tracking-tight text-white whitespace-nowrap overflow-hidden"
              >
                VoltEdge
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <SidebarItem 
            icon={MapIcon} 
            label="Map Explorer" 
            isOpen={isSidebarOpen}
            active={activeTab === 'explorer'} 
            onClick={() => setActiveTab('explorer')}
          />
          <SidebarItem 
            icon={BarChart3} 
            label="Analytics" 
            isOpen={isSidebarOpen}
            active={activeTab === 'admin'} 
            onClick={() => setActiveTab('admin')}
          />
          <SidebarItem 
            icon={User} 
            label="My Profile" 
            isOpen={isSidebarOpen}
            active={activeTab === 'profile'} 
            onClick={() => setActiveTab('profile')}
          />
        </nav>

        <div className="p-4 border-t border-white/5 space-y-2">
          <SidebarItem icon={Settings} label="Settings" isOpen={isSidebarOpen} onClick={() => {}} />
          <motion.div 
            layout
            className={`mt-4 rounded-2xl bg-primary/10 border border-primary/20 overflow-hidden transition-all duration-300 ${isSidebarOpen ? 'p-4' : 'p-2 flex justify-center'}`}
          >
            {isSidebarOpen ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2 text-xs">
                <p className="text-primary font-bold">PRO ACCOUNT</p>
                <p className="text-slate-400">Unlock unlimited ultra-fast charging.</p>
                <button className="w-full mt-2 bg-primary text-white py-2 rounded-lg font-medium hover:bg-primary-dark transition-colors">
                  Upgrade
                </button>
              </motion.div>
            ) : (
              <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all cursor-pointer">
                <Zap size={18} />
              </div>
            )}
          </motion.div>
        </div>
      </motion.aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col relative h-full overflow-hidden">
        {/* Header */}
        <header className="h-20 border-b border-white/5 flex items-center justify-between px-8 bg-background/50 backdrop-blur-md z-40">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(!isSidebarOpen)}
              className="text-slate-400 hover:text-white transition-colors"
            >
              <Menu size={22} />
            </button>
            <div className="relative group max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary transition-colors" size={18} />
              <input 
                placeholder="Search stations, cities, types..."
                className="bg-white/5 border border-white/5 rounded-xl pl-10 pr-4 py-2 w-72 focus:w-96 focus:outline-none focus:border-primary/50 focus:bg-white/10 transition-all duration-300 text-sm text-alabaster"
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button className="relative text-slate-400 hover:text-white transition-colors">
              <Bell size={22} />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-background" />
            </button>
            <div className="flex items-center gap-3 pl-6 border-l border-white/10">
              <div className="text-right">
                <p className="text-sm font-medium text-white italic">Alexander Volt</p>
                <p className="text-xs text-primary font-bold uppercase tracking-wider">Premium Member</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-slate-800 border border-white/10 overflow-hidden shadow-lg">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alexander" alt="Avatar" />
              </div>
            </div>
          </div>
        </header>

        {/* View Content */}
        <div className="flex-1 relative overflow-auto scrollbar-hide">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.02, y: -10 }}
              transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
              className="h-full w-full"
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
