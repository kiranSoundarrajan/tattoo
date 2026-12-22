import React, { useEffect, useState } from 'react';
import AdminModal from './AdminModal';
import PermissionCheckboxes from './PermissionCheckboxes';
import Button from '../ui/button';
import { AdminPermission } from '../../constants/permissions';
import { AdminUserPayload, User } from '../../types';

interface AdminUserFormModalProps {
  open: boolean;
  admin: User | null;
  saving: boolean;
  onClose: () => void;
  onSubmit: (payload: AdminUserPayload) => Promise<void>;
}

const AdminUserFormModal: React.FC<AdminUserFormModalProps> = ({
  open,
  admin,
  saving,
  onClose,
  onSubmit,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [permissions, setPermissions] = useState<AdminPermission[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (admin) {
      setName(admin.name);
      setEmail(admin.email);
      setPassword('');
      setIsActive(Boolean(admin.isActive));
      setPermissions(admin.permissions || []);
    } else {
      setName('');
      setEmail('');
      setPassword('');
      setIsActive(true);
      setPermissions(['artists', 'gallery', 'bookings', 'contacts']);
    }
    setError('');
  }, [admin, open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!admin && password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    if (password && password.length < 8) {
      setError('New password must be at least 8 characters.');
      return;
    }

    try {
      await onSubmit({
        name: name.trim(),
        email: email.trim(),
        ...(password ? { password } : {}),
        permissions,
        isActive,
      });
    } catch (err: any) {
      setError(err.message || 'Failed to save admin account');
    }
  };

  return (
    <AdminModal
      open={open}
      title={admin ? 'Edit Admin' : 'Create Admin'}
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
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address *
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {admin ? 'Reset Password (leave blank to keep current)' : 'Password * (min 8 chars)'}
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none"
            required={!admin}
            minLength={admin ? 0 : 8}
          />
        </div>

        <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
          <input
            type="checkbox"
            checked={isActive}
            onChange={(e) => setIsActive(e.target.checked)}
            className="rounded border-gray-300 text-amber-600"
          />
          Active Account (can sign in to Admin Panel)
        </label>

        <PermissionCheckboxes selected={permissions} onChange={setPermissions} />

        <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
          <Button type="button" variant="outline" onClick={onClose} disabled={saving}>
            Cancel
          </Button>
          <Button
            type="submit"
            isLoading={saving}
            className="bg-amber-500 hover:bg-amber-400 text-gray-950 font-semibold"
          >
            {admin ? 'Save Changes' : 'Create Admin'}
          </Button>
        </div>
      </form>
    </AdminModal>
  );
};

export default AdminUserFormModal;
