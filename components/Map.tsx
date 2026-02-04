
import React, { useEffect, useState } from 'react';
import { MapPin, Navigation } from 'lucide-react';
import { Location, Driver, OrderStatus } from '../types';

interface MapProps {
  pickup?: Location;
  destination?: Location;
  driver?: Driver;
  status?: OrderStatus;
}

const Map: React.FC<MapProps> = ({ pickup, destination, driver, status }) => {
  const [driverPos, setDriverPos] = useState({ top: 40, left: 40 });

  // Simulate driver movement if active
  useEffect(() => {
    if (status === OrderStatus.ARRIVING || status === OrderStatus.ON_WAY) {
      const interval = setInterval(() => {
        setDriverPos(prev => ({
          top: prev.top + (Math.random() - 0.5) * 2,
          left: prev.left + (Math.random() - 0.5) * 2
        }));
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [status]);

  return (
    <div className="relative w-full h-full bg-slate-200 overflow-hidden">
      {/* Grid Pattern to look like a map */}
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)',
        backgroundSize: '24px 24px'
      }} />
      
      {/* Simulated Roads */}
      <div className="absolute top-1/2 w-full h-12 bg-slate-300 -translate-y-1/2" />
      <div className="absolute left-1/2 h-full w-12 bg-slate-300 -translate-x-1/2" />
      <div className="absolute top-1/4 w-full h-8 bg-slate-300" />
      <div className="absolute left-1/4 h-full w-8 bg-slate-300" />

      {/* Locations */}
      {pickup && (
        <div 
          className="absolute transition-all duration-500" 
          style={{ top: '60%', left: '30%' }}
        >
          <div className="flex flex-col items-center">
            <div className="bg-white px-2 py-1 rounded shadow-md mb-1 text-[10px] font-bold whitespace-nowrap">
              Jemput di sini
            </div>
            <MapPin className="text-blue-600 fill-blue-600" size={32} />
          </div>
        </div>
      )}

      {destination && (
        <div 
          className="absolute transition-all duration-500" 
          style={{ top: '20%', left: '70%' }}
        >
          <div className="flex flex-col items-center">
            <div className="bg-white px-2 py-1 rounded shadow-md mb-1 text-[10px] font-bold whitespace-nowrap">
              {destination.name}
            </div>
            <MapPin className="text-red-600 fill-red-600" size={32} />
          </div>
        </div>
      )}

      {/* Driver */}
      {driver && (
        <div 
          className="absolute transition-all duration-1000" 
          style={{ top: `${driverPos.top}%`, left: `${driverPos.left}%` }}
        >
          <div className="flex flex-col items-center">
            <div className="bg-green-500 p-2 rounded-full shadow-lg ring-4 ring-green-100 animate-pulse-soft">
              <Navigation className="text-white fill-white rotate-45" size={20} />
            </div>
          </div>
        </div>
      )}

      {/* Legend / Info */}
      {!status && (
        <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur p-2 rounded-lg text-[10px] shadow-sm">
          Menampilkan area Jakarta Selatan
        </div>
      )}
    </div>
  );
};

export default Map;
