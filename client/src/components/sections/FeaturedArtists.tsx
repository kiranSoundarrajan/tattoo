// src/components/sections/FeaturedArtists.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { Star, Award, Users, ArrowRight } from 'lucide-react';
import { useAppSelector } from '../../store/hooks';

const FeaturedArtists: React.FC = () => {
  const { artists } = useAppSelector((state) => state.artists);
  
  const featuredArtists = artists.slice(0, 3);

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-red-600/20 text-red-600 text-sm font-medium mb-4">
            <Users className="w-4 h-4 mr-2" />
            Meet Our Masters
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Featured <span className="text-red-600">Artists</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Our award-winning tattoo artists bring years of experience and unique styles to create your perfect design
          </p>
        </div>

        {/* Artists Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredArtists.map((artist, index) => (
            <motion.div
              key={artist.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
            >
              {/* Artist Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={artist.imageUrl}
                  alt={artist.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                {/* Badge */}
                {artist.isFeatured && (
                  <div className="absolute top-4 left-4 px-3 py-1 bg-red-600 text-white text-xs font-medium rounded-full flex items-center">
                    <Award className="w-3 h-3 mr-1" />
                    Featured
                  </div>
                )}
              </div>

              {/* Artist Info */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {artist.name}
                </h3>
                <p className="text-gray-600 text-sm mb-3">{artist.title}</p>
                
                {/* Rating */}
                <div className="flex items-center mb-4">
                  <div className="flex text-yellow-400 mr-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">5.0 (128 reviews)</span>
                </div>

                {/* Specializations */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {artist.specialization.slice(0, 3).map((skill, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="text-center">
                    <div className="text-lg font-bold text-gray-900">
                      {artist.experience}+
                    </div>
                    <div className="text-xs text-gray-600">Years</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-gray-900">
                      ${artist.hourlyRate || 200}
                    </div>
                    <div className="text-xs text-gray-600">Per Hour</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-gray-900">
                      98%
                    </div>
                    <div className="text-xs text-gray-600">Satisfaction</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="text-red-600 hover:text-red-700 font-medium flex items-center justify-center mx-auto">
            View All Artists
            <ArrowRight className="w-4 h-4 ml-2" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedArtists;