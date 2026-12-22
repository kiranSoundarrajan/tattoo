import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { CheckCircle, AlertCircle } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchArtists } from '../store/slices/artistSlice';
import { appointmentsApi } from '../api/services';
import Button from '../components/ui/button';

const TIME_SLOTS = [
  '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM',
  '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM',
];

const BODY_LOCATIONS = [
  'Arm', 'Forearm', 'Shoulder', 'Back', 'Chest',
  'Leg', 'Thigh', 'Calf', 'Hand', 'Foot', 'Rib', 'Neck', 'Other',
];

const Booking: React.FC = () => {
  const dispatch = useAppDispatch();
  const [searchParams] = useSearchParams();
  const { artists } = useAppSelector((state) => state.artists);
  const services = useAppSelector((state) => state.content.services);

  const [artistId, setArtistId] = useState(searchParams.get('artist') || '');
  const [service, setService] = useState(searchParams.get('service') || '');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [duration, setDuration] = useState(2);
  const [location, setLocation] = useState('Arm');
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    dispatch(fetchArtists());
  }, [dispatch]);

  const artistMap = useMemo(() => {
    const map = new Map<string, (typeof artists)[number]>();
    for (const a of artists) map.set(a.id, a);
    return map;
  }, [artists]);

  const selectedArtist = artistId ? artistMap.get(artistId) : undefined;
  const hourlyRate = selectedArtist?.hourlyRate || 200;
  const estimatedCost = service.toLowerCase().includes('consult')
    ? 0
    : hourlyRate * duration;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await appointmentsApi.create({
        artistId,
        service: service || 'Custom Tattoo',
        date,
        time,
        duration,
        location,
        description,
        clientName,
        clientEmail,
        clientPhone,
      });
      setSubmitted(true);
    } catch (err: any) {
      setError(err.message || 'Could not submit booking. Please check your details.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="max-w-lg w-full bg-white rounded-3xl shadow-xl p-10 text-center">
          <div className="w-16 h-16 mx-auto rounded-full bg-green-100 text-green-600 flex items-center justify-center mb-5">
            <CheckCircle className="w-9 h-9" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-3">Booking Requested!</h1>
          <p className="text-gray-600 mb-6">
            Thank you, <strong>{clientName}</strong>. Your appointment request for{' '}
            <strong>{date}</strong> at <strong>{time}</strong> has been saved. Our studio
            will confirm shortly.
          </p>
          <div className="flex justify-center gap-3">
            <Link to="/">
              <Button>Back Home</Button>
            </Link>
            <Button variant="outline" onClick={() => setSubmitted(false)}>
              Book Another
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-16 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
            Book Your <span className="text-red-600">Session</span>
          </h1>
          <p className="text-gray-600">
            Choose your artist, schedule, and share your tattoo idea.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 space-y-5"
        >
          {error && (
            <div className="flex items-start gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
              <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Artist (Optional)
              </label>
              <select
                value={artistId}
                onChange={(e) => setArtistId(e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
              >
                <option value="">Any Available Artist</option>
                {artists.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name} (${a.hourlyRate || 200}/hr)
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Service *
              </label>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                required
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
              >
                <option value="">Select a service</option>
                {services.map((s) => (
                  <option key={s.id} value={s.title}>
                    {s.title} ({s.priceLabel})
                  </option>
                ))}
                <option value="Custom Tattoo">Custom Tattoo</option>
                <option value="Free Consultation">Free Consultation</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Preferred Date *
              </label>
              <input
                type="date"
                value={date}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => setDate(e.target.value)}
                required
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Time Slot *
              </label>
              <select
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
              >
                <option value="">Choose time</option>
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Duration (hours)
              </label>
              <input
                type="number"
                min={1}
                max={12}
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value) || 1)}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Full Name *
              </label>
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                required
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Body Placement *
              </label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
              >
                {BODY_LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email *
              </label>
              <input
                type="email"
                value={clientEmail}
                onChange={(e) => setClientEmail(e.target.value)}
                required
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Phone Number *
              </label>
              <input
                type="tel"
                value={clientPhone}
                onChange={(e) => setClientPhone(e.target.value)}
                required
                placeholder="+91 9876543210"
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Describe Your Tattoo Idea * (min 10 chars)
            </label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              minLength={10}
              required
              placeholder="Size, style, colors, reference details..."
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
            />
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200">
            <span className="text-sm text-gray-600">Estimated Cost</span>
            <span className="text-2xl font-bold text-gray-900">
              {estimatedCost === 0 ? 'Free' : `$${estimatedCost}`}
            </span>
          </div>

          <Button type="submit" isLoading={submitting} size="lg" className="w-full">
            Submit Booking Request
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Booking;
