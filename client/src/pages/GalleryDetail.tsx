// src/pages/GalleryDetail.tsx
import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  Heart, 
  Share2, 
  Download, 
  Calendar, 
  User, 
  Tag, 
  Eye,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchGalleryItem, clearCurrentItem } from '../store/slices/gallerySlice';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import Button from '../components/ui/button';
import { getCategoryColor, getCategoryIcon, formatDate } from '../utils/constants';

const GalleryDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { currentItem, loading, items: galleryItems } = useAppSelector((state) => state.gallery);
  
  const [isLiked, setIsLiked] = React.useState(false);
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);

  useEffect(() => {
    if (id) {
      dispatch(fetchGalleryItem(id));
    }

    return () => {
      dispatch(clearCurrentItem());
    };
  }, [dispatch, id]);

  const findRelatedItems = () => {
    if (!currentItem) return [];
    return galleryItems
      .filter(item => 
        item.id !== currentItem.id && 
        (item.category === currentItem.category || 
         item.tags.some(tag => currentItem.tags.includes(tag)))
      )
      .slice(0, 4);
  };

  const relatedItems = findRelatedItems();

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  if (!currentItem) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Tattoo Not Found</h1>
          <p className="text-gray-600 mb-6">The tattoo you're looking for doesn't exist.</p>
          <Link to="/gallery">
            <Button leftIcon={<ArrowLeft className="w-5 h-5" />}>
              Back to Gallery
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const categoryColor = getCategoryColor(currentItem.category);
  const CategoryIcon = getCategoryIcon(currentItem.category);

  // Mock images for gallery
  const galleryImages = [
    currentItem.imageUrl,
    'https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?auto=format&fit=crop&w=800',
    'https://images.unsplash.com/photo-1596363503557-58f56bb8d5c9?auto=format&fit=crop&w=800',
  ];

  // Default values if views/likes are not provided
  const views = currentItem.views || 1200; // 1.2k
  const likes = currentItem.likes || 456;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Navigation */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Gallery
          </button>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setIsLiked(!isLiked)}
              className={`p-2 rounded-full ${isLiked ? 'bg-red-50 text-red-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
            </button>
            <button className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200">
              <Share2 className="w-5 h-5" />
            </button>
            <button className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200">
              <Download className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div>
            {/* Main Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative rounded-2xl overflow-hidden bg-gray-100 mb-4"
            >
              <img
                src={galleryImages[currentImageIndex]}
                alt={currentItem.title}
                className="w-full h-[500px] object-cover"
              />
              
              {/* Navigation Arrows */}
              {galleryImages.length > 1 && (
                <>
                  <button
                    onClick={() => setCurrentImageIndex(prev => 
                      prev === 0 ? galleryImages.length - 1 : prev - 1
                    )}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-white"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setCurrentImageIndex(prev => 
                      prev === galleryImages.length - 1 ? 0 : prev + 1
                    )}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-white"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
              
              {/* Image Counter */}
              {galleryImages.length > 1 && (
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 px-3 py-1 rounded-full bg-black/60 text-white text-sm">
                  {currentImageIndex + 1} / {galleryImages.length}
                </div>
              )}
            </motion.div>

            {/* Thumbnails */}
            {galleryImages.length > 1 && (
              <div className="flex space-x-2 overflow-x-auto pb-2">
                {galleryImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 ${
                      currentImageIndex === index 
                        ? 'border-red-500' 
                        : 'border-transparent'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`Thumbnail ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {/* Category & Title */}
            <div className="mb-6">
              <div className="flex items-center space-x-3 mb-4">
                <span className={`${categoryColor} text-white px-3 py-1 rounded-full text-sm font-bold flex items-center`}>
                  <span className="mr-1">{CategoryIcon}</span>
                  {currentItem.category}
                </span>
                <span className="text-gray-500 text-sm">
                  {formatDate(currentItem.createdAt)}
                </span>
              </div>
              
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                {currentItem.title}
              </h1>
              
              <p className="text-gray-600 text-lg">
                {currentItem.description}
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <Eye className="w-6 h-6 text-gray-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">
                  {(views > 1000 ? `${(views/1000).toFixed(1)}k` : views.toLocaleString())}
                </div>
                <div className="text-sm text-gray-600">Views</div>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <Heart className="w-6 h-6 text-gray-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">
                  {likes.toLocaleString()}
                </div>
                <div className="text-sm text-gray-600">Likes</div>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <Calendar className="w-6 h-6 text-gray-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">
                  {formatDate(currentItem.createdAt).split(' ')[2]}
                </div>
                <div className="text-sm text-gray-600">Created</div>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <User className="w-6 h-6 text-gray-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">
                  {currentItem.artistName?.split(' ')[0] || 'Artist'}
                </div>
                <div className="text-sm text-gray-600">Artist</div>
              </div>
            </div>

            {/* Tags */}
            <div className="mb-8">
              <div className="flex items-center mb-4">
                <Tag className="w-5 h-5 text-gray-600 mr-2" />
                <h3 className="font-bold text-gray-900">Tags</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {currentItem.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Artist Info */}
            {currentItem.artistId && (
              <div className="mb-8">
                <h3 className="font-bold text-gray-900 mb-4">Tattoo Artist</h3>
                <div className="flex items-center p-4 bg-gray-50 rounded-xl">
                  <div className="w-16 h-16 rounded-full bg-gray-300 mr-4" />
                  <div>
                    <h4 className="font-bold text-gray-900">{currentItem.artistName}</h4>
                    <p className="text-gray-600 text-sm mb-2">Specializes in {currentItem.category}</p>
                    <Link
                      to={`/artists/${currentItem.artistId}`}
                      className="text-red-600 hover:text-red-700 text-sm font-medium"
                    >
                      View Artist Profile →
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4">
              <Button
                variant="primary"
                className="flex-1 min-w-[200px]"
              >
                Book Similar Design
              </Button>
              <Button
                variant="outline"
                className="flex-1 min-w-[200px]"
              >
                Request Consultation
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Related Tattoos */}
        {relatedItems.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-20"
          >
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900">
                Related Tattoos
              </h2>
              <Link to="/gallery" className="text-red-600 hover:text-red-700 font-medium">
                View All →
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedItems.map((item) => (
                <Link
                  key={item.id}
                  to={`/gallery/${item.id}`}
                  className="group"
                >
                  <div className="relative rounded-xl overflow-hidden bg-gray-100 mb-3">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <h3 className="font-bold text-gray-900 group-hover:text-red-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600">{item.category}</p>
                </Link>
              ))}
            </div>
          </motion.div>
        )}

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-20 bg-gradient-to-r from-gray-900 to-black rounded-2xl p-12 text-center text-white"
        >
          <h2 className="text-3xl font-bold mb-4">
            Inspired by This Design?
          </h2>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Work with our artists to create your own custom version or get a similar tattoo
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              size="lg"
              className="bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600"
            >
              Book Consultation
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10"
            >
              Contact Artist
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default GalleryDetail;