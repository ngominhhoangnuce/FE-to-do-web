import React, { useState } from 'react';
import { Button, Modal, Input, message, Space, Divider } from 'antd';
import { MailOutlined, SendOutlined } from '@ant-design/icons';
import EmailService from '../services/emailService';

const EmailTestModal: React.FC<{
  visible: boolean;
  onClose: () => void;
}> = ({ visible, onClose }) => {
  const [testEmail, setTestEmail] = useState('minhhoangnh6@gmail.com');
  const [isSending, setIsSending] = useState(false);

  const handleSendTest = async () => {
    setIsSending(true);
    try {
      const success = await EmailService.sendTestEmail();
      if (success) {
        message.success('✅ Email test đã được gửi thành công!');
        onClose();
      } else {
        message.error('❌ Có lỗi xảy ra. Vui lòng kiểm tra cấu hình EmailJS!');
      }
    } catch (error) {
      message.error('❌ Có lỗi xảy ra. Vui lòng kiểm tra cấu hình EmailJS!');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <Modal
      title="🧪 Test Gửi Email"
      open={visible}
      onCancel={onClose}
      footer={null}
      width={500}
    >
      <div style={{ padding: '20px 0' }}>
        <p>
          <strong>⚠️ Quan trọng:</strong> Trước khi sử dụng tính năng gửi email, 
          bạn cần cấu hình EmailJS. Xem file <code>EMAILJS_SETUP.md</code> để biết chi tiết.
        </p>
        
        <div style={{ background: '#fff2e8', padding: '15px', borderRadius: '6px', margin: '10px 0', border: '1px solid #ffd591' }}>
          <p style={{ margin: 0, fontSize: '13px' }}>
            <strong>🔧 Cách cấu hình nhanh:</strong><br/>
            1. Tạo tài khoản tại <a href="https://www.emailjs.com/" target="_blank" rel="noopener noreferrer">emailjs.com</a><br/>
            2. Tạo Service và Template<br/>
            3. Cập nhật file <code>src/services/emailService.ts</code><br/>
            4. Thay thế <code>YOUR_SERVICE_ID</code>, <code>YOUR_TEMPLATE_ID</code>, <code>YOUR_PUBLIC_KEY</code>
          </p>
        </div>
        
        <Divider />
        
        <Space direction="vertical" style={{ width: '100%' }}>
          <div>
            <label>Email nhận:</label>
            <Input
              value={testEmail}
              onChange={(e) => setTestEmail(e.target.value)}
              placeholder="Nhập email để test"
              prefix={<MailOutlined />}
            />
          </div>
          
          <Button
            type="primary"
            icon={<SendOutlined />}
            loading={isSending}
            onClick={handleSendTest}
            style={{ width: '100%' }}
            size="large"
          >
            {isSending ? 'Đang gửi email test...' : 'Gửi Email Test'}
          </Button>
          
          <div style={{ background: '#f6ffed', padding: '10px', borderRadius: '6px', fontSize: '12px' }}>
            <p><strong>💡 Lưu ý:</strong></p>
            <ul style={{ margin: 0, paddingLeft: '20px' }}>
              <li><strong>Phải cấu hình EmailJS trước</strong> - xem hướng dẫn ở trên</li>
              <li>Email test sẽ chứa dữ liệu mẫu đẹp</li>
              <li>Kiểm tra cả thư mục Spam/Junk Mail</li>
              <li>Miễn phí: 200 email/tháng</li>
              <li>Nếu lỗi "Invalid Public Key" = chưa cấu hình đúng</li>
            </ul>
          </div>
        </Space>
      </div>
    </Modal>
  );
};

export default EmailTestModal;
