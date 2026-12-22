import React, { useState } from 'react';
import { UserCircle, Lock, Shield } from 'lucide-react';
import { authApi } from '../../api/authApi';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { setUser } from '../../store/slices/authSlice';
import { PERMISSION_META, USER_ROLES } from '../../constants/permissions';
import Button from '../../components/ui/button';

const AdminProfile: React.FC = () => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);

  const [name, setName] = useState(user?.name || '');
  const [profileMsg, setProfileMsg] = useState('');
  const [profileErr, setProfileErr] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [pwMsg, setPwMsg] = useState('');
  const [pwErr, setPwErr] = useState('');
  const [savingPw, setSavingPw] = useState(false);

  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileMsg('');
    setProfileErr('');
    setSavingProfile(true);
    try {
      const updated = await authApi.updateProfile(name.trim());
      dispatch(setUser(updated));
      setProfileMsg('Profile updated.');
    } catch (err: any) {
      setProfileErr(err.message || 'Failed to update profile');
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwMsg('');
    setPwErr('');
    setSavingPw(true);
    try {
      await authApi.changePassword(currentPassword, newPassword);
      setCurrentPassword('');
      setNewPassword('');
      setPwMsg('Password changed successfully.');
    } catch (err: any) {
      setPwErr(err.message || 'Failed to change password');
    } finally {
      setSavingPw(false);
    }
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>
        <p className="text-sm text-gray-600">Manage your account details and password.</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <div className="flex items-center gap-2 mb-4">
          <Shield className="w-5 h-5 text-red-600" />
          <h2 className="font-bold text-gray-900">Role & Permissions</h2>
        </div>
        <p className="text-sm text-gray-600 mb-3">
          Role:{' '}
          <span className="font-semibold text-gray-900">
            {user?.role === USER_ROLES.SUPER_ADMIN ? 'Super Admin (Full Access)' : 'Admin'}
          </span>
        </p>
        <div className="flex flex-wrap gap-2">
          {user?.role === USER_ROLES.SUPER_ADMIN ? (
            <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-semibold">
              All Pages + Admin Management
            </span>
          ) : (user?.permissions || []).length === 0 ? (
            <span className="text-sm text-gray-500">No page permissions assigned.</span>
          ) : (
            user?.permissions.map((perm) => (
              <span
                key={perm}
                className="px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-xs font-semibold"
              >
                {PERMISSION_META[perm]?.label || perm}
              </span>
            ))
          )}
        </div>
      </div>

      <form
        onSubmit={handleProfileSave}
        className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 space-y-4"
      >
        <div className="flex items-center gap-2">
          <UserCircle className="w-5 h-5 text-gray-700" />
          <h2 className="font-bold text-gray-900">Account Info</h2>
        </div>
        {profileMsg && <p className="text-sm text-green-700">{profileMsg}</p>}
        {profileErr && <p className="text-sm text-red-600">{profileErr}</p>}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input
            type="email"
            value={user?.email || ''}
            disabled
            className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 text-gray-500"
          />
        </div>
        <Button type="submit" isLoading={savingProfile}>
          Save Profile
        </Button>
      </form>

      <form
        onSubmit={handlePasswordChange}
        className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 space-y-4"
      >
        <div className="flex items-center gap-2">
          <Lock className="w-5 h-5 text-gray-700" />
          <h2 className="font-bold text-gray-900">Change Password</h2>
        </div>
        {pwMsg && <p className="text-sm text-green-700">{pwMsg}</p>}
        {pwErr && <p className="text-sm text-red-600">{pwErr}</p>}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Current Password
          </label>
          <input
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            New Password (min 8 chars)
          </label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            minLength={8}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
            required
          />
        </div>
        <Button type="submit" isLoading={savingPw}>
          Update Password
        </Button>
      </form>
    </div>
  );
};

export default AdminProfile;
