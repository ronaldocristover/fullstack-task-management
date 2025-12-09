import React, { useState, useEffect } from 'react';
import { X, Image as ImageIcon } from 'lucide-react';

const PRESET_BACKGROUNDS = [
  { name: 'Blue', value: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
  { name: 'Green', value: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
  { name: 'Orange', value: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
  { name: 'Purple', value: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' },
  { name: 'Pink', value: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' },
  { name: 'None', value: null },
];

function WorkspaceModal({ workspace, onSave, darkMode, onClose }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedPreset, setSelectedPreset] = useState(null);

  useEffect(() => {
    if (workspace) {
      setName(workspace.name || '');
      setDescription(workspace.description || '');
      setSelectedPreset(workspace.backgroundImage || null);
    } else {
      setName('');
      setDescription('');
      setSelectedPreset(null);
    }
  }, [workspace]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      return;
    }

    onSave({
      name: name.trim(),
      description: description.trim() || null,
      backgroundImage: selectedPreset,
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className={`${darkMode ? 'bg-slate-900' : 'bg-white'} rounded-lg shadow-2xl max-w-2xl w-full animate-slide-up border ${darkMode ? 'border-slate-700' : 'border-slate-200'}`}>
        {/* Header */}
        <div className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'} px-6 py-4 rounded-t-lg flex justify-between items-center border-b`}>
          <h2 className={`text-title ${darkMode ? 'text-slate-50' : 'text-slate-900'}`} style={{ fontSize: '1.5rem' }}>
            {workspace ? 'Edit Workspace' : 'Create Workspace'}
          </h2>
          <button
            onClick={onClose}
            className={`p-2 rounded-lg transition-colors duration-200 ${
              darkMode 
                ? 'text-slate-400 hover:text-slate-200 hover:bg-slate-700' 
                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-100'
            }`}
            title="Close"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="p-6">
          {/* Name */}
          <div className="mb-6">
            <label className={`block text-body font-semibold mb-2 ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
              Workspace Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className={`w-full px-4 py-2 rounded-lg border text-body transition-colors duration-200 ${
                darkMode 
                  ? 'bg-slate-800 border-slate-700 text-slate-200 placeholder-slate-500 focus:border-slate-600 focus:outline-none' 
                  : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 focus:border-slate-300 focus:outline-none'
              }`}
              placeholder="Enter workspace name"
            />
          </div>

          {/* Description */}
          <div className="mb-6">
            <label className={`block text-body font-semibold mb-2 ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className={`w-full px-4 py-2 rounded-lg border text-body transition-colors duration-200 ${
                darkMode 
                  ? 'bg-slate-800 border-slate-700 text-slate-200 placeholder-slate-500 focus:border-slate-600 focus:outline-none' 
                  : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 focus:border-slate-300 focus:outline-none'
              }`}
              placeholder="Enter workspace description (optional)"
            />
          </div>

          {/* Background */}
          <div className="mb-6">
            <label className={`block text-body font-semibold mb-2 ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
              Background
            </label>
            <div className="grid grid-cols-3 gap-3">
              {PRESET_BACKGROUNDS.map((preset) => (
                <button
                  key={preset.name}
                  type="button"
                  onClick={() => {
                    setSelectedPreset(preset.value);
                  }}
                  className={`relative h-20 rounded-lg border-2 transition-all duration-200 ${
                    selectedPreset === preset.value
                      ? 'border-blue-500 ring-2 ring-blue-500'
                      : darkMode
                        ? 'border-slate-700 hover:border-slate-600'
                        : 'border-slate-200 hover:border-slate-300'
                  }`}
                  style={preset.value ? { background: preset.value } : {}}
                >
                  {!preset.value && (
                    <div className={`absolute inset-0 flex items-center justify-center ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                      <ImageIcon size={20} />
                    </div>
                  )}
                  <div className={`absolute bottom-1 left-1 right-1 text-caption text-center px-1 py-0.5 rounded ${
                    darkMode ? 'bg-slate-900/70 text-slate-200' : 'bg-white/70 text-slate-700'
                  }`}>
                    {preset.name}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className={`px-4 py-2 rounded-lg text-body font-medium border transition-all duration-200 ${
                darkMode
                  ? 'bg-slate-700 text-slate-200 border-slate-600 hover:bg-slate-600'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg text-body font-semibold border transition-all duration-200 bg-blue-600 text-white border-blue-600 hover:bg-blue-700"
            >
              {workspace ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default WorkspaceModal;

