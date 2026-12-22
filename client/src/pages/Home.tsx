import React, { useEffect } from 'react';
import { useAppDispatch } from '../store/hooks';
import { fetchGallery } from '../store/slices/gallerySlice';
import { fetchArtists, fetchFeaturedArtists } from '../store/slices/artistSlice';
import HeroSection from '../components/sections/HeroSection';
import FeaturedArtists from '../components/sections/FeaturedArtists';
import GalleryGrid from '../components/sections/GalleryGrid';
import ServicesSection from '../components/sections/ServicesSection';
import Testimonials from '../components/sections/Testimonials';
import CTA from '../components/sections/CTA';

const Home: React.FC = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchGallery());
    dispatch(fetchArtists());
    dispatch(fetchFeaturedArtists());
  }, [dispatch]);

  return (
    <div className="min-h-screen">
      <HeroSection />
      <ServicesSection />
      <FeaturedArtists />
      <GalleryGrid limit={8} />
      <Testimonials />
      <CTA />
    </div>
  );
};

export default Home;
