import React from 'react';
import { Draggable } from 'react-beautiful-dnd';
import Column from './Column';

function DraggableColumn({ column, index, tasks, onAddTask, onQuickAddTask, onEditTask, onDeleteTask, onArchiveTask, onDeleteColumn, onViewTaskDetail, darkMode }) {
  // Ensure column.id is always a string and valid
  if (!column || !column.id) {
    return null;
  }

  return (
    <Draggable 
      draggableId={String(column.id)} 
      index={index} 
      type="COLUMN"
    >
      {(provided, snapshot) => {
        if (!provided || !provided.draggableProps || !provided.innerRef) {
          return null;
        }

        // Ensure all draggable props are properly applied
        const draggableStyle = {
          ...provided.draggableProps.style,
          ...(snapshot.isDragging && {
            opacity: 0.9
          })
        };

        return (
          <div
            ref={provided.innerRef}
            {...provided.draggableProps}
            style={draggableStyle}
          >
            <Column
              column={column}
              tasks={tasks}
              onAddTask={onAddTask}
              onQuickAddTask={onQuickAddTask}
              onEditTask={onEditTask}
              onDeleteTask={onDeleteTask}
              onArchiveTask={onArchiveTask}
              onDeleteColumn={onDeleteColumn}
              onViewTaskDetail={onViewTaskDetail}
              darkMode={darkMode}
              isDragging={snapshot.isDragging}
              dragHandleProps={provided.dragHandleProps}
            />
          </div>
        );
      }}
    </Draggable>
  );
}

export default React.memo(DraggableColumn);

