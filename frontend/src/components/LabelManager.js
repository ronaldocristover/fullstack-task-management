import React, { useState, useEffect } from 'react';
import { X, Tag } from 'lucide-react';

const PRESET_COLORS = [
  '#EF4444', // Red
  '#F59E0B', // Yellow/Orange
  '#10B981', // Green
  '#3B82F6', // Blue
  '#8B5CF6', // Purple
  '#EC4899', // Pink
  '#6B7280', // Gray
  '#F97316', // Orange
];

function LabelManager({ labels, workspaceId, onSave, onDelete, darkMode, onClose }) {
  const [name, setName] = useState('');
  const [color, setColor] = useState(PRESET_COLORS[0]);
  const [editingLabel, setEditingLabel] = useState(null);

  useEffect(() => {
    if (editingLabel) {
      setName(editingLabel.name);
      setColor(editingLabel.color);
    } else {
      setName('');
      setColor(PRESET_COLORS[0]);
    }
  }, [editingLabel]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    onSave({
      name: name.trim(),
      color,
      workspaceId: workspaceId || null,
    });

    setName('');
    setColor(PRESET_COLORS[0]);
    setEditingLabel(null);
  };

  const handleEdit = (label) => {
    setEditingLabel(label);
  };

  const handleCancel = () => {
    setName('');
    setColor(PRESET_COLORS[0]);
    setEditingLabel(null);
  };

  return (
    <div className={`${darkMode ? 'bg-slate-800' : 'bg-white'} rounded-lg border ${darkMode ? 'border-slate-700' : 'border-slate-200'} p-4`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className={`text-body font-semibold flex items-center gap-2 ${darkMode ? 'text-slate-50' : 'text-slate-900'}`}>
          <Tag size={18} />
          Labels
        </h3>
        {onClose && (
          <button
            onClick={onClose}
            className={`p-1 rounded transition-colors ${darkMode ? 'text-slate-400 hover:text-slate-200' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Create/Edit Form */}
      <form onSubmit={handleSubmit} className="mb-4">
        <div className="flex gap-2 mb-2">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Label name"
            className={`flex-1 px-3 py-2 rounded-lg border text-body transition-colors ${
              darkMode 
                ? 'bg-slate-900 border-slate-700 text-slate-200 placeholder-slate-500 focus:border-slate-600 focus:outline-none' 
                : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 focus:border-slate-300 focus:outline-none'
            }`}
            required
          />
          <div className="flex gap-1">
            {PRESET_COLORS.map((presetColor) => (
              <button
                key={presetColor}
                type="button"
                onClick={() => setColor(presetColor)}
                className={`w-8 h-8 rounded border-2 transition-all ${
                  color === presetColor
                    ? 'border-slate-900 dark:border-slate-100 ring-2 ring-blue-500'
                    : 'border-slate-300 dark:border-slate-600 hover:border-slate-400'
                }`}
                style={{ backgroundColor: presetColor }}
                title={presetColor}
              />
            ))}
          </div>
        </div>
        <div className="flex gap-2">
          <button
            type="submit"
            className="flex-1 px-4 py-2 rounded-lg text-body font-medium border transition-all bg-blue-600 text-white border-blue-600 hover:bg-blue-700"
          >
            {editingLabel ? 'Update' : 'Create'} Label
          </button>
          {editingLabel && (
            <button
              type="button"
              onClick={handleCancel}
              className={`px-4 py-2 rounded-lg text-body font-medium border transition-all ${
                darkMode
                  ? 'bg-slate-700 text-slate-200 border-slate-600 hover:bg-slate-600'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Labels List */}
      <div className="space-y-2 max-h-64 overflow-y-auto">
        {labels.length === 0 ? (
          <div className={`text-center py-4 text-caption ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            No labels yet
          </div>
        ) : (
          labels.map((label) => (
            <div
              key={label.id}
              className={`flex items-center justify-between p-2 rounded-lg ${
                darkMode ? 'bg-slate-900' : 'bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-2 flex-1">
                <div
                  className="w-4 h-4 rounded"
                  style={{ backgroundColor: label.color }}
                />
                <span className={`text-body ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                  {label.name}
                </span>
              </div>
              <div className="flex gap-1">
                <button
                  onClick={() => handleEdit(label)}
                  className={`p-1 rounded transition-colors ${
                    darkMode ? 'text-slate-400 hover:text-blue-400 hover:bg-slate-800' : 'text-slate-600 hover:text-blue-600 hover:bg-slate-100'
                  }`}
                  title="Edit"
                >
                  <Tag size={14} />
                </button>
                {onDelete && (
                  <button
                    onClick={() => onDelete(label.id)}
                    className={`p-1 rounded transition-colors ${
                      darkMode ? 'text-slate-400 hover:text-red-400 hover:bg-slate-800' : 'text-slate-600 hover:text-red-600 hover:bg-slate-100'
                    }`}
                    title="Delete"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default LabelManager;

