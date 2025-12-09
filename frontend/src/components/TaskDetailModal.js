import React, { useState } from 'react';
import { X, Calendar, Clock, Tag, CheckCircle2, FileText, Edit, Archive, Trash2, User, Share2, Check } from 'lucide-react';
import { PRIORITY_COLORS } from '../utils/constants';
import AttachmentList from './AttachmentList';
import CommentList from './CommentList';
import toast from 'react-hot-toast';

function TaskDetailModal({ task, columns, users, onEdit, onArchive, onDelete, onUploadAttachment, onDeleteAttachment, onAssignUser, onUnassignUser, darkMode, onClose }) {
  const [copied, setCopied] = useState(false);

  if (!task) return null;

  const getColumnName = (columnId) => {
    const column = columns.find(c => c.id === columnId);
    return column ? column.name : 'Unknown';
  };

  const handleShare = async () => {
    try {
      // Generate shareable URL
      const shareUrl = `${window.location.origin}${window.location.pathname}?task=${task.id}`;
      
      // Copy to clipboard
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      toast.success('Task URL copied to clipboard!');
      
      // Reset copied state after 2 seconds
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy URL:', error);
      toast.error('Failed to copy URL');
    }
  };

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && !task.archived;
  const completedSubtasks = task.subtasks ? task.subtasks.filter(st => st.completed).length : 0;
  const totalSubtasks = task.subtasks ? task.subtasks.length : 0;
  const hasSubtasks = totalSubtasks > 0;
  const progressPercentage = totalSubtasks > 0 ? (completedSubtasks / totalSubtasks) * 100 : 0;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className={`${darkMode ? 'bg-slate-900' : 'bg-white'} rounded-lg shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col animate-slide-up border ${darkMode ? 'border-slate-700' : 'border-slate-200'}`}>
        {/* Header */}
        <div className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'} px-6 py-4 rounded-t-lg flex justify-between items-center border-b`}>
          <div className="flex items-center gap-3 flex-1 min-w-0">
            {task.priority && (
              <span 
                className="w-2 h-2 rounded-full flex-shrink-0" 
                style={{ backgroundColor: PRIORITY_COLORS[task.priority] }}
                title={task.priority}
              ></span>
            )}
            <h2 className={`text-title flex-1 min-w-0 ${darkMode ? 'text-slate-50' : 'text-slate-900'}`} style={{ fontSize: '1.5rem' }}>
              {task.title}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className={`p-2 rounded-lg transition-colors duration-200 ${
                darkMode 
                  ? 'text-slate-400 hover:text-green-400 hover:bg-slate-700' 
                  : 'text-slate-600 hover:text-green-600 hover:bg-slate-100'
              }`}
              title="Share task URL"
            >
              {copied ? <Check size={18} /> : <Share2 size={18} />}
            </button>
            {onEdit && (
              <button
                onClick={() => {
                  onEdit(task);
                  onClose();
                }}
                className={`p-2 rounded-lg transition-colors duration-200 ${
                  darkMode 
                    ? 'text-slate-400 hover:text-blue-400 hover:bg-slate-700' 
                    : 'text-slate-600 hover:text-blue-600 hover:bg-slate-100'
                }`}
                title="Edit task"
              >
                <Edit size={18} />
              </button>
            )}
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
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Description */}
          {task.description && (
            <div className="mb-6">
              <h3 className={`text-body font-semibold mb-2 ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                Description
              </h3>
              <p className={`text-body whitespace-pre-wrap ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                {task.description}
              </p>
            </div>
          )}

          {/* Metadata Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {/* Status */}
            <div>
              <h3 className={`text-caption font-semibold mb-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Status
              </h3>
              <p className={`text-body ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                {getColumnName(task.columnId)}
              </p>
            </div>

            {/* Priority */}
            {task.priority && (
              <div>
                <h3 className={`text-caption font-semibold mb-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  Priority
                </h3>
                <span 
                  className="inline-block px-3 py-1 rounded text-body font-medium"
                  style={{ 
                    backgroundColor: PRIORITY_COLORS[task.priority] || PRIORITY_COLORS.Medium,
                    color: 'white'
                  }}
                >
                  {task.priority}
                </span>
              </div>
            )}

            {/* Due Date */}
            {task.dueDate && (
              <div>
                <h3 className={`text-caption font-semibold mb-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  Due Date
                </h3>
                <div className={`flex items-center gap-2 ${isOverdue ? 'text-red-500' : darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                  <Calendar size={16} />
                  <span className="text-body">
                    {new Date(task.dueDate).toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </span>
                  {isOverdue && <span className="text-caption text-red-500">(Overdue)</span>}
                </div>
              </div>
            )}

            {/* Time Tracking */}
            {(task.estimatedTime || task.actualTime) && (
              <div>
                <h3 className={`text-caption font-semibold mb-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  Time Tracking
                </h3>
                <div className={`flex items-center gap-2 ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                  <Clock size={16} />
                  <span className="text-body">
                    {task.actualTime > 0 && `${task.actualTime} hours`}
                    {task.actualTime > 0 && task.estimatedTime && ' / '}
                    {task.estimatedTime && `${task.estimatedTime} hours estimated`}
                    {!task.actualTime && !task.estimatedTime && 'Not set'}
                  </span>
                </div>
              </div>
            )}

            {/* Assigned Users */}
            <div>
              <h3 className={`text-caption font-semibold mb-2 flex items-center gap-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                <User size={14} />
                Assigned To
              </h3>
              {users && users.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {users.map((user) => {
                    const isAssigned = task.assignedUsers?.some(au => au.id === user.id);
                    return (
                      <button
                        key={user.id}
                        type="button"
                        onClick={() => {
                          if (onAssignUser && onUnassignUser) {
                            if (isAssigned) {
                              onUnassignUser(task.id, user.id);
                            } else {
                              onAssignUser(task.id, user.id);
                            }
                          }
                        }}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all ${
                          isAssigned
                            ? darkMode
                              ? 'bg-blue-900/50 text-blue-300 border-blue-800'
                              : 'bg-blue-50 text-blue-700 border-blue-200'
                            : darkMode
                              ? 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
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
                            darkMode ? 'bg-slate-700 text-slate-300' : 'bg-slate-200 text-slate-700'
                          }`}>
                            <User size={12} />
                          </div>
                        )}
                        <span className="text-body">{user.name}</span>
                      </button>
                    );
                  })}
                </div>
              )}
              {(!users || users.length === 0) && (
                <p className={`text-caption ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>
                  No team members available
                </p>
              )}
            </div>
          </div>

          {/* Labels */}
          {task.labels && task.labels.length > 0 && (
            <div className="mb-6">
              <h3 className={`text-caption font-semibold mb-2 flex items-center gap-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                <Tag size={14} />
                Labels
              </h3>
              <div className="flex flex-wrap gap-2">
                {task.labels.map((label) => (
                  <span
                    key={label.id}
                    className="px-3 py-1 rounded text-body border"
                    style={{
                      backgroundColor: `${label.color}20`,
                      color: label.color,
                      borderColor: `${label.color}40`
                    }}
                  >
                    {label.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Tags */}
          {task.tags && task.tags.length > 0 && (
            <div className="mb-6">
              <h3 className={`text-caption font-semibold mb-2 flex items-center gap-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                <Tag size={14} />
                Tags
              </h3>
              <div className="flex flex-wrap gap-2">
                {task.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className={`px-3 py-1 rounded text-body border ${
                      darkMode 
                        ? 'bg-blue-900/50 text-blue-300 border-blue-800' 
                        : 'bg-blue-50 text-blue-700 border-blue-200'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Attachments */}
          <div className="mb-6">
            <AttachmentList
              attachments={task.attachments || []}
              taskId={task.id}
              onUpload={onUploadAttachment}
              onDelete={onDeleteAttachment}
              darkMode={darkMode}
            />
          </div>

          {/* Comments */}
          <div className="mb-6">
            <CommentList
              taskId={task.id}
              darkMode={darkMode}
            />
          </div>

          {/* Subtasks */}
          {hasSubtasks && (
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className={`text-caption font-semibold flex items-center gap-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  <CheckCircle2 size={14} />
                  Subtasks
                </h3>
                <span className={`text-caption ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  {completedSubtasks} of {totalSubtasks} completed
                </span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 mb-3">
                <div
                  className="bg-green-500 h-2 rounded-full transition-all duration-200"
                  style={{ width: `${progressPercentage}%` }}
                ></div>
              </div>
              <div className="space-y-2">
                {task.subtasks.map((subtask, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center gap-2 p-2 rounded ${
                      darkMode ? 'bg-slate-800' : 'bg-slate-50'
                    }`}
                  >
                    <CheckCircle2
                      size={16}
                      className={subtask.completed 
                        ? 'text-green-500' 
                        : darkMode ? 'text-slate-500' : 'text-slate-400'
                      }
                    />
                    <span className={`text-body flex-1 ${
                      subtask.completed 
                        ? (darkMode ? 'text-slate-400 line-through' : 'text-slate-500 line-through')
                        : (darkMode ? 'text-slate-200' : 'text-slate-800')
                    }`}>
                      {subtask.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Notes */}
          {task.notes && (
            <div className="mb-6">
              <h3 className={`text-caption font-semibold mb-2 flex items-center gap-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                <FileText size={14} />
                Notes
              </h3>
              <div className={`p-4 rounded-lg border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <p className={`text-body whitespace-pre-wrap ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  {task.notes}
                </p>
              </div>
            </div>
          )}

          {/* Color Indicator */}
          {task.color && (
            <div className="mb-6">
              <h3 className={`text-caption font-semibold mb-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Color
              </h3>
              <div className="flex items-center gap-2">
                <div
                  className="w-8 h-8 rounded border border-slate-300 dark:border-slate-600"
                  style={{ backgroundColor: task.color }}
                ></div>
                <span className={`text-body ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  {task.color}
                </span>
              </div>
            </div>
          )}

          {/* Created/Updated Info */}
          <div className={`text-caption ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>
            {task.createdAt && (
              <p>Created: {new Date(task.createdAt).toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}</p>
            )}
            {task.updatedAt && task.updatedAt !== task.createdAt && (
              <p>Last updated: {new Date(task.updatedAt).toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}</p>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'} px-6 py-4 rounded-b-lg border-t flex justify-between items-center`}>
          <div className="flex gap-2">
            {onArchive && (
              <button
                onClick={() => {
                  onArchive(task.id);
                  onClose();
                }}
                className={`px-4 py-2 rounded-lg text-body font-medium border transition-all duration-200 flex items-center gap-2 ${
                  darkMode
                    ? 'bg-purple-600 hover:bg-purple-700 text-white border-purple-600'
                    : 'bg-purple-500 hover:bg-purple-600 text-white border-purple-500'
                }`}
              >
                <Archive size={16} />
                <span>Archive</span>
              </button>
            )}
            {onDelete && (
              <button
                onClick={() => {
                  if (window.confirm('Are you sure you want to delete this task?')) {
                    onDelete(task.id);
                    onClose();
                  }
                }}
                className={`px-4 py-2 rounded-lg text-body font-medium border transition-all duration-200 flex items-center gap-2 ${
                  darkMode
                    ? 'bg-red-600 hover:bg-red-700 text-white border-red-600'
                    : 'bg-red-500 hover:bg-red-600 text-white border-red-500'
                }`}
              >
                <Trash2 size={16} />
                <span>Delete</span>
              </button>
            )}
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

export default TaskDetailModal;

