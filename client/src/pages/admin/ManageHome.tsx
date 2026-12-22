import React from 'react';
import { Save, Plus, Trash2 } from 'lucide-react';
import { useContentEditor } from '../../Hooks/useContentEditor';
import { TestimonialEntry } from '../../types';
import PageHeader from '../../components/admin/PageHeader';
import AlertBanner from '../../components/admin/AlertBanner';
import StatsEditor from '../../components/admin/StatsEditor';
import EmptyState from '../../components/admin/EmptyState';
import Button from '../../components/ui/button';

const ManageHome: React.FC = () => {
  const { form, setForm, loading, saving, error, message, save } = useContentEditor(
    'home',
    'Home page content saved and live!'
  );

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    save();
  };

  const updateTestimonial = (idx: number, patch: Partial<TestimonialEntry>) => {
    if (!form) return;
    setForm({
      ...form,
      testimonials: form.testimonials.map((t, i) => (i === idx ? { ...t, ...patch } : t)),
    });
  };

  if (loading || !form) return <EmptyState loading={loading} message="Unable to load Home content." />;

  return (
    <form onSubmit={handleSave} className="space-y-6 max-w-4xl">
      <PageHeader
        title="Home Page Management"
        subtitle="Update hero banner, stats, testimonials, and CTA shown on /."
        action={
          <Button type="submit" isLoading={saving} leftIcon={<Save className="w-4 h-4" />}>
            Save Changes
          </Button>
        }
      />
      <AlertBanner type="error" message={error} />
      <AlertBanner type="success" message={message} />

      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
        <h2 className="font-bold text-gray-900">Hero Section</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            className="px-3 py-2 border rounded-lg"
            placeholder="Badge Text"
            value={form.badgeText}
            onChange={(e) => setForm({ ...form, badgeText: e.target.value })}
          />
          <input
            className="px-3 py-2 border rounded-lg"
            placeholder="Hero Image URL"
            value={form.heroImageUrl}
            onChange={(e) => setForm({ ...form, heroImageUrl: e.target.value })}
          />
          <input
            className="px-3 py-2 border rounded-lg"
            placeholder="Hero Title"
            value={form.heroTitle}
            onChange={(e) => setForm({ ...form, heroTitle: e.target.value })}
          />
          <input
            className="px-3 py-2 border rounded-lg"
            placeholder="Hero Highlight"
            value={form.heroHighlight}
            onChange={(e) => setForm({ ...form, heroHighlight: e.target.value })}
          />
        </div>
        <textarea
          rows={3}
          className="w-full px-3 py-2 border rounded-lg"
          value={form.heroSubtitle}
          onChange={(e) => setForm({ ...form, heroSubtitle: e.target.value })}
        />
        <StatsEditor
          title="Hero Stats"
          stats={form.stats}
          onChange={(stats) => setForm({ ...form, stats })}
        />
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-gray-900">Testimonials</h2>
          <Button
            type="button"
            variant="outline"
            size="sm"
            leftIcon={<Plus className="w-4 h-4" />}
            onClick={() =>
              setForm({
                ...form,
                testimonials: [
                  ...form.testimonials,
                  {
                    name: 'New Client',
                    role: 'Custom Tattoo',
                    content: '',
                    rating: 5,
                    avatar:
                      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
                  },
                ],
              })
            }
          >
            Add Testimonial
          </Button>
        </div>
        {form.testimonials.map((t, idx) => (
          <div key={idx} className="p-4 border rounded-lg space-y-3 bg-gray-50">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                className="px-3 py-1.5 border rounded bg-white text-sm"
                placeholder="Client Name"
                value={t.name}
                onChange={(e) => updateTestimonial(idx, { name: e.target.value })}
              />
              <input
                className="px-3 py-1.5 border rounded bg-white text-sm"
                placeholder="Service / Role"
                value={t.role}
                onChange={(e) => updateTestimonial(idx, { role: e.target.value })}
              />
              <div className="flex gap-2">
                <input
                  className="flex-1 px-3 py-1.5 border rounded bg-white text-sm"
                  placeholder="Avatar URL"
                  value={t.avatar}
                  onChange={(e) => updateTestimonial(idx, { avatar: e.target.value })}
                />
                <button
                  type="button"
                  onClick={() =>
                    setForm({
                      ...form,
                      testimonials: form.testimonials.filter((_, i) => i !== idx),
                    })
                  }
                  className="p-2 text-red-600 hover:bg-red-50 rounded"
                  aria-label="Delete testimonial"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            <textarea
              rows={2}
              className="w-full px-3 py-1.5 border rounded bg-white text-sm"
              placeholder="Review text"
              value={t.content}
              onChange={(e) => updateTestimonial(idx, { content: e.target.value })}
            />
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
        <h2 className="font-bold text-gray-900">Bottom CTA Section</h2>
        <input
          className="w-full px-3 py-2 border rounded-lg"
          value={form.ctaTitle}
          onChange={(e) => setForm({ ...form, ctaTitle: e.target.value })}
        />
        <textarea
          rows={2}
          className="w-full px-3 py-2 border rounded-lg"
          value={form.ctaSubtitle}
          onChange={(e) => setForm({ ...form, ctaSubtitle: e.target.value })}
        />
      </div>
    </form>
  );
};

export default ManageHome;
