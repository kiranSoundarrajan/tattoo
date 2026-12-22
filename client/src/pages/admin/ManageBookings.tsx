import React, { useEffect, useState } from 'react';
import { Trash2, Search } from 'lucide-react';
import { appointmentsApi } from '../../api/services';
import { Appointment, AppointmentStatus } from '../../types';
import ConfirmDialog from '../../components/admin/ConfirmDialog';
import StatusBadge from '../../components/admin/StatusBadge';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

const STATUS_OPTIONS: AppointmentStatus[] = [
  'pending',
  'confirmed',
  'completed',
  'cancelled',
];

const ManageBookings: React.FC = () => {
  const [bookings, setBookings] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<Appointment | null>(null);

  const loadBookings = async () => {
    setLoading(true);
    try {
      const data = await appointmentsApi.getAll({
        ...(statusFilter !== 'all' ? { status: statusFilter } : {}),
        ...(search.trim() ? { search: search.trim() } : {}),
      });
      setBookings(data);
      setError('');
    } catch (err: any) {
      setError(err.message || 'Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(loadBookings, 200);
    return () => clearTimeout(timer);
  }, [statusFilter, search]);

  const handleStatusChange = async (id: string, status: AppointmentStatus) => {
    try {
      const updated = await appointmentsApi.updateStatus(id, status);
      setBookings((prev) => prev.map((b) => (b.id === updated.id ? updated : b)));
    } catch (err: any) {
      setError(err.message || 'Failed to update status');
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setSaving(true);
    try {
      await appointmentsApi.delete(deleteTarget.id);
      setBookings((prev) => prev.filter((b) => b.id !== deleteTarget.id));
      setDeleteTarget(null);
    } catch (err: any) {
      setError(err.message || 'Failed to delete booking');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Bookings & Appointments</h1>
        <p className="text-sm text-gray-600">
          Review client booking requests submitted from the website.
        </p>
      </div>

      {error && (
        <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm border border-red-200">
          {error}
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search client, email, artist, service..."
            className="w-full pl-9 pr-4 py-2.5 bg-white border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-red-500"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2.5 bg-white border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-red-500 capitalize"
        >
          <option value="all">All Statuses</option>
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s} className="capitalize">
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-16 flex justify-center">
            <LoadingSpinner />
          </div>
        ) : bookings.length === 0 ? (
          <div className="py-16 text-center text-gray-500 text-sm">
            No bookings found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
                <tr>
                  <th className="px-5 py-3 font-semibold">Client</th>
                  <th className="px-5 py-3 font-semibold">Service / Artist</th>
                  <th className="px-5 py-3 font-semibold">Schedule</th>
                  <th className="px-5 py-3 font-semibold">Estimate</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                  <th className="px-5 py-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {bookings.map((b) => (
                  <tr key={b.id} className="hover:bg-gray-50 align-top">
                    <td className="px-5 py-4">
                      <div className="font-semibold text-gray-900">{b.clientName}</div>
                      <div className="text-xs text-gray-500">{b.clientEmail}</div>
                      <div className="text-xs text-gray-500">{b.clientPhone}</div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="font-medium text-gray-900">{b.service}</div>
                      <div className="text-xs text-gray-500">
                        Artist: {b.artistName} · {b.location}
                      </div>
                      <p className="text-xs text-gray-600 mt-1 max-w-xs line-clamp-2">
                        {b.description}
                      </p>
                    </td>
                    <td className="px-5 py-4 text-xs text-gray-700 whitespace-nowrap">
                      <div>{b.date}</div>
                      <div className="text-gray-500">
                        {b.time} ({b.duration}h)
                      </div>
                    </td>
                    <td className="px-5 py-4 font-semibold text-gray-900">
                      ${b.estimatedCost}
                    </td>
                    <td className="px-5 py-4">
                      <div className="space-y-1.5">
                        <StatusBadge status={b.status} />
                        <select
                          value={b.status}
                          onChange={(e) =>
                            handleStatusChange(b.id, e.target.value as AppointmentStatus)
                          }
                          className="block text-xs border border-gray-300 rounded px-2 py-1 bg-white capitalize"
                        >
                          {STATUS_OPTIONS.map((s) => (
                            <option key={s} value={s} className="capitalize">
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        onClick={() => setDeleteTarget(b)}
                        className="p-2 rounded-lg text-red-600 hover:bg-red-50"
                        title="Delete booking"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Booking"
        message={`Delete booking for "${deleteTarget?.clientName}" on ${deleteTarget?.date}?`}
        loading={saving}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};

export default ManageBookings;
