import React from 'react';
import { Input, Select, Space } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { SearchAndFilterProps } from '../types';

const { Option } = Select;

const SearchAndFilter: React.FC<SearchAndFilterProps> = ({
  onSearch,
  currentFilters
}) => {
  const handleSearchChange = (value: string) => {
    onSearch({
      ...currentFilters,
      searchTerm: value
    });
  };

  const handleFilterChange = (field: string, value: string) => {
    onSearch({
      ...currentFilters,
      [field]: value
    });
  };

  return (
    <div className="search-filter-bar">
      <Space size="middle">
        <Input
          placeholder="Tìm kiếm công việc..."
          prefix={<SearchOutlined />}
          value={currentFilters.searchTerm}
          onChange={(e) => handleSearchChange(e.target.value)}
          style={{ width: 250 }}
        />
        
        <Select
          placeholder="Độ ưu tiên"
          value={currentFilters.priority}
          onChange={(value) => handleFilterChange('priority', value)}
          style={{ width: 150 }}
          allowClear
        >
          <Option value="urgent">Khẩn cấp</Option>
          <Option value="high">Cao</Option>
          <Option value="medium">Trung bình</Option>
          <Option value="low">Thấp</Option>
        </Select>
        
        <Select
          placeholder="Trạng thái"
          value={currentFilters.status}
          onChange={(value) => handleFilterChange('status', value)}
          style={{ width: 150 }}
          allowClear
        >
          <Option value="pending">Chưa làm</Option>
          <Option value="completed">Đã xong</Option>
          <Option value="in-progress">Đang làm</Option>
          <Option value="cancelled">Đã hủy</Option>
        </Select>
      </Space>
    </div>
  );
};

export default SearchAndFilter;
