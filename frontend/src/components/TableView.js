import React from 'react';
import { Edit, Trash2, Archive, Clock, Calendar, CheckCircle2, ArrowUpDown } from 'lucide-react';
import { PRIORITIES, PRIORITY_COLORS } from '../utils/constants';

function TableView({ tasks, columns, onEdit, onDelete, onArchive, darkMode, onSort, sortConfig }) {
  const getColumnName = (columnId) => {
    const column = columns.find(c => c.id === columnId);
    return column ? column.name : 'Unknown';
  };

  const getStatusColor = (columnId) => {
    switch(columnId) {
      case 'backlog': return 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300';
      case 'inprogress': return 'bg-blue-50 text-blue-700 dark:bg-blue-950/30 dark:text-blue-300';
      case 'done': return 'bg-green-50 text-green-700 dark:bg-green-950/30 dark:text-green-300';
      default: return 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300';
    }
  };

  const isOverdue = (dueDate) => {
    return dueDate && new Date(dueDate) < new Date();
  };

  const SortButton = ({ field, children }) => (
    <button
      onClick={() => onSort(field)}
      className={`flex items-center gap-1.5 transition-colors duration-200 ${
        sortConfig?.field === field 
          ? (darkMode ? 'text-blue-400' : 'text-blue-600')
          : (darkMode ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900')
      }`}
    >
      {children}
      <ArrowUpDown size={16} />
    </button>
  );

  return (
    <div className={`${darkMode ? 'bg-slate-900' : 'bg-white'} rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden`}>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className={`${darkMode ? 'bg-slate-800' : 'bg-slate-50'} border-b border-slate-200 dark:border-slate-700`}>
            <tr>
              <th className={`px-6 py-4 text-left text-caption font-semibold uppercase tracking-wider ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                <SortButton field="title">Title</SortButton>
              </th>
              <th className={`px-6 py-4 text-left text-caption font-semibold uppercase tracking-wider ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                Status
              </th>
              <th className={`px-6 py-4 text-left text-caption font-semibold uppercase tracking-wider ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                <SortButton field="priority">Priority</SortButton>
              </th>
              <th className={`px-6 py-4 text-left text-caption font-semibold uppercase tracking-wider ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                Tags
              </th>
              <th className={`px-6 py-4 text-left text-caption font-semibold uppercase tracking-wider ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                <SortButton field="dueDate">Due Date</SortButton>
              </th>
              <th className={`px-6 py-4 text-left text-caption font-semibold uppercase tracking-wider ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                Time
              </th>
              <th className={`px-6 py-4 text-left text-caption font-semibold uppercase tracking-wider ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                Subtasks
              </th>
              <th className={`px-6 py-4 text-left text-caption font-semibold uppercase tracking-wider ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                Actions
              </th>
            </tr>
          </thead>
          <tbody className={`${darkMode ? 'bg-slate-900' : 'bg-white'} divide-y divide-slate-200 dark:divide-slate-700`}>
            {tasks.length === 0 ? (
              <tr>
                <td colSpan="8" className={`px-6 py-12 text-center ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  <p className="text-body">No tasks found</p>
                </td>
              </tr>
            ) : (
              tasks.map((task) => {
                const completedSubtasks = task.subtasks ? task.subtasks.filter(st => st.completed).length : 0;
                const totalSubtasks = task.subtasks ? task.subtasks.length : 0;
                const overdue = isOverdue(task.dueDate);

                return (
                  <tr
                    key={task.id}
                    className={`hover:${darkMode ? 'bg-slate-800' : 'bg-slate-50'} transition-colors duration-200 ${
                      task.color ? '' : ''
                    }`}
                    style={task.color ? { borderLeft: `3px solid ${task.color}` } : {}}
                  >
                    <td className="px-6 py-4">
                      <div>
                        <div className={`text-body font-medium mb-1 ${darkMode ? 'text-slate-50' : 'text-slate-900'}`}>
                          {task.title}
                        </div>
                        {task.description && (
                          <div className={`text-caption mt-1 line-clamp-1 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                            {task.description}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 text-caption font-medium rounded ${getStatusColor(task.columnId)}`}>
                        {getColumnName(task.columnId)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {task.priority ? (
                        <div className="flex items-center gap-2">
                          <span 
                            className="w-1.5 h-1.5 rounded-full" 
                            style={{ backgroundColor: PRIORITY_COLORS[task.priority] }}
                          ></span>
                          <span className={`text-caption ${
                            task.priority === PRIORITIES.HIGH ? 'text-red-600 dark:text-red-400' :
                            task.priority === PRIORITIES.MEDIUM ? 'text-yellow-600 dark:text-yellow-400' :
                            'text-green-600 dark:text-green-400'
                          }`}>
                            {task.priority}
                          </span>
                        </div>
                      ) : (
                        <span className={`text-caption ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>-</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1.5">
                        {task.tags && task.tags.length > 0 ? (
                          task.tags.slice(0, 2).map((tag, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-0.5 bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-300 rounded text-caption border border-blue-100 dark:border-blue-900/50"
                            >
                              {tag}
                            </span>
                          ))
                        ) : (
                          <span className={`text-caption ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>-</span>
                        )}
                        {task.tags && task.tags.length > 2 && (
                          <span className={`text-caption ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                            +{task.tags.length - 2}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {task.dueDate ? (
                        <div className={`flex items-center gap-1.5 text-caption ${overdue ? 'text-red-600 dark:text-red-400 font-medium' : darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                          <Calendar size={16} />
                          <span>{new Date(task.dueDate).toLocaleDateString()}</span>
                        </div>
                      ) : (
                        <span className={`text-caption ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>-</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {(task.estimatedTime || task.actualTime) ? (
                        <div className={`flex items-center gap-1.5 text-caption ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                          <Clock size={16} />
                          {task.actualTime > 0 && <span>{task.actualTime}h</span>}
                          {task.estimatedTime && (
                            <span className={task.actualTime > 0 ? 'text-slate-400' : ''}>
                              / {task.estimatedTime}h
                            </span>
                          )}
                        </div>
                      ) : (
                        <span className={`text-caption ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>-</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {totalSubtasks > 0 ? (
                        <div className="flex items-center gap-2">
                          <CheckCircle2 size={16} className={darkMode ? 'text-slate-500' : 'text-slate-400'} />
                          <span className={`text-caption ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                            {completedSubtasks}/{totalSubtasks}
                          </span>
                          <div className="w-16 bg-slate-100 dark:bg-slate-800 rounded-full h-1">
                            <div
                              className="bg-green-500 h-1 rounded-full transition-all duration-200"
                              style={{ width: `${(completedSubtasks / totalSubtasks) * 100}%` }}
                            ></div>
                          </div>
                        </div>
                      ) : (
                        <span className={`text-caption ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>-</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => onEdit(task)}
                          className={`p-1.5 rounded transition-colors duration-200 ${
                            darkMode 
                              ? 'text-slate-400 hover:text-blue-400 hover:bg-slate-800' 
                              : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
                          }`}
                          title="Edit"
                        >
                          <Edit size={16} />
                        </button>
                        {onArchive && (
                          <button
                            onClick={() => onArchive(task.id)}
                            className={`p-1.5 rounded transition-colors duration-200 ${
                              darkMode 
                                ? 'text-slate-400 hover:text-purple-400 hover:bg-slate-800' 
                                : 'text-slate-600 hover:text-purple-600 hover:bg-slate-50'
                            }`}
                            title="Archive"
                          >
                            <Archive size={16} />
                          </button>
                        )}
                        <button
                          onClick={() => onDelete(task.id)}
                          className={`p-1.5 rounded transition-colors duration-200 ${
                            darkMode 
                              ? 'text-slate-400 hover:text-red-400 hover:bg-slate-800' 
                              : 'text-slate-600 hover:text-red-600 hover:bg-slate-50'
                          }`}
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TableView;
