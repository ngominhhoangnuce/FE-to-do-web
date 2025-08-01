import { TaskPriority, TaskStatus, ViewMode } from '../types';

// Task priorities
export const TASK_PRIORITIES: Record<string, TaskPriority> = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  URGENT: 'urgent'
} as const;

// Task statuses
export const TASK_STATUSES: Record<string, TaskStatus> = {
  PENDING: 'pending',
  COMPLETED: 'completed'
} as const;

// View modes
export const VIEW_MODES: Record<string, ViewMode> = {
  DAY: 'day',
  MONTH: 'month',
  YEAR: 'year'
} as const;

// Sort options
export const SORT_OPTIONS = {
  DATE: 'date',
  PRIORITY: 'priority'
} as const;

// Priority labels
export const PRIORITY_LABELS: Record<TaskPriority, string> = {
  low: 'Thấp',
  medium: 'Trung bình',
  high: 'Cao',
  urgent: 'Khẩn cấp'
};

// Status labels
export const STATUS_LABELS: Record<TaskStatus, string> = {
  pending: 'Chưa làm',
  completed: 'Đã xong',
  'in-progress': 'Đang làm',
  cancelled: 'Đã hủy'
};

// Default form data
export const DEFAULT_FORM_DATA = {
  title: '',
  description: '',
  time: '',
  status: TASK_STATUSES.PENDING,
  priority: TASK_PRIORITIES.MEDIUM
} as const;
