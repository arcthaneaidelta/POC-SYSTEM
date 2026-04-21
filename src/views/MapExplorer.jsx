import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Navigation, Info, Clock, DollarSign, Battery, Star, X, MapPin } from 'lucide-react';
import { stations } from '../data/mockData';
import ChargingSimulation from '../components/ChargingSimulation';

// Fix for default Leaflet marker icons in React
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

const StationCard = ({ station, onSelect, active }) => (
  <motion.div
    whileHover={{ y: -5 }}
    onClick={() => onSelect(station)}
    className={`p-4 rounded-2xl cursor-pointer transition-all duration-300 border mb-4
      ${active ? 'bg-primary/20 border-primary shadow-lg shadow-primary/10' : 'bg-white/5 border-white/5 hover:bg-white/10'}`}
  >
    <div className="flex justify-between items-start mb-2">
      <div className="p-2 bg-primary/20 rounded-lg text-primary">
        <Zap size={16} fill="currentColor" />
      </div>
      <div className="flex items-center gap-1 text-xs font-bold text-yellow-500">
        <Star size={12} fill="currentColor" />
        {station.rating}
      </div>
    </div>
    <h3 className="font-bold text-alabaster text-sm mb-1 truncate">{station.name}</h3>
    <p className="text-slate-500 text-xs mb-3 flex items-center gap-1">
      <Navigation size={10} /> {station.distance} away
    </p>
    <div className="flex gap-2">
      <span className="text-[10px] font-bold px-2 py-1 bg-white/5 rounded-md text-slate-400 uppercase tracking-wider">
        {station.type}
      </span>
      <span className={`text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider
        ${station.status === 'available' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
        {station.status}
      </span>
    </div>
  </motion.div>
);

const MapExplorer = () => {
  const [selectedStation, setSelectedStation] = useState(null);
  const [isCharging, setIsCharging] = useState(false);

  return (
    <div className="flex h-full w-full relative">
      {/* Sidebar List */}
      <div className="w-84 h-full border-r border-white/5 flex flex-col bg-background/80 backdrop-blur-md z-10 shrink-0">
        <div className="p-6 border-b border-white/5">
          <h2 className="text-xl font-bold text-white mb-1 italic tracking-tight">Nearby Chargers</h2>
          <p className="text-slate-500 text-xs font-medium">8 stations found in Los Angeles</p>
        </div>
        <div className="flex-1 overflow-y-auto p-4 scrollbar-hide">
          {stations.map(s => (
            <StationCard 
              key={s.id} 
              station={s} 
              onSelect={setSelectedStation}
              active={selectedStation?.id === s.id}
            />
          ))}
        </div>
      </div>

      {/* Map View */}
      <div className="flex-1 h-full z-0 bg-slate-900 border-l border-white/10 relative overflow-hidden">
        <MapContainer 
          center={[34.0129, -118.4907]} 
          zoom={12} 
          className="h-full w-full"
          zoomControl={false}
        >
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          />
          {stations.map(s => (
            <Marker 
              key={s.id} 
              position={[s.lat, s.lng]}
              eventHandlers={{
                click: () => setSelectedStation(s)
              }}
            >
              <Popup className="premium-popup">
                <div className="p-2 font-sans font-bold text-slate-800">
                  {s.name}
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>

        {/* Float Controls */}
        <div className="absolute right-8 top-8 flex flex-col gap-3 z-20">
          <button className="p-3 bg-white/10 backdrop-blur-xl border border-white/10 rounded-xl text-white hover:bg-primary transition-all">
            <Navigation size={20} />
          </button>
          <button className="p-3 bg-white/10 backdrop-blur-xl border border-white/10 rounded-xl text-white hover:bg-primary transition-all">
            <Info size={20} />
          </button>
        </div>
      </div>

      {/* Details Side Panel */}
      <AnimatePresence>
        {selectedStation && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="absolute right-0 top-0 bottom-0 w-96 bg-surface/95 backdrop-blur-3xl border-l border-white/10 z-50 p-8 flex flex-col overflow-y-auto"
          >
            <button 
              onClick={() => setSelectedStation(null)}
              className="absolute top-6 right-6 text-slate-500 hover:text-white transition-colors"
            >
              <X size={24} />
            </button>

            <div className="mt-8 flex flex-col gap-6">
              <div>
                <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest mb-2">
                  <MapPin size={14} />
                  Station Details
                </div>
                <h2 className="text-3xl font-bold text-white leading-tight">{selectedStation.name}</h2>
                <p className="text-slate-400 text-sm mt-2">{selectedStation.address}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                  <div className="text-slate-500 text-[10px] uppercase font-bold tracking-wider mb-1">Status</div>
                  <div className={`text-sm font-bold flex items-center gap-2 ${selectedStation.status === 'available' ? 'text-green-500' : 'text-red-500'}`}>
                    <div className={`w-2 h-2 rounded-full ${selectedStation.status === 'available' ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]' : 'bg-red-500'}`} />
                    {selectedStation.status.toUpperCase()}
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                  <div className="text-slate-500 text-[10px] uppercase font-bold tracking-wider mb-1">Pricing</div>
                  <div className="text-sm font-bold text-alabaster">{selectedStation.price}</div>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-primary/10 border border-primary/20 space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-400">Connector Type</span>
                  <span className="text-white font-bold">{selectedStation.type}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-400">Max Power Output</span>
                  <span className="text-primary font-bold">{selectedStation.power}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-400">Available Stalls</span>
                  <span className="text-white font-bold">{selectedStation.stalls}</span>
                </div>
              </div>

              <div className="pt-4 space-y-4">
                <button 
                  onClick={() => setIsCharging(true)}
                  className="w-full btn-premium py-4 text-lg flex items-center justify-center gap-2 group"
                >
                  <Zap size={20} className="fill-current group-hover:scale-110 transition-transform" />
                  Start Charging
                </button>
                <button className="w-full py-4 text-slate-400 font-bold text-sm tracking-widest uppercase hover:text-white transition-colors border border-transparent hover:border-white/10 rounded-xl">
                  Add to Favorites
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Charging Flow Overlay */}
      <AnimatePresence>
        {isCharging && (
          <ChargingSimulation 
            station={selectedStation} 
            onClose={() => setIsCharging(false)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default MapExplorer;
