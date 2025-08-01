import React, { useState, useEffect } from 'react';
import 'antd/dist/reset.css';
import './App.css';

// Import components
import {
  Header,
  Login,
  Sidebar,
  MainContent
} from './components';

function App() {
  // Authentication state
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // State quản lý
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [tasks, setTasks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');
  const [viewMode, setViewMode] = useState('day'); // 'day', 'month' hoặc 'year'
  const [sortBy, setSortBy] = useState('date'); // 'date' hoặc 'priority'
  const [activeTab, setActiveTab] = useState('addtask'); // 'addtask' hoặc 'dashboard'
  const [isCollapsed, setIsCollapsed] = useState(false); // sidebar collapse state
  const [editingTask, setEditingTask] = useState(null);
  const [isTaskFormVisible, setIsTaskFormVisible] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    time: '',
    status: 'pending',
    priority: 'medium'
  });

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
        setTasks(JSON.parse(savedTasks));
      }
    }
  }, [isAuthenticated, user]);

  // Save tasks vào localStorage khi tasks thay đổi
  useEffect(() => {
    if (isAuthenticated && user && tasks.length >= 0) {
      localStorage.setItem(`tasks_${user}`, JSON.stringify(tasks));
    }
  }, [tasks, isAuthenticated, user]);

  // Handle login
  const handleLogin = (username) => {
    setUser(username);
    setIsAuthenticated(true);
    localStorage.setItem('currentUser', username);
  };

  // Handle logout
  const handleLogout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('currentUser');
    // Reset all state
    setTasks([]);
    setSearchTerm('');
    setFilter('all');
    setEditingTask(null);
    setFormData({
      title: '',
      description: '',
      time: '',
      status: 'pending',
      priority: 'medium'
    });
  };

  // Nếu chưa đăng nhập, hiển thị login form
  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  // Lấy tasks cho ngày/tháng/năm được chọn
  const getTasksForDate = () => {
    if (viewMode === 'year') {
      const selectedYear = selectedDate.substring(0, 4); // YYYY
      return tasks.filter(task => task.date.startsWith(selectedYear));
    } else if (viewMode === 'month') {
      const selectedMonth = selectedDate.substring(0, 7); // YYYY-MM
      return tasks.filter(task => task.date.startsWith(selectedMonth));
    } else {
      return tasks.filter(task => task.date === selectedDate);
    }
  };

  // Lọc tasks theo search và filter
  const getFilteredTasks = () => {
    let filteredTasks = getTasksForDate();

    // Lọc theo search term
    if (searchTerm) {
      filteredTasks = filteredTasks.filter(task =>
        task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Lọc theo status
    if (filter !== 'all') {
      filteredTasks = filteredTasks.filter(task => task.status === filter);
    }

    return filteredTasks.sort((a, b) => {
      if (sortBy === 'priority') {
        // Sắp xếp theo độ ưu tiên
        const priorityOrder = { urgent: 4, high: 3, medium: 2, low: 1 };
        const priorityDiff = priorityOrder[b.priority] - priorityOrder[a.priority];
        if (priorityDiff !== 0) return priorityDiff;
      }
      
      // Sắp xếp theo thời gian nếu có
      if (a.time && b.time) {
        return a.time.localeCompare(b.time);
      }
      // Tasks không có thời gian sẽ ở cuối
      if (a.time && !b.time) return -1;
      if (!a.time && b.time) return 1;
      return 0;
    });
  };

  // Thêm task mới
  const handleAddTask = (taskData) => {
    if (!taskData.title.trim()) return;

    const newTask = {
      id: Date.now().toString(),
      ...taskData,
      date: selectedDate,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setTasks(prev => [...prev, newTask]);
    setIsTaskFormVisible(false);
  };

  // Cập nhật task
  const handleUpdateTask = (taskData) => {
    if (!taskData.title.trim()) return;

    setTasks(prev => prev.map(task =>
      task.id === editingTask.id
        ? {
            ...task,
            ...taskData,
            updatedAt: new Date().toISOString()
          }
        : task
    ));
    setEditingTask(null);
    setIsTaskFormVisible(false);
  };

  // Bắt đầu edit task
  const handleEditTask = (task) => {
    setEditingTask(task);
    setIsTaskFormVisible(true);
  };

  // Hiển thị form thêm task
  const handleShowTaskForm = () => {
    setEditingTask(null);
    setIsTaskFormVisible(true);
  };

  // Hủy edit
  const handleCancelEdit = () => {
    setEditingTask(null);
    setIsTaskFormVisible(false);
  };

  // Toggle trạng thái task
  const toggleTaskStatus = (taskId) => {
    setTasks(prev => prev.map(task =>
      task.id === taskId
        ? {
            ...task,
            status: task.status === 'completed' ? 'pending' : 'completed',
            updatedAt: new Date().toISOString()
          }
        : task
    ));
  };

  // Xóa task
  const deleteTask = (taskId) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa công việc này?')) {
      setTasks(prev => prev.filter(task => task.id !== taskId));
    }
  };

  // Toggle sidebar collapse
  const toggleSidebarCollapse = () => {
    setIsCollapsed(prev => !prev);
  };

  const filteredTasks = getFilteredTasks();

  return (
    <div className="App">
      <Header 
        onLogout={handleLogout}
        currentViewMode={viewMode}
        onViewModeChange={setViewMode}
        selectedDate={selectedDate}
        onDateChange={setSelectedDate}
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
          onToggleCollapse={toggleSidebarCollapse}
        />
        
        <div className={`app-content ${isCollapsed ? 'sidebar-collapsed' : ''}`}>
          <MainContent
            activeTab={activeTab}
            tasks={filteredTasks}
            allTasks={tasks}
            selectedDate={selectedDate}
            viewMode={viewMode}
            onTabChange={setActiveTab}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            filter={filter}
            onFilterChange={setFilter}
            sortBy={sortBy}
            onSortChange={setSortBy}
            onTaskUpdate={toggleTaskStatus}
            onTaskDelete={deleteTask}
            onTaskEdit={handleEditTask}
            editingTask={editingTask}
            isTaskFormVisible={isTaskFormVisible}
            onTaskFormSubmit={editingTask ? handleUpdateTask : handleAddTask}
            onTaskFormCancel={handleCancelEdit}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
