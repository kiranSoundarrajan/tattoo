import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Heart, Eye, Calendar, User, Tag, Box } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { clearCurrentItem, fetchGalleryItem } from '../store/slices/gallerySlice';
import { galleryApi } from '../api/services';
import { resolveMediaUrl } from '../utils/media';
import { formatDate, getCategoryColor } from '../utils/helpers';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import Button from '../components/ui/button';

const GalleryDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { currentItem, loading } = useAppSelector((state) => state.gallery);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);

  useEffect(() => {
    if (id) dispatch(fetchGalleryItem(id));
    return () => {
      dispatch(clearCurrentItem());
    };
  }, [dispatch, id]);

  useEffect(() => {
    if (currentItem) setLikeCount(currentItem.likes || 0);
  }, [currentItem]);

  const handleToggleLike = async () => {
    if (!currentItem) return;
    const next = !liked;
    setLiked(next);
    try {
      const result = await galleryApi.toggleLike(currentItem.id, next);
      setLikeCount(result.likes);
    } catch {
      setLiked(!next);
    }
  };

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  if (!currentItem) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-3">Tattoo Not Found</h1>
          <Button onClick={() => navigate('/gallery')} leftIcon={<ArrowLeft className="w-4 h-4" />}>
            Back to Gallery
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-10">
      <div className="container mx-auto px-4 max-w-6xl">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-8 text-sm"
        >
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Gallery
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-white rounded-3xl shadow-xl overflow-hidden p-6 lg:p-10">
          <div className="rounded-2xl overflow-hidden bg-gray-100 max-h-[540px]">
            {currentItem.type === 'video' ? (
              <video
                src={resolveMediaUrl(currentItem.imageUrl)}
                controls
                className="w-full h-full object-cover"
              />
            ) : (
              <img
                src={resolveMediaUrl(currentItem.imageUrl)}
                alt={currentItem.title}
                className="w-full h-full object-cover"
              />
            )}
          </div>

          <div className="flex flex-col">
            <span
              className={`w-fit px-3 py-1 rounded-full text-xs font-semibold capitalize mb-4 ${getCategoryColor(
                currentItem.category
              )}`}
            >
              {currentItem.category}
            </span>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {currentItem.title}
            </h1>

            {currentItem.description && (
              <p className="text-gray-600 leading-relaxed mb-6">
                {currentItem.description}
              </p>
            )}

            <div className="space-y-3 text-sm text-gray-600 mb-6">
              {currentItem.artistName && (
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-red-500" />
                  Artist:{' '}
                  <Link
                    to={`/artists/${currentItem.artistId}`}
                    className="font-semibold text-gray-900 hover:text-red-600"
                  >
                    {currentItem.artistName}
                  </Link>
                </div>
              )}
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-red-500" />
                Posted {formatDate(currentItem.createdAt)}
              </div>
              <div className="flex items-center gap-5 pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <Eye className="w-4 h-4" /> {currentItem.views || 0} views
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Heart className="w-4 h-4 text-red-500" /> {likeCount} likes
                </span>
              </div>
            </div>

            {(currentItem.tags || []).length > 0 && (
              <div className="flex flex-wrap gap-2 mb-8">
                {currentItem.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 px-2.5 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                  >
                    <Tag className="w-3 h-3" /> {tag}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-auto flex flex-wrap gap-3">
              <Link to="/booking" className="flex-1 min-w-[160px]">
                <Button className="w-full" size="lg">
                  Book Similar Tattoo
                </Button>
              </Link>
              {currentItem.type !== 'video' && (
                <Link to={`/preview-3d?design=${currentItem.id}`}>
                  <Button
                    variant="outline"
                    size="lg"
                    leftIcon={<Box className="w-5 h-5" />}
                  >
                    Preview in 3D
                  </Button>
                </Link>
              )}
              <Button
                variant="outline"
                size="lg"
                onClick={handleToggleLike}
                leftIcon={
                  <Heart className={`w-5 h-5 ${liked ? 'fill-red-500 text-red-500' : ''}`} />
                }
              >
                {liked ? 'Liked' : 'Like'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GalleryDetail;
