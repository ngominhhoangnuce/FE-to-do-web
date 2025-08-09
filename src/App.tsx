import React, { useState, useEffect } from 'react';
import 'antd/dist/reset.css';
import './App.css';

// Import types
import { Task, ViewMode, TaskFormData, TaskStatus } from './types';

// Import components
import {
  Header,
  Login,
  Sidebar,
  MainContent
} from './components';

// Error boundary component
class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error?: Error }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('App Error Boundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '20px', textAlign: 'center' }}>
          <h2>Oops! Something went wrong.</h2>
          <p>Please refresh the page or contact support if the problem persists.</p>
          <button onClick={() => window.location.reload()}>
            Refresh Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

function App(): React.ReactElement {
  // Authentication state
  const [user, setUser] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  // State quản lý
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [filter, setFilter] = useState<string>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('day');
  const [sortBy, setSortBy] = useState<string>('date');
  const [activeTab, setActiveTab] = useState<string>('addtask');
  const [isCollapsed, setIsCollapsed] = useState<boolean>(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [isTaskFormVisible, setIsTaskFormVisible] = useState<boolean>(false);

  // Check authentication on app start
  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setUser(savedUser);
      setIsAuthenticated(true);
    }
  }, []);

  // Load tasks từ localStorage khi component mount và user đã đăng nhập
  useEffect(() => {
    if (isAuthenticated && user) {
      const savedTasks = localStorage.getItem(`tasks_${user}`);
      if (savedTasks) {
        try {
          setTasks(JSON.parse(savedTasks));
        } catch (error) {
          console.error('Error parsing saved tasks:', error);
          setTasks([]);
        }
      }
    }
  }, [isAuthenticated, user]);

  // Save tasks vào localStorage khi tasks thay đổi
  useEffect(() => {
    if (isAuthenticated && user && tasks.length >= 0) {
      localStorage.setItem(`tasks_${user}`, JSON.stringify(tasks));
    }
  }, [tasks, isAuthenticated, user]);

  // Authentication handlers
  const handleLogin = (username: string): void => {
    setUser(username);
    setIsAuthenticated(true);
    localStorage.setItem('currentUser', username);
  };

  const handleLogout = (): void => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('currentUser');
    setTasks([]);
    setSearchTerm('');
    setFilter('all');
    setEditingTask(null);
    setIsTaskFormVisible(false);
  };

  // Nếu chưa đăng nhập, hiển thị login form
  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  // Task operations
  const handleAddTask = (taskData: TaskFormData): void => {
    const newTask: Task = {
      id: Date.now().toString(),
      title: taskData.title,
      description: taskData.description,
      status: 'pending' as TaskStatus,
      priority: taskData.priority,
      date: taskData.date,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      category: taskData.category,
      tags: taskData.tags,
      estimatedDuration: taskData.estimatedDuration,
      startTime: taskData.startTime,
      endDate: taskData.endDate,
      endTime: taskData.endTime
    };

    setTasks(prev => [...prev, newTask]);
    setIsTaskFormVisible(false);
  };

  const handleUpdateTask = (updatedTask: Task): void => {
    setTasks(prev => prev.map(task => 
      task.id === updatedTask.id 
        ? { ...updatedTask, updatedAt: new Date().toISOString() }
        : task
    ));
    setEditingTask(null);
    setIsTaskFormVisible(false);
  };

  const handleDeleteTask = (taskId: string): void => {
    setTasks(prev => prev.filter(task => task.id !== taskId));
  };

  const handlePinTask = (taskId: string): void => {
    setTasks(prev => prev.map(task => 
      task.id === taskId 
        ? { ...task, pinned: !task.pinned, updatedAt: new Date().toISOString() }
        : task
    ));
  };

  // UI event handlers
  const handleShowTaskForm = (): void => {
    setEditingTask(null);
    setIsTaskFormVisible(true);
  };

  const handleEditTask = (task: Task): void => {
    setEditingTask(task);
    setIsTaskFormVisible(true);
  };

  const handleTaskFormSubmit = (taskData: TaskFormData): void => {
    if (editingTask) {
      handleUpdateTask({ ...editingTask, ...taskData });
    } else {
      handleAddTask(taskData);
    }
  };

  const handleTaskFormCancel = (): void => {
    setIsTaskFormVisible(false);
    setEditingTask(null);
  };

  // Lấy tasks cho ngày/tháng/năm được chọn
  const getTasksForDate = (): Task[] => {
    if (viewMode === 'year') {
      const selectedYear = selectedDate.substring(0, 4);
      return tasks.filter(task => task.date.startsWith(selectedYear));
    } else if (viewMode === 'month') {
      const selectedMonth = selectedDate.substring(0, 7);
      return tasks.filter(task => task.date.startsWith(selectedMonth));
    } else {
      return tasks.filter(task => task.date === selectedDate);
    }
  };

  // Filter và search tasks
  const getFilteredTasks = (): Task[] => {
    let filteredTasks = getTasksForDate();

    // Apply search term
    if (searchTerm) {
      filteredTasks = filteredTasks.filter(task =>
        task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (task.description && task.description.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Apply status filter
    if (filter !== 'all') {
      filteredTasks = filteredTasks.filter(task => task.status === filter);
    }

    // Apply sorting (pinned tasks always come first)
    filteredTasks.sort((a, b) => {
      // First sort by pinned status
      if (a.pinned && !b.pinned) return -1;
      if (!a.pinned && b.pinned) return 1;
      
      // Then apply the selected sorting
      if (sortBy === 'priority') {
        const priorityOrder = { urgent: 4, high: 3, medium: 2, low: 1 };
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      } else {
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      }
    });

    return filteredTasks;
  };

  return (
    <ErrorBoundary>
      <div className="app">
        <Header
          onViewModeChange={setViewMode}
          currentViewMode={viewMode}
          selectedDate={selectedDate}
          onDateChange={setSelectedDate}
          onLogout={handleLogout}
          tasks={tasks}
        />
        
        <div className="app-layout">
          <Sidebar
            onAddTask={handleShowTaskForm}
            selectedDate={selectedDate}
            onDateSelect={setSelectedDate}
            viewMode={viewMode}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            isCollapsed={isCollapsed}
            onToggleCollapse={() => setIsCollapsed(!isCollapsed)}
          />
          
          <MainContent
            tasks={getFilteredTasks()}
            allTasks={tasks}
            selectedDate={selectedDate}
            viewMode={viewMode}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            filter={filter}
            onFilterChange={setFilter}
            sortBy={sortBy}
            onSortChange={setSortBy}
            onTaskUpdate={handleUpdateTask}
            onTaskDelete={handleDeleteTask}
            onTaskEdit={handleEditTask}
            onTaskPin={handlePinTask}
            editingTask={editingTask}
            isTaskFormVisible={isTaskFormVisible}
            onTaskFormSubmit={handleTaskFormSubmit}
            onTaskFormCancel={handleTaskFormCancel}
          />
        </div>
      </div>
    </ErrorBoundary>
  );
}

export default App;
