import emailjs from '@emailjs/browser';
import { Task } from '../types';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';

// EmailJS Configuration - ĐÃ CẤU HÌNH HOÀN TẤT ✅
// Service ID: service_lsu6bpz | Template ID: template_blcfbq8 | Public Key: RjC6KYBNos6rBku3S
const EMAILJS_SERVICE_ID = 'service_lsu6bpz'; // ✅ Service ID của bạn
const EMAILJS_TEMPLATE_ID = 'template_blcfbq8'; // ✅ Template ID của bạn
const EMAILJS_PUBLIC_KEY = 'RjC6KYBNos6rBku3S'; // ✅ Public Key của bạn

// Kiểm tra xem đã cấu hình EmailJS chưa
const isEmailJSConfigured = () => {
  return EMAILJS_SERVICE_ID && EMAILJS_PUBLIC_KEY && 
         EMAILJS_SERVICE_ID.length > 0 && EMAILJS_PUBLIC_KEY.length > 0;
};

// Initialize EmailJS
if (isEmailJSConfigured()) {
  emailjs.init(EMAILJS_PUBLIC_KEY);
}

interface EmailParams {
  date: string;
  email: string;
  [key: string]: unknown; // Add index signature for EmailJS compatibility
}

export class EmailService {
  static async sendDailyTaskReport(
    tasks: Task[], 
    selectedDate: string, 
    userEmail: string = 'minhhoangnh6@gmail.com'
  ): Promise<boolean> {
    try {
      // Kiểm tra cấu hình EmailJS
      if (!isEmailJSConfigured()) {
        console.error('❌ EmailJS chưa được cấu hình đầy đủ.');
        console.log('🔧 CẦN THÊM: Public Key từ https://dashboard.emailjs.com/admin/account');
        throw new Error('Cần cập nhật Public Key trong emailService.ts. Xem file QUICK_SETUP.md');
      }
      
      // Chỉ format ngày, không cần xử lý tasks phức tạp
      const dateObj = new Date(selectedDate);
      const formatDate = `${dateObj.getDate().toString().padStart(2, '0')}/${(dateObj.getMonth() + 1).toString().padStart(2, '0')}/${dateObj.getFullYear()}`;

      console.log('📅 Formatted date:', formatDate); // Debug log

      const emailParams: EmailParams = {
        date: formatDate,
        email: userEmail
      };

      console.log('📧 Email params being sent:', emailParams); // Debug log

      const response = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        emailParams,
        EMAILJS_PUBLIC_KEY
      );

      console.log('Email sent successfully:', response);
      return true;
    } catch (error) {
      console.error('❌ Failed to send email:', error);
      
      // Hiển thị hướng dẫn cấu hình nếu lỗi liên quan đến cấu hình
      if (error instanceof Error && error.message.includes('Public Key')) {
        console.log(`
🔧 HƯỚNG DẪN CẤU HÌNH EMAILJS:

1. Truy cập: https://www.emailjs.com/
2. Tạo tài khoản và đăng nhập
3. Tạo Email Service (chọn Gmail)
4. Tạo Email Template 
5. Vào Account > General để lấy Public Key
6. Cập nhật file src/services/emailService.ts:

   const EMAILJS_SERVICE_ID = 'your_service_id_here';
   const EMAILJS_TEMPLATE_ID = 'your_template_id_here'; 
   const EMAILJS_PUBLIC_KEY = 'your_public_key_here';

📖 Xem chi tiết trong file EMAILJS_SETUP.md
        `);
      }
      
      return false;
    }
  }

  static getPriorityIcon(priority: string): string {
    switch (priority) {
      case 'urgent':
        return '🔴';
      case 'high':
        return '🟠';
      case 'medium':
        return '🟡';
      case 'low':
        return '🟢';
      default:
        return '⚪';
    }
  }

  static async sendTestEmail(): Promise<boolean> {
    try {
      // Kiểm tra cấu hình EmailJS
      if (!isEmailJSConfigured()) {
        console.error('EmailJS chưa được cấu hình. Xem file EMAILJS_SETUP.md để biết cách cấu hình.');
        throw new Error('EmailJS chưa được cấu hình. Vui lòng cấu hình trong file emailService.ts');
      }
      const testParams = {
        to_email: 'minhhoangnh6@gmail.com',
        to_name: 'Admin',
        date: format(new Date(), 'dd/MM/yyyy - EEEE', { locale: vi }),
        total_tasks: 5,
        completed_tasks: 3,
        pending_tasks: 2,
        completion_rate: '60%',
        task_list: `1. ✅ 🟠 Hoàn thành báo cáo tháng (09:00 - 11:00)
2. ⏳ 🔴 Họp với team marketing (14:00 - 15:30)
3. ✅ 🟡 Review code của developer
4. ⏳ 🟢 Cập nhật tài liệu dự án
5. ✅ 🟠 Gửi email cho khách hàng`,
        high_priority_tasks: `1. ⏳ 🔴 Họp với team marketing (14:00 - 15:30)
2. ✅ 🟠 Hoàn thành báo cáo tháng (09:00 - 11:00)
3. ✅ 🟠 Gửi email cho khách hàng`
      };

      const response = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        testParams
      );

      console.log('Test email sent successfully:', response);
      return true;
    } catch (error) {
      console.error('❌ Failed to send test email:', error);
      
      // Hiển thị hướng dẫn cấu hình nếu lỗi liên quan đến cấu hình
      if (error instanceof Error && error.message.includes('Public Key')) {
        console.log(`
🔧 HƯỚNG DẪN CẤU HÌNH EMAILJS:

1. Truy cập: https://www.emailjs.com/
2. Tạo tài khoản và đăng nhập  
3. Tạo Email Service (chọn Gmail)
4. Tạo Email Template
5. Vào Account > General để lấy Public Key
6. Cập nhật file src/services/emailService.ts:

   const EMAILJS_SERVICE_ID = 'your_service_id_here';
   const EMAILJS_TEMPLATE_ID = 'your_template_id_here';
   const EMAILJS_PUBLIC_KEY = 'your_public_key_here';

📖 Xem chi tiết trong file EMAILJS_SETUP.md
        `);
      }
      
      return false;
    }
  }
}

export default EmailService;
