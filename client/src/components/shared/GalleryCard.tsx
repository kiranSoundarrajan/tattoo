// src/components/shared/GalleryCard.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Eye, Share2 } from 'lucide-react';

interface GalleryCardItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: string; // Changed from GalleryCategory to string
  artistId?: string;
  artistName?: string;
  tags: string[];
  createdAt: string;
  updatedAt?: string;
}

interface GalleryCardProps {
  item: GalleryCardItem;
  index: number;
  onLike?: (id: string) => void;
  onView?: (id: string) => void;
}

const GalleryCard: React.FC<GalleryCardProps> = ({ 
  item, 
  index, 
  onLike, 
  onView 
}) => {
  const [isHovered, setIsHovered] = React.useState(false);
  const [isLiked, setIsLiked] = React.useState(false);

  const handleLike = () => {
    setIsLiked(!isLiked);
    onLike?.(item.id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ 
        duration: 0.5, 
        delay: index * 0.1,
        type: "spring",
        stiffness: 100 
      }}
      whileHover={{ y: -10 }}
      className="group relative overflow-hidden rounded-2xl bg-white shadow-lg"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden">
        <motion.img
          src={item.imageUrl}
          alt={item.title}
          className="w-full h-full object-cover"
          animate={{
            scale: isHovered ? 1.1 : 1,
          }}
          transition={{ duration: 0.6 }}
        />
        
        {/* Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"
        />
        
        {/* Actions */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ 
            y: isHovered ? 0 : 20, 
            opacity: isHovered ? 1 : 0 
          }}
          className="absolute top-4 right-4 flex space-x-2"
        >
          <button
            onClick={handleLike}
            className="p-2 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-colors"
          >
            <Heart 
              size={20} 
              className={isLiked ? 'fill-red-500 text-red-500' : 'text-white'} 
            />
          </button>
          <button
            onClick={() => onView?.(item.id)}
            className="p-2 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-colors"
          >
            <Eye size={20} className="text-white" />
          </button>
          <button className="p-2 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-colors">
            <Share2 size={20} className="text-white" />
          </button>
        </motion.div>
        
        {/* Category Badge */}
        <motion.span
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: index * 0.1 + 0.2 }}
          className="absolute top-4 left-4 px-3 py-1 bg-red-600 text-white text-xs font-medium rounded-full"
        >
          {item.category}
        </motion.span>
      </div>
      
      {/* Content */}
      <div className="p-6">
        <motion.h3
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: index * 0.1 + 0.3 }}
          className="text-xl font-bold text-gray-900 mb-2"
        >
          {item.title}
        </motion.h3>
        
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: index * 0.1 + 0.4 }}
          className="text-gray-600 text-sm mb-4 line-clamp-2"
        >
          {item.description}
        </motion.p>
        
        {/* Artist Info */}
        {item.artistName && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: index * 0.1 + 0.5 }}
            className="flex items-center justify-between pt-4 border-t border-gray-100"
          >
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gray-200 rounded-full" />
              <span className="text-sm font-medium text-gray-700">
                {item.artistName}
              </span>
            </div>
            <span className="text-xs text-gray-500">
              {new Date(item.createdAt).toLocaleDateString()}
            </span>
          </motion.div>
        )}
      </div>
      
      {/* Tags */}
      {item.tags.length > 0 && (
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: index * 0.1 + 0.6 }}
          className="px-6 pb-4 flex flex-wrap gap-2"
        >
          {item.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
            >
              #{tag}
            </span>
          ))}
        </motion.div>
      )}
    </motion.div>
  );
};

export default GalleryCard;