import React, { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Star, Save } from 'lucide-react';
import { servicesApi } from '../../api/services';
import { useContentEditor } from '../../Hooks/useContentEditor';
import { ProcessStep, ServiceItem } from '../../types';
import ServiceFormModal from '../../components/admin/ServiceFormModal';
import ConfirmDialog from '../../components/admin/ConfirmDialog';
import StatusBadge from '../../components/admin/StatusBadge';
import PageHeader from '../../components/admin/PageHeader';
import AlertBanner from '../../components/admin/AlertBanner';
import EmptyState from '../../components/admin/EmptyState';
import Button from '../../components/ui/button';

const ManageServices: React.FC = () => {
  const {
    form: meta,
    setForm: setMeta,
    loading: metaLoading,
    saving: metaSaving,
    error: metaError,
    message: metaMessage,
    save: saveMeta,
  } = useContentEditor('services_meta', 'Services page content saved and live!');

  const [services, setServices] = useState<ServiceItem[]>([]);
  const [safetyText, setSafetyText] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<ServiceItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ServiceItem | null>(null);

  useEffect(() => {
    servicesApi
      .getAll(true)
      .then(setServices)
      .catch((err) => setError(err.message || 'Failed to load services'))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (meta && !safetyText) {
      setSafetyText((meta.safetyItems || []).join('\n'));
    }
  }, [meta]);

  const handleSaveService = async (payload: Record<string, unknown>) => {
    setSaving(true);
    try {
      if (editing) {
        const updated = await servicesApi.update(editing.id, payload);
        setServices((prev) => prev.map((s) => (s.id === updated.id ? updated : s)));
      } else {
        const created = await servicesApi.create(payload);
        setServices((prev) => [...prev, created]);
      }
      setModalOpen(false);
      setEditing(null);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setSaving(true);
    try {
      await servicesApi.delete(deleteTarget.id);
      setServices((prev) => prev.filter((s) => s.id !== deleteTarget.id));
      setDeleteTarget(null);
    } catch (err: any) {
      setError(err.message || 'Failed to delete service');
    } finally {
      setSaving(false);
    }
  };

  const updateStep = (idx: number, patch: Partial<ProcessStep>) => {
    if (!meta) return;
    setMeta({
      ...meta,
      processSteps: meta.processSteps.map((st, i) => (i === idx ? { ...st, ...patch } : st)),
    });
  };

  const handleSaveMeta = (e: React.FormEvent) => {
    e.preventDefault();
    if (!meta) return;
    saveMeta({
      ...meta,
      safetyItems: safetyText
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean),
    });
  };

  if (loading || metaLoading) return <EmptyState loading message="" />;

  return (
    <div className="space-y-8">
      <PageHeader
        title="Services Management"
        subtitle="Manage service cards, pricing, process steps, and safety standards."
        action={
          <Button
            onClick={() => {
              setEditing(null);
              setModalOpen(true);
            }}
            leftIcon={<Plus className="w-4 h-4" />}
          >
            Add Service
          </Button>
        }
      />

      <AlertBanner type="error" message={error || metaError} />
      <AlertBanner type="success" message={metaMessage} />

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
              <tr>
                <th className="px-5 py-3 font-semibold">Service</th>
                <th className="px-5 py-3 font-semibold">Price</th>
                <th className="px-5 py-3 font-semibold">Duration</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {services.map((service) => (
                <tr key={service.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <div className="font-semibold text-gray-900 flex items-center gap-1.5">
                      {service.title}
                      {service.popular && (
                        <Star className="w-3.5 h-3.5 text-amber-500 fill-current" />
                      )}
                    </div>
                    <div className="text-xs text-gray-500 line-clamp-1">
                      {service.description}
                    </div>
                  </td>
                  <td className="px-5 py-4 font-medium">{service.priceLabel}</td>
                  <td className="px-5 py-4 text-gray-600">{service.duration}</td>
                  <td className="px-5 py-4">
                    <StatusBadge status={service.isActive ? 'active' : 'inactive'} />
                  </td>
                  <td className="px-5 py-4 text-right">
                    <div className="inline-flex gap-1">
                      <button
                        onClick={() => {
                          setEditing(service);
                          setModalOpen(true);
                        }}
                        className="p-2 rounded-lg text-gray-600 hover:bg-gray-100"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setDeleteTarget(service)}
                        className="p-2 rounded-lg text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {meta && (
        <form
          onSubmit={handleSaveMeta}
          className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 space-y-5"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-900">
              Page Header, Process Steps & Safety Standards
            </h2>
            <Button type="submit" isLoading={metaSaving} leftIcon={<Save className="w-4 h-4" />}>
              Save Page Settings
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              className="px-3 py-2 border rounded-lg"
              placeholder="Hero Title"
              value={meta.heroTitle}
              onChange={(e) => setMeta({ ...meta, heroTitle: e.target.value })}
            />
            <input
              className="px-3 py-2 border rounded-lg"
              placeholder="Hero Highlight"
              value={meta.heroHighlight}
              onChange={(e) => setMeta({ ...meta, heroHighlight: e.target.value })}
            />
          </div>
          <textarea
            rows={2}
            className="w-full px-3 py-2 border rounded-lg"
            value={meta.heroSubtitle}
            onChange={(e) => setMeta({ ...meta, heroSubtitle: e.target.value })}
          />

          <div className="space-y-3 pt-2 border-t border-gray-100">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-sm text-gray-700">Process Steps</h3>
              <Button
                type="button"
                variant="outline"
                size="sm"
                leftIcon={<Plus className="w-3.5 h-3.5" />}
                onClick={() =>
                  setMeta({
                    ...meta,
                    processSteps: [
                      ...meta.processSteps,
                      {
                        number: String(meta.processSteps.length + 1).padStart(2, '0'),
                        title: 'New Step',
                        description: '',
                      },
                    ],
                  })
                }
              >
                Add Step
              </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {meta.processSteps.map((step, idx) => (
                <div key={idx} className="p-3 border rounded-lg bg-gray-50 space-y-2">
                  <div className="flex gap-2">
                    <input
                      className="w-14 px-2 py-1 border rounded bg-white text-sm font-bold"
                      value={step.number}
                      onChange={(e) => updateStep(idx, { number: e.target.value })}
                    />
                    <input
                      className="flex-1 px-2 py-1 border rounded bg-white text-sm font-semibold"
                      value={step.title}
                      onChange={(e) => updateStep(idx, { title: e.target.value })}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setMeta({
                          ...meta,
                          processSteps: meta.processSteps.filter((_, i) => i !== idx),
                        })
                      }
                      className="p-1.5 text-red-600 hover:bg-red-50 rounded"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    className="w-full px-2 py-1 border rounded bg-white text-xs"
                    value={step.description}
                    onChange={(e) => updateStep(idx, { description: e.target.value })}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-gray-100">
            <input
              className="px-3 py-2 border rounded-lg"
              placeholder="Safety Section Title"
              value={meta.safetyTitle}
              onChange={(e) => setMeta({ ...meta, safetyTitle: e.target.value })}
            />
            <input
              className="px-3 py-2 border rounded-lg"
              placeholder="Safety Image URL"
              value={meta.safetyImageUrl}
              onChange={(e) => setMeta({ ...meta, safetyImageUrl: e.target.value })}
            />
          </div>
          <textarea
            rows={4}
            className="w-full px-3 py-2 border rounded-lg text-sm"
            placeholder="Safety checklist (one per line)"
            value={safetyText}
            onChange={(e) => setSafetyText(e.target.value)}
          />
        </form>
      )}

      <ServiceFormModal
        open={modalOpen}
        service={editing}
        saving={saving}
        onClose={() => {
          setModalOpen(false);
          setEditing(null);
        }}
        onSubmit={handleSaveService}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Service"
        message={`Remove "${deleteTarget?.title}" from the Services page?`}
        loading={saving}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};

export default ManageServices;
