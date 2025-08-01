import React from "react";
import { Input, Select, Space } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import { MainContentProps } from "../types";
import Dashboard from "./Dashboard";
import TaskList from "./TaskList";
import TaskForm from "./TaskForm";
import "./MainContent.css";

const { Option } = Select;

const MainContent: React.FC<MainContentProps> = ({
  tasks,
  allTasks,
  selectedDate,
  viewMode,
  activeTab,
  onTabChange,
  searchTerm,
  onSearchChange,
  filter,
  onFilterChange,
  sortBy,
  onSortChange,
  onTaskUpdate,
  onTaskDelete,
  onTaskEdit,
  editingTask,
  isTaskFormVisible,
  onTaskFormSubmit,
  onTaskFormCancel,
}) => {
  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <Dashboard
            tasks={allTasks}
            selectedDate={selectedDate}
            viewMode={viewMode}
          />
        );
      case "addtask":
        return (
          <div className="intro-content">
            <h2>
              🎯 Giới thiệu về ứng dụng Task Reminder – Quản lý công việc cá
              nhân đơn giản & hiệu quả
            </h2>
            <p>
              Trong nhịp sống bận rộn hiện nay, việc quên lịch làm việc hay bỏ
              sót các nhiệm vụ quan trọng là điều không hiếm gặp. Chính vì vậy,
              chúng tôi xây dựng Task Reminder – một ứng dụng web đơn giản nhưng
              mạnh mẽ, giúp bạn lên kế hoạch, theo dõi và nhắc nhở công việc mỗi
              ngày một cách chủ động.
            </p>

            <div className="feature-section">
              <h3>💡 Tính năng chính:</h3>
              <div className="feature-item">
                <strong>Quản lý công việc theo ngày/tháng/năm:</strong> Bạn có thể
                dễ dàng tạo, chỉnh sửa, đánh dấu hoàn thành các nhiệm vụ theo từng
                ngày cụ thể.
              </div>

              <div className="feature-item">
                <strong>Lưu trữ dữ liệu ngay trên trình duyệt:</strong> Không cần
                tài khoản hay đăng nhập, toàn bộ danh sách công việc của bạn được
                lưu cục bộ bằng localStorage, đảm bảo riêng tư và không phụ thuộc
                vào server.
              </div>

              <div className="feature-item">
                <strong>Tự động gửi email nhắc việc:</strong> Đến mỗi ngày, hệ
                thống có thể tổng hợp các nhiệm vụ trong ngày hôm đó và gửi tới
                email cá nhân mà bạn đã cài đặt sẵn.
              </div>

              <div className="feature-item">
                <strong>Giao diện thân thiện, dễ dùng:</strong> Thiết kế hiện đại,
                trực quan và responsive – có thể sử dụng dễ dàng cả trên máy tính
                lẫn điện thoại.
              </div>
            </div>

            <div className="benefits-section">
              <h3>🔐 Lợi ích nổi bật:</h3>
              <div className="benefit-item">
                • Không mất dữ liệu sau khi tắt trang, nhờ cơ chế lưu trữ cục bộ
              </div>
              <div className="benefit-item">
                • Không cần đăng nhập, bảo mật tuyệt đối, không chia sẻ dữ liệu
                với bất kỳ ai
              </div>
              <div className="benefit-item">
                • Tiết kiệm thời gian, vì bạn không phải nhớ mà vẫn luôn được nhắc
                đúng lúc
              </div>
            </div>
          </div>
        );
      case "tasks":
        return (
          <div>
            <div className="filters-bar">
              <Space size="middle">
                <Input
                  placeholder="Tìm kiếm công việc..."
                  prefix={<SearchOutlined />}
                  value={searchTerm}
                  onChange={(e) => onSearchChange(e.target.value)}
                  style={{ width: 250 }}
                />

                <Select
                  value={filter}
                  onChange={onFilterChange}
                  style={{ width: 150 }}
                >
                  <Option value="all">Tất cả</Option>
                  <Option value="pending">Chưa làm</Option>
                  <Option value="completed">Đã xong</Option>
                </Select>

                {/* <Select
                  value={sortBy}
                  style={{ width: 150 }}
                >
                  <Option value="date">Theo ngày</Option>
                  <Option value="priority">Theo ưu tiên</Option>
                </Select> */}
              </Space>
            </div>

            <TaskList
              tasks={tasks}
              onTaskUpdate={onTaskUpdate}
              onTaskDelete={onTaskDelete}
              onTaskEdit={onTaskEdit}
            />
          </div>
        );
      default:
        return (
          <div className="intro-content">
            <h2>
              🎯 Giới thiệu về ứng dụng Task Reminder – Quản lý công việc cá
              nhân đơn giản & hiệu quả
            </h2>
            <p>
              Trong nhịp sống bận rộn hiện nay, việc quên lịch làm việc hay bỏ
              sót các nhiệm vụ quan trọng là điều không hiếm gặp. Chính vì vậy,
              chúng tôi xây dựng Task Reminder – một ứng dụng web đơn giản nhưng
              mạnh mẽ, giúp bạn lên kế hoạch, theo dõi và nhắc nhở công việc mỗi
              ngày một cách chủ động.
            </p>

            <div className="feature-section">
              <h3>💡 Tính năng chính:</h3>
              <div className="feature-item">
                <strong>Quản lý công việc theo ngày/tháng/năm:</strong> Bạn có thể
                dễ dàng tạo, chỉnh sửa, đánh dấu hoàn thành các nhiệm vụ theo từng
                ngày cụ thể.
              </div>

              <div className="feature-item">
                <strong>Lưu trữ dữ liệu ngay trên trình duyệt:</strong> Không cần
                tài khoản hay đăng nhập, toàn bộ danh sách công việc của bạn được
                lưu cục bộ bằng localStorage, đảm bảo riêng tư và không phụ thuộc
                vào server.
              </div>

              <div className="feature-item">
                <strong>Tự động gửi email nhắc việc:</strong> Đến mỗi ngày, hệ
                thống có thể tổng hợp các nhiệm vụ trong ngày hôm đó và gửi tới
                email cá nhân mà bạn đã cài đặt sẵn. (Chức năng này có thể tích
                hợp bằng dịch vụ của bên thứ ba như EmailJS hoặc sử dụng cron với
                máy chủ gửi mail nếu mở rộng về sau).
              </div>

              <div className="feature-item">
                <strong>Giao diện thân thiện, dễ dùng:</strong> Thiết kế hiện đại,
                trực quan và responsive – có thể sử dụng dễ dàng cả trên máy tính
                lẫn điện thoại.
              </div>
            </div>

            <div className="benefits-section">
              <h3>🔐 Lợi ích nổi bật:</h3>
              <div className="benefit-item">
                • Không mất dữ liệu sau khi tắt trang, nhờ cơ chế lưu trữ cục bộ
              </div>
              <div className="benefit-item">
                • Không cần đăng nhập, bảo mật tuyệt đối, không chia sẻ dữ liệu
                với bất kỳ ai
              </div>
              <div className="benefit-item">
                • Tiết kiệm thời gian, vì bạn không phải nhớ mà vẫn luôn được nhắc
                đúng lúc
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="main-content">
      {renderContent()}
      
      <TaskForm
        task={editingTask || undefined}
        onSubmit={onTaskFormSubmit}
        onCancel={onTaskFormCancel}
        isVisible={isTaskFormVisible}
      />
    </div>
  );
};

export default MainContent;
