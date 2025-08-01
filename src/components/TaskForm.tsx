import React, { useState, useEffect } from 'react';
import { Modal, Input, Select, DatePicker, InputNumber } from 'antd';
import { TaskFormProps, TaskFormData, TaskPriority } from '../types';
import { TASK_PRIORITIES, PRIORITY_LABELS } from '../constants';
import dayjs from 'dayjs';
import './TaskForm.css';

const { TextArea } = Input;
const { Option } = Select;

const TaskForm: React.FC<TaskFormProps> = ({ 
  task, 
  onSubmit, 
  onCancel, 
  isVisible 
}) => {
  const [formData, setFormData] = useState<TaskFormData>({
    title: '',
    description: '',
    priority: 'medium',
    date: new Date().toISOString().split('T')[0],
    estimatedDuration: undefined,
    startTime: undefined,
    endDate: undefined,
    endTime: undefined
  });

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title,
        description: task.description || '',
        priority: task.priority,
        date: task.date,
        estimatedDuration: task.estimatedDuration,
        startTime: task.startTime,
        endDate: task.endDate,
        endTime: task.endTime
      });
    } else {
      setFormData({
        title: '',
        description: '',
        priority: 'medium',
        date: new Date().toISOString().split('T')[0],
        estimatedDuration: undefined,
        startTime: undefined,
        endDate: undefined,
        endTime: undefined
      });
    }
  }, [task, isVisible]);

  const handleSubmit = () => {
    if (!formData.title.trim()) {
      return;
    }
    onSubmit(formData);
  };

  const handleInputChange = (field: keyof TaskFormData, value: string | TaskPriority | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleDateChange = (date: dayjs.Dayjs | null) => {
    if (date) {
      setFormData(prev => ({
        ...prev,
        date: date.format('YYYY-MM-DD'),
        startTime: date.format('HH:mm')
      }));
    }
  };

  const handleEndDateTimeChange = (datetime: dayjs.Dayjs | null) => {
    if (datetime) {
      setFormData(prev => ({
        ...prev,
        endDate: datetime.format('YYYY-MM-DD'),
        endTime: datetime.format('HH:mm')
      }));
    }
  };

  return (
    <Modal
      title={task ? 'Cập nhật công việc' : 'Thêm công việc mới'}
      open={isVisible}
      onOk={handleSubmit}
      onCancel={onCancel}
      okText={task ? 'Cập nhật' : 'Thêm'}
      cancelText="Hủy"
      width={600}
    >
      <div className="task-form">
        <div className="form-group">
          <label>Tiêu đề *</label>
          <Input
            value={formData.title}
            onChange={(e) => handleInputChange('title', e.target.value)}
            placeholder="Nhập tiêu đề công việc"
            maxLength={100}
          />
        </div>

        <div className="form-group">
          <label>Mô tả</label>
          <TextArea
            value={formData.description}
            onChange={(e) => handleInputChange('description', e.target.value)}
            placeholder="Nhập mô tả chi tiết (tùy chọn)"
            rows={4}
            maxLength={500}
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Độ ưu tiên</label>
            <Select
              value={formData.priority}
              onChange={(value) => handleInputChange('priority', value)}
              style={{ width: '100%' }}
            >
              {Object.entries(TASK_PRIORITIES).map(([key, value]) => (
                <Option key={key} value={value}>
                  {PRIORITY_LABELS[value]}
                </Option>
              ))}
            </Select>
          </div>

          <div className="form-group">
            <label>Thời gian bắt đầu</label>
            <DatePicker
              value={formData.date && formData.startTime 
                ? dayjs(`${formData.date} ${formData.startTime}`) 
                : dayjs(formData.date)}
              onChange={handleDateChange}
              showTime={{ format: 'HH:mm' }}
              format="DD/MM/YYYY HH:mm"
              placeholder="Chọn ngày và giờ bắt đầu"
              style={{ width: '100%' }}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Ước chừng thời gian (phút)</label>
            <InputNumber
              value={formData.estimatedDuration}
              onChange={(value) => handleInputChange('estimatedDuration', value || 0)}
              placeholder="Nhập số phút"
              min={1}
              max={1440}
              style={{ width: '100%' }}
            />
          </div>

          <div className="form-group">
            <label>Thời gian kết thúc</label>
            <DatePicker
              value={formData.endDate && formData.endTime 
                ? dayjs(`${formData.endDate} ${formData.endTime}`) 
                : null}
              onChange={handleEndDateTimeChange}
              showTime={{ format: 'HH:mm' }}
              format="DD/MM/YYYY HH:mm"
              placeholder="Chọn ngày và giờ kết thúc"
              style={{ width: '100%' }}
            />
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default TaskForm;
