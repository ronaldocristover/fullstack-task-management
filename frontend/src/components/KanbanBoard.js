import React, { useMemo } from 'react';
import { Droppable } from 'react-beautiful-dnd';
import DraggableColumn from './DraggableColumn';

function KanbanBoard({ columns, getTasksForColumn, onAddTask, onQuickAddTask, onEditTask, onDeleteTask, onArchiveTask, onDeleteColumn, onViewTaskDetail, darkMode }) {
  // Ensure columns are sorted by order - memoized to prevent unnecessary re-renders
  const sortedColumns = useMemo(() => {
    return [...columns].sort((a, b) => (a.order || 0) - (b.order || 0));
  }, [columns]);

  // Always render Droppable, even if columns is empty
  // This ensures the droppable is always in the DOM and registered with react-beautiful-dnd
  // isDropDisabled={false} ensures it's always active
  // Use a stable key to prevent remounting
  return (
    <Droppable 
      key="columns-droppable"
      droppableId="columns" 
      type="COLUMN" 
      direction="horizontal"
      isDropDisabled={false}
    >
      {(provided, snapshot) => {
        return (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 ${
              snapshot.isDraggingOver ? (darkMode ? 'bg-slate-800/50' : 'bg-slate-50') : ''
            } transition-colors duration-200`}
            style={{ minHeight: '200px' }}
          >
            {sortedColumns.length > 0 ? (
              sortedColumns.map((column, index) => (
                <DraggableColumn
                  key={column.id}
                  column={column}
                  index={index}
                  tasks={getTasksForColumn(column.id)}
                  onAddTask={onAddTask}
                  onQuickAddTask={onQuickAddTask}
                  onEditTask={onEditTask}
                  onDeleteTask={onDeleteTask}
                  onArchiveTask={onArchiveTask}
                  onDeleteColumn={onDeleteColumn}
                  onViewTaskDetail={onViewTaskDetail}
                  darkMode={darkMode}
                />
              ))
            ) : (
              <div className={`col-span-full text-center py-12 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                <p className="text-body">No columns available</p>
              </div>
            )}
            {provided.placeholder}
          </div>
        );
      }}
    </Droppable>
  );
}

// Don't memoize to ensure Droppable is always registered
export default KanbanBoard;
