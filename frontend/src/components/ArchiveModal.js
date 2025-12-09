import React, { useState, useMemo } from 'react';
import { X, Archive, Search, Trash2, RotateCcw, Calendar, Clock, Tag } from 'lucide-react';
import { PRIORITY_COLORS } from '../utils/constants';

function ArchiveModal({ archivedTasks, columns, onUnarchive, onDelete, darkMode, onClose }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPriority, setFilterPriority] = useState('');
  const [filterColumn, setFilterColumn] = useState('');

  const getColumnName = (columnId) => {
    const column = columns.find(c => c.id === columnId);
    return column ? column.name : 'Unknown';
  };

  const filteredTasks = useMemo(() => {
    return archivedTasks.filter(task => {
      const matchesSearch = !searchQuery || 
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (task.tags && task.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())));
      
      const matchesPriority = !filterPriority || task.priority === filterPriority;
      const matchesColumn = !filterColumn || task.columnId === filterColumn;

      return matchesSearch && matchesPriority && matchesColumn;
    });
  }, [archivedTasks, searchQuery, filterPriority, filterColumn]);

  const handleDelete = async (taskId) => {
    if (window.confirm('Are you sure you want to permanently delete this task? This action cannot be undone.')) {
      await onDelete(taskId);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className={`${darkMode ? 'bg-slate-900' : 'bg-white'} rounded-lg shadow-2xl max-w-6xl w-full max-h-[90vh] flex flex-col animate-slide-up border ${darkMode ? 'border-slate-700' : 'border-slate-200'}`}>
        {/* Header */}
        <div className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'} px-6 py-4 rounded-t-lg flex justify-between items-center border-b`}>
          <div className="flex items-center gap-3">
            <Archive className={darkMode ? 'text-slate-300' : 'text-slate-700'} size={24} />
            <h2 className={`text-title ${darkMode ? 'text-slate-50' : 'text-slate-900'}`} style={{ fontSize: '1.5rem' }}>
              Archived Tasks
            </h2>
            <span className={`px-2 py-1 rounded text-caption font-medium ${darkMode ? 'bg-slate-700 text-slate-300' : 'bg-slate-200 text-slate-700'}`}>
              {archivedTasks.length}
            </span>
          </div>
          <button
            onClick={onClose}
            className={`p-2 rounded-lg transition-colors duration-200 ${darkMode ? 'text-slate-400 hover:text-slate-200 hover:bg-slate-700' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-100'}`}
            title="Close"
          >
            <X size={20} />
          </button>
        </div>

        {/* Search and Filters */}
        <div className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'} px-6 py-4 border-b`}>
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`} size={18} />
              <input
                type="text"
                placeholder="Search archived tasks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full pl-10 pr-4 py-2 rounded-lg border text-body transition-colors duration-200 ${
                  darkMode 
                    ? 'bg-slate-900 border-slate-700 text-slate-200 placeholder-slate-500 focus:border-slate-600 focus:outline-none' 
                    : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 focus:border-slate-300 focus:outline-none'
                }`}
              />
            </div>

            {/* Priority Filter */}
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className={`px-4 py-2 rounded-lg border text-body transition-colors duration-200 ${
                darkMode 
                  ? 'bg-slate-900 border-slate-700 text-slate-200 focus:border-slate-600 focus:outline-none' 
                  : 'bg-white border-slate-200 text-slate-900 focus:border-slate-300 focus:outline-none'
              }`}
            >
              <option value="">All Priorities</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>

            {/* Column Filter */}
            <select
              value={filterColumn}
              onChange={(e) => setFilterColumn(e.target.value)}
              className={`px-4 py-2 rounded-lg border text-body transition-colors duration-200 ${
                darkMode 
                  ? 'bg-slate-900 border-slate-700 text-slate-200 focus:border-slate-600 focus:outline-none' 
                  : 'bg-white border-slate-200 text-slate-900 focus:border-slate-300 focus:outline-none'
              }`}
            >
              <option value="">All Columns</option>
              {columns.map(column => (
                <option key={column.id} value={column.id}>{column.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {archivedTasks.length === 0 ? (
            <div className={`text-center py-12 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              <Archive size={48} className="mx-auto mb-4 opacity-50" />
              <p className="text-body">No archived tasks</p>
            </div>
          ) : filteredTasks.length === 0 ? (
            <div className={`text-center py-12 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              <Search size={48} className="mx-auto mb-4 opacity-50" />
              <p className="text-body">No tasks match your filters</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredTasks.map((task) => {
                const isOverdue = task.dueDate && new Date(task.dueDate) < new Date();
                const completedSubtasks = task.subtasks ? task.subtasks.filter(st => st.completed).length : 0;
                const totalSubtasks = task.subtasks ? task.subtasks.length : 0;

                return (
                  <div
                    key={task.id}
                    className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} border rounded-lg p-4 transition-all duration-200 hover:shadow-md`}
                  >
                    <div className="flex justify-between items-start gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h3 className={`font-semibold text-body ${darkMode ? 'text-slate-50' : 'text-slate-900'}`}>
                            {task.title}
                          </h3>
                        </div>
                        
                        {task.description && (
                          <p className={`text-caption mb-3 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                            {task.description}
                          </p>
                        )}

                        {/* Metadata */}
                        <div className="flex flex-wrap gap-2 mb-3">
                          <span className={`px-2 py-1 rounded text-caption ${darkMode ? 'bg-slate-700 text-slate-300' : 'bg-slate-100 text-slate-700'}`}>
                            {getColumnName(task.columnId)}
                          </span>
                          
                          {task.priority && (
                            <span 
                              className={`px-2 py-1 rounded text-caption font-medium`}
                              style={{ 
                                backgroundColor: PRIORITY_COLORS[task.priority] || PRIORITY_COLORS.Medium,
                                color: 'white'
                              }}
                            >
                              {task.priority}
                            </span>
                          )}
                          
                          {task.tags && task.tags.length > 0 && task.tags.map((tag, idx) => (
                            <span key={idx} className={`px-2 py-1 rounded text-caption flex items-center gap-1 ${darkMode ? 'bg-blue-900/50 text-blue-300' : 'bg-blue-50 text-blue-700'}`}>
                              <Tag size={12} />
                              {tag}
                            </span>
                          ))}
                        </div>

                        {/* Additional Info */}
                        <div className="flex flex-wrap gap-4 text-caption">
                          {task.dueDate && (
                            <div className={`flex items-center gap-1 ${isOverdue ? 'text-red-500' : darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                              <Calendar size={14} />
                              <span>{new Date(task.dueDate).toLocaleDateString()}</span>
                              {isOverdue && <span className="ml-1">(Overdue)</span>}
                            </div>
                          )}
                          
                          {(task.estimatedTime || task.actualTime) && (
                            <div className={`flex items-center gap-1 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                              <Clock size={14} />
                              {task.actualTime > 0 && <span>{task.actualTime}m</span>}
                              {task.estimatedTime && (
                                <span className={task.actualTime > 0 ? 'ml-1' : ''}>
                                  {task.actualTime > 0 ? '/ ' : ''}{task.estimatedTime}m est.
                                </span>
                              )}
                            </div>
                          )}

                          {totalSubtasks > 0 && (
                            <div className={`${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                              Subtasks: {completedSubtasks}/{totalSubtasks}
                            </div>
                          )}

                          {task.archivedAt && (
                            <div className={`${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>
                              Archived: {new Date(task.archivedAt).toLocaleDateString()}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex flex-col gap-2">
                        <button
                          onClick={() => onUnarchive(task.id)}
                          className={`px-4 py-2 rounded-lg text-body font-medium border transition-all duration-200 flex items-center gap-2 ${
                            darkMode
                              ? 'bg-green-600 hover:bg-green-700 text-white border-green-600'
                              : 'bg-green-500 hover:bg-green-600 text-white border-green-500'
                          }`}
                          title="Unarchive task"
                        >
                          <RotateCcw size={16} />
                          <span>Unarchive</span>
                        </button>
                        
                        {onDelete && (
                          <button
                            onClick={() => handleDelete(task.id)}
                            className={`px-4 py-2 rounded-lg text-body font-medium border transition-all duration-200 flex items-center gap-2 ${
                              darkMode
                                ? 'bg-red-600 hover:bg-red-700 text-white border-red-600'
                                : 'bg-red-500 hover:bg-red-600 text-white border-red-500'
                            }`}
                            title="Delete permanently"
                          >
                            <Trash2 size={16} />
                            <span>Delete</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'} px-6 py-3 rounded-b-lg border-t flex justify-between items-center`}>
          <div className={`text-caption ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Showing {filteredTasks.length} of {archivedTasks.length} archived tasks
          </div>
          <button
            onClick={onClose}
            className={`px-4 py-2 rounded-lg text-body font-medium border transition-all duration-200 ${
              darkMode
                ? 'bg-slate-700 text-slate-200 border-slate-600 hover:bg-slate-600'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default ArchiveModal;
