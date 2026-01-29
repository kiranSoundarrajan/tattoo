import React from 'react';
import { MapPin, Navigation, ExternalLink } from 'lucide-react';

interface MapProps {
  address?: string;
  title?: string;
}

const Map: React.FC<MapProps> = ({ 
  address = "123 Ink Street, Art City, AC 12345",
  title = "Ink Masters Tattoo Studio"
}) => {
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;

  return (
    <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl overflow-hidden shadow-2xl">
      {/* Map Header */}
      <div className="p-6 border-b border-gray-800">
        <div className="flex items-center mb-4">
          <div className="w-12 h-12 rounded-full bg-red-600/20 flex items-center justify-center mr-4">
            <MapPin className="w-6 h-6 text-red-400" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">{title}</h3>
            <p className="text-gray-400 text-sm">Find us easily</p>
          </div>
        </div>
      </div>

      {/* Map Visualization */}
      <div className="relative h-64 bg-gradient-to-r from-gray-800 to-gray-900">
        {/* Simulated map with location marker */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative">
            {/* Map grid */}
            <div className="grid grid-cols-3 gap-2">
              {[...Array(9)].map((_, i) => (
                <div key={i} className="w-16 h-16 bg-gray-700/50 rounded" />
              ))}
            </div>
            
            {/* Location marker */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="animate-pulse">
                <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center shadow-lg">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-1">
                  <div className="w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-red-600" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Address overlay */}
        <div className="absolute bottom-4 left-0 right-0 text-center">
          <p className="text-white font-medium">{address}</p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-3">
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center px-6 py-3 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors group"
        >
          <Navigation className="w-5 h-5 mr-2 group-hover:animate-pulse" />
          Get Directions
        </a>
        <a
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center px-6 py-3 bg-gray-800 text-white rounded-lg font-medium hover:bg-gray-700 transition-colors group"
        >
          <ExternalLink className="w-5 h-5 mr-2" />
          Open in Maps
        </a>
      </div>

      {/* Additional Info */}
      <div className="p-4 bg-gray-900/50 text-center">
        <p className="text-gray-400 text-sm">
          Free parking available • Wheelchair accessible
        </p>
      </div>
    </div>
  );
};

export default Map;