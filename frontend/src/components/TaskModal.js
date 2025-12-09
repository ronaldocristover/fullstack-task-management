import React, { useState, useEffect } from 'react';
import { X, Plus, Trash2, User } from 'lucide-react';
import { PRIORITIES, COMMON_TAGS, TASK_COLORS } from '../utils/constants';

function TaskModal({ task, columns, selectedColumnId, labels, users, onSave, onAddLabel, onRemoveLabel, onAssignUser, onUnassignUser, darkMode, onClose }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [columnId, setColumnId] = useState('');
  const [priority, setPriority] = useState(PRIORITIES.MEDIUM);
  const [tags, setTags] = useState([]);
  const [newTag, setNewTag] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [estimatedTime, setEstimatedTime] = useState('');
  const [actualTime, setActualTime] = useState('');
  const [subtasks, setSubtasks] = useState([]);
  const [newSubtask, setNewSubtask] = useState('');
  const [notes, setNotes] = useState('');
  const [color, setColor] = useState(null);
  const [taskLabels, setTaskLabels] = useState([]);
  const [taskAssignedUsers, setTaskAssignedUsers] = useState([]);

  useEffect(() => {
    if (task) {
      setTitle(task.title || '');
      setDescription(task.description || '');
      setColumnId(task.columnId || '');
      setPriority(task.priority || PRIORITIES.MEDIUM);
      setTags(task.tags || []);
      setDueDate(task.dueDate ? task.dueDate.split('T')[0] : '');
      setEstimatedTime(task.estimatedTime || '');
      setActualTime(task.actualTime || '');
      setSubtasks(task.subtasks || []);
      setNotes(task.notes || '');
      setColor(task.color || null);
    } else if (selectedColumnId) {
      setColumnId(selectedColumnId);
    } else if (columns.length > 0) {
      setColumnId(columns[0].id);
    }
  }, [task, selectedColumnId, columns]);

  const handleAddTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags([...tags, newTag.trim()]);
      setNewTag('');
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const handleAddSubtask = () => {
    if (newSubtask.trim()) {
      setSubtasks([...subtasks, { id: Date.now(), text: newSubtask.trim(), completed: false }]);
      setNewSubtask('');
    }
  };

  const handleToggleSubtask = (subtaskId) => {
    setSubtasks(subtasks.map(st => 
      st.id === subtaskId ? { ...st, completed: !st.completed } : st
    ));
  };

  const handleRemoveSubtask = (subtaskId) => {
    setSubtasks(subtasks.filter(st => st.id !== subtaskId));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      alert('Please enter a task title');
      return;
    }
    onSave({
      title: title.trim(),
      description: description.trim(),
      columnId: task ? task.columnId : columnId,
      priority,
      tags,
      dueDate: dueDate || null,
      estimatedTime: estimatedTime || null,
      actualTime: parseFloat(actualTime) || 0,
      subtasks,
      notes: notes.trim(),
      color
    });
  };

  const isOverdue = dueDate && new Date(dueDate) < new Date() && !task?.archived;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-fade-in overflow-y-auto">
      <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-2xl max-w-2xl w-full my-8 animate-slide-up`}>
        <div className={`${darkMode ? 'bg-gray-700' : 'bg-gray-100'} p-6 rounded-t-lg flex justify-between items-center`}>
          <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
            {task ? 'Edit Task' : 'Add New Task'}
          </h2>
          <button
            onClick={onClose}
            className={darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-800'}
          >
            <X size={24} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 max-h-[80vh] overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="md:col-span-2">
              <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Title *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none ${
                  darkMode 
                    ? 'bg-gray-700 border-gray-600 text-white' 
                    : 'bg-white border-gray-300 text-gray-900'
                }`}
                placeholder="Enter task title"
                autoFocus
              />
            </div>

            <div className="md:col-span-2">
              <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none resize-none ${
                  darkMode 
                    ? 'bg-gray-700 border-gray-600 text-white' 
                    : 'bg-white border-gray-300 text-gray-900'
                }`}
                rows="3"
                placeholder="Enter task description"
              />
            </div>

            {!task && (
              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Column
                </label>
                <select
                  value={columnId}
                  onChange={(e) => setColumnId(e.target.value)}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none ${
                    darkMode 
                      ? 'bg-gray-700 border-gray-600 text-white' 
                      : 'bg-white border-gray-300 text-gray-900'
                  }`}
                >
                  {columns.map(column => (
                    <option key={column.id} value={column.id}>
                      {column.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Priority
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none ${
                  darkMode 
                    ? 'bg-gray-700 border-gray-600 text-white' 
                    : 'bg-white border-gray-300 text-gray-900'
                }`}
              >
                <option value={PRIORITIES.HIGH}>High</option>
                <option value={PRIORITIES.MEDIUM}>Medium</option>
                <option value={PRIORITIES.LOW}>Low</option>
              </select>
            </div>

            <div>
              <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Due Date {isOverdue && <span className="text-red-500">(Overdue!)</span>}
              </label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none ${
                  darkMode 
                    ? 'bg-gray-700 border-gray-600 text-white' 
                    : 'bg-white border-gray-300 text-gray-900'
                } ${isOverdue ? 'border-red-500' : ''}`}
              />
            </div>

            <div>
              <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Estimated Time (hours)
              </label>
              <input
                type="number"
                step="0.5"
                min="0"
                value={estimatedTime}
                onChange={(e) => setEstimatedTime(e.target.value)}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none ${
                  darkMode 
                    ? 'bg-gray-700 border-gray-600 text-white' 
                    : 'bg-white border-gray-300 text-gray-900'
                }`}
                placeholder="0"
              />
            </div>

            <div>
              <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Actual Time (hours)
              </label>
              <input
                type="number"
                step="0.5"
                min="0"
                value={actualTime}
                onChange={(e) => setActualTime(e.target.value)}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none ${
                  darkMode 
                    ? 'bg-gray-700 border-gray-600 text-white' 
                    : 'bg-white border-gray-300 text-gray-900'
                }`}
                placeholder="0"
              />
            </div>

            <div className="md:col-span-2">
              <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Tags
              </label>
              <div className="flex flex-wrap gap-2 mb-2">
                {tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-blue-500 text-white rounded-full text-sm flex items-center gap-2"
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(tag)}
                      className="hover:text-red-200"
                    >
                      <X size={14} />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                  className={`flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none ${
                    darkMode 
                      ? 'bg-gray-700 border-gray-600 text-white' 
                      : 'bg-white border-gray-300 text-gray-900'
                  }`}
                  placeholder="Add tag (press Enter)"
                />
                <button
                  type="button"
                  onClick={handleAddTag}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                >
                  <Plus size={18} />
                </button>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {COMMON_TAGS.filter(tag => !tags.includes(tag)).map(tag => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => {
                      if (!tags.includes(tag)) {
                        setTags([...tags, tag]);
                      }
                    }}
                    className="px-2 py-1 text-xs bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-300 dark:hover:bg-gray-500"
                  >
                    + {tag}
                  </button>
                ))}
              </div>
            </div>

            {labels && labels.length > 0 && (
              <div className="md:col-span-2">
                <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Labels
                </label>
                <div className="flex flex-wrap gap-2">
                  {labels.map((label) => {
                    const isSelected = taskLabels.some(tl => tl.id === label.id);
                    return (
                      <button
                        key={label.id}
                        type="button"
                        onClick={() => {
                          if (task && onAddLabel && onRemoveLabel) {
                            if (isSelected) {
                              onRemoveLabel(task.id, label.id);
                            } else {
                              onAddLabel(task.id, label.id);
                            }
                          } else {
                            // For new tasks, manage local state
                            if (isSelected) {
                              setTaskLabels(taskLabels.filter(tl => tl.id !== label.id));
                            } else {
                              setTaskLabels([...taskLabels, label]);
                            }
                          }
                        }}
                        className={`px-3 py-1 rounded text-sm border transition-all ${
                          isSelected
                            ? 'opacity-100'
                            : 'opacity-50 hover:opacity-75'
                        }`}
                        style={{
                          backgroundColor: `${label.color}20`,
                          color: label.color,
                          borderColor: `${label.color}40`
                        }}
                      >
                        {label.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {users && users.length > 0 && (
              <div className="md:col-span-2">
                <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Assign To
                </label>
                <div className="flex flex-wrap gap-2">
                  {users.map((user) => {
                    const isAssigned = taskAssignedUsers.some(au => au.id === user.id);
                    return (
                      <button
                        key={user.id}
                        type="button"
                        onClick={() => {
                          if (task && onAssignUser && onUnassignUser) {
                            if (isAssigned) {
                              onUnassignUser(task.id, user.id);
                            } else {
                              onAssignUser(task.id, user.id);
                            }
                          } else {
                            // For new tasks, manage local state
                            if (isAssigned) {
                              setTaskAssignedUsers(taskAssignedUsers.filter(au => au.id !== user.id));
                            } else {
                              setTaskAssignedUsers([...taskAssignedUsers, user]);
                            }
                          }
                        }}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all ${
                          isAssigned
                            ? darkMode
                              ? 'bg-blue-900/50 text-blue-300 border-blue-800'
                              : 'bg-blue-50 text-blue-700 border-blue-200'
                            : darkMode
                              ? 'bg-gray-700 text-gray-300 border-gray-600 hover:bg-gray-600'
                              : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        {user.avatar ? (
                          <img
                            src={user.avatar}
                            alt={user.name}
                            className="w-6 h-6 rounded-full"
                          />
                        ) : (
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                            darkMode ? 'bg-gray-600 text-gray-300' : 'bg-gray-200 text-gray-700'
                          }`}>
                            <User size={12} />
                          </div>
                        )}
                        <span className="text-sm">{user.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="md:col-span-2">
              <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Subtasks / Checklist
              </label>
              <div className="space-y-2 mb-2 max-h-40 overflow-y-auto">
                {subtasks.map((subtask) => (
                  <div key={subtask.id} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={subtask.completed}
                      onChange={() => handleToggleSubtask(subtask.id)}
                      className="w-4 h-4"
                    />
                    <span className={`flex-1 ${subtask.completed ? 'line-through opacity-60' : ''} ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      {subtask.text}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRemoveSubtask(subtask.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newSubtask}
                  onChange={(e) => setNewSubtask(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSubtask())}
                  className={`flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none ${
                    darkMode 
                      ? 'bg-gray-700 border-gray-600 text-white' 
                      : 'bg-white border-gray-300 text-gray-900'
                  }`}
                  placeholder="Add subtask (press Enter)"
                />
                <button
                  type="button"
                  onClick={handleAddSubtask}
                  className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
                >
                  <Plus size={18} />
                </button>
              </div>
            </div>

            <div className="md:col-span-2">
              <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Notes (Technical details, PR links, etc.)
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none resize-none ${
                  darkMode 
                    ? 'bg-gray-700 border-gray-600 text-white' 
                    : 'bg-white border-gray-300 text-gray-900'
                }`}
                rows="4"
                placeholder="Add technical notes, PR links, commit hashes, documentation links..."
              />
            </div>

            <div className="md:col-span-2">
              <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Color Coding
              </label>
              <div className="flex gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={() => setColor(null)}
                  className={`w-10 h-10 rounded-lg border-2 ${
                    color === null ? 'border-gray-800 dark:border-white' : 'border-gray-300 dark:border-gray-600'
                  } ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}
                  title="No color"
                >
                  {color === null && '✓'}
                </button>
                {TASK_COLORS.filter(c => c !== null).map((col, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setColor(col)}
                    className={`w-10 h-10 rounded-lg border-2 ${
                      color === col ? 'border-gray-800 dark:border-white' : 'border-gray-300 dark:border-gray-600'
                    }`}
                    style={{ backgroundColor: col }}
                    title={col}
                  >
                    {color === col && '✓'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex gap-3 justify-end mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
            <button
              type="button"
              onClick={onClose}
              className={`px-4 py-2 rounded-lg transition-colors font-medium ${
                darkMode
                  ? 'text-gray-300 bg-gray-700 hover:bg-gray-600'
                  : 'text-gray-700 bg-gray-200 hover:bg-gray-300'
              }`}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
            >
              {task ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TaskModal;
