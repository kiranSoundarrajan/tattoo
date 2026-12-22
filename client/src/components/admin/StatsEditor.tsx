import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { StatEntry } from '../../types';
import Button from '../ui/button';

interface StatsEditorProps {
  title?: string;
  stats: StatEntry[];
  onChange: (next: StatEntry[]) => void;
}

/**
 * Reusable dynamic stat list editor (add / edit / remove) shared by ManageHome & ManageAbout.
 */
const StatsEditor: React.FC<StatsEditorProps> = ({
  title = 'Statistics',
  stats,
  onChange,
}) => {
  const updateStat = (idx: number, patch: Partial<StatEntry>) => {
    onChange(stats.map((s, i) => (i === idx ? { ...s, ...patch } : s)));
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-sm text-gray-700">{title}</h3>
        <Button
          type="button"
          variant="outline"
          size="sm"
          leftIcon={<Plus className="w-3.5 h-3.5" />}
          onClick={() => onChange([...stats, { value: '10+', label: 'New Stat' }])}
        >
          Add Stat
        </Button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {stats.map((stat, idx) => (
          <div key={idx} className="p-3 border rounded-lg bg-gray-50 space-y-2">
            <div className="flex items-center gap-2">
              <input
                className="flex-1 px-2.5 py-1.5 border rounded bg-white text-sm font-bold"
                value={stat.value}
                placeholder="15+"
                onChange={(e) => updateStat(idx, { value: e.target.value })}
              />
              <button
                type="button"
                onClick={() => onChange(stats.filter((_, i) => i !== idx))}
                className="p-1.5 text-red-600 hover:bg-red-50 rounded"
                aria-label="Remove stat"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <input
              className="w-full px-2.5 py-1.5 border rounded bg-white text-xs"
              value={stat.label}
              placeholder="Label"
              onChange={(e) => updateStat(idx, { label: e.target.value })}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatsEditor;
