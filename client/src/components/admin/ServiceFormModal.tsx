import React, { useEffect, useState } from 'react';
import AdminModal from './AdminModal';
import Button from '../ui/button';
import { ServiceItem } from '../../types';

interface ServiceFormModalProps {
  open: boolean;
  service: ServiceItem | null;
  saving: boolean;
  onClose: () => void;
  onSubmit: (payload: Record<string, unknown>) => Promise<void>;
}

const ICON_OPTIONS = ['Palette', 'Brush', 'Shield', 'Sparkles', 'MessageCircle', 'Award'];

const ServiceFormModal: React.FC<ServiceFormModalProps> = ({
  open,
  service,
  saving,
  onClose,
  onSubmit,
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priceLabel, setPriceLabel] = useState('');
  const [basePrice, setBasePrice] = useState('0');
  const [duration, setDuration] = useState('');
  const [features, setFeatures] = useState('');
  const [icon, setIcon] = useState('Palette');
  const [order, setOrder] = useState('0');
  const [popular, setPopular] = useState(false);
  const [isActive, setIsActive] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (service) {
      setTitle(service.title);
      setDescription(service.description);
      setPriceLabel(service.priceLabel);
      setBasePrice(String(service.basePrice ?? 0));
      setDuration(service.duration);
      setFeatures((service.features || []).join('\n'));
      setIcon(service.icon || 'Palette');
      setOrder(String(service.order ?? 0));
      setPopular(Boolean(service.popular));
      setIsActive(service.isActive !== false);
    } else {
      setTitle('');
      setDescription('');
      setPriceLabel('');
      setBasePrice('150');
      setDuration('2-4 hours');
      setFeatures('');
      setIcon('Palette');
      setOrder('0');
      setPopular(false);
      setIsActive(true);
    }
    setError('');
  }, [service, open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await onSubmit({
        title: title.trim(),
        description: description.trim(),
        priceLabel: priceLabel.trim(),
        basePrice: Number(basePrice) || 0,
        duration: duration.trim(),
        features: features
          .split('\n')
          .map((line) => line.trim())
          .filter(Boolean),
        icon,
        order: Number(order) || 0,
        popular,
        isActive,
      });
    } catch (err: any) {
      setError(err.message || 'Failed to save service');
    }
  };

  return (
    <AdminModal
      open={open}
      title={service ? 'Edit Service' : 'Add Service'}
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
              Price Label *
            </label>
            <input
              type="text"
              value={priceLabel}
              onChange={(e) => setPriceLabel(e.target.value)}
              placeholder="Starting at $150"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description *
          </label>
          <textarea
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Base Price ($)
            </label>
            <input
              type="number"
              min={0}
              value={basePrice}
              onChange={(e) => setBasePrice(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Duration *
            </label>
            <input
              type="text"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              placeholder="2-6 hours"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Icon</label>
            <select
              value={icon}
              onChange={(e) => setIcon(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
            >
              {ICON_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Order</label>
            <input
              type="number"
              value={order}
              onChange={(e) => setOrder(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Features (one per line)
          </label>
          <textarea
            rows={4}
            value={features}
            onChange={(e) => setFeatures(e.target.value)}
            placeholder={'Free consultation\nCustom artwork\nMultiple revisions'}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-6">
          <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
            <input
              type="checkbox"
              checked={popular}
              onChange={(e) => setPopular(e.target.checked)}
              className="rounded border-gray-300 text-red-600"
            />
            Highlight as Most Popular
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
            {service ? 'Save Changes' : 'Create Service'}
          </Button>
        </div>
      </form>
    </AdminModal>
  );
};

export default ServiceFormModal;
