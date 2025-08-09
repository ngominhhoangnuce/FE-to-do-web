// Base Task interface
export interface Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  date: string; // ISO date string for start date
  createdAt: string;
  updatedAt: string;
  category?: string;
  tags?: string[];
  estimatedDuration?: number; // minutes
  startTime?: string; // HH:mm format
  endDate?: string; // ISO date string for end date
  endTime?: string; // HH:mm format
  pinned?: boolean; // true if task is pinned
}

// Task status enum
export type TaskStatus = 'pending' | 'completed' | 'in-progress' | 'cancelled';

// Task priority enum  
export type TaskPriority = 'urgent' | 'high' | 'medium' | 'low';

// View mode for calendar/dashboard
export type ViewMode = 'day' | 'month' | 'year';

// Form data for creating/editing tasks
export interface TaskFormData {
  title: string;
  description: string;
  priority: TaskPriority;
  date: string;
  category?: string;
  estimatedDuration?: number; // minutes
  startTime?: string; // HH:mm format
  endDate?: string; // ISO date string for end date
  endTime?: string; // HH:mm format
  tags?: string[];
  pinned?: boolean; // optional pin status for new tasks
}

// Dashboard statistics
export interface DashboardStats {
  total: number;
  completed: number;
  pending: number;
  currentViewTotal: number;
  currentViewCompleted: number;
  currentViewPending: number;
  completionRate: number;
}

// Priority statistics
export interface PriorityStats {
  urgent: number;
  high: number;
  medium: number;
  low: number;
}

// Time statistics
export interface TimeStats {
  today: number;
  thisMonth: number;
  thisYear: number;
}

// Search and filter parameters
export interface SearchFilters {
  searchTerm: string;
  priority?: TaskPriority;
  status?: TaskStatus;
  category?: string;
  dateRange?: {
    start: string;
    end: string;
  };
}

// Component props interfaces
export interface DashboardProps {
  tasks: Task[];
  selectedDate: string;
  viewMode: ViewMode;
}

export interface TaskListProps {
  tasks: Task[];
  onTaskUpdate: (task: Task) => void;
  onTaskDelete: (taskId: string) => void;
  onTaskEdit?: (task: Task) => void;
  onTaskPin?: (taskId: string) => void; // new pin handler
  searchFilters?: SearchFilters;
}

export interface TaskItemProps {
  task: Task;
  onUpdate: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onEdit?: (task: Task) => void;
  onPin?: (taskId: string) => void; // new pin handler
}

export interface TaskFormProps {
  task?: Task;
  onSubmit: (taskData: TaskFormData) => void;
  onCancel: () => void;
  isVisible: boolean;
}

export interface HeaderProps {
  onViewModeChange: (mode: ViewMode) => void;
  currentViewMode: ViewMode;
  selectedDate: string;
  onDateChange: (date: string) => void;
  onLogout?: () => void;
  tasks?: Task[];
}

export interface SidebarProps {
  onAddTask: () => void;
  selectedDate: string;
  onDateSelect: (date: string) => void;
  viewMode: ViewMode;
  activeTab: string;
  onTabChange: (tab: string) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export interface MainContentProps {
  tasks: Task[];
  allTasks: Task[];
  selectedDate: string;
  viewMode: ViewMode;
  activeTab: string;
  onTabChange: (tab: string) => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
  filter: string;
  onFilterChange: (filter: string) => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
  onTaskUpdate: (task: Task) => void;
  onTaskDelete: (taskId: string) => void;
  onTaskEdit: (task: Task) => void;
  onTaskPin?: (taskId: string) => void; // new pin handler
  editingTask: Task | null;
  isTaskFormVisible: boolean;
  onTaskFormSubmit: (taskData: TaskFormData) => void;
  onTaskFormCancel: () => void;
}

export interface SearchAndFilterProps {
  onSearch: (filters: SearchFilters) => void;
  currentFilters: SearchFilters;
}

// API response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface TaskApiResponse extends ApiResponse<Task[]> {}
export interface SingleTaskApiResponse extends ApiResponse<Task> {}

// Local storage data structure
export interface StoredData {
  tasks: Task[];
  lastUpdated: string;
  version: string;
}
