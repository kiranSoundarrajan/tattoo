// src/pages/Gallery.tsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchGallery, fetchGalleryByCategory, setCategory } from '../store/slices/gallerySlice';
import { GALLERY_CATEGORIES } from '../utils/constants';
import GalleryCard from '../components/shared/GalleryCard';
import Button from '../components/ui/button';
import { Filter, Grid, List, Search } from 'lucide-react';

const Gallery: React.FC = () => {
  const dispatch = useAppDispatch();
  const { items: galleryItems, selectedCategory } = useAppSelector((state) => state.gallery);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAllCategories, setShowAllCategories] = useState(false);

  useEffect(() => {
    dispatch(fetchGallery());
  }, [dispatch]);

  const handleCategoryChange = (category: string) => {
    dispatch(setCategory(category));
    if (category === 'all') {
      dispatch(fetchGallery());
    } else {
      dispatch(fetchGalleryByCategory(category));
    }
  };

  const filteredItems = galleryItems.filter(item =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // Filter GALLERY_CATEGORIES based on available items
  const availableCategories = [...new Set(galleryItems.map(item => item.category))];
  const filteredCategories = GALLERY_CATEGORIES.filter(category => 
    category.value === 'all' || availableCategories.includes(category.value)
  );

  // Limit displayed categories initially
  const displayedCategories = showAllCategories 
    ? filteredCategories 
    : filteredCategories.slice(0, 8);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <section className="bg-gradient-to-r from-gray-900 to-black text-white py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Our <span className="text-red-500">Gallery</span>
            </h1>
            <p className="text-xl text-gray-300">
              Explore our collection of tattoo artistry. Each piece tells a unique story.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters & Controls */}
      <section className="py-8 bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Search */}
            <div className="w-full md:w-auto relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search tattoos, styles, or tags..."
                className="w-full md:w-96 pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* View Toggle */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded transition-colors ${
                    viewMode === 'grid' 
                      ? 'bg-white shadow text-red-600' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Grid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded transition-colors ${
                    viewMode === 'list' 
                      ? 'bg-white shadow text-red-600' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>

              <Button
                variant="outline"
                leftIcon={<Filter className="w-4 h-4" />}
                className="hidden md:flex"
                onClick={() => {
                  console.log('Open filters');
                }}
              >
                Filters
              </Button>
            </div>
          </div>

          {/* Category Filters */}
          <div className="mt-6">
            <div className="flex flex-wrap gap-2 pb-2">
              {displayedCategories.map((category) => (
                <button
                  key={category.value}
                  onClick={() => handleCategoryChange(category.value)}
                  className={`px-4 py-2 rounded-full whitespace-nowrap transition-all duration-200 ${
                    selectedCategory === category.value
                      ? 'bg-red-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:text-gray-900'
                  }`}
                >
                  {category.label}
                </button>
              ))}
              
              {filteredCategories.length > 8 && !showAllCategories && (
                <button
                  onClick={() => setShowAllCategories(true)}
                  className="px-4 py-2 rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200 whitespace-nowrap"
                >
                  + More
                </button>
              )}
              
              {showAllCategories && filteredCategories.length > 8 && (
                <button
                  onClick={() => setShowAllCategories(false)}
                  className="px-4 py-2 rounded-full bg-gray-100 text-red-600 hover:bg-gray-200 whitespace-nowrap"
                >
                  Show Less
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {/* Results Count */}
          <div className="mb-8">
            <p className="text-gray-600">
              Showing <span className="font-bold">{filteredItems.length}</span> tattoos
              {selectedCategory !== 'all' && ` in ${selectedCategory}`}
              {searchTerm && ` matching "${searchTerm}"`}
            </p>
          </div>

          {/* Gallery Grid */}
          {filteredItems.length > 0 ? (
            <div className={`
              ${viewMode === 'grid' 
                ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8' 
                : 'space-y-8 max-w-5xl mx-auto'
              }
            `}>
              {filteredItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <GalleryCard 
                    item={item} 
                    index={index}
                    onView={(id) => {
                      window.location.href = `/gallery/${id}`;
                    }}
                    onLike={(id) => {
                      console.log('Like item:', id);
                    }}
                  />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="text-gray-400 mb-4">
                <svg className="w-24 h-24 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">No tattoos found</h3>
              <p className="text-gray-600 max-w-md mx-auto mb-6">
                {searchTerm 
                  ? `No tattoos found matching "${searchTerm}". Try a different search term.`
                  : selectedCategory !== 'all'
                  ? `No tattoos found in ${selectedCategory} category. Try selecting a different category.`
                  : 'No tattoos available at the moment. Please check back later.'
                }
              </p>
              <Button
                onClick={() => {
                  setSearchTerm('');
                  dispatch(setCategory('all'));
                  dispatch(fetchGallery());
                }}
                className="mt-2"
              >
                Clear Filters & Show All
              </Button>
            </div>
          )}

          {/* Load More */}
          {filteredItems.length > 0 && filteredItems.length % 20 === 0 && (
            <div className="text-center mt-12">
              <Button 
                variant="outline" 
                className="px-8 py-3"
                onClick={() => {
                  console.log('Load more items');
                }}
              >
                Load More Tattoos
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-black text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Inspired by Our Work?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Schedule a consultation to discuss your custom tattoo design with our award-winning artists
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              size="lg"
              className="bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600"
              onClick={() => window.location.href = '/contact'}
            >
              Book Your Consultation
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10"
              onClick={() => window.location.href = '/artists'}
            >
              View Artist Profiles
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;