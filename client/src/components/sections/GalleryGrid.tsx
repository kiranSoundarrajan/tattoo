// src/components/sections/GalleryGrid.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { useAppSelector } from '../../store/hooks';

interface GalleryGridProps {
  limit?: number; // Add this prop
}

const GalleryGrid: React.FC<GalleryGridProps> = ({ limit = 6 }) => {
  const { items: galleryItems } = useAppSelector((state) => state.gallery);
  
  const featuredItems = galleryItems.slice(0, limit); // Use limit prop

  return (
    <section className="py-20 bg-gray-900 text-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">
            Featured <span className="text-red-500">Gallery</span>
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Explore our latest tattoo creations from various styles and artists
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"> {/* Changed to 4 columns */}
          {featuredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Overlay Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-300 text-sm mb-3">{item.category}</p>
                  <button className="flex items-center text-red-400 hover:text-red-300">
                    View Details
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button - Only show if there are more items than limit */}
        {galleryItems.length > limit && (
          <div className="text-center mt-12">
            <button className="px-8 py-3 bg-red-600 hover:bg-red-700 text-white font-medium rounded-full transition-colors">
              View Complete Gallery ({galleryItems.length} items)
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default GalleryGrid;