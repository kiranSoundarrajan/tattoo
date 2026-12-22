import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { useAppSelector } from '../../store/hooks';
import MediaPreview from '../shared/MediaPreview';

interface GalleryGridProps {
  limit?: number;
}

const GalleryGrid: React.FC<GalleryGridProps> = ({ limit = 8 }) => {
  const { items: galleryItems } = useAppSelector((state) => state.gallery);
  const featuredItems = galleryItems.slice(0, limit);

  return (
    <section className="py-20 bg-gray-900 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">
            Featured <span className="text-red-500">Gallery</span>
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Explore our latest tattoo creations from various styles and artists
          </p>
        </div>

        {featuredItems.length === 0 ? (
          <p className="text-center text-gray-400 py-8">
            No gallery items yet. Check back soon!
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="group relative overflow-hidden rounded-2xl"
              >
                <Link to={`/gallery/${item.id}`} className="block relative h-64">
                  <MediaPreview
                    src={item.imageUrl}
                    alt={item.title}
                    type={item.type}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-full group-hover:translate-y-0 transition-transform">
                    <h3 className="text-lg font-bold text-white mb-1">{item.title}</h3>
                    <p className="text-gray-300 text-xs capitalize mb-2">{item.category}</p>
                    <span className="inline-flex items-center text-red-400 text-sm">
                      View Details
                      <ExternalLink className="w-3.5 h-3.5 ml-1.5" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}

        <div className="text-center mt-12">
          <Link
            to="/gallery"
            className="inline-block px-8 py-3 bg-red-600 hover:bg-red-700 text-white font-medium rounded-full transition-colors"
          >
            View Complete Gallery
            {galleryItems.length > 0 ? ` (${galleryItems.length} items)` : ''}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default GalleryGrid;
