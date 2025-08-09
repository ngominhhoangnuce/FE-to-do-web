import React from 'react';
import { format, parseISO } from 'date-fns';
import { 
  CheckCircleOutlined,
  BorderOutlined,
  EditOutlined,
  DeleteOutlined,
  ExclamationCircleOutlined,
  FlagOutlined,
  ClockCircleOutlined,
  PushpinOutlined,
  PushpinFilled
} from '@ant-design/icons';
import { TaskItemProps } from '../types';
import { PRIORITY_LABELS } from '../constants';
import { Button } from 'antd';
import './TaskItem.css';

const TaskItem: React.FC<TaskItemProps> = ({ task, onUpdate, onDelete, onEdit, onPin }) => {
  const handleToggleStatus = () => {
    const newStatus = task.status === 'completed' ? 'pending' : 'completed';
    onUpdate({ ...task, status: newStatus, updatedAt: new Date().toISOString() });
  };

  const handleEdit = () => {
    if (onEdit) {
      onEdit(task);
    }
  };

  const handlePin = () => {
    if (onPin) {
      onPin(task.id);
    }
  };

  const formatDuration = (minutes?: number) => {
    if (!minutes) return '';
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins > 0 ? mins + 'm' : ''}`;
    }
    return `${mins}m`;
  };

  return (
    <div className={`task-item ${task.status === 'completed' ? 'completed' : ''} ${task.pinned ? 'pinned' : ''}`}>
      <div className="task-header">
        <div className="task-info">
          <div className={`task-title ${task.status === 'completed' ? 'completed' : ''}`}>
            <button onClick={handleToggleStatus} className="status-toggle">
              {task.status === 'completed' ? (
                <CheckCircleOutlined style={{ fontSize: 20, color: '#059669' }} />
              ) : (
                <BorderOutlined style={{ fontSize: 20, color: '#d97706' }} />
              )}
            </button>
            {task.pinned && (
              <PushpinFilled 
                style={{ 
                  fontSize: 16, 
                  color: '#f59e0b', 
                  marginRight: 8 
                }} 
              />
            )}
            {task.title}
            <span className={`priority-badge priority-${task.priority}`}>
              <FlagOutlined style={{ fontSize: 12 }} />
              {PRIORITY_LABELS[task.priority]}
            </span>
            <span className={`status-badge status-${task.status}`}>
              {task.status === 'completed' ? 'Đã xong' : 'Chưa làm'}
            </span>
          </div>

          {task.description && (
            <div className="task-description">
              {task.description}
            </div>
          )}

          <div className="task-meta">
            <div className="task-time-info">
              {task.startTime && (
                <div className="time-range">
                  <ClockCircleOutlined style={{ fontSize: 14, marginRight: 4 }} />
                  <span className="start-time">
                    Thời gian bắt đầu: {task.startTime}
                  </span>
                </div>
              )}
              {task.endTime && (
                <div className="time-range">
                  <ClockCircleOutlined style={{ fontSize: 14, marginRight: 4 }} />
                  <span className="end-time">
                    Thời gian kết thúc: {task.endDate && task.endDate !== task.date 
                      ? `${task.endDate} ${task.endTime}` 
                      : task.endTime}
                  </span>
                </div>
              )}
              {task.estimatedDuration && (
                <div className="duration">
                  <ClockCircleOutlined style={{ fontSize: 14, marginRight: 4 }} />
                  <span>Thời gian ước chừng: {formatDuration(task.estimatedDuration)}</span>
                </div>
              )}
            </div>
            <div className="task-dates">
              <span>
                <ExclamationCircleOutlined style={{ fontSize: 14 }} />
                Tạo: {format(parseISO(task.createdAt), 'dd/MM/yyyy HH:mm')}
              </span>
              {task.updatedAt && (
                <span>
                  Cập nhật: {format(parseISO(task.updatedAt), 'dd/MM/yyyy HH:mm')}
                </span>
              )}
            </div>
          </div>
        </div>
        
        <div className="task-actions">
          <Button 
            type={task.pinned ? "primary" : "default"}
            icon={task.pinned ? <PushpinFilled /> : <PushpinOutlined />}
            onClick={handlePin}
            size="small"
            className="task-action-btn pin-btn"
            title={task.pinned ? "Bỏ ghim" : "Ghim công việc"}
          >
            {task.pinned ? "Bỏ ghim" : "Ghim"}
          </Button>
          <Button 
            type="default" 
            icon={<EditOutlined />}
            onClick={handleEdit}
            size="small"
            className="task-action-btn"
          >
            Sửa
          </Button>
          <Button 
            type="default" 
            danger
            icon={<DeleteOutlined />}
            onClick={() => onDelete(task.id)}
            size="small"
            className="task-action-btn"
          >
            Xóa
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;
