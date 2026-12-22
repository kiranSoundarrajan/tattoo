import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, Award, Star, Calendar } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchArtists } from '../store/slices/artistSlice';
import { resolveMediaUrl } from '../utils/media';
import ArtistCard from '../components/shared/ArtistCard';
import LoadingSpinner from '../components/ui/LoadingSpinner';

const Artists: React.FC = () => {
  const dispatch = useAppDispatch();
  const { artists, loading } = useAppSelector((state) => state.artists);

  useEffect(() => {
    dispatch(fetchArtists());
  }, [dispatch]);

  const featuredArtist = artists.find((a) => a.isFeatured) || artists[0];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pb-20">
      <section className="py-20 text-center container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-red-600/20 text-red-600 text-sm font-medium mb-6">
            <Users className="w-4 h-4 mr-2" />
            Meet Our Talented Team
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Master <span className="text-red-600">Artists</span>
          </h1>
          <p className="text-xl text-gray-600">
            Each artist brings unique expertise and style to create your perfect tattoo
          </p>
        </motion.div>
      </section>

      <section className="container mx-auto px-4 mb-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border text-center">
          <Award className="w-6 h-6 mx-auto text-red-600 mb-2" />
          <div className="text-3xl font-bold text-gray-900">15+</div>
          <div className="text-gray-600 text-sm">Award Wins</div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border text-center">
          <Users className="w-6 h-6 mx-auto text-blue-600 mb-2" />
          <div className="text-3xl font-bold text-gray-900">{artists.length}</div>
          <div className="text-gray-600 text-sm">Professional Artists</div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border text-center">
          <Star className="w-6 h-6 mx-auto text-green-600 mb-2" />
          <div className="text-3xl font-bold text-gray-900">4.9</div>
          <div className="text-gray-600 text-sm">Average Rating</div>
        </div>
      </section>

      {featuredArtist && (
        <section className="container mx-auto px-4 mb-16">
          <div className="bg-gradient-to-r from-gray-900 to-black rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">
            <div className="p-10 lg:p-12 text-white flex flex-col justify-center">
              <div className="inline-flex w-fit items-center px-3 py-1 rounded-full bg-red-600/30 text-red-400 text-sm font-medium mb-4">
                <Star className="w-4 h-4 mr-1.5" /> Featured Artist
              </div>
              <h2 className="text-4xl font-bold mb-2">{featuredArtist.name}</h2>
              <p className="text-lg text-gray-300 mb-4">{featuredArtist.title}</p>
              <p className="text-gray-400 mb-6">{featuredArtist.bio}</p>
              <div className="flex flex-wrap gap-3">
                <Link
                  to={`/artists/${featuredArtist.id}`}
                  className="px-6 py-3 bg-red-600 hover:bg-red-700 rounded-lg font-medium transition-colors"
                >
                  View Profile
                </Link>
                <Link
                  to={`/booking?artist=${featuredArtist.id}`}
                  className="px-6 py-3 border border-white/30 hover:bg-white/10 rounded-lg font-medium inline-flex items-center gap-2 transition-colors"
                >
                  <Calendar className="w-4 h-4" /> Book Session
                </Link>
              </div>
            </div>
            <div className="h-80 lg:h-auto">
              <img
                src={resolveMediaUrl(featuredArtist.imageUrl)}
                alt={featuredArtist.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>
      )}

      <section className="container mx-auto px-4">
        {loading ? (
          <div className="py-16 flex justify-center">
            <LoadingSpinner />
          </div>
        ) : artists.length === 0 ? (
          <div className="text-center py-16 text-gray-500">
            No artists available yet. Check back soon!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {artists.map((artist, index) => (
              <ArtistCard key={artist.id} artist={artist} index={index} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Artists;
