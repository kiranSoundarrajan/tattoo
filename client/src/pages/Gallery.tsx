import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchGallery, setCategory } from '../store/slices/gallerySlice';
import { galleryApi } from '../api/services';
import { GALLERY_CATEGORIES } from '../utils/constants';
import GalleryCard from '../components/shared/GalleryCard';
import LoadingSpinner from '../components/ui/LoadingSpinner';

const Gallery: React.FC = () => {
  const dispatch = useAppDispatch();
  const { items, selectedCategory, loading } = useAppSelector((state) => state.gallery);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    dispatch(fetchGallery());
  }, [dispatch]);

  const categories = useMemo(() => {
    const map = new Map<string, string>();
    for (const c of GALLERY_CATEGORIES) map.set(c.value, c.label);
    for (const item of items) {
      const key = (item.category || '').toLowerCase();
      if (key && !map.has(key)) {
        map.set(key, key.charAt(0).toUpperCase() + key.slice(1));
      }
    }
    return Array.from(map, ([value, label]) => ({ value, label }));
  }, [items]);

  const filteredItems = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return items.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        (item.description || '').toLowerCase().includes(q) ||
        (item.tags || []).some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [items, selectedCategory, searchTerm]);

  const handleLike = (id: string, liked: boolean) => {
    galleryApi.toggleLike(id, liked).catch(() => undefined);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pb-20">
      <section className="bg-gradient-to-r from-gray-900 to-black text-white py-20">
        <div className="container mx-auto px-4 max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Our <span className="text-red-500">Gallery</span>
            </h1>
            <p className="text-xl text-gray-300">
              Explore our collection of tattoo artistry. Each piece tells a unique story.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-6 bg-white border-b border-gray-200 sticky top-20 z-10">
        <div className="container mx-auto px-4 flex flex-col lg:flex-row gap-4 lg:items-center justify-between">
          <div className="relative w-full lg:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search tattoos, styles, or tags..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500 text-sm"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => dispatch(setCategory(cat.value))}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  selectedCategory === cat.value
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 pt-12">
        {loading ? (
          <div className="py-16 flex justify-center">
            <LoadingSpinner />
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="text-center py-16 text-gray-500">
            No gallery items match your search.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item, idx) => (
              <GalleryCard key={item.id} item={item} index={idx} onLike={handleLike} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Gallery;
