import React, { useEffect, useState } from 'react';
import { Save, Plus, Trash2 } from 'lucide-react';
import { useContentEditor } from '../../Hooks/useContentEditor';
import { ValueEntry } from '../../types';
import PageHeader from '../../components/admin/PageHeader';
import AlertBanner from '../../components/admin/AlertBanner';
import StatsEditor from '../../components/admin/StatsEditor';
import EmptyState from '../../components/admin/EmptyState';
import Button from '../../components/ui/button';

const VALUE_ICONS = ['Target', 'Award', 'Heart', 'Users'];

const ManageAbout: React.FC = () => {
  const { form, setForm, loading, saving, error, message, save } = useContentEditor(
    'about',
    'About page content saved and live!'
  );
  const [storyText, setStoryText] = useState('');
  const [teamText, setTeamText] = useState('');

  useEffect(() => {
    if (form && !storyText && !teamText) {
      setStoryText((form.storyParagraphs || []).join('\n\n'));
      setTeamText((form.teamParagraphs || []).join('\n\n'));
    }
  }, [form]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;
    save({
      ...form,
      storyParagraphs: storyText
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean),
      teamParagraphs: teamText
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean),
    });
  };

  const updateValue = (idx: number, patch: Partial<ValueEntry>) => {
    if (!form) return;
    setForm({
      ...form,
      values: form.values.map((v, i) => (i === idx ? { ...v, ...patch } : v)),
    });
  };

  if (loading || !form) return <EmptyState loading={loading} message="Unable to load About content." />;

  return (
    <form onSubmit={handleSave} className="space-y-6 max-w-4xl">
      <PageHeader
        title="About Page Management"
        subtitle="Edit story, core values, stats, and team copy dynamically."
        action={
          <Button type="submit" isLoading={saving} leftIcon={<Save className="w-4 h-4" />}>
            Save Changes
          </Button>
        }
      />
      <AlertBanner type="error" message={error} />
      <AlertBanner type="success" message={message} />

      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
        <h2 className="font-bold text-gray-900">Hero & Story</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
          rows={2}
          className="w-full px-3 py-2 border rounded-lg"
          value={form.heroSubtitle}
          onChange={(e) => setForm({ ...form, heroSubtitle: e.target.value })}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            className="px-3 py-2 border rounded-lg"
            placeholder="Story Title"
            value={form.storyTitle}
            onChange={(e) => setForm({ ...form, storyTitle: e.target.value })}
          />
          <input
            className="px-3 py-2 border rounded-lg"
            placeholder="Story Image URL"
            value={form.storyImageUrl}
            onChange={(e) => setForm({ ...form, storyImageUrl: e.target.value })}
          />
        </div>
        <textarea
          rows={5}
          className="w-full px-3 py-2 border rounded-lg text-sm"
          placeholder="Story paragraphs (separate with blank line)"
          value={storyText}
          onChange={(e) => setStoryText(e.target.value)}
        />
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-gray-900">Core Values</h2>
          <Button
            type="button"
            variant="outline"
            size="sm"
            leftIcon={<Plus className="w-4 h-4" />}
            onClick={() =>
              setForm({
                ...form,
                values: [
                  ...form.values,
                  { title: 'New Value', description: '', icon: 'Award' },
                ],
              })
            }
          >
            Add Value
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {form.values.map((val, idx) => (
            <div key={idx} className="p-3 border rounded-lg bg-gray-50 space-y-2">
              <div className="flex gap-2">
                <input
                  className="flex-1 px-2.5 py-1.5 border rounded bg-white text-sm font-semibold"
                  value={val.title}
                  onChange={(e) => updateValue(idx, { title: e.target.value })}
                />
                <select
                  className="px-2 py-1.5 border rounded bg-white text-xs"
                  value={val.icon}
                  onChange={(e) => updateValue(idx, { icon: e.target.value })}
                >
                  {VALUE_ICONS.map((icon) => (
                    <option key={icon} value={icon}>
                      {icon}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() =>
                    setForm({ ...form, values: form.values.filter((_, i) => i !== idx) })
                  }
                  className="p-1.5 text-red-600 hover:bg-red-50 rounded"
                  aria-label="Remove value"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <textarea
                rows={2}
                className="w-full px-2.5 py-1.5 border rounded bg-white text-xs"
                value={val.description}
                onChange={(e) => updateValue(idx, { description: e.target.value })}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
        <StatsEditor
          title="Studio Milestones"
          stats={form.stats}
          onChange={(stats) => setForm({ ...form, stats })}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-gray-100">
          <input
            className="px-3 py-2 border rounded-lg"
            placeholder="Team Heading"
            value={form.teamTitle}
            onChange={(e) => setForm({ ...form, teamTitle: e.target.value })}
          />
          <input
            className="px-3 py-2 border rounded-lg"
            placeholder="Team Subtitle"
            value={form.teamSubtitle}
            onChange={(e) => setForm({ ...form, teamSubtitle: e.target.value })}
          />
        </div>
        <textarea
          rows={3}
          className="w-full px-3 py-2 border rounded-lg text-sm"
          value={teamText}
          onChange={(e) => setTeamText(e.target.value)}
        />
      </div>
    </form>
  );
};

export default ManageAbout;
