import React, { useState } from 'react';
import { tarianByRegion } from '../data/mockData';

const MapSection = () => {
  const [hoveredRegion, setHoveredRegion] = useState(null);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });

  const handleMouseEnter = (region, event) => {
    setHoveredRegion(region);
    const rect = event.currentTarget.getBoundingClientRect();
    setTooltipPosition({
      x: rect.left + rect.width / 2,
      y: rect.top
    });
  };

  const handleMouseLeave = () => {
    setHoveredRegion(null);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-primary to-blue-400 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-white mb-12">
          Jelajahi Tarian Nusantara
        </h2>
        
        <div className="bg-white rounded-2xl shadow-2xl p-8 relative">
          <div className="relative w-full h-96 bg-gray-100 rounded-xl overflow-hidden">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <rect width="100" height="100" fill="#e5e7eb" />
              
              <path d="M 10 10 L 25 10 L 30 20 L 25 30 L 15 35 L 10 25 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.3" />
              <text x="17" y="22" fontSize="2" fill="#374151">Sumatera</text>
              
              <path d="M 25 60 L 60 60 L 60 80 L 25 80 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.3" />
              <text x="38" y="71" fontSize="2" fill="#374151">Jawa</text>
              
              <path d="M 30 30 L 60 30 L 60 60 L 30 60 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.3" />
              <text x="40" y="46" fontSize="2" fill="#374151">Kalimantan</text>
              
              <path d="M 60 20 L 75 20 L 75 65 L 60 65 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.3" />
              <text x="65" y="43" fontSize="2" fill="#374151">Sulawesi</text>
              
              <path d="M 75 40 L 95 40 L 95 60 L 75 60 Z" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.3" />
              <text x="82" y="51" fontSize="2" fill="#374151">Papua</text>
              
              {Object.entries(tarianByRegion).map(([key, region]) => (
                <g key={key}>
                  <circle
                    cx={region.position.x}
                    cy={region.position.y}
                    r="2"
                    fill="#5f9ea0"
                    stroke="#ebcb8b"
                    strokeWidth="0.5"
                    className="cursor-pointer hover:fill-secondary transition-all duration-300"
                    onMouseEnter={(e) => handleMouseEnter(region, e)}
                    onMouseLeave={handleMouseLeave}
                  />
                  <circle
                    cx={region.position.x}
                    cy={region.position.y}
                    r="1"
                    fill="#ebcb8b"
                    className="pointer-events-none"
                  />
                </g>
              ))}
            </svg>
          </div>
          
          {hoveredRegion && (
            <div 
              className="fixed z-50 bg-white rounded-lg shadow-2xl p-4 border-2 border-secondary transform -translate-x-1/2 -translate-y-full -mt-4"
              style={{ 
                left: `${tooltipPosition.x}px`, 
                top: `${tooltipPosition.y}px`,
                minWidth: '200px'
              }}
            >
              <h3 className="font-bold text-primary text-lg mb-2">{hoveredRegion.name}</h3>
              <ul className="space-y-1">
                {hoveredRegion.dances.map((dance, index) => (
                  <li key={index} className="text-sm text-gray-700 flex items-center">
                    <span className="w-2 h-2 bg-secondary rounded-full mr-2"></span>
                    {dance}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default MapSection;
