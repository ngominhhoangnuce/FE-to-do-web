import React from 'react';
import { 
  CalendarOutlined, 
  FlagOutlined,
  TrophyOutlined,
  FireOutlined
} from '@ant-design/icons';
import { DashboardProps, DashboardStats, PriorityStats, TimeStats, Task } from '../types';
import './Dashboard.css';

const Dashboard: React.FC<DashboardProps> = ({ tasks, selectedDate, viewMode }) => {
  // Lấy tasks theo view mode hiện tại
  const getTasksForCurrentView = (): Task[] => {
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

  // Thống kê tổng quan
  const getOverviewStats = (): DashboardStats => {
    const currentTasks = getTasksForCurrentView();
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(task => task.status === 'completed').length;
    const pendingTasks = tasks.filter(task => task.status === 'pending').length;
    
    return {
      total: totalTasks,
      completed: completedTasks,
      pending: pendingTasks,
      currentViewTotal: currentTasks.length,
      currentViewCompleted: currentTasks.filter(task => task.status === 'completed').length,
      currentViewPending: currentTasks.filter(task => task.status === 'pending').length,
      completionRate: totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0
    };
  };

  // Thống kê theo độ ưu tiên
  const getPriorityStats = (): PriorityStats => {
    const currentTasks = getTasksForCurrentView();
    return {
      urgent: currentTasks.filter(task => task.priority === 'urgent').length,
      high: currentTasks.filter(task => task.priority === 'high').length,
      medium: currentTasks.filter(task => task.priority === 'medium').length,
      low: currentTasks.filter(task => task.priority === 'low').length
    };
  };

  // Thống kê theo thời gian
  const getTimeStats = (): TimeStats => {
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    const thisMonth = today.substring(0, 7);
    const thisYear = today.substring(0, 4);

    return {
      today: tasks.filter(task => task.date === today).length,
      thisMonth: tasks.filter(task => task.date.startsWith(thisMonth)).length,
      thisYear: tasks.filter(task => task.date.startsWith(thisYear)).length
    };
  };

  const getViewModeTitle = (): string => {
    const date = new Date(selectedDate);
    if (viewMode === 'year') {
      return `Năm ${date.getFullYear()}`;
    } else if (viewMode === 'month') {
      return `Tháng ${date.getMonth() + 1}/${date.getFullYear()}`;
    } else {
      return `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
    }
  };

  const overviewStats = getOverviewStats();
  const priorityStats = getPriorityStats();
  const timeStats = getTimeStats();

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>
          <TrophyOutlined style={{ color: '#faad14' }} />
          Dashboard
        </h2>
      </div>

      {/* Thống kê tổng quan */}
      <div className="dashboard-section">
        <h3>
          <CalendarOutlined style={{ color: '#1890ff' }} />
          Tổng quan tất cả
        </h3>
        <div className="dashboard-stats">
          <div className="dashboard-stat-item total">
            <div className="stat-number">{overviewStats.total}</div>
            <div className="stat-label">Tổng công việc</div>
          </div>
          <div className="dashboard-stat-item completed">
            <div className="stat-number">{overviewStats.completed}</div>
            <div className="stat-label">Đã hoàn thành</div>
          </div>
          <div className="dashboard-stat-item pending">
            <div className="stat-number">{overviewStats.pending}</div>
            <div className="stat-label">Chưa hoàn thành</div>
          </div>
          <div className="dashboard-stat-item completion-rate">
            <div className="stat-number">{overviewStats.completionRate}%</div>
            <div className="stat-label">Tỷ lệ hoàn thành</div>
          </div>
        </div>
      </div>

      {/* Thống kê view hiện tại */}
      <div className="dashboard-section">
        <h3>
          <CalendarOutlined style={{ color: '#52c41a' }} />
          {getViewModeTitle()}
        </h3>
        <div className="dashboard-stats">
          <div className="dashboard-stat-item total">
            <div className="stat-number">{overviewStats.currentViewTotal}</div>
            <div className="stat-label">Tổng công việc</div>
          </div>
          <div className="dashboard-stat-item completed">
            <div className="stat-number">{overviewStats.currentViewCompleted}</div>
            <div className="stat-label">Đã hoàn thành</div>
          </div>
          <div className="dashboard-stat-item pending">
            <div className="stat-number">{overviewStats.currentViewPending}</div>
            <div className="stat-label">Chưa hoàn thành</div>
          </div>
        </div>
      </div>

      {/* Thống kê theo độ ưu tiên */}
      <div className="dashboard-section">
        <h3>
          <FlagOutlined style={{ color: '#f5222d' }} />
          Theo độ ưu tiên - {getViewModeTitle()}
        </h3>
        <div className="dashboard-stats">
          <div className="dashboard-stat-item urgent">
            <div className="stat-number">{priorityStats.urgent}</div>
            <div className="stat-label">Khẩn cấp</div>
          </div>
          <div className="dashboard-stat-item high">
            <div className="stat-number">{priorityStats.high}</div>
            <div className="stat-label">Cao</div>
          </div>
          <div className="dashboard-stat-item medium">
            <div className="stat-number">{priorityStats.medium}</div>
            <div className="stat-label">Trung bình</div>
          </div>
          <div className="dashboard-stat-item low">
            <div className="stat-number">{priorityStats.low}</div>
            <div className="stat-label">Thấp</div>
          </div>
        </div>
      </div>

      {/* Thống kê nhanh theo thời gian */}
      <div className="dashboard-section">
        <h3>
          <FireOutlined style={{ color: '#fa8c16' }} />
          Thống kê nhanh
        </h3>
        <div className="dashboard-stats">
          <div className="dashboard-stat-item today">
            <div className="stat-number">{timeStats.today}</div>
            <div className="stat-label">Hôm nay</div>
          </div>
          <div className="dashboard-stat-item this-month">
            <div className="stat-number">{timeStats.thisMonth}</div>
            <div className="stat-label">Tháng này</div>
          </div>
          <div className="dashboard-stat-item this-year">
            <div className="stat-number">{timeStats.thisYear}</div>
            <div className="stat-label">Năm này</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
