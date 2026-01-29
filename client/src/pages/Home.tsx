// src/pages/Home.tsx
import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAppDispatch } from '../store/hooks';
import { fetchGallery } from '../store/slices/gallerySlice';
import { fetchFeaturedArtists } from '../store/slices/artistSlice';
import HeroSection from '../components/sections/HeroSection';
import FeaturedArtists from '../components/sections/FeaturedArtists';
import GalleryGrid from '../components/sections/GalleryGrid';
import ServicesSection from '../components/sections/ServicesSection';
import Testimonials from '../components/sections/Testimonials';
import CTA from '../components/sections/CTA';
import { Lock } from 'lucide-react';

const Home: React.FC = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchGallery());
    dispatch(fetchFeaturedArtists());
  }, [dispatch]);

  return (
    <div className="min-h-screen">
      {/* Floating Admin Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="fixed bottom-6 right-6 z-50"
      >
        <a
          href="/admin/login"
          className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-gray-800 to-black text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
        >
          <Lock className="w-4 h-4" />
          <span className="text-sm font-medium">Admin Panel</span>
        </a>
      </motion.div>

      {/* Hero Section */}
      <HeroSection />
      
      {/* Animated Background Elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-r from-ink-primary-500/10 to-ink-dark-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [0, -90, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-r from-ink-dark-500/10 to-ink-primary-500/10 rounded-full blur-3xl"
        />
      </div>
      
      {/* Main Content */}
      <div className="relative z-10">
        {/* Services */}
        <ServicesSection />
        
        {/* Featured Artists */}
        <FeaturedArtists />
        
        {/* Gallery Preview */}
        <GalleryGrid limit={8} />
        
        {/* Testimonials */}
        <Testimonials />
        
        {/* Call to Action */}
        <CTA />
      </div>
    </div>
  );
};

export default Home;