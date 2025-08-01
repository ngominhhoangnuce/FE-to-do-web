import React, { useState, useEffect } from 'react';
import { Modal, TimePicker, Switch, Button, message, Space, Card, List, Tag, Radio, DatePicker } from 'antd';
import { ClockCircleOutlined, DeleteOutlined, PlusOutlined, CalendarOutlined, ReloadOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import EmailService from '../services/emailService';
import { Task } from '../types';

interface ScheduledEmail {
  id: string;
  time: string; // Format: "HH:mm"
  enabled: boolean;
  type: 'once' | 'daily'; // Thêm loại lịch hẹn
  scheduledDate?: string; // Ngày hẹn cụ thể cho type 'once' (YYYY-MM-DD)
  lastSent?: string;
}

interface ScheduleEmailModalProps {
  visible: boolean;
  onClose: () => void;
  tasks: Task[];
  selectedDate: string;
}

const ScheduleEmailModal: React.FC<ScheduleEmailModalProps> = ({
  visible,
  onClose,
  tasks,
  selectedDate
}) => {
  const [schedules, setSchedules] = useState<ScheduledEmail[]>([]);
  const [newTime, setNewTime] = useState<dayjs.Dayjs | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [currentTime, setCurrentTime] = useState(dayjs().format('HH:mm:ss'));
  const [scheduleType, setScheduleType] = useState<'once' | 'daily'>('daily');
  const [scheduleDate, setScheduleDate] = useState<dayjs.Dayjs | null>(dayjs());

  // Update current time every second
  useEffect(() => {
    const timeInterval = setInterval(() => {
      setCurrentTime(dayjs().format('HH:mm:ss'));
    }, 1000);
    return () => clearInterval(timeInterval);
  }, []);

  // Load schedules from localStorage
  useEffect(() => {
    const savedSchedules = localStorage.getItem('emailSchedules');
    if (savedSchedules) {
      setSchedules(JSON.parse(savedSchedules));
    }
  }, []);

  // Save schedules to localStorage
  const saveSchedules = (newSchedules: ScheduledEmail[]) => {
    setSchedules(newSchedules);
    localStorage.setItem('emailSchedules', JSON.stringify(newSchedules));
  };

  // Check and send scheduled emails
  useEffect(() => {
    const checkScheduledEmails = () => {
      const now = dayjs();
      const currentTime = now.format('HH:mm:ss'); // Thêm giây
      const currentTimeMinute = now.format('HH:mm'); // Giờ:phút để so sánh
      const today = now.format('YYYY-MM-DD');

      schedules.forEach(async (schedule) => {
        if (schedule.enabled && schedule.time === currentTimeMinute) {
          // Chỉ gửi vào giây 00 của phút đó (tránh gửi nhiều lần trong cùng phút)
          if (now.second() === 0) {
            let shouldSend = false;

            if (schedule.type === 'daily') {
              // Hàng ngày: kiểm tra chưa gửi hôm nay
              shouldSend = schedule.lastSent !== today;
            } else if (schedule.type === 'once') {
              // Một lần: kiểm tra đúng ngày hẹn và chưa gửi
              shouldSend = schedule.scheduledDate === today && !schedule.lastSent;
            }

            if (shouldSend) {
              try {
                await EmailService.sendDailyTaskReport(tasks, selectedDate);
                
                // Update last sent date
                const updatedSchedules = schedules.map(s => 
                  s.id === schedule.id 
                    ? { ...s, lastSent: today }
                    : s
                );
                saveSchedules(updatedSchedules);
                
                const typeText = schedule.type === 'daily' ? 'hàng ngày' : 'một lần';
                message.success(`📧 Đã gửi báo cáo ${typeText} lúc ${schedule.time} (${currentTime})`);
                
                // Nếu là lịch hẹn một lần, tự động tắt sau khi gửi
                if (schedule.type === 'once') {
                  const disabledSchedules = schedules.map(s => 
                    s.id === schedule.id 
                      ? { ...s, enabled: false }
                      : s
                  );
                  saveSchedules(disabledSchedules);
                  message.info(`⏸️ Đã tắt lịch hẹn một lần lúc ${schedule.time}`);
                }
              } catch (error) {
                message.error(`❌ Lỗi gửi báo cáo tự động lúc ${schedule.time}`);
              }
            }
          }
        }
      });
    };

    // Check every second for precise timing
    const interval = setInterval(checkScheduledEmails, 1000);
    return () => clearInterval(interval);
  }, [schedules, tasks, selectedDate]);  const addSchedule = () => {
    if (!newTime) {
      message.warning('Vui lòng chọn thời gian!');
      return;
    }

    if (scheduleType === 'once' && !scheduleDate) {
      message.warning('Vui lòng chọn ngày hẹn!');
      return;
    }

    const timeString = newTime.format('HH:mm');
    const dateString = scheduleDate?.format('YYYY-MM-DD');
    
    // Check if time already exists for the same type and date
    const existingSchedule = schedules.find(s => {
      if (s.time === timeString) {
        if (scheduleType === 'daily') {
          return s.type === 'daily';
        } else {
          return s.type === 'once' && s.scheduledDate === dateString;
        }
      }
      return false;
    });

    if (existingSchedule) {
      const typeText = scheduleType === 'daily' ? 'hàng ngày' : `ngày ${dateString}`;
      message.warning(`Thời gian ${timeString} (${typeText}) đã được thiết lập!`);
      return;
    }

    const newSchedule: ScheduledEmail = {
      id: Date.now().toString(),
      time: timeString,
      enabled: true,
      type: scheduleType,
      ...(scheduleType === 'once' && { scheduledDate: dateString })
    };

    saveSchedules([...schedules, newSchedule]);
    setNewTime(null);
    setScheduleDate(dayjs());
    setIsAdding(false);
    
    const typeText = scheduleType === 'daily' ? 'hàng ngày' : `một lần vào ${dateString}`;
    message.success(`✅ Đã thêm lịch gửi email ${typeText} lúc ${timeString}`);
  };

  const toggleSchedule = (id: string) => {
    const updatedSchedules = schedules.map(schedule =>
      schedule.id === id 
        ? { ...schedule, enabled: !schedule.enabled }
        : schedule
    );
    saveSchedules(updatedSchedules);
  };

  const deleteSchedule = (id: string) => {
    const updatedSchedules = schedules.filter(schedule => schedule.id !== id);
    saveSchedules(updatedSchedules);
    message.success('🗑️ Đã xóa lịch gửi email');
  };

  return (
    <Modal
      title={
        <Space>
          <ClockCircleOutlined />
          Hẹn giờ gửi báo cáo tự động
          <span style={{ 
            fontSize: '14px', 
            color: '#666', 
            fontWeight: 'normal',
            marginLeft: '10px',
            padding: '2px 8px',
            background: '#f0f0f0',
            borderRadius: '4px',
            fontFamily: 'monospace'
          }}>
            🕐 {currentTime}
          </span>
        </Space>
      }
      visible={visible}
      onCancel={onClose}
      footer={null}
      width={600}
    >
      <Card 
        title="📝 Danh sách lịch hẹn"
        extra={
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => setIsAdding(true)}
            disabled={isAdding}
          >
            Thêm lịch hẹn
          </Button>
        }
      >
        {isAdding && (
          <div style={{ marginBottom: 16, padding: 16, background: '#f5f5f5', borderRadius: 8 }}>
            <Space direction="vertical" style={{ width: '100%' }}>
              <div>
                <div style={{ marginBottom: 8, fontWeight: 600 }}>Loại lịch hẹn:</div>
                <Radio.Group 
                  value={scheduleType} 
                  onChange={(e) => setScheduleType(e.target.value)}
                  style={{ marginBottom: 12 }}
                >
                  <Radio.Button value="daily">
                    <ReloadOutlined /> Hàng ngày
                  </Radio.Button>
                  <Radio.Button value="once">
                    <CalendarOutlined /> Một lần
                  </Radio.Button>
                </Radio.Group>
              </div>
              
              <Space>
                <div>
                  <div style={{ marginBottom: 4, fontSize: '12px', color: '#666' }}>Thời gian:</div>
                  <TimePicker
                    value={newTime}
                    onChange={setNewTime}
                    format="HH:mm"
                    placeholder="Chọn giờ"
                    showNow={false}
                  />
                </div>
                
                {scheduleType === 'once' && (
                  <div>
                    <div style={{ marginBottom: 4, fontSize: '12px', color: '#666' }}>Ngày:</div>
                    <DatePicker
                      value={scheduleDate}
                      onChange={setScheduleDate}
                      format="DD/MM/YYYY"
                      placeholder="Chọn ngày"
                      disabledDate={(current) => current && current < dayjs().startOf('day')}
                    />
                  </div>
                )}
              </Space>
              
              <Space>
                <Button type="primary" onClick={addSchedule}>
                  Thêm
                </Button>
                <Button onClick={() => {
                  setIsAdding(false);
                  setNewTime(null);
                  setScheduleDate(dayjs());
                  setScheduleType('daily');
                }}>
                  Hủy
                </Button>
              </Space>
            </Space>
          </div>
        )}

        <List
          dataSource={schedules}
          renderItem={(schedule) => (
            <List.Item
              actions={[
                <Switch
                  key="toggle"
                  checked={schedule.enabled}
                  onChange={() => toggleSchedule(schedule.id)}
                  checkedChildren="BẬT"
                  unCheckedChildren="TẮT"
                />,
                <Button
                  key="delete"
                  type="text"
                  danger
                  icon={<DeleteOutlined />}
                  onClick={() => deleteSchedule(schedule.id)}
                />
              ]}
            >
              <List.Item.Meta
                avatar={
                  schedule.type === 'daily' ? 
                    <ReloadOutlined style={{ fontSize: 20, color: schedule.enabled ? '#52c41a' : '#d9d9d9' }} /> :
                    <CalendarOutlined style={{ fontSize: 20, color: schedule.enabled ? '#1890ff' : '#d9d9d9' }} />
                }
                title={
                  <Space direction="vertical" size={4}>
                    <Space>
                      <span style={{ fontSize: 16, fontWeight: 600 }}>
                        {schedule.time}
                      </span>
                      {schedule.type === 'daily' ? 
                        <Tag color="green">Hàng ngày</Tag> : 
                        <Tag color="blue">Một lần</Tag>
                      }
                      {schedule.enabled ? 
                        <Tag color="success">Đang hoạt động</Tag> : 
                        <Tag color="default">Tạm dừng</Tag>
                      }
                    </Space>
                    {schedule.type === 'once' && schedule.scheduledDate && (
                      <span style={{ fontSize: 12, color: '#666' }}>
                        📅 Ngày: {dayjs(schedule.scheduledDate).format('DD/MM/YYYY')}
                      </span>
                    )}
                  </Space>
                }
                description={
                  <div>
                    {schedule.lastSent ? (
                      <span>Lần gửi cuối: {schedule.lastSent}</span>
                    ) : (
                      <span>Chưa gửi lần nào</span>
                    )}
                    {schedule.type === 'once' && schedule.lastSent && (
                      <span style={{ color: '#52c41a', marginLeft: 8 }}>✅ Đã hoàn thành</span>
                    )}
                  </div>
                }
              />
            </List.Item>
          )}
          locale={{ emptyText: '📅 Chưa có lịch hẹn nào. Thêm lịch hẹn đầu tiên!' }}
        />
      </Card>

      <Card 
        title="ℹ️ Hướng dẫn"
        style={{ marginTop: 16 }}
        size="small"
      >
        <ul style={{ margin: 0, paddingLeft: 20 }}>
          <li>🕐 <strong>Hàng ngày:</strong> Gửi báo cáo tự động mỗi ngày vào giờ đã chọn</li>
          <li>📅 <strong>Một lần:</strong> Gửi báo cáo vào một ngày và giờ cụ thể</li>
          <li>📧 Email sẽ được gửi về: <strong>minhhoangnh6@gmail.com</strong></li>
          <li>⚡ Hệ thống kiểm tra <strong>từng giây</strong> để đảm bảo chính xác</li>
          <li>🎯 Email gửi vào <strong>giây 00</strong> của phút đã hẹn</li>
          <li>🔄 Lịch hẹn "một lần" sẽ tự động tắt sau khi gửi</li>
          <li>💾 Tất cả lịch hẹn được lưu trữ trên trình duyệt</li>
          <li>⏸️ Có thể tạm dừng/bật lại bất kỳ lúc nào</li>
        </ul>
      </Card>
    </Modal>
  );
};

export default ScheduleEmailModal;
