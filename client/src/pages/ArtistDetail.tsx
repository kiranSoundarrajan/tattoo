// src/pages/ArtistDetail.tsx
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  Instagram, 
  Facebook, 
  Twitter, 
  Mail, 
  Calendar,
  Star,
  Award,
  Clock,
  DollarSign,
  ChevronRight
} from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchArtistById, clearCurrentArtist } from '../store/slices/artistSlice';
import { fetchGallery } from '../store/slices/gallerySlice';
import Button from '../components/ui/button';
import GalleryCard from '../components/shared/GalleryCard';

const ArtistDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  
  const { currentArtist } = useAppSelector((state) => state.artists);
  const { items: galleryItems } = useAppSelector((state) => state.gallery);
  
  const [selectedTab, setSelectedTab] = useState<'portfolio' | 'reviews' | 'booking'>('portfolio');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');

  useEffect(() => {
    if (id) {
      dispatch(fetchArtistById(id));
      dispatch(fetchGallery());
    }

    return () => {
      dispatch(clearCurrentArtist());
    };
  }, [dispatch, id]);

  // Show loading state only if no artist data at all
  if (!currentArtist) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Artist Not Found</h1>
          <p className="text-gray-600 mb-6">The artist you're looking for doesn't exist.</p>
          <Button onClick={() => navigate('/artists')} leftIcon={<ArrowLeft className="w-5 h-5" />}>
            Back to Artists
          </Button>
        </div>
      </div>
    );
  }

  const artistPortfolio = galleryItems.filter(item => item.artistId === id);

  const reviews = [
    {
      id: 1,
      name: 'Sarah Johnson',
      date: '2024-01-15',
      rating: 5,
      comment: 'Alex created an amazing custom sleeve for me. His attention to detail is incredible!',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop',
    },
    {
      id: 2,
      name: 'Michael Chen',
      date: '2024-01-10',
      rating: 5,
      comment: 'Professional, clean, and an amazing artist. My Japanese sleeve is a masterpiece.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    },
    {
      id: 3,
      name: 'Emma Rodriguez',
      date: '2024-01-05',
      rating: 5,
      comment: 'Transformed my old tattoo into a beautiful cover-up. Couldn\'t be happier!',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    },
  ];

  const timeSlots = [
    '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', 
    '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM'
  ];

  const upcomingDates = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i);
    return date.toISOString().split('T')[0];
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-gray-900 to-black text-white">
        <div className="container mx-auto px-4 py-12">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-gray-300 hover:text-white mb-8"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Artists
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Artist Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-red-600/30 text-red-400 text-sm font-medium mb-6">
                <Award className="w-4 h-4 mr-2" />
                Featured Artist
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold mb-4">
                {currentArtist.name}
              </h1>
              
              <p className="text-2xl text-gray-300 mb-6">
                {currentArtist.title}
              </p>
              
              <div className="flex items-center space-x-6 mb-8">
                <div className="flex items-center">
                  <div className="flex text-yellow-400 mr-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>
                  <span className="font-bold">5.0</span>
                  <span className="text-gray-400 ml-1">(128 reviews)</span>
                </div>
                
                <div className="flex items-center text-gray-300">
                  <Clock className="w-5 h-5 mr-2" />
                  <span>{currentArtist.experience}+ years experience</span>
                </div>
              </div>
              
              <p className="text-gray-300 text-lg mb-8">
                {currentArtist.bio}
              </p>
              
              {/* Social Links */}
              <div className="flex space-x-4 mb-8">
                {currentArtist.instagram && (
                  <a
                    href={currentArtist.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                )}
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                >
                  <Twitter className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
              
              <Button
                size="lg"
                className="bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600"
                rightIcon={<Calendar className="w-5 h-5" />}
              >
                Book Appointment
              </Button>
            </motion.div>

            {/* Artist Image */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden">
                <img
                  src={currentArtist.imageUrl}
                  alt={currentArtist.name}
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                
                {/* Quick Stats */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                      <div className="text-2xl font-bold">150+</div>
                      <div className="text-sm text-gray-300">Tattoos Done</div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                      <div className="text-2xl font-bold">${currentArtist.hourlyRate || 200}</div>
                      <div className="text-sm text-gray-300">Per Hour</div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                      <div className="text-2xl font-bold">98%</div>
                      <div className="text-sm text-gray-300">Satisfaction</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Specializations */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Specializations</h2>
          <div className="flex flex-wrap gap-3">
            {currentArtist.specialization.map((skill, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className="px-6 py-3 bg-red-50 text-red-700 rounded-full font-medium hover:bg-red-100 transition-colors"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* Tabs Navigation */}
      <section className="border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex space-x-8">
            {[
              { id: 'portfolio', label: 'Portfolio', count: artistPortfolio.length },
              { id: 'reviews', label: 'Reviews', count: reviews.length },
              { id: 'booking', label: 'Booking', count: null },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedTab(tab.id as any)}
                className={`py-4 px-2 font-medium border-b-2 transition-colors ${
                  selectedTab === tab.id
                    ? 'border-red-600 text-red-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab.label}
                {tab.count !== null && (
                  <span className="ml-2 px-2 py-1 text-xs bg-gray-100 rounded-full">
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Tab Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {/* Portfolio Tab */}
          {selectedTab === 'portfolio' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {artistPortfolio.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {artistPortfolio.map((item, index) => (
                    <GalleryCard key={item.id} item={item} index={index} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="text-gray-400 mb-4">
                    <svg className="w-24 h-24 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">No portfolio items yet</h3>
                  <p className="text-gray-600">Check back soon for {currentArtist.name.split(' ')[0]}'s latest work</p>
                </div>
              )}
            </motion.div>
          )}

          {/* Reviews Tab */}
          {selectedTab === 'reviews' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="max-w-4xl">
                {/* Rating Summary */}
                <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <div className="text-5xl font-bold text-gray-900 mb-2">5.0</div>
                      <div className="flex items-center mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
                        ))}
                      </div>
                      <div className="text-gray-600">Based on 128 reviews</div>
                    </div>
                    <Button>Write a Review</Button>
                  </div>
                </div>

                {/* Reviews List */}
                <div className="space-y-6">
                  {reviews.map((review) => (
                    <div key={review.id} className="bg-white rounded-xl shadow-sm p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center">
                          <img
                            src={review.avatar}
                            alt={review.name}
                            className="w-12 h-12 rounded-full mr-4"
                          />
                          <div>
                            <h4 className="font-bold text-gray-900">{review.name}</h4>
                            <div className="flex items-center text-gray-600 text-sm">
                              <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                              <span>{review.rating}.0</span>
                              <span className="mx-2">•</span>
                              <span>{new Date(review.date).toLocaleDateString()}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <p className="text-gray-700">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Booking Tab */}
          {selectedTab === 'booking' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-4xl"
            >
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Book an Appointment</h3>
                <p className="text-gray-600 mb-8">
                  Schedule a consultation or tattoo session with {currentArtist.name.split(' ')[0]}
                </p>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Left Column - Booking Info */}
                  <div className="lg:col-span-2">
                    {/* Service Selection */}
                    <div className="mb-8">
                      <h4 className="font-bold text-gray-900 mb-4">Select Service</h4>
                      <div className="space-y-3">
                        {[
                          { name: 'Consultation', price: 0, duration: '30 min' },
                          { name: 'Custom Tattoo', price: 200, duration: '2-6 hours' },
                          { name: 'Flash Tattoo', price: 150, duration: '1-3 hours' },
                          { name: 'Cover-up', price: 300, duration: '3-8 hours' },
                        ].map((service, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-red-500 transition-colors cursor-pointer"
                          >
                            <div>
                              <div className="font-medium text-gray-900">{service.name}</div>
                              <div className="flex items-center text-gray-600 text-sm mt-1">
                                <Clock className="w-4 h-4 mr-1" />
                                {service.duration}
                              </div>
                            </div>
                            <div className="flex items-center">
                              {service.price === 0 ? (
                                <span className="font-bold text-green-600">Free</span>
                              ) : (
                                <>
                                  <DollarSign className="w-4 h-4 text-gray-600" />
                                  <span className="font-bold text-gray-900">{service.price}</span>
                                  <span className="text-gray-600 text-sm ml-1">/hour</span>
                                </>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Date Selection */}
                    <div className="mb-8">
                      <h4 className="font-bold text-gray-900 mb-4">Select Date</h4>
                      <div className="grid grid-cols-7 gap-2">
                        {upcomingDates.map((date) => {
                          const dateObj = new Date(date);
                          const isSelected = selectedDate === date;
                          return (
                            <button
                              key={date}
                              onClick={() => setSelectedDate(date)}
                              className={`p-3 rounded-lg text-center ${
                                isSelected
                                  ? 'bg-red-600 text-white'
                                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                              }`}
                            >
                              <div className="text-sm font-medium">
                                {dateObj.toLocaleDateString('en-US', { weekday: 'short' })}
                              </div>
                              <div className="text-lg font-bold">
                                {dateObj.getDate()}
                              </div>
                              <div className="text-xs">
                                {dateObj.toLocaleDateString('en-US', { month: 'short' })}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Time Selection */}
                    {selectedDate && (
                      <div className="mb-8">
                        <h4 className="font-bold text-gray-900 mb-4">Select Time</h4>
                        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                          {timeSlots.map((time) => (
                            <button
                              key={time}
                              onClick={() => setSelectedTime(time)}
                              className={`p-3 rounded-lg text-center ${
                                selectedTime === time
                                  ? 'bg-red-600 text-white'
                                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                              }`}
                            >
                              {time}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right Column - Booking Summary */}
                  <div>
                    <div className="bg-gray-50 rounded-xl p-6 sticky top-8">
                      <h4 className="font-bold text-gray-900 mb-6">Booking Summary</h4>
                      
                      <div className="space-y-4 mb-6">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Artist:</span>
                          <span className="font-medium">{currentArtist.name.split(' ')[0]}</span>
                        </div>
                        
                        {selectedDate && (
                          <div className="flex justify-between">
                            <span className="text-gray-600">Date:</span>
                            <span className="font-medium">
                              {new Date(selectedDate).toLocaleDateString('en-US', {
                                weekday: 'short',
                                month: 'short',
                                day: 'numeric'
                              })}
                            </span>
                          </div>
                        )}
                        
                        {selectedTime && (
                          <div className="flex justify-between">
                            <span className="text-gray-600">Time:</span>
                            <span className="font-medium">{selectedTime}</span>
                          </div>
                        )}
                      </div>
                      
                      <div className="pt-6 border-t border-gray-200">
                        <div className="flex justify-between mb-2">
                          <span className="text-gray-600">Hourly Rate:</span>
                          <span className="font-bold">${currentArtist.hourlyRate || 200}/hour</span>
                        </div>
                        
                        <div className="flex justify-between mb-6">
                          <span className="text-gray-600">Estimated Total:</span>
                          <span className="text-2xl font-bold text-red-600">$200-600</span>
                        </div>
                        
                        <Button
                          disabled={!selectedDate || !selectedTime}
                          className="w-full"
                          size="lg"
                        >
                          Confirm Booking
                        </Button>
                        
                        <p className="text-xs text-gray-500 text-center mt-4">
                          A $50 deposit is required to secure your appointment
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-black text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">
              Ready to Work with {currentArtist.name.split(' ')[0]}?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Book your appointment today and start your tattoo journey with an award-winning artist
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                size="lg"
                className="bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600"
                rightIcon={<ChevronRight className="w-5 h-5" />}
              >
                Book Now
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10"
              >
                Call to Discuss: (123) 456-7890
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ArtistDetail;