import React from 'react';

const STATUS_STYLE_MAP: Readonly<Record<string, string>> = {
  pending: 'bg-amber-100 text-amber-800',
  confirmed: 'bg-blue-100 text-blue-800',
  completed: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
  active: 'bg-green-100 text-green-800',
  inactive: 'bg-gray-200 text-gray-700',
  unread: 'bg-red-100 text-red-700',
  read: 'bg-gray-100 text-gray-600',
  featured: 'bg-red-600 text-white',
};

interface StatusBadgeProps {
  status: string;
  label?: string;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status, label }) => {
  const key = status.toLowerCase();
  const classes = STATUS_STYLE_MAP[key] || 'bg-gray-100 text-gray-700';

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${classes}`}
    >
      {label || status}
    </span>
  );
};

export default StatusBadge;
