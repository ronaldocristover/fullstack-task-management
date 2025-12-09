import React, { useState } from 'react';
import { Droppable } from 'react-beautiful-dnd';
import { Plus, X } from 'lucide-react';
import TaskCard from './TaskCard';
import { COLUMN_COLORS } from '../utils/constants';

function Column({ column, tasks, onAddTask, onQuickAddTask, onEditTask, onDeleteTask, onArchiveTask, onDeleteColumn, onViewTaskDetail, darkMode, isDragging, dragHandleProps }) {
  const [quickAddValue, setQuickAddValue] = useState('');
  const [isQuickAddFocused, setIsQuickAddFocused] = useState(false);
  const columnStyle = COLUMN_COLORS[column.id] || COLUMN_COLORS.default;
  const isDefaultColumn = ['backlog', 'inprogress', 'done'].includes(column.id);

  return (
    <div className={`${columnStyle.bg} ${columnStyle.border} rounded-lg border flex flex-col h-full min-h-[600px] transition-all duration-200 ${isDragging ? 'shadow-lg' : ''}`}>
      {/* Clean Header with Drag Handle */}
      <div className={`${columnStyle.header} px-4 py-3 rounded-t-lg flex justify-between items-center border-b min-h-[56px] ${darkMode ? 'border-slate-700' : 'border-slate-200'}`}>
        <div className="flex items-center gap-3 flex-1 min-w-0" {...dragHandleProps}>
          <div className="flex items-center gap-1.5 cursor-grab active:cursor-grabbing flex-shrink-0">
            <svg width="12" height="12" viewBox="0 0 12 12" className={darkMode ? 'text-slate-400' : 'text-slate-500'}>
              <circle cx="2" cy="2" r="1" fill="currentColor"/>
              <circle cx="6" cy="2" r="1" fill="currentColor"/>
              <circle cx="10" cy="2" r="1" fill="currentColor"/>
              <circle cx="2" cy="6" r="1" fill="currentColor"/>
              <circle cx="6" cy="6" r="1" fill="currentColor"/>
              <circle cx="10" cy="6" r="1" fill="currentColor"/>
              <circle cx="2" cy="10" r="1" fill="currentColor"/>
              <circle cx="6" cy="10" r="1" fill="currentColor"/>
              <circle cx="10" cy="10" r="1" fill="currentColor"/>
            </svg>
          </div>
          <h2 className={`text-base font-semibold truncate ${darkMode ? 'text-slate-50' : 'text-slate-900'}`}>
            {column.name}
          </h2>
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full flex-shrink-0 ${darkMode ? 'bg-slate-800 text-slate-300' : 'bg-white text-slate-600'}`}>
            {tasks.length}
          </span>
        </div>
        <div className="flex gap-0.5 flex-shrink-0" onMouseDown={(e) => e.stopPropagation()} onClick={(e) => e.stopPropagation()}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onAddTask(column.id);
            }}
            onMouseDown={(e) => e.stopPropagation()}
            className={`p-1.5 rounded transition-all duration-200 ${
              darkMode 
                ? 'text-slate-400 hover:text-slate-200 hover:bg-slate-800' 
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
            title="Add Task (Press N)"
          >
            <Plus size={18} />
          </button>
          {!isDefaultColumn && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDeleteColumn(column.id);
              }}
              onMouseDown={(e) => e.stopPropagation()}
              className={`p-1.5 rounded transition-all duration-200 ${
                darkMode 
                  ? 'text-slate-400 hover:text-red-400 hover:bg-slate-800' 
                  : 'text-slate-600 hover:text-red-600 hover:bg-slate-100'
              }`}
              title="Delete Column"
            >
              <X size={18} />
            </button>
          )}
        </div>
      </div>

      {/* Droppable Area with Generous Padding */}
      <Droppable droppableId={column.id} type="TASK">
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`flex-1 px-6 py-6 transition-colors duration-200 ${
              snapshot.isDraggingOver 
                ? (darkMode ? 'bg-slate-800/50' : 'bg-slate-50') 
                : ''
            }`}
          >
            <div className="space-y-3 min-h-[100px]">
              {tasks.map((task, index) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  index={index}
                  onEdit={onEditTask}
                  onDelete={onDeleteTask}
                  onArchive={onArchiveTask}
                  onViewDetail={onViewTaskDetail}
                  darkMode={darkMode}
                />
              ))}
              {provided.placeholder}
              {tasks.length === 0 && !isQuickAddFocused && (
                <div className={`text-center py-12 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                  <p className="text-caption">No tasks yet</p>
                  <button
                    onClick={() => onAddTask(column.id)}
                    className={`mt-2 text-caption font-medium transition-colors duration-200 ${
                      darkMode 
                        ? 'text-blue-400 hover:text-blue-300' 
                        : 'text-blue-600 hover:text-blue-700'
                    }`}
                  >
                    Add your first task
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </Droppable>

      {/* Quick Add Task Input at Bottom */}
      <div className={`px-6 py-3 border-t ${darkMode ? 'border-slate-700' : 'border-slate-200'}`}>
        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Add a task..."
            value={quickAddValue}
            onChange={(e) => setQuickAddValue(e.target.value)}
            onFocus={() => setIsQuickAddFocused(true)}
            onBlur={() => {
              // Delay to allow button click
              setTimeout(() => setIsQuickAddFocused(false), 200);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && quickAddValue.trim()) {
                e.preventDefault();
                if (onQuickAddTask) {
                  onQuickAddTask(column.id, quickAddValue.trim());
                  setQuickAddValue('');
                }
              } else if (e.key === 'Escape') {
                setQuickAddValue('');
                setIsQuickAddFocused(false);
              }
            }}
            className={`flex-1 px-3 py-2 rounded-lg border text-body transition-colors duration-200 ${
              darkMode 
                ? 'bg-slate-800 border-slate-700 text-slate-200 placeholder-slate-500 focus:border-slate-600 focus:outline-none' 
                : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 focus:border-slate-300 focus:outline-none'
            }`}
          />
          {quickAddValue.trim() && (
            <button
              onClick={() => {
                if (onQuickAddTask) {
                  onQuickAddTask(column.id, quickAddValue.trim());
                  setQuickAddValue('');
                }
              }}
              className={`p-2 rounded-lg transition-colors duration-200 ${
                darkMode
                  ? 'bg-blue-600 hover:bg-blue-700 text-white'
                  : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
              title="Add task"
            >
              <Plus size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default Column;
