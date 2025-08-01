# Hướng dẫn cấu hình EmailJS để gửi báo cáo task hàng ngày

## Bước 1: Tạo tài khoản EmailJS
1. Truy cập: https://www.emailjs.com/
2. Đăng ký tài khoản miễn phí
3. Xác nhận email

## Bước 2: Tạo Email Service
1. Đăng nhập vào EmailJS Dashboard
2. Vào "Email Services" > "Add New Service"
3. Chọn Gmail (hoặc provider email bạn muốn)
4. Kết nối với tài khoản Gmail: `minhhoangnh6@gmail.com`
5. Copy **Service ID** (ví dụ: `service_abc1234`)

## Bước 3: Tạo Email Template
1. Vào "Email Templates" > "Create New Template"
2. Đặt tên template: `Daily Task Report`
3. Copy nội dung template sau:

```html
<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #667eea, #764ba2); color: white; padding: 20px; border-radius: 10px 10px 0 0; }
        .content { background: #f9f9f9; padding: 20px; border-radius: 0 0 10px 10px; }
        .stats { display: flex; justify-content: space-around; margin: 20px 0; }
        .stat-box { background: white; padding: 15px; border-radius: 8px; text-align: center; box-shadow: 0 2px 5px rgba(0,0,0,0.1); }
        .task-list { background: white; padding: 15px; border-radius: 8px; margin: 10px 0; }
        .priority-section { background: #fff3cd; padding: 15px; border-radius: 8px; margin: 10px 0; border-left: 4px solid #ffc107; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>📋 Báo Cáo Công Việc Hàng Ngày</h1>
            <p>Ngày: {{date}}</p>
        </div>
        
        <div class="content">
            <div class="stats">
                <div class="stat-box">
                    <h3>{{total_tasks}}</h3>
                    <p>Tổng công việc</p>
                </div>
                <div class="stat-box">
                    <h3>{{completed_tasks}}</h3>
                    <p>Đã hoàn thành</p>
                </div>
                <div class="stat-box">
                    <h3>{{pending_tasks}}</h3>
                    <p>Chưa hoàn thành</p>
                </div>
                <div class="stat-box">
                    <h3>{{completion_rate}}</h3>
                    <p>Tỷ lệ hoàn thành</p>
                </div>
            </div>

            <div class="priority-section">
                <h3>🔥 Công Việc Ưu Tiên Cao</h3>
                <pre>{{high_priority_tasks}}</pre>
            </div>

            <div class="task-list">
                <h3>📝 Danh Sách Công Việc</h3>
                <pre>{{task_list}}</pre>
            </div>

            <div style="text-align: center; margin-top: 30px; color: #666;">
                <p>Báo cáo được tạo tự động từ Task Reminder App</p>
                <p>Email: {{to_email}}</p>
            </div>
        </div>
    </div>
</body>
</html>
```

4. Copy **Template ID** (ví dụ: `template_abc1234`)

## Bước 4: Lấy Public Key
1. Vào "Account" > "General"
2. Copy **Public Key** (ví dụ: `abc1234567890`)

## Bước 5: Cập nhật Config trong Code ⚠️ QUAN TRỌNG
Mở file `src/services/emailService.ts` và thay thế các giá trị:

```typescript
// THAY ĐỔI 3 DÒNG SAU:
const EMAILJS_SERVICE_ID = 'service_abc1234'; // ← Thay bằng Service ID của bạn
const EMAILJS_TEMPLATE_ID = 'template_abc1234'; // ← Thay bằng Template ID của bạn  
const EMAILJS_PUBLIC_KEY = 'abc1234567890'; // ← Thay bằng Public Key của bạn
```

**Ví dụ cụ thể:**
- Service ID: `service_9x7k2lm` 
- Template ID: `template_8h3n4qr`
- Public Key: `user_2K8vQ9B3mF5N1pL`

**⚠️ LƯU Ý:** Phải thay đổi chính xác 3 giá trị này, nếu không sẽ bị lỗi "Invalid Public Key"

## Bước 6: Test gửi email
1. Chạy ứng dụng: `npm start`
2. Bấm nút "Gửi báo cáo" trên header
3. Kiểm tra email: `minhhoangnh6@gmail.com`

## Lưu ý bảo mật
- Public Key có thể để trong code vì nó là public
- Service ID và Template ID cũng có thể public
- EmailJS có giới hạn 200 email/tháng cho tài khoản miễn phí
- Để bảo mật tốt hơn, có thể tạo file `.env` để lưu config

## Tính năng nâng cao có thể thêm:
1. Tự động gửi email hàng ngày vào giờ cố định
2. Gửi email nhắc nhở trước deadline
3. Báo cáo tuần/tháng
4. Gửi email cho nhiều người
5. Template email đẹp hơn với chart/graph
