import React from 'react';
import { TaskListProps } from '../types';
import TaskItem from './TaskItem';

const TaskList: React.FC<TaskListProps> = ({ 
  tasks, 
  onTaskUpdate, 
  onTaskDelete, 
  onTaskEdit,
  searchFilters 
}) => {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <p>Không có công việc nào được tìm thấy.</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map(task => (
        <TaskItem 
          key={task.id}
          task={task}
          onUpdate={onTaskUpdate}
          onDelete={onTaskDelete}
          onEdit={onTaskEdit}
        />
      ))}
    </div>
  );
};

export default TaskList;
