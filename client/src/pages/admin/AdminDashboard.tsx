import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  Image,
  Calendar,
  Mail,
  Briefcase,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import { dashboardApi } from '../../api/services';
import { useAppSelector } from '../../store/hooks';
import {
  buildPermissionSet,
  canAccessPermission,
  PERMISSION_META,
  USER_ROLES,
} from '../../constants/permissions';
import { DashboardStats } from '../../types';
import StatCard from '../../components/admin/StatCard';
import StatusBadge from '../../components/admin/StatusBadge';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

const AdminDashboard: React.FC = () => {
  const { user } = useAppSelector((state) => state.auth);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const isSuper = user?.role === USER_ROLES.SUPER_ADMIN;
  const permissionSet = useMemo(
    () => buildPermissionSet(user?.permissions),
    [user?.permissions]
  );

  const can = (perm: keyof typeof PERMISSION_META) =>
    canAccessPermission(user?.role, permissionSet, perm);

  useEffect(() => {
    dashboardApi
      .getStats()
      .then(setStats)
      .catch((err) => setError(err.message || 'Failed to load dashboard'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="py-20 flex justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Welcome back, {user?.name}
          </h1>
          <p className="text-sm text-gray-600">
            {isSuper
              ? 'Full platform overview — you have unrestricted Super Admin control.'
              : 'Here is an overview of the pages assigned to your account.'}
          </p>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
          {error}
        </div>
      )}

      {stats && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {can('artists') && (
              <StatCard
                icon={<Users className="w-5 h-5" />}
                label="Artists"
                value={stats.counts.totalArtists}
                to="/admin/artists"
                accentClass="bg-blue-100 text-blue-600"
              />
            )}
            {can('gallery') && (
              <StatCard
                icon={<Image className="w-5 h-5" />}
                label="Gallery Items"
                value={stats.counts.totalGallery}
                to="/admin/gallery"
                accentClass="bg-purple-100 text-purple-600"
              />
            )}
            {can('services') && (
              <StatCard
                icon={<Briefcase className="w-5 h-5" />}
                label="Services"
                value={stats.counts.totalServices}
                to="/admin/services"
                accentClass="bg-emerald-100 text-emerald-600"
              />
            )}
            {can('bookings') && (
              <StatCard
                icon={<Calendar className="w-5 h-5" />}
                label="Bookings"
                value={stats.counts.totalBookings}
                sublabel={`${stats.counts.pendingBookings} pending`}
                to="/admin/bookings"
                accentClass="bg-amber-100 text-amber-600"
              />
            )}
            {can('contacts') && (
              <StatCard
                icon={<Mail className="w-5 h-5" />}
                label="Inquiries"
                value={stats.counts.totalContacts}
                sublabel={`${stats.counts.unreadContacts} unread`}
                to="/admin/contacts"
                accentClass="bg-red-100 text-red-600"
              />
            )}
            {isSuper && (
              <StatCard
                icon={<ShieldCheck className="w-5 h-5" />}
                label="Admins"
                value={stats.counts.totalAdmins ?? 0}
                sublabel={`${stats.counts.activeAdmins ?? 0} active`}
                to="/super-admin/admins"
                accentClass="bg-amber-100 text-amber-700"
              />
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {can('bookings') && (
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-bold text-gray-900">Recent Bookings</h2>
                  <Link
                    to="/admin/bookings"
                    className="text-sm text-red-600 hover:underline flex items-center gap-1"
                  >
                    View all <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                {stats.recentBookings.length === 0 ? (
                  <p className="text-sm text-gray-500 py-6 text-center">
                    No bookings yet.
                  </p>
                ) : (
                  <div className="divide-y divide-gray-100">
                    {stats.recentBookings.map((b) => (
                      <div key={b.id} className="py-3 flex items-center justify-between gap-2">
                        <div>
                          <div className="text-sm font-semibold text-gray-900">
                            {b.clientName}
                          </div>
                          <div className="text-xs text-gray-500">
                            {b.service} · {b.date} at {b.time}
                          </div>
                        </div>
                        <StatusBadge status={b.status} />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {can('contacts') && (
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-bold text-gray-900">Recent Inquiries</h2>
                  <Link
                    to="/admin/contacts"
                    className="text-sm text-red-600 hover:underline flex items-center gap-1"
                  >
                    View all <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                {stats.recentContacts.length === 0 ? (
                  <p className="text-sm text-gray-500 py-6 text-center">
                    No contact inquiries yet.
                  </p>
                ) : (
                  <div className="divide-y divide-gray-100">
                    {stats.recentContacts.map((c) => (
                      <div key={c.id} className="py-3 flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-gray-900 truncate">
                            {c.name}
                          </div>
                          <div className="text-xs text-gray-500 truncate">
                            {c.subject} · {c.email}
                          </div>
                        </div>
                        <StatusBadge status={c.isRead ? 'read' : 'unread'} />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {!isSuper && (user?.permissions?.length || 0) === 0 && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 text-center">
              <h3 className="font-bold text-amber-900 mb-1">
                No Page Permissions Assigned Yet
              </h3>
              <p className="text-sm text-amber-800">
                Contact a Super Admin to assign page management permissions to your account.
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default AdminDashboard;
