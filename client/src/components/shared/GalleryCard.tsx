import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { GalleryItem } from '../../types';
import MediaPreview from './MediaPreview';

interface GalleryCardProps {
  item: GalleryItem;
  index: number;
  onLike?: (id: string, liked: boolean) => void;
}

const GalleryCard: React.FC<GalleryCardProps> = ({ item, index, onLike }) => {
  const [isLiked, setIsLiked] = useState(false);

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    const next = !isLiked;
    setIsLiked(next);
    onLike?.(item.id, next);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      className="group relative overflow-hidden rounded-2xl bg-white shadow-lg flex flex-col"
    >
      <Link to={`/gallery/${item.id}`} className="relative h-64 overflow-hidden block">
        <MediaPreview
          src={item.imageUrl}
          alt={item.title}
          type={item.type}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

        <span className="absolute top-4 left-4 px-3 py-1 bg-red-600 text-white text-xs font-medium rounded-full capitalize">
          {item.category}
        </span>

        <button
          onClick={handleLike}
          aria-label="Like tattoo"
          className="absolute top-4 right-4 p-2 bg-black/40 backdrop-blur-sm rounded-full hover:bg-black/60 transition-colors"
        >
          <Heart
            size={18}
            className={isLiked ? 'fill-red-500 text-red-500' : 'text-white'}
          />
        </button>
      </Link>

      <div className="p-5 flex-1 flex flex-col">
        <Link to={`/gallery/${item.id}`}>
          <h3 className="text-lg font-bold text-gray-900 mb-1 hover:text-red-600 transition-colors">
            {item.title}
          </h3>
        </Link>

        {item.description && (
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">{item.description}</p>
        )}

        {(item.tags || []).length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {item.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
          <span>{item.artistName ? `By ${item.artistName}` : new Date(item.createdAt).toLocaleDateString()}</span>
          <span className="inline-flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <Eye className="w-3.5 h-3.5" /> {item.views || 0}
            </span>
            <span className="inline-flex items-center gap-1">
              <Heart className="w-3.5 h-3.5" /> {(item.likes || 0) + (isLiked ? 1 : 0)}
            </span>
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default GalleryCard;
