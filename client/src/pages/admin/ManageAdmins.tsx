import React, { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Power, ShieldCheck } from 'lucide-react';
import { superAdminApi } from '../../api/superAdminApi';
import { AdminUserPayload, User } from '../../types';
import { PERMISSION_META } from '../../constants/permissions';
import AdminUserFormModal from '../../components/admin/AdminUserFormModal';
import ConfirmDialog from '../../components/admin/ConfirmDialog';
import StatusBadge from '../../components/admin/StatusBadge';
import Button from '../../components/ui/button';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

const ManageAdmins: React.FC = () => {
  const [admins, setAdmins] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<User | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<User | null>(null);

  const loadAdmins = async () => {
    setLoading(true);
    try {
      setAdmins(await superAdminApi.listAdmins());
      setError('');
    } catch (err: any) {
      setError(err.message || 'Failed to load admin accounts');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAdmins();
  }, []);

  const handleSave = async (payload: AdminUserPayload) => {
    setSaving(true);
    try {
      if (editing) {
        const updated = await superAdminApi.updateAdmin(editing.id, payload);
        setAdmins((prev) => prev.map((a) => (a.id === updated.id ? updated : a)));
      } else {
        const created = await superAdminApi.createAdmin(payload);
        setAdmins((prev) => [created, ...prev]);
      }
      setModalOpen(false);
      setEditing(null);
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = async (admin: User) => {
    try {
      const updated = await superAdminApi.toggleStatus(admin.id, !admin.isActive);
      setAdmins((prev) => prev.map((a) => (a.id === updated.id ? updated : a)));
    } catch (err: any) {
      setError(err.message || 'Failed to update status');
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setSaving(true);
    try {
      await superAdminApi.deleteAdmin(deleteTarget.id);
      setAdmins((prev) => prev.filter((a) => a.id !== deleteTarget.id));
      setDeleteTarget(null);
    } catch (err: any) {
      setError(err.message || 'Failed to delete admin');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-amber-500" />
            Manage Admins
          </h1>
          <p className="text-sm text-gray-600">
            Create, activate, deactivate, delete admins and assign page permissions.
          </p>
        </div>
        <Button
          onClick={() => {
            setEditing(null);
            setModalOpen(true);
          }}
          leftIcon={<Plus className="w-4 h-4" />}
          className="bg-amber-500 hover:bg-amber-400 text-gray-950 font-semibold"
        >
          Create Admin
        </Button>
      </div>

      {error && (
        <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm border border-red-200">
          {error}
        </div>
      )}

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-16 flex justify-center">
            <LoadingSpinner />
          </div>
        ) : admins.length === 0 ? (
          <div className="py-16 text-center text-gray-500 text-sm">
            No admin accounts yet. Click <strong>Create Admin</strong> to add one.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
                <tr>
                  <th className="px-5 py-3 font-semibold">Admin</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                  <th className="px-5 py-3 font-semibold">Assigned Permissions</th>
                  <th className="px-5 py-3 font-semibold">Last Login</th>
                  <th className="px-5 py-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {admins.map((admin) => (
                  <tr key={admin.id} className="hover:bg-gray-50">
                    <td className="px-5 py-4">
                      <div className="font-semibold text-gray-900">{admin.name}</div>
                      <div className="text-xs text-gray-500">{admin.email}</div>
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge status={admin.isActive ? 'active' : 'inactive'} />
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex flex-wrap gap-1.5 max-w-md">
                        {(admin.permissions || []).length === 0 ? (
                          <span className="text-xs text-gray-400">None assigned</span>
                        ) : (
                          admin.permissions.map((perm) => (
                            <span
                              key={perm}
                              className="px-2 py-0.5 rounded bg-gray-100 text-gray-700 text-xs font-medium"
                            >
                              {PERMISSION_META[perm]?.label || perm}
                            </span>
                          ))
                        )}
                      </div>
                    </td>
                    <td className="px-5 py-4 text-xs text-gray-500">
                      {admin.lastLoginAt
                        ? new Date(admin.lastLoginAt).toLocaleString()
                        : 'Never'}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleToggle(admin)}
                          title={admin.isActive ? 'Deactivate' : 'Activate'}
                          className={`p-2 rounded-lg transition-colors ${
                            admin.isActive
                              ? 'text-amber-700 hover:bg-amber-50'
                              : 'text-green-700 hover:bg-green-50'
                          }`}
                        >
                          <Power className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            setEditing(admin);
                            setModalOpen(true);
                          }}
                          title="Edit"
                          className="p-2 rounded-lg text-gray-600 hover:bg-gray-100"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteTarget(admin)}
                          title="Delete"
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
        )}
      </div>

      <AdminUserFormModal
        open={modalOpen}
        admin={editing}
        saving={saving}
        onClose={() => {
          setModalOpen(false);
          setEditing(null);
        }}
        onSubmit={handleSave}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Admin Account"
        message={`Permanently remove "${deleteTarget?.name}" (${deleteTarget?.email})? They will immediately lose all access.`}
        loading={saving}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};

export default ManageAdmins;
