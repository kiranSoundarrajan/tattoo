import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Award, Users, ArrowRight } from 'lucide-react';
import { useAppSelector } from '../../store/hooks';
import MediaPreview from '../shared/MediaPreview';

const FeaturedArtists: React.FC = () => {
  const { featuredArtists, artists } = useAppSelector((state) => state.artists);
  const displayArtists = (featuredArtists.length > 0 ? featuredArtists : artists).slice(0, 3);

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-red-600/20 text-red-600 text-sm font-medium mb-4">
            <Users className="w-4 h-4 mr-2" />
            Meet Our Masters
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Featured <span className="text-red-600">Artists</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Our award-winning tattoo artists bring years of experience and unique styles
          </p>
        </div>

        {displayArtists.length === 0 ? (
          <p className="text-center text-gray-500 py-8">
            No artists published yet. Check back soon!
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {displayArtists.map((artist, index) => (
              <motion.div
                key={artist.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
              >
                <Link to={`/artists/${artist.id}`} className="block">
                  <div className="relative h-64 overflow-hidden">
                    <MediaPreview
                      src={artist.imageUrl}
                      alt={artist.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    {artist.isFeatured && (
                      <div className="absolute top-4 left-4 px-3 py-1 bg-red-600 text-white text-xs font-medium rounded-full flex items-center">
                        <Award className="w-3 h-3 mr-1" />
                        Featured
                      </div>
                    )}
                  </div>
                </Link>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{artist.name}</h3>
                  <p className="text-gray-600 text-sm mb-3">{artist.title}</p>

                  <div className="flex items-center mb-4">
                    <Star className="w-4 h-4 fill-current text-yellow-400 mr-1" />
                    <span className="text-sm font-semibold text-gray-800">
                      {artist.rating || 5}.0
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {(artist.specialization || []).slice(0, 3).map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100 text-sm">
                    <span className="font-bold text-gray-900">
                      {artist.experience}+ yrs exp
                    </span>
                    <span className="font-bold text-red-600">
                      ${artist.hourlyRate || 200}/hr
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        <div className="text-center mt-12">
          <Link
            to="/artists"
            className="text-red-600 hover:text-red-700 font-medium inline-flex items-center"
          >
            View All Artists
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedArtists;
