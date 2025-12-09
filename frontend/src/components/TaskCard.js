import React from 'react';
import { Draggable } from 'react-beautiful-dnd';
import { Calendar, CheckCircle2, Paperclip, User } from 'lucide-react';
import { PRIORITY_COLORS } from '../utils/constants';

function TaskCard({ task, index, onEdit, onDelete, onArchive, onViewDetail, darkMode }) {
  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && !task.archived;
  const completedSubtasks = task.subtasks ? task.subtasks.filter(st => st.completed).length : 0;
  const totalSubtasks = task.subtasks ? task.subtasks.length : 0;
  const hasSubtasks = totalSubtasks > 0;

  const cardStyle = task.color ? {
    borderLeft: `3px solid ${task.color}`,
  } : {};

  return (
    <Draggable draggableId={task.id} index={index} type="TASK">
      {(provided, snapshot) => {
        const handleCardClick = (e) => {
          // Don't open detail if dragging
          if (snapshot.isDragging) return;
          // Don't open if clicking on interactive elements
          if (e.target.closest('button') || e.target.closest('a')) {
            return;
          }
          if (onViewDetail) {
            onViewDetail(task);
          }
        };

        return (
          <div
            ref={provided.innerRef}
            {...provided.draggableProps}
            style={{ ...cardStyle, ...provided.draggableProps.style }}
            className={`${darkMode ? 'bg-slate-900' : 'bg-white'} rounded-lg mb-2 transition-all duration-200 border ${
              snapshot.isDragging ? 'opacity-90 shadow-lg cursor-grabbing' : 'cursor-pointer'
            } ${isOverdue ? 'border-red-300 dark:border-red-800' : darkMode ? 'border-slate-700' : 'border-slate-200'} hover:shadow-md hover:border-blue-400 dark:hover:border-blue-500`}
          >
            {/* Simplified Content Area - Clickable */}
            <div 
              className="p-3"
              onClick={handleCardClick}
              {...provided.dragHandleProps}
            >
            {/* Header: Priority + Title */}
            <div className="flex items-center gap-2 mb-2">
              {task.priority && (
                <span 
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0" 
                  style={{ backgroundColor: PRIORITY_COLORS[task.priority] }}
                  title={task.priority}
                ></span>
              )}
              <h3 className={`text-sm font-semibold line-clamp-2 flex-1 ${darkMode ? 'text-slate-50' : 'text-slate-900'}`}>
                {task.title}
              </h3>
            </div>

            {/* Description - Single line only if exists */}
            {task.description && (
              <p className={`text-xs mb-2 line-clamp-1 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                {task.description}
              </p>
            )}

            {/* Minimal Metadata - Only essential info */}
            <div className="flex items-center gap-3 flex-wrap">
              {/* Labels - Show only first 2 */}
              {task.labels && task.labels.length > 0 && (
                <div className="flex items-center gap-1">
                  {task.labels.slice(0, 2).map((label, idx) => (
                    <span
                      key={label.id || idx}
                      className="px-1.5 py-0.5 rounded text-xs border"
                      style={{ 
                        backgroundColor: `${label.color}20`,
                        color: label.color,
                        borderColor: `${label.color}40`
                      }}
                    >
                      {label.name}
                    </span>
                  ))}
                  {task.labels.length > 2 && (
                    <span className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                      +{task.labels.length - 2}
                    </span>
                  )}
                </div>
              )}

              {/* Subtasks Progress - Only if exists */}
              {hasSubtasks && (
                <div className="flex items-center gap-1">
                  <CheckCircle2 size={12} className={darkMode ? 'text-slate-500' : 'text-slate-400'} />
                  <span className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    {completedSubtasks}/{totalSubtasks}
                  </span>
                </div>
              )}

              {/* Due Date - Only if exists */}
              {task.dueDate && (
                <div className={`flex items-center gap-1 ${isOverdue ? 'text-red-600 dark:text-red-400' : darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  <Calendar size={12} />
                  <span className="text-xs">{new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                </div>
              )}

              {/* Attachments count - Only if exists */}
              {task.attachments && task.attachments.length > 0 && (
                <div className={`flex items-center gap-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  <Paperclip size={12} />
                  <span className="text-xs">{task.attachments.length}</span>
                </div>
              )}

              {/* Assigned Users - Show only first 2 */}
              {task.assignedUsers && task.assignedUsers.length > 0 && (
                <div className="flex items-center gap-1">
                  {task.assignedUsers.slice(0, 2).map((user) => (
                    user.avatar ? (
                      <img
                        key={user.id}
                        src={user.avatar}
                        alt={user.name}
                        className="w-5 h-5 rounded-full border border-slate-300 dark:border-slate-600"
                        title={user.name}
                      />
                    ) : (
                      <div
                        key={user.id}
                        className={`w-5 h-5 rounded-full flex items-center justify-center border ${
                          darkMode ? 'bg-slate-700 text-slate-300 border-slate-600' : 'bg-slate-200 text-slate-700 border-slate-300'
                        }`}
                        title={user.name}
                      >
                        <User size={10} />
                      </div>
                    )
                  ))}
                  {task.assignedUsers.length > 2 && (
                    <span className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      +{task.assignedUsers.length - 2}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
        );
      }}
    </Draggable>
  );
}

export default TaskCard;
