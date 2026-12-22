import React, { useEffect, useMemo, useState } from 'react';
import { Plus, Pencil, Trash2, Search, Star } from 'lucide-react';
import { artistsApi } from '../../api/services';
import { Artist } from '../../types';
import { resolveMediaUrl } from '../../utils/media';
import ArtistFormModal from '../../components/admin/ArtistFormModal';
import ConfirmDialog from '../../components/admin/ConfirmDialog';
import StatusBadge from '../../components/admin/StatusBadge';
import Button from '../../components/ui/button';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

const ManageArtists: React.FC = () => {
  const [artists, setArtists] = useState<Artist[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Artist | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Artist | null>(null);

  const loadArtists = async () => {
    setLoading(true);
    try {
      setArtists(await artistsApi.getAll(true));
      setError('');
    } catch (err: any) {
      setError(err.message || 'Failed to load artists');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadArtists();
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return artists;
    return artists.filter(
      (a) =>
        a.name.toLowerCase().includes(q) ||
        a.title.toLowerCase().includes(q) ||
        a.specialization.some((s) => s.toLowerCase().includes(q))
    );
  }, [artists, search]);

  const handleSave = async (formData: FormData) => {
    setSaving(true);
    try {
      if (editing) {
        const updated = await artistsApi.update(editing.id, formData);
        setArtists((prev) => prev.map((a) => (a.id === updated.id ? updated : a)));
      } else {
        const created = await artistsApi.create(formData);
        setArtists((prev) => [created, ...prev]);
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
      await artistsApi.delete(deleteTarget.id);
      setArtists((prev) => prev.filter((a) => a.id !== deleteTarget.id));
      setDeleteTarget(null);
    } catch (err: any) {
      setError(err.message || 'Failed to delete artist');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Artists Management</h1>
          <p className="text-sm text-gray-600">
            Changes immediately reflect on Home, Artists, and Booking pages.
          </p>
        </div>
        <Button
          onClick={() => {
            setEditing(null);
            setModalOpen(true);
          }}
          leftIcon={<Plus className="w-4 h-4" />}
        >
          Add Artist
        </Button>
      </div>

      {error && (
        <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm border border-red-200">
          {error}
        </div>
      )}

      <div className="relative max-w-md">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search artists or styles..."
          className="w-full pl-9 pr-4 py-2.5 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none text-sm"
        />
      </div>

      {loading ? (
        <div className="py-16 flex justify-center">
          <LoadingSpinner />
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 py-16 text-center text-gray-500 text-sm">
          No artists found. Click <strong>Add Artist</strong> to create your first artist.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((artist) => (
            <div
              key={artist.id}
              className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col"
            >
              <div className="relative h-48 bg-gray-100">
                <img
                  src={resolveMediaUrl(artist.imageUrl)}
                  alt={artist.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 flex gap-1.5">
                  <StatusBadge status={artist.isActive ? 'active' : 'inactive'} />
                  {artist.isFeatured && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-400 text-gray-950">
                      <Star className="w-3 h-3 fill-current" /> Featured
                    </span>
                  )}
                </div>
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <h3 className="font-bold text-gray-900">{artist.name}</h3>
                <p className="text-xs text-gray-500 mb-2">{artist.title}</p>
                <p className="text-xs text-gray-600 line-clamp-2 mb-3">{artist.bio}</p>
                <div className="flex flex-wrap gap-1 mb-3">
                  {artist.specialization.slice(0, 3).map((s) => (
                    <span
                      key={s}
                      className="px-2 py-0.5 rounded bg-gray-100 text-gray-700 text-xs"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <div className="mt-auto pt-3 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs text-gray-600">
                    {artist.experience} yrs · ${artist.hourlyRate}/hr
                  </span>
                  <div className="flex gap-1">
                    <button
                      onClick={() => {
                        setEditing(artist);
                        setModalOpen(true);
                      }}
                      className="p-1.5 rounded-lg text-gray-600 hover:bg-gray-100"
                      title="Edit"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setDeleteTarget(artist)}
                      className="p-1.5 rounded-lg text-red-600 hover:bg-red-50"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <ArtistFormModal
        open={modalOpen}
        artist={editing}
        saving={saving}
        onClose={() => {
          setModalOpen(false);
          setEditing(null);
        }}
        onSubmit={handleSave}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Artist"
        message={`Delete "${deleteTarget?.name}" permanently from the website?`}
        loading={saving}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};

export default ManageArtists;
