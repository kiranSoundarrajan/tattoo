// src/pages/Booking.tsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { SubmitHandler } from 'react-hook-form';
import { CheckCircle } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchArtists } from '../store/slices/artistSlice';
import Button from '../components/ui/button';

// Define a local Artist interface that matches your data structure
interface Artist {
  id: string;
  name: string;
  // Make these optional if they might not exist in your API response
  image?: string;
  specialty?: string;
  hourlyRate?: number;
}

interface BookingFormData {
  artistId: string;
  service: string;
  date: string;
  time: string;
  duration: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  location: string;
  description: string;
  agreeTerms: boolean;
}

const schema = yup.object().shape({
  artistId: yup.string().required('Please select an artist'),
  service: yup.string().required('Please select a service'),
  date: yup.string().required('Please select a date'),
  time: yup.string().required('Please select a time'),
  duration: yup.number().required('Duration is required').min(1, 'Minimum duration is 1 hour'),
  firstName: yup.string().required('First name is required').min(2, 'First name must be at least 2 characters'),
  lastName: yup.string().required('Last name is required').min(2, 'Last name must be at least 2 characters'),
  email: yup.string().required('Email is required').email('Invalid email address'),
  phone: yup.string().required('Phone number is required'),
  location: yup.string().required('Please select a body location'),
  description: yup.string().required('Please describe your tattoo idea').min(20, 'Please provide more details'),
  agreeTerms: yup.boolean().oneOf([true], 'You must agree to the terms and conditions').required(),
});

const Booking: React.FC = () => {
  const dispatch = useAppDispatch();
  const { artists } = useAppSelector((state) => state.artists);
  
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [estimatedCost, setEstimatedCost] = useState<number>(0);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<BookingFormData>({
    resolver: yupResolver(schema),
    defaultValues: {
      duration: 2,
      agreeTerms: false,
    },
    mode: 'onChange',
  });

  const watchDuration = watch('duration');
  const watchArtist = watch('artistId');
  const watchService = watch('service');
  const watchDate = watch('date');
  const watchTime = watch('time');
  const watchLocation = watch('location');
  const watchFirstName = watch('firstName');
  const watchLastName = watch('lastName');
  const watchEmail = watch('email');
  const watchPhone = watch('phone');
  const watchDescription = watch('description');
  const watchAgreeTerms = watch('agreeTerms');

  useEffect(() => {
    dispatch(fetchArtists());
  }, [dispatch]);

  useEffect(() => {
    const baseRate = 200;
    // Cast artist to our local Artist type to access properties safely
    const selectedArtist = artists.find(a => a.id === watchArtist) as Artist | undefined;
    const artistRate = selectedArtist?.hourlyRate || baseRate;
    const calculatedCost = artistRate * watchDuration;
    setEstimatedCost(calculatedCost);
  }, [watchArtist, watchDuration, artists]);

  const services = [
    { id: 'consultation', name: 'Free Consultation', price: 0, duration: '30 min' },
    { id: 'custom', name: 'Custom Tattoo', price: 200, duration: '2-6 hours' },
    { id: 'flash', name: 'Flash Tattoo', price: 150, duration: '1-3 hours' },
    { id: 'coverup', name: 'Cover-up', price: 300, duration: '3-8 hours' },
    { id: 'touchup', name: 'Touch-up', price: 50, duration: '30-90 min' },
  ];

  const timeSlots = [
    '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', 
    '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM'
  ];

  const locations = [
    'Arm', 'Forearm', 'Shoulder', 'Back', 'Chest',
    'Leg', 'Thigh', 'Calf', 'Hand', 'Foot',
    'Rib', 'Neck', 'Other'
  ];

  const upcomingDates = Array.from({ length: 14 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i + 1);
    return {
      value: date.toISOString().split('T')[0],
      display: date.toLocaleDateString('en-US', { 
        weekday: 'short',
        month: 'short',
        day: 'numeric'
      }),
      full: date.toLocaleDateString('en-US', { 
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric'
      }),
    };
  });

  const handleDateSelect = (date: string) => {
    setValue('date', date, { shouldValidate: true });
  };

  const handleArtistSelect = (artistId: string) => {
    setValue('artistId', artistId, { shouldValidate: true });
  };

  const onSubmit: SubmitHandler<BookingFormData> = async (data) => {
    console.log('Booking submitted:', data);
    setTimeout(() => {
      setIsSubmitted(true);
    }, 1500);
  };

  const renderStepIndicator = () => (
    <div className="mb-12">
      <div className="flex justify-between items-center">
        {[
          { number: 1, label: 'Artist & Service' },
          { number: 2, label: 'Date & Time' },
          { number: 3, label: 'Details' },
          { number: 4, label: 'Confirmation' },
        ].map((s) => (
          <div key={s.number} className="flex flex-col items-center relative">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold mb-2 ${
              step >= s.number 
                ? 'bg-red-600 text-white' 
                : 'bg-gray-200 text-gray-600'
            }`}>
              {step > s.number ? <CheckCircle className="w-6 h-6" /> : s.number}
            </div>
            <span className={`text-sm font-medium ${
              step >= s.number ? 'text-gray-900' : 'text-gray-500'
            }`}>
              {s.label}
            </span>
            {s.number < 4 && (
              <div className={`absolute top-6 left-full w-24 h-0.5 ${
                step > s.number ? 'bg-red-600' : 'bg-gray-200'
              }`} />
            )}
          </div>
        ))}
      </div>
    </div>
  );

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl w-full text-center"
        >
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-green-100 text-green-600 mb-8">
            <CheckCircle className="w-12 h-12" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Booking Confirmed! 🎉
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Your appointment has been scheduled successfully. 
            You'll receive a confirmation email shortly with all the details.
          </p>
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 max-w-md mx-auto">
            <h3 className="font-bold text-gray-900 mb-4">Next Steps:</h3>
            <ul className="space-y-3 text-left">
              <li className="flex items-center">
                <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                <span>Check your email for confirmation</span>
              </li>
              <li className="flex items-center">
                <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                <span>Review our aftercare instructions</span>
              </li>
              <li className="flex items-center">
                <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                <span>Bring ID and deposit to your appointment</span>
              </li>
            </ul>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              onClick={() => {
                setIsSubmitted(false);
                setStep(1);
              }}
              className="bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600"
            >
              Book Another Appointment
            </Button>
            <Button variant="outline">
              Download Aftercare Guide
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gray-900 to-black text-white py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Book Your <span className="text-red-500">Tattoo</span>
            </h1>
            <p className="text-xl text-gray-300">
              Schedule your tattoo appointment with our award-winning artists. 
              Start your ink journey today.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {renderStepIndicator()}

          <form onSubmit={handleSubmit(onSubmit)} className="max-w-6xl mx-auto">
            {/* Step 1: Artist & Service */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30 }}
                className="bg-white rounded-2xl shadow-lg p-8"
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Select Artist & Service</h2>
                
                {/* Artists Selection */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Choose Your Artist</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {artists.map((artist) => {
                      const artistData = artist as Artist;
                      return (
                        <div
                          key={artistData.id}
                          onClick={() => handleArtistSelect(artistData.id)}
                          className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
                            watchArtist === artistData.id 
                              ? 'border-red-500 bg-red-50' 
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <div className="flex items-center space-x-4">
                            <div className="w-16 h-16 rounded-full bg-gray-300 flex-shrink-0 overflow-hidden">
                              {artistData.image ? (
                                <img 
                                  src={artistData.image} 
                                  alt={artistData.name}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <div className="w-full h-full bg-gradient-to-r from-gray-300 to-gray-400 flex items-center justify-center">
                                  <span className="text-white font-bold text-lg">
                                    {artistData.name.charAt(0)}
                                  </span>
                                </div>
                              )}
                            </div>
                            <div>
                              <h4 className="font-bold text-gray-900">{artistData.name}</h4>
                              <p className="text-sm text-gray-600">
                                {artistData.specialty || 'Tattoo Artist'}
                              </p>
                              <p className="text-red-600 font-semibold">
                                ${artistData.hourlyRate || 200}/hour
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  {errors.artistId && (
                    <p className="mt-2 text-sm text-red-600">{errors.artistId.message}</p>
                  )}
                </div>

                {/* Services Selection */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Select Service</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {services.map((service) => (
                      <label
                        key={service.id}
                        className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
                          watchService === service.id 
                            ? 'border-red-500 bg-red-50' 
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <input
                          type="radio"
                          value={service.id}
                          {...register('service')}
                          className="hidden"
                        />
                        <div>
                          <h4 className="font-bold text-gray-900">{service.name}</h4>
                          <p className="text-sm text-gray-600">Duration: {service.duration}</p>
                          <p className="text-red-600 font-semibold">
                            {service.price === 0 ? 'FREE' : `Starting at $${service.price}`}
                          </p>
                        </div>
                      </label>
                    ))}
                  </div>
                  {errors.service && (
                    <p className="mt-2 text-sm text-red-600">{errors.service.message}</p>
                  )}
                </div>

                {/* Duration */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Estimated Duration</h3>
                  <div className="flex items-center space-x-4">
                    <input
                      type="range"
                      min="1"
                      max="8"
                      step="1"
                      {...register('duration')}
                      className="flex-1"
                    />
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900">{watchDuration} hours</div>
                      <div className="text-sm text-gray-600">Estimated</div>
                    </div>
                  </div>
                  {errors.duration && (
                    <p className="mt-2 text-sm text-red-600">{errors.duration.message}</p>
                  )}
                </div>

                {/* Estimated Cost */}
                <div className="bg-gray-50 rounded-xl p-6 mb-8">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">Estimated Cost</h3>
                      <p className="text-gray-600">Deposit required upon booking</p>
                    </div>
                    <div className="text-3xl font-bold text-red-600">${estimatedCost}</div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button
                    type="button"
                    onClick={() => setStep(2)}
                    disabled={!watchArtist || !watchService}
                  >
                    Continue
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Step 2: Date & Time */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30 }}
                className="bg-white rounded-2xl shadow-lg p-8"
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Select Date & Time</h2>
                
                {/* Date Selection */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Choose Date</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-3">
                    {upcomingDates.map((date) => (
                      <button
                        key={date.value}
                        type="button"
                        onClick={() => handleDateSelect(date.value)}
                        className={`py-3 rounded-lg border-2 transition-all ${
                          watchDate === date.value 
                            ? 'border-red-500 bg-red-50 text-red-700' 
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="font-semibold">{date.display.split(' ')[0]}</div>
                        <div className="text-lg font-bold">{date.display.split(' ')[1]}</div>
                        <div className="text-sm">{date.display.split(' ')[2]}</div>
                      </button>
                    ))}
                  </div>
                  {errors.date && (
                    <p className="mt-2 text-sm text-red-600">{errors.date.message}</p>
                  )}
                </div>

                {/* Time Selection */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Available Time Slots</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                    {timeSlots.map((time) => (
                      <label
                        key={time}
                        className={`py-3 rounded-lg border-2 text-center cursor-pointer transition-all ${
                          watchTime === time 
                            ? 'border-red-500 bg-red-50 text-red-700' 
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <input
                          type="radio"
                          value={time}
                          {...register('time')}
                          className="hidden"
                        />
                        {time}
                      </label>
                    ))}
                  </div>
                  {errors.time && (
                    <p className="mt-2 text-sm text-red-600">{errors.time.message}</p>
                  )}
                </div>

                <div className="flex justify-between">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep(1)}
                  >
                    Back
                  </Button>
                  <Button
                    type="button"
                    onClick={() => setStep(3)}
                    disabled={!watchDate || !watchTime}
                  >
                    Continue
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Details */}
            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30 }}
                className="bg-white rounded-2xl shadow-lg p-8"
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Details</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  {/* First Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      {...register('firstName')}
                      className={`w-full px-4 py-3 rounded-lg border ${
                        errors.firstName ? 'border-red-500' : 'border-gray-300'
                      } focus:ring-2 focus:ring-red-500 focus:border-transparent`}
                      placeholder="John"
                    />
                    {errors.firstName && (
                      <p className="mt-2 text-sm text-red-600">{errors.firstName.message}</p>
                    )}
                  </div>

                  {/* Last Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      {...register('lastName')}
                      className={`w-full px-4 py-3 rounded-lg border ${
                        errors.lastName ? 'border-red-500' : 'border-gray-300'
                      } focus:ring-2 focus:ring-red-500 focus:border-transparent`}
                      placeholder="Doe"
                    />
                    {errors.lastName && (
                      <p className="mt-2 text-sm text-red-600">{errors.lastName.message}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      {...register('email')}
                      className={`w-full px-4 py-3 rounded-lg border ${
                        errors.email ? 'border-red-500' : 'border-gray-300'
                      } focus:ring-2 focus:ring-red-500 focus:border-transparent`}
                      placeholder="john@example.com"
                    />
                    {errors.email && (
                      <p className="mt-2 text-sm text-red-600">{errors.email.message}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      {...register('phone')}
                      className={`w-full px-4 py-3 rounded-lg border ${
                        errors.phone ? 'border-red-500' : 'border-gray-300'
                      } focus:ring-2 focus:ring-red-500 focus:border-transparent`}
                      placeholder="(123) 456-7890"
                    />
                    {errors.phone && (
                      <p className="mt-2 text-sm text-red-600">{errors.phone.message}</p>
                    )}
                  </div>
                </div>

                {/* Body Location */}
                <div className="mb-8">
                  <label className="block text-sm font-medium text-gray-700 mb-4">
                    Where on your body?
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                    {locations.map((location) => (
                      <label
                        key={location}
                        className={`py-3 rounded-lg border-2 text-center cursor-pointer transition-all ${
                          watchLocation === location 
                            ? 'border-red-500 bg-red-50 text-red-700' 
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <input
                          type="radio"
                          value={location}
                          {...register('location')}
                          className="hidden"
                        />
                        {location}
                      </label>
                    ))}
                  </div>
                  {errors.location && (
                    <p className="mt-2 text-sm text-red-600">{errors.location.message}</p>
                  )}
                </div>

                {/* Description */}
                <div className="mb-8">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Describe your tattoo idea
                  </label>
                  <textarea
                    {...register('description')}
                    rows={4}
                    className={`w-full px-4 py-3 rounded-lg border ${
                      errors.description ? 'border-red-500' : 'border-gray-300'
                    } focus:ring-2 focus:ring-red-500 focus:border-transparent`}
                    placeholder="Please describe your tattoo idea in detail..."
                  />
                  <div className="text-sm text-gray-500 mt-2">
                    {watchDescription?.length || 0}/500 characters
                  </div>
                  {errors.description && (
                    <p className="mt-2 text-sm text-red-600">{errors.description.message}</p>
                  )}
                </div>

                {/* Terms & Conditions */}
                <div className="mb-8">
                  <label className="flex items-start cursor-pointer">
                    <input
                      type="checkbox"
                      {...register('agreeTerms')}
                      className="mt-1 mr-3"
                    />
                    <div>
                      <span className="font-medium text-gray-900">
                        I agree to the terms and conditions
                      </span>
                      <p className="text-sm text-gray-600 mt-1">
                        By checking this box, you acknowledge that you have read and agree to our 
                        cancellation policy, deposit requirements, and aftercare instructions.
                      </p>
                    </div>
                  </label>
                  {errors.agreeTerms && (
                    <p className="mt-2 text-sm text-red-600">{errors.agreeTerms.message}</p>
                  )}
                </div>

                <div className="flex justify-between">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep(2)}
                  >
                    Back
                  </Button>
                  <Button
                    type="button"
                    onClick={() => setStep(4)}
                    disabled={!watchAgreeTerms}
                  >
                    Review & Confirm
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Step 4: Confirmation */}
            {step === 4 && (
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30 }}
                className="bg-white rounded-2xl shadow-lg p-8"
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Review & Confirm</h2>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Left Column - Booking Details */}
                  <div>
                    <div className="bg-gray-50 rounded-xl p-6 mb-6">
                      <h3 className="text-lg font-bold text-gray-900 mb-4">Booking Summary</h3>
                      
                      {/* Selected Artist */}
                      <div className="flex items-center space-x-4 mb-4 p-3 bg-white rounded-lg">
                        <div className="w-12 h-12 rounded-full bg-gray-300 flex-shrink-0 overflow-hidden">
                          {(() => {
                            const selectedArtist = artists.find(a => a.id === watchArtist) as Artist | undefined;
                            return selectedArtist?.image ? (
                              <img 
                                src={selectedArtist.image} 
                                alt={selectedArtist.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full bg-gradient-to-r from-gray-300 to-gray-400 flex items-center justify-center">
                                <span className="text-white font-bold">
                                  {selectedArtist?.name?.charAt(0) || 'A'}
                                </span>
                              </div>
                            );
                          })()}
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900">
                            {(artists.find(a => a.id === watchArtist) as Artist)?.name || 'Not selected'}
                          </h4>
                          <p className="text-sm text-gray-600">
                            {(artists.find(a => a.id === watchArtist) as Artist)?.specialty || 'Professional Artist'}
                          </p>
                        </div>
                      </div>

                      {/* Service Details */}
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Service:</span>
                          <span className="font-semibold">
                            {services.find(s => s.id === watchService)?.name || 'Not selected'}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Date & Time:</span>
                          <span className="font-semibold">
                            {watchDate ? new Date(watchDate).toLocaleDateString('en-US', {
                              weekday: 'long',
                              month: 'long',
                              day: 'numeric'
                            }) : 'Not selected'} • {watchTime || 'Not selected'}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Duration:</span>
                          <span className="font-semibold">{watchDuration} hours</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Body Location:</span>
                          <span className="font-semibold">{watchLocation || 'Not selected'}</span>
                        </div>
                      </div>

                      {/* Cost Summary */}
                      <div className="mt-6 pt-6 border-t border-gray-200">
                        <div className="flex justify-between mb-2">
                          <span className="text-gray-600">Hourly Rate:</span>
                          <span className="font-semibold">
                            ${(artists.find(a => a.id === watchArtist) as Artist)?.hourlyRate || 200}/hour
                          </span>
                        </div>
                        <div className="flex justify-between mb-2">
                          <span className="text-gray-600">Duration:</span>
                          <span className="font-semibold">{watchDuration} hours</span>
                        </div>
                        <div className="flex justify-between text-lg font-bold pt-4 border-t border-gray-200">
                          <span>Total Estimated Cost:</span>
                          <span className="text-red-600">${estimatedCost}</span>
                        </div>
                        <p className="text-sm text-gray-600 mt-2">
                          *Deposit of ${Math.round(estimatedCost * 0.3)} required to confirm booking
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right Column - Personal Info */}
                  <div>
                    <div className="bg-gray-50 rounded-xl p-6 mb-6">
                      <h3 className="text-lg font-bold text-gray-900 mb-4">Your Information</h3>
                      <div className="space-y-3">
                        <div>
                          <span className="text-gray-600">Name:</span>
                          <span className="font-semibold ml-2">
                            {watchFirstName} {watchLastName}
                          </span>
                        </div>
                        <div>
                          <span className="text-gray-600">Email:</span>
                          <span className="font-semibold ml-2">{watchEmail}</span>
                        </div>
                        <div>
                          <span className="text-gray-600">Phone:</span>
                          <span className="font-semibold ml-2">{watchPhone}</span>
                        </div>
                        <div className="pt-3">
                          <span className="text-gray-600">Tattoo Idea:</span>
                          <p className="font-medium mt-1">{watchDescription}</p>
                        </div>
                      </div>
                    </div>

                    {/* Important Notes */}
                    <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mb-6">
                      <h3 className="text-lg font-bold text-gray-900 mb-3">Important Information</h3>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li>• Deposit is non-refundable but can be rescheduled with 48-hour notice</li>
                        <li>• Please arrive 15 minutes before your appointment</li>
                        <li>• Bring a valid photo ID</li>
                        <li>• No alcohol consumption 24 hours before appointment</li>
                        <li>• Wear comfortable clothing that allows access to the tattoo area</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between mt-8">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep(3)}
                  >
                    Back
                  </Button>
                  <Button type="submit">
                    Confirm Booking
                  </Button>
                </div>
              </motion.div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
};

export default Booking;