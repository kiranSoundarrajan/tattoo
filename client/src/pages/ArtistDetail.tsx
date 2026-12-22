import React, { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Instagram, Star, Award, Calendar, DollarSign, Clock } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { clearCurrentArtist, fetchArtistById } from '../store/slices/artistSlice';
import { fetchGallery } from '../store/slices/gallerySlice';
import { resolveMediaUrl } from '../utils/media';
import GalleryCard from '../components/shared/GalleryCard';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import Button from '../components/ui/button';

const ArtistDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { currentArtist, loading } = useAppSelector((state) => state.artists);
  const { items: galleryItems } = useAppSelector((state) => state.gallery);

  useEffect(() => {
    if (id) {
      dispatch(fetchArtistById(id));
      dispatch(fetchGallery({ artistId: id }));
    }
    return () => {
      dispatch(clearCurrentArtist());
    };
  }, [dispatch, id]);

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  if (!currentArtist) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-3">Artist Not Found</h1>
          <p className="text-gray-600 mb-6">
            The artist you're looking for doesn't exist.
          </p>
          <Button
            onClick={() => navigate('/artists')}
            leftIcon={<ArrowLeft className="w-4 h-4" />}
          >
            Back to Artists
          </Button>
        </div>
      </div>
    );
  }

  const portfolio = galleryItems.filter((item) => item.artistId === currentArtist.id);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pb-20">
      <section className="bg-gradient-to-r from-gray-900 to-black text-white py-12">
        <div className="container mx-auto px-4">
          <Link
            to="/artists"
            className="inline-flex items-center text-gray-300 hover:text-white mb-8 text-sm"
          >
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Artists
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              {currentArtist.isFeatured && (
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-red-600/30 text-red-400 text-sm font-medium mb-4">
                  <Award className="w-4 h-4 mr-1.5" /> Featured Artist
                </div>
              )}
              <h1 className="text-4xl md:text-5xl font-bold mb-2">{currentArtist.name}</h1>
              <p className="text-xl text-gray-300 mb-5">{currentArtist.title}</p>
              <p className="text-gray-300 mb-6 leading-relaxed">{currentArtist.bio}</p>

              <div className="flex flex-wrap gap-2 mb-6">
                {currentArtist.specialization.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-full bg-white/10 text-white text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-6 text-sm text-gray-200 mb-8">
                <span className="inline-flex items-center gap-1.5">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  {currentArtist.rating || 5}.0 Rating
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-red-400" />
                  {currentArtist.experience}+ Years Experience
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <DollarSign className="w-4 h-4 text-green-400" />
                  ${currentArtist.hourlyRate || 200}/hr
                </span>
              </div>

              <div className="flex flex-wrap gap-4">
                <Link to={`/booking?artist=${currentArtist.id}`}>
                  <Button size="lg" leftIcon={<Calendar className="w-5 h-5" />}>
                    Book with {currentArtist.name.split(' ')[0]}
                  </Button>
                </Link>
                {currentArtist.instagram && (
                  <a
                    href={currentArtist.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 border border-white/30 rounded-lg hover:bg-white/10 transition-colors"
                  >
                    <Instagram className="w-5 h-5" /> Instagram
                  </a>
                )}
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden shadow-2xl max-h-[480px]">
              <img
                src={resolveMediaUrl(currentArtist.imageUrl)}
                alt={currentArtist.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 pt-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">
          Portfolio ({portfolio.length})
        </h2>
        {portfolio.length === 0 ? (
          <p className="text-gray-500">
            No portfolio pieces linked to this artist yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolio.map((item, idx) => (
              <GalleryCard key={item.id} item={item} index={idx} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default ArtistDetail;
