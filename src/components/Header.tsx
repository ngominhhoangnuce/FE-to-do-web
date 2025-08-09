import React from 'react';
import { Layout, Typography, Dropdown, Button, Space } from 'antd';
import { 
  UserOutlined, 
  SettingOutlined, 
  LogoutOutlined, 
  CalendarOutlined,
  AppstoreOutlined,
  ContainerOutlined 
} from '@ant-design/icons';
import { User } from '../services/api';
import './Header.css';

const { Header: AntHeader } = Layout;
const { Title } = Typography;

interface HeaderProps {
  user?: User | null;
  onLogout?: () => void;
  onViewModeChange?: (viewMode: any) => void;
  currentViewMode?: any;
  selectedDate?: string;
  onDateChange?: (date: string) => void;
  tasks?: any[];
}

const Header: React.FC<HeaderProps> = ({ 
  user, 
  onLogout, 
  onViewModeChange, 
  currentViewMode = 'day',
  selectedDate,
  onDateChange,
  tasks = []
}) => {
  const userMenuItems = [
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: 'Cài đặt',
    },
    {
      type: 'divider' as const,
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Đăng xuất',
      onClick: onLogout,
    },
  ];

  return (
    <AntHeader className="app-header">
      <div className="header-content">
        <div className="header-left">
          <Title level={3} className="app-title">
            📝 Quản lí công việc hàng ngày
          </Title>
        </div>

        <div className="header-right">
          <Space size="small" className="header-controls">
            <div className="view-mode-buttons">
              <Button.Group>
                <Button
                  type={currentViewMode === 'day' ? 'primary' : 'default'}
                  icon={<CalendarOutlined />}
                  onClick={() => onViewModeChange?.('day')}
                  className="view-mode-btn"
                  size="middle"
                >
                  Ngày
                </Button>
                
                <Button
                  type={currentViewMode === 'month' ? 'primary' : 'default'}
                  icon={<AppstoreOutlined />}
                  onClick={() => onViewModeChange?.('month')}
                  className="view-mode-btn"
                  size="middle"
                >
                  Tháng
                </Button>

                <Button
                  type={currentViewMode === 'year' ? 'primary' : 'default'}
                  icon={<ContainerOutlined />}
                  onClick={() => onViewModeChange?.('year')}
                  className="view-mode-btn"
                  size="middle"
                >
                  Năm
                </Button>
              </Button.Group>
            </div>

            {user && (
              <Dropdown
                menu={{ items: userMenuItems }}
                trigger={['click']}
                placement="bottomRight"
              >
                <Button
                  type="text"
                  icon={<UserOutlined />}
                  className="user-button"
                  size="middle"
                >
                  {user.fullName || user.username || user.email || 'User'}
                </Button>
              </Dropdown>
            )}
          </Space>
        </div>
      </div>
    </AntHeader>
  );
};

export default Header;