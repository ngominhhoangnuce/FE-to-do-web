import React from 'react';
import { Menu, Button, Calendar } from 'antd';
import { PlusOutlined, DashboardOutlined, UnorderedListOutlined } from '@ant-design/icons';
import { SidebarProps } from '../types';
import dayjs from 'dayjs';
import './Sidebar.css';

const Sidebar: React.FC<SidebarProps> = ({ 
  onAddTask, 
  selectedDate, 
  onDateSelect, 
  viewMode,
  activeTab,
  onTabChange,
  isCollapsed,
  onToggleCollapse
}) => {
  const handleDateSelect = (date: dayjs.Dayjs) => {
    onDateSelect(date.format('YYYY-MM-DD'));
  };

  const menuItems = [
    {
      key: 'reviewapp',
      icon: <PlusOutlined />,
      label: 'Giới thiệu về ứng dụng',
    },
    {
      key: 'dashboard',
      icon: <DashboardOutlined />,
      label: 'Thống kê',
    },
    {
      key: 'tasks',
      icon: <UnorderedListOutlined />,
      label: 'Danh sách',
    },
  ];

  return (
    <div className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <Button 
          type="primary" 
          icon={<PlusOutlined />}
          onClick={onAddTask}
          style={{ width: '100%', marginBottom: 16 }}
        >
          {!isCollapsed && 'Thêm công việc'}
        </Button>
      </div>

      <Menu
        mode="inline"
        selectedKeys={[activeTab]}
        items={menuItems}
        onClick={({ key }) => onTabChange(key)}
        inlineCollapsed={isCollapsed}
      />
    </div>
  );
};

export default Sidebar;
