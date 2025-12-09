import React, { useState } from 'react';
import { X, Search } from 'lucide-react';
import { PRIORITIES, COMMON_TAGS } from '../utils/constants';

function SearchFilterBar({ filters, onFiltersChange, columns, onClose, darkMode }) {
  const [localFilters, setLocalFilters] = useState(filters);

  const handleChange = (key, value) => {
    const newFilters = { ...localFilters, [key]: value };
    setLocalFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const clearFilters = () => {
    const clearedFilters = {
      search: '',
      priority: '',
      tag: '',
      status: ''
    };
    setLocalFilters(clearedFilters);
    onFiltersChange(clearedFilters);
  };

  return (
    <div className={`${darkMode ? 'bg-slate-900' : 'bg-white'} rounded-lg border border-slate-200 dark:border-slate-700 p-6 mb-6`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Search className={darkMode ? 'text-slate-400' : 'text-slate-500'} size={20} />
          <h3 className={`text-title ${darkMode ? 'text-slate-50' : 'text-slate-900'}`}>Search & Filter</h3>
        </div>
        <button
          onClick={onClose}
          className={`transition-colors duration-200 ${
            darkMode ? 'text-slate-400 hover:text-slate-200' : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <X size={20} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className={`block text-caption font-medium mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
            Search
          </label>
          <input
            type="text"
            value={localFilters.search}
            onChange={(e) => handleChange('search', e.target.value)}
            placeholder="Search tasks..."
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200 text-body ${
              darkMode 
                ? 'bg-slate-800 border-slate-700 text-slate-50' 
                : 'bg-white border-slate-200 text-slate-900'
            }`}
            autoFocus
          />
        </div>

        <div>
          <label className={`block text-caption font-medium mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
            Priority
          </label>
          <select
            value={localFilters.priority}
            onChange={(e) => handleChange('priority', e.target.value)}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200 text-body ${
              darkMode 
                ? 'bg-slate-800 border-slate-700 text-slate-50' 
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <option value="">All Priorities</option>
            <option value={PRIORITIES.HIGH}>High</option>
            <option value={PRIORITIES.MEDIUM}>Medium</option>
            <option value={PRIORITIES.LOW}>Low</option>
          </select>
        </div>

        <div>
          <label className={`block text-caption font-medium mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
            Tag
          </label>
          <select
            value={localFilters.tag}
            onChange={(e) => handleChange('tag', e.target.value)}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200 text-body ${
              darkMode 
                ? 'bg-slate-800 border-slate-700 text-slate-50' 
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <option value="">All Tags</option>
            {COMMON_TAGS.map(tag => (
              <option key={tag} value={tag}>{tag}</option>
            ))}
          </select>
        </div>

        <div>
          <label className={`block text-caption font-medium mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
            Status
          </label>
          <select
            value={localFilters.status}
            onChange={(e) => handleChange('status', e.target.value)}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200 text-body ${
              darkMode 
                ? 'bg-slate-800 border-slate-700 text-slate-50' 
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <option value="">All Status</option>
            {columns.map(column => (
              <option key={column.id} value={column.id}>{column.name}</option>
            ))}
          </select>
        </div>
      </div>

      {(localFilters.search || localFilters.priority || localFilters.tag || localFilters.status) && (
        <div className="mt-6 flex justify-end">
          <button
            onClick={clearFilters}
            className={`text-caption font-medium transition-colors duration-200 ${
              darkMode 
                ? 'text-slate-400 hover:text-slate-200' 
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}

export default SearchFilterBar;
