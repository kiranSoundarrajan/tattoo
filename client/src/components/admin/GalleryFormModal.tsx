import React, { useEffect, useState } from 'react';
import AdminModal from './AdminModal';
import Button from '../ui/button';
import { Artist, GalleryItem } from '../../types';
import { GALLERY_CATEGORIES } from '../../utils/constants';
import { resolveMediaUrl } from '../../utils/media';

interface GalleryFormModalProps {
  open: boolean;
  item: GalleryItem | null;
  artists: Artist[];
  saving: boolean;
  onClose: () => void;
  onSubmit: (formData: FormData) => Promise<void>;
}

const SELECTABLE_CATEGORIES = GALLERY_CATEGORIES.filter((c) => c.value !== 'all');

const GalleryFormModal: React.FC<GalleryFormModalProps> = ({
  open,
  item,
  artists,
  saving,
  onClose,
  onSubmit,
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('traditional');
  const [type, setType] = useState<'image' | 'video'>('image');
  const [artistId, setArtistId] = useState('');
  const [tags, setTags] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [isFeatured, setIsFeatured] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (item) {
      setTitle(item.title);
      setDescription(item.description || '');
      setCategory(item.category || 'traditional');
      setType(item.type || 'image');
      setArtistId(item.artistId || '');
      setTags((item.tags || []).join(', '));
      setImageUrl(item.imageUrl || '');
      setIsFeatured(Boolean(item.isFeatured));
    } else {
      setTitle('');
      setDescription('');
      setCategory('traditional');
      setType('image');
      setArtistId('');
      setTags('');
      setImageUrl('');
      setIsFeatured(false);
    }
    setFile(null);
    setError('');
  }, [item, open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!file && !imageUrl.trim()) {
      setError('Please upload a file or provide an image/video URL.');
      return;
    }

    const fd = new FormData();
    fd.append('title', title.trim());
    fd.append('description', description.trim());
    fd.append('category', category);
    fd.append('type', type);
    fd.append('artistId', artistId);
    fd.append('tags', tags);
    fd.append('isFeatured', String(isFeatured));
    if (file) {
      fd.append('image', file);
    } else {
      fd.append('imageUrl', imageUrl.trim());
    }

    try {
      await onSubmit(fd);
    } catch (err: any) {
      setError(err.message || 'Failed to save gallery item');
    }
  };

  return (
    <AdminModal
      open={open}
      title={item ? 'Edit Gallery Item' : 'Add Gallery Item'}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm border border-red-200">
            {error}
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category *
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
            >
              {SELECTABLE_CATEGORIES.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as 'image' | 'video')}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
            >
              <option value="image">Image</option>
              <option value="video">Video</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Artist</label>
            <select
              value={artistId}
              onChange={(e) => setArtistId(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
            >
              <option value="">Unassigned</option>
              {artists.map((artist) => (
                <option key={artist.id} value={artist.id}>
                  {artist.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Tags (comma separated)
          </label>
          <input
            type="text"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
            placeholder="dragon, sleeve, black-and-grey"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Image / Video URL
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
              Or Upload File
            </label>
            <input
              type="file"
              accept="image/*,video/*"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="w-full text-sm text-gray-600"
            />
          </div>
        </div>

        {imageUrl && !file && type === 'image' && (
          <img
            src={resolveMediaUrl(imageUrl)}
            alt="Preview"
            className="h-24 w-24 object-cover rounded-lg border"
          />
        )}

        <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
          <input
            type="checkbox"
            checked={isFeatured}
            onChange={(e) => setIsFeatured(e.target.checked)}
            className="rounded border-gray-300 text-red-600"
          />
          Feature on Home Page
        </label>

        <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
          <Button type="button" variant="outline" onClick={onClose} disabled={saving}>
            Cancel
          </Button>
          <Button type="submit" isLoading={saving}>
            {item ? 'Save Changes' : 'Add to Gallery'}
          </Button>
        </div>
      </form>
    </AdminModal>
  );
};

export default GalleryFormModal;
