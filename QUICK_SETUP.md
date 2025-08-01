# 🚀 Hướng dẫn nhanh lấy Public Key và Template ID

## Bước 1: Lấy Public Key (QUAN TRỌNG)
1. Đăng nhập vào: https://dashboard.emailjs.com/
2. Vào **Account** > **General** 
3. Tìm mục **Public Key** và copy (ví dụ: `user_ABC123XYZ`)

## Bước 2: Tạo Template đơn giản
1. Vào **Email Templates** > **Create New Template**
2. Đặt Template ID: `template_daily_report`
3. Copy nội dung này vào template:

```html
<h2>📋 Báo Cáo Task Hàng Ngày</h2>
<p><strong>Ngày:</strong> {{date}}</p>

<h3>📊 Thống kê:</h3>
<ul>
  <li>Tổng task: {{total_tasks}}</li>
  <li>Hoàn thành: {{completed_tasks}}</li>
  <li>Chưa làm: {{pending_tasks}}</li>
  <li>Tỷ lệ: {{completion_rate}}</li>
</ul>

<h3>📝 Danh sách task:</h3>
<pre>{{task_list}}</pre>

<h3>🔥 Task ưu tiên cao:</h3>
<pre>{{high_priority_tasks}}</pre>

<p>Email: {{to_email}}</p>
```

4. Save template

## Bước 3: Cập nhật code
Gửi cho tôi **Public Key** và tôi sẽ cập nhật ngay!

## Test nhanh:
1. Lấy Public Key từ dashboard
2. Cập nhật vào emailService.ts  
3. Test ngay bằng nút "Gửi báo cáo"

**Lưu ý:** Service ID đã có, chỉ cần Public Key là có thể test được rồi!
