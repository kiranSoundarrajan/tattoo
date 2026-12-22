import React, { useEffect, useState } from 'react';
import AdminModal from './AdminModal';
import Button from '../ui/button';
import { Artist } from '../../types';
import { resolveMediaUrl } from '../../utils/media';

interface ArtistFormModalProps {
  open: boolean;
  artist: Artist | null;
  saving: boolean;
  onClose: () => void;
  onSubmit: (formData: FormData) => Promise<void>;
}

const ArtistFormModal: React.FC<ArtistFormModalProps> = ({
  open,
  artist,
  saving,
  onClose,
  onSubmit,
}) => {
  const [name, setName] = useState('');
  const [title, setTitle] = useState('Tattoo Artist');
  const [bio, setBio] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [experience, setExperience] = useState('3');
  const [hourlyRate, setHourlyRate] = useState('200');
  const [instagram, setInstagram] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isFeatured, setIsFeatured] = useState(false);
  const [isActive, setIsActive] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (artist) {
      setName(artist.name);
      setTitle(artist.title || 'Tattoo Artist');
      setBio(artist.bio);
      setSpecialization((artist.specialization || []).join(', '));
      setExperience(String(artist.experience ?? 0));
      setHourlyRate(String(artist.hourlyRate ?? 200));
      setInstagram(artist.instagram || '');
      setImageUrl(artist.imageUrl || '');
      setIsFeatured(Boolean(artist.isFeatured));
      setIsActive(artist.isActive !== false);
    } else {
      setName('');
      setTitle('Tattoo Artist');
      setBio('');
      setSpecialization('');
      setExperience('3');
      setHourlyRate('200');
      setInstagram('');
      setImageUrl('');
      setIsFeatured(false);
      setIsActive(true);
    }
    setImageFile(null);
    setError('');
  }, [artist, open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!imageFile && !imageUrl.trim()) {
      setError('Please upload an image or provide an image URL.');
      return;
    }

    const fd = new FormData();
    fd.append('name', name.trim());
    fd.append('title', title.trim());
    fd.append('bio', bio.trim());
    fd.append('specialization', specialization);
    fd.append('experience', experience);
    fd.append('hourlyRate', hourlyRate);
    fd.append('instagram', instagram.trim());
    fd.append('isFeatured', String(isFeatured));
    fd.append('isActive', String(isActive));
    if (imageFile) {
      fd.append('image', imageFile);
    } else {
      fd.append('imageUrl', imageUrl.trim());
    }

    try {
      await onSubmit(fd);
    } catch (err: any) {
      setError(err.message || 'Failed to save artist');
    }
  };

  return (
    <AdminModal
      open={open}
      title={artist ? 'Edit Artist' : 'Add New Artist'}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm border border-red-200">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
              placeholder="Lead Realism Artist"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Bio *</label>
          <textarea
            rows={3}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Specializations (comma separated)
          </label>
          <input
            type="text"
            value={specialization}
            onChange={(e) => setSpecialization(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
            placeholder="Realism, Blackwork, Japanese"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Experience (yrs) *
            </label>
            <input
              type="number"
              min={0}
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Hourly Rate ($)
            </label>
            <input
              type="number"
              min={0}
              value={hourlyRate}
              onChange={(e) => setHourlyRate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Instagram URL
            </label>
            <input
              type="text"
              value={instagram}
              onChange={(e) => setInstagram(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
              placeholder="https://instagram.com/..."
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Image URL
            </label>
            <input
              type="text"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
              placeholder="https://..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Or Upload Photo
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImageFile(e.target.files?.[0] || null)}
              className="w-full text-sm text-gray-600"
            />
          </div>
        </div>

        {imageUrl && !imageFile && (
          <img
            src={resolveMediaUrl(imageUrl)}
            alt="Preview"
            className="h-24 w-24 object-cover rounded-lg border"
          />
        )}

        <div className="flex flex-wrap gap-6 pt-1">
          <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
            <input
              type="checkbox"
              checked={isFeatured}
              onChange={(e) => setIsFeatured(e.target.checked)}
              className="rounded border-gray-300 text-red-600"
            />
            Featured on Home Page
          </label>
          <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="rounded border-gray-300 text-red-600"
            />
            Active (Visible on Website)
          </label>
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
          <Button type="button" variant="outline" onClick={onClose} disabled={saving}>
            Cancel
          </Button>
          <Button type="submit" isLoading={saving}>
            {artist ? 'Save Changes' : 'Create Artist'}
          </Button>
        </div>
      </form>
    </AdminModal>
  );
};

export default ArtistFormModal;
