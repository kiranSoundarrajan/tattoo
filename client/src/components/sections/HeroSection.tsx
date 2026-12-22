import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useAppSelector } from '../../store/hooks';
import MediaPreview from '../shared/MediaPreview';
import Button from '../ui/button';

const HeroSection: React.FC = () => {
  const home = useAppSelector((state) => state.content.content?.home);

  const badgeText = home?.badgeText || 'Award-Winning Studio';
  const heroTitle = home?.heroTitle || 'Transform Your';
  const heroHighlight = home?.heroHighlight || 'Skin Into Art';
  const heroSubtitle =
    home?.heroSubtitle ||
    'Experience premium tattoo artistry in a sterile, professional environment. Our award-winning artists specialize in custom designs that tell your story.';
  const heroImageUrl = home?.heroImageUrl || '/images/hero-tattoo.jpg';
  const stats = home?.stats || [
    { value: '15+', label: 'Years Experience' },
    { value: '5K+', label: 'Tattoos Done' },
    { value: '98%', label: 'Client Satisfaction' },
  ];

  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-red-600/20 text-red-600 font-medium mb-6">
              <Sparkles className="w-4 h-4 mr-2" />
              {badgeText}
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
              {heroTitle}{' '}
              <span className="bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent">
                {heroHighlight}
              </span>
            </h1>

            <p className="text-xl text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0">
              {heroSubtitle}
            </p>

            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <Link to="/booking">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600"
                  rightIcon={<ArrowRight className="w-5 h-5" />}
                >
                  Book Consultation
                </Button>
              </Link>
              <Link to="/gallery">
                <Button size="lg" variant="outline">
                  View Gallery
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-6 mt-12">
              {stats.map((stat, idx) => (
                <div key={idx} className="text-center lg:text-left">
                  <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-gray-600 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <MediaPreview
                src={heroImageUrl}
                alt="Tattoo studio showcase"
                className="w-full h-[460px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                <div className="flex items-center">
                  <div className="w-11 h-11 rounded-full bg-red-100 flex items-center justify-center text-red-600 mr-3">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 text-sm">Featured Artists</div>
                    <div className="text-xs text-gray-600">Booking Open Now</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
