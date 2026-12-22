import React, { useEffect, useState } from 'react';
import { Trash2, MailOpen, Mail } from 'lucide-react';
import { contactsApi } from '../../api/services';
import { ContactMessage } from '../../types';
import ConfirmDialog from '../../components/admin/ConfirmDialog';
import StatusBadge from '../../components/admin/StatusBadge';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

const ManageContacts: React.FC = () => {
  const [contacts, setContacts] = useState<ContactMessage[]>([]);
  const [unreadOnly, setUnreadOnly] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<ContactMessage | null>(null);

  const loadContacts = async () => {
    setLoading(true);
    try {
      setContacts(await contactsApi.getAll(unreadOnly));
      setError('');
    } catch (err: any) {
      setError(err.message || 'Failed to load inquiries');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadContacts();
  }, [unreadOnly]);

  const handleToggleRead = async (item: ContactMessage) => {
    try {
      const updated = await contactsApi.setReadStatus(item.id, !item.isRead);
      setContacts((prev) =>
        unreadOnly && updated.isRead
          ? prev.filter((c) => c.id !== updated.id)
          : prev.map((c) => (c.id === updated.id ? updated : c))
      );
    } catch (err: any) {
      setError(err.message || 'Failed to update status');
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setSaving(true);
    try {
      await contactsApi.delete(deleteTarget.id);
      setContacts((prev) => prev.filter((c) => c.id !== deleteTarget.id));
      setDeleteTarget(null);
    } catch (err: any) {
      setError(err.message || 'Failed to delete inquiry');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Contact Inquiries</h1>
          <p className="text-sm text-gray-600">
            Messages sent through the website Contact form.
          </p>
        </div>
        <label className="inline-flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
          <input
            type="checkbox"
            checked={unreadOnly}
            onChange={(e) => setUnreadOnly(e.target.checked)}
            className="rounded border-gray-300 text-red-600"
          />
          Show unread only
        </label>
      </div>

      {error && (
        <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm border border-red-200">
          {error}
        </div>
      )}

      {loading ? (
        <div className="py-16 flex justify-center">
          <LoadingSpinner />
        </div>
      ) : contacts.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 py-16 text-center text-gray-500 text-sm">
          No inquiries found.
        </div>
      ) : (
        <div className="space-y-4">
          {contacts.map((c) => (
            <div
              key={c.id}
              className={`bg-white rounded-xl border shadow-sm p-5 ${
                c.isRead ? 'border-gray-200' : 'border-red-300 bg-red-50/20'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-bold text-gray-900">{c.name}</h3>
                    <StatusBadge status={c.isRead ? 'read' : 'unread'} />
                  </div>
                  <p className="text-xs text-gray-500">
                    {c.email} · {c.phone} ·{' '}
                    {new Date(c.createdAt).toLocaleString()}
                  </p>
                  <p className="text-sm font-semibold text-gray-800 pt-1">
                    {c.subject}
                  </p>
                  <p className="text-sm text-gray-700 whitespace-pre-line">
                    {c.message}
                  </p>
                </div>

                <div className="flex items-center gap-1 flex-shrink-0">
                  <button
                    onClick={() => handleToggleRead(c)}
                    title={c.isRead ? 'Mark as unread' : 'Mark as read'}
                    className="p-2 rounded-lg text-gray-600 hover:bg-gray-100"
                  >
                    {c.isRead ? (
                      <Mail className="w-4 h-4" />
                    ) : (
                      <MailOpen className="w-4 h-4" />
                    )}
                  </button>
                  <button
                    onClick={() => setDeleteTarget(c)}
                    title="Delete"
                    className="p-2 rounded-lg text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Inquiry"
        message={`Delete message from "${deleteTarget?.name}" permanently?`}
        loading={saving}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};

export default ManageContacts;
