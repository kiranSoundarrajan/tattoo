import React from 'react';
import { Save } from 'lucide-react';
import { useContentEditor } from '../../Hooks/useContentEditor';
import PageHeader from '../../components/admin/PageHeader';
import AlertBanner from '../../components/admin/AlertBanner';
import EmptyState from '../../components/admin/EmptyState';
import Button from '../../components/ui/button';

const FIELD_CONFIG: Array<{
  key: 'studioName' | 'tagline' | 'phone' | 'email' | 'address' | 'hours' | 'instagram' | 'facebook' | 'twitter';
  label: string;
  type?: string;
  full?: boolean;
}> = [
  { key: 'studioName', label: 'Studio Name' },
  { key: 'tagline', label: 'Tagline' },
  { key: 'phone', label: 'Phone' },
  { key: 'email', label: 'Email', type: 'email' },
  { key: 'address', label: 'Address (also updates Map)', full: true },
  { key: 'hours', label: 'Business Hours', full: true },
  { key: 'instagram', label: 'Instagram URL' },
  { key: 'facebook', label: 'Facebook URL' },
  { key: 'twitter', label: 'Twitter / X URL' },
];

const ManageSettings: React.FC = () => {
  const { form, setForm, loading, saving, error, message, save } = useContentEditor(
    'settings',
    'Studio settings saved and updated across Navbar, Footer, Contact, Map & CTA!'
  );

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    save();
  };

  if (loading || !form) return <EmptyState loading={loading} message="Unable to load settings." />;

  return (
    <form onSubmit={handleSave} className="space-y-6 max-w-3xl">
      <PageHeader
        title="Studio Settings"
        subtitle="One update dynamically refreshes Navbar, Footer, Contact, Map & CTA."
        action={
          <Button type="submit" isLoading={saving} leftIcon={<Save className="w-4 h-4" />}>
            Save Settings
          </Button>
        }
      />
      <AlertBanner type="error" message={error} />
      <AlertBanner type="success" message={message} />

      <div className="bg-white rounded-xl border border-gray-200 p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {FIELD_CONFIG.map((field) => (
          <div key={field.key} className={field.full ? 'sm:col-span-2' : ''}>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {field.label}
            </label>
            <input
              type={field.type || 'text'}
              className="w-full px-3 py-2 border rounded-lg text-sm"
              value={form[field.key] || ''}
              onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
            />
          </div>
        ))}
      </div>
    </form>
  );
};

export default ManageSettings;
