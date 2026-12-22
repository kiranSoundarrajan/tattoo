import React, { useMemo } from 'react';
import {
  ADMIN_PERMISSIONS,
  AdminPermission,
  PERMISSION_META,
} from '../../constants/permissions';

interface PermissionCheckboxesProps {
  selected: AdminPermission[];
  onChange: (next: AdminPermission[]) => void;
}

const PermissionCheckboxes: React.FC<PermissionCheckboxesProps> = ({
  selected,
  onChange,
}) => {
  const selectedSet = useMemo(() => new Set<string>(selected), [selected]);

  const toggle = (perm: AdminPermission) => {
    const next = new Set(selectedSet);
    if (next.has(perm)) next.delete(perm);
    else next.add(perm);
    onChange(Array.from(next) as AdminPermission[]);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-700">Page Permissions</span>
        <div className="flex gap-3 text-xs">
          <button
            type="button"
            onClick={() => onChange([...ADMIN_PERMISSIONS])}
            className="text-red-600 hover:underline font-medium"
          >
            Select all
          </button>
          <button
            type="button"
            onClick={() => onChange([])}
            className="text-gray-500 hover:underline"
          >
            Clear
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {ADMIN_PERMISSIONS.map((perm) => {
          const meta = PERMISSION_META[perm];
          const checked = selectedSet.has(perm);
          return (
            <label
              key={perm}
              className={`flex items-start gap-2.5 p-3 rounded-lg border cursor-pointer transition-colors ${
                checked
                  ? 'border-amber-500 bg-amber-50'
                  : 'border-gray-200 hover:bg-gray-50'
              }`}
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => toggle(perm)}
                className="mt-0.5 rounded border-gray-300 text-amber-600 focus:ring-amber-500"
              />
              <div>
                <div className="text-sm font-medium text-gray-900">{meta.label}</div>
                <div className="text-xs text-gray-500">{meta.description}</div>
              </div>
            </label>
          );
        })}
      </div>
    </div>
  );
};

export default PermissionCheckboxes;
