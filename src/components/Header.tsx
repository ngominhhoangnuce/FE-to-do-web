import React, { useState } from 'react';
import { DatePicker, Select, Button, Space, message } from 'antd';
import { CalendarOutlined, UserOutlined, LogoutOutlined, MailOutlined, ClockCircleOutlined } from '@ant-design/icons';
import { HeaderProps, ViewMode } from '../types';
import EmailService from '../services/emailService';
import EmailTestModal from './EmailTestModal';
import ScheduleEmailModal from './ScheduleEmailModal';
import dayjs from 'dayjs';
import './Header.css';

const { Option } = Select;

const Header: React.FC<HeaderProps> = ({ 
  onViewModeChange, 
  currentViewMode, 
  selectedDate, 
  onDateChange,
  onLogout,
  tasks = []
}) => {
  const [isEmailSending, setIsEmailSending] = useState(false);
  const [showEmailTest, setShowEmailTest] = useState(false);
  const [showScheduleModal, setShowScheduleModal] = useState(false);

  const handleDateChange = (date: dayjs.Dayjs | null) => {
    if (date) {
      onDateChange(date.format('YYYY-MM-DD'));
    }
  };

  const handleSendDailyReport = async () => {
    setIsEmailSending(true);
    try {
      const success = await EmailService.sendDailyTaskReport(tasks, selectedDate);
      if (success) {
        message.success('✅ Đã gửi báo cáo hàng ngày tới email của bạn!');
      } else {
        message.error('❌ Có lỗi xảy ra khi gửi email. Vui lòng thử lại!');
      }
    } catch (error) {
      message.error('❌ Có lỗi xảy ra khi gửi email. Vui lòng thử lại!');
    } finally {
      setIsEmailSending(false);
    }
  };

  const getDatePickerFormat = () => {
    switch (currentViewMode) {
      case 'year':
        return 'YYYY';
      case 'month':
        return 'MM/YYYY';
      default:
        return 'DD/MM/YYYY';
    }
  };

  const getDatePickerPicker = (): 'date' | 'month' | 'year' => {
    switch (currentViewMode) {
      case 'year':
        return 'year';
      case 'month':
        return 'month';
      default:
        return 'date';
    }
  };

  return (
    <header className="app-header">
      <div className="header-left">
        <h1>
          <CalendarOutlined />
          Todo Manager
        </h1>
      </div>

      <div className="header-center">
        <Space size="middle">
          <Select
            value={currentViewMode}
            onChange={(value: ViewMode) => onViewModeChange(value)}
            style={{ width: 120 }}
          >
            <Option value="day">Ngày</Option>
            <Option value="month">Tháng</Option>
            <Option value="year">Năm</Option>
          </Select>

          <DatePicker
            value={dayjs(selectedDate)}
            onChange={handleDateChange}
            format={getDatePickerFormat()}
            picker={getDatePickerPicker()}
            allowClear={false}
          />
        </Space>
      </div>

      <div className="header-right">
        <Space size="large">
          <Button 
            type="default"
            size="large"
            icon={<ClockCircleOutlined />}
            onClick={() => setShowScheduleModal(true)}
            className="header-schedule-btn"
            style={{
              borderRadius: '1rem',
              padding: '8px 20px',
              height: 'auto',
              fontWeight: 600,
              background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
              border: 'none',
              color: '#ffffff',
              boxShadow: '0 4px 15px rgba(139, 92, 246, 0.3)'
            }}
          >
            Hẹn giờ
          </Button>
          <Button 
            type="default"
            size="large"
            icon={<MailOutlined />}
            loading={isEmailSending}
            onClick={handleSendDailyReport}
            className="header-email-btn"
            style={{
              borderRadius: '1rem',
              padding: '8px 20px',
              height: 'auto',
              fontWeight: 600,
              background: 'linear-gradient(135deg, #10b981, #059669)',
              border: 'none',
              color: '#ffffff',
              boxShadow: '0 4px 15px rgba(16, 185, 129, 0.3)'
            }}
            onDoubleClick={() => setShowEmailTest(true)}
          >
            {isEmailSending ? 'Đang gửi...' : 'Gửi báo cáo'}
          </Button>
          <Button 
            type="default"
            size="large"
            icon={<UserOutlined />}
            className="header-user-btn"
            style={{
              borderRadius: '1rem',
              padding: '8px 20px',
              height: 'auto',
              fontWeight: 600,
              background: '#f4f6f8',
              border: '2px solid #e9edf0',
              color: '#2c3e50'
            }}
          >
            Hoang
          </Button>
          <Button 
            type="primary"
            size="large"
            icon={<LogoutOutlined />}
            className="header-logout-btn"
            style={{
              borderRadius: '1rem',
              padding: '8px 20px',
              height: 'auto',
              fontWeight: 600,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              border: 'none',
              boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)'
            }}
            onClick={() => {
              if (onLogout) {
                onLogout();
              } else {
                localStorage.removeItem('currentUser');
                window.location.reload();
              }
            }}
          >
            Đăng xuất
          </Button>
        </Space>
      </div>
      
      <EmailTestModal 
        visible={showEmailTest}
        onClose={() => setShowEmailTest(false)}
      />
      
      <ScheduleEmailModal
        visible={showScheduleModal}
        onClose={() => setShowScheduleModal(false)}
        tasks={tasks}
        selectedDate={selectedDate}
      />
    </header>
  );
};

export default Header;
