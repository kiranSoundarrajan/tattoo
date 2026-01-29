import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Star, Instagram, Award } from 'lucide-react';
import { Artist } from '../../api/services';

interface ArtistCardProps {
  artist: Artist;
  index: number;
}

const ArtistCard: React.FC<ArtistCardProps> = ({ artist, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
    >
      {/* Artist Image */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={artist.imageUrl}
          alt={artist.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
        />
        {artist.isFeatured && (
          <div className="absolute top-4 left-4 px-3 py-1 bg-red-600 text-white text-xs font-bold rounded-full flex items-center">
            <Award className="w-3 h-3 mr-1" />
            Featured
          </div>
        )}
      </div>

      {/* Artist Info */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <div>
            <h3 className="text-xl font-bold text-gray-900">{artist.name}</h3>
            <p className="text-gray-600 text-sm">{artist.title}</p>
          </div>
          {artist.instagram && (
            <a
              href={artist.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-pink-600 transition-colors"
            >
              <Instagram className="w-5 h-5" />
            </a>
          )}
        </div>

        {/* Specialization */}
        <div className="flex flex-wrap gap-2 mb-4">
          {artist.specialization.slice(0, 3).map((skill, idx) => (
            <span
              key={idx}
              className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
            >
              {skill}
            </span>
          ))}
          {artist.specialization.length > 3 && (
            <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
              +{artist.specialization.length - 3}
            </span>
          )}
        </div>

        {/* Experience & Rating */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <div className="flex text-yellow-400">
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
            </div>
            <span className="ml-2 text-sm font-medium text-gray-900">
              {artist.rating || 5.0}
            </span>
          </div>
          <div className="text-sm text-gray-600">
            {artist.experience}+ years
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Link
            to={`/artists/${artist.id}`}
            className="flex-1 px-4 py-2 bg-gray-900 text-white text-center font-medium rounded-lg hover:bg-black transition-colors"
          >
            View Profile
          </Link>
          <button className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors">
            Book Now
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ArtistCard;