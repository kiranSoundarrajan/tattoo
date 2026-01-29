// src/pages/Artists.tsx
import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchArtists } from '../store/slices/artistSlice';
import ArtistCard from '../components/shared/ArtistCard';
import { Users, Award, Star, Calendar } from 'lucide-react';

const Artists: React.FC = () => {
  const dispatch = useAppDispatch();
  const { artists } = useAppSelector((state) => state.artists);

  useEffect(() => {
    dispatch(fetchArtists());
  }, [dispatch]);

  const featuredArtist = artists.find(artist => artist.isFeatured) || artists[0];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-red-600/20 text-red-600 text-sm font-medium mb-6">
              <Users className="w-4 h-4 mr-2" />
              Meet Our Talented Team
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Master <span className="text-red-600">Artists</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Each artist brings unique expertise and style to create your perfect tattoo
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-red-100 text-red-600 mb-4">
                <Award className="w-6 h-6" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">15+</div>
              <div className="text-gray-600">Award Wins</div>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 text-blue-600 mb-4">
                <Users className="w-6 h-6" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{artists.length}</div>
              <div className="text-gray-600">Professional Artists</div>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-100 text-green-600 mb-4">
                <Star className="w-6 h-6" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">4.9</div>
              <div className="text-gray-600">Average Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Artist */}
      {featuredArtist && (
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="bg-gradient-to-r from-gray-900 to-black rounded-3xl overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="p-12">
                  <div className="inline-flex items-center px-3 py-1 rounded-full bg-red-600/30 text-red-400 text-sm font-medium mb-6">
                    <Star className="w-4 h-4 mr-2" />
                    Featured Artist
                  </div>
                  
                  <h2 className="text-4xl font-bold text-white mb-4">
                    {featuredArtist.name}
                  </h2>
                  <p className="text-xl text-gray-300 mb-2">
                    {featuredArtist.title}
                  </p>
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="flex items-center text-yellow-400">
                      <Star className="w-5 h-5 fill-current" />
                      <Star className="w-5 h-5 fill-current" />
                      <Star className="w-5 h-5 fill-current" />
                      <Star className="w-5 h-5 fill-current" />
                      <Star className="w-5 h-5 fill-current" />
                      <span className="ml-2 text-white">5.0</span>
                    </div>
                    <div className="text-gray-400">
                      {featuredArtist.experience}+ years experience
                    </div>
                  </div>
                  
                  <p className="text-gray-300 mb-8">
                    {featuredArtist.bio}
                  </p>
                  
                  <div className="flex flex-wrap gap-3 mb-8">
                    {featuredArtist.specialization.map((skill, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-white/10 text-white rounded-full text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  
                  <button className="px-8 py-3 bg-red-600 hover:bg-red-700 text-white font-medium rounded-full transition-colors">
                    Book with {featuredArtist.name.split(' ')[0]}
                  </button>
                </div>
                
                <div className="relative h-96 lg:h-auto">
                  <img
                    src={featuredArtist.imageUrl}
                    alt={featuredArtist.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-gray-900/50 to-transparent lg:hidden" />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* All Artists */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-2">
                All Artists
              </h2>
              <p className="text-gray-600">
                Browse our full team of talented tattoo artists
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {artists.map((artist, index) => (
              <ArtistCard key={artist.id} artist={artist} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Booking CTA */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-black text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-600/20 text-red-400 mb-6">
              <Calendar className="w-8 h-8" />
            </div>
            
            <h2 className="text-4xl font-bold mb-6">
              Ready to Work with Our Artists?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Schedule a free consultation to discuss your tattoo ideas with our artists
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              <button className="px-8 py-3 bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 text-white font-medium rounded-full transition-all">
                Book Consultation
              </button>
              <button className="px-8 py-3 border border-white/30 hover:bg-white/10 text-white font-medium rounded-full transition-colors">
                View Availability
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Artists;