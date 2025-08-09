import React from 'react';
import { TaskListProps } from '../types';
import TaskItem from './TaskItem';
import './TaskList.css';

const TaskList: React.FC<TaskListProps> = ({ 
  tasks, 
  onTaskUpdate, 
  onTaskDelete, 
  onTaskEdit,
  onTaskPin,
  searchFilters 
}) => {
  // Sort tasks: pinned tasks first, then by priority and creation date
  const sortedTasks = React.useMemo(() => {
    return [...tasks].sort((a, b) => {
      // First sort by pinned status
      if (a.pinned && !b.pinned) return -1;
      if (!a.pinned && b.pinned) return 1;
      
      // If both pinned or both not pinned, sort by priority
      const priorityOrder = { urgent: 0, high: 1, medium: 2, low: 3 };
      const priorityDiff = priorityOrder[a.priority] - priorityOrder[b.priority];
      if (priorityDiff !== 0) return priorityDiff;
      
      // If same priority, sort by creation date (newest first)
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [tasks]);

  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <p>Không có công việc nào được tìm thấy.</p>
      </div>
    );
  }

  const pinnedTasks = sortedTasks.filter(task => task.pinned);
  const regularTasks = sortedTasks.filter(task => !task.pinned);

  return (
    <div className="task-list">
      {pinnedTasks.length > 0 && (
        <div className="pinned-tasks-section">
          <div className="section-header">
            <h3 className="section-title">📌 Công việc ưu tiên</h3>
          </div>
          {pinnedTasks.map(task => (
            <TaskItem 
              key={task.id}
              task={task}
              onUpdate={onTaskUpdate}
              onDelete={onTaskDelete}
              onEdit={onTaskEdit}
              onPin={onTaskPin}
            />
          ))}
        </div>
      )}
      
      {regularTasks.length > 0 && (
        <div className="regular-tasks-section">
          {pinnedTasks.length > 0 && (
            <div className="section-header">
              <h3 className="section-title">📋 Công việc khác</h3>
            </div>
          )}
          {regularTasks.map(task => (
            <TaskItem 
              key={task.id}
              task={task}
              onUpdate={onTaskUpdate}
              onDelete={onTaskDelete}
              onEdit={onTaskEdit}
              onPin={onTaskPin}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default TaskList;
