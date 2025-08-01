# 🔧 Hướng dẫn cấu hình Template EmailJS

## Vấn đề gặp phải
```
EmailJSResponseStatus {status: 422, text: 'The recipients address is empty'}
```

## Nguyên nhân
Template trên EmailJS chưa có trường "To" được cấu hình đúng.

## Giải pháp

### Bước 1: Vào EmailJS Dashboard
1. Truy cập: https://dashboard.emailjs.com/admin/templates
2. Chọn template `template_blcfbq8`

### Bước 2: Cấu hình Settings
```
To: {{to_email}}
Subject: 📋 Báo cáo công việc ngày {{date}}
```

### Bước 3: Content Template
Đảm bảo template content có các biến sau:
- `{{to_email}}` - Email người nhận
- `{{to_name}}` - Tên người nhận  
- `{{date}}` - Ngày báo cáo
- `{{total_tasks}}` - Tổng số task
- `{{completed_tasks}}` - Task hoàn thành
- `{{pending_tasks}}` - Task chưa hoàn thành
- `{{completion_rate}}` - Tỷ lệ hoàn thành
- `{{task_list}}` - Danh sách task
- `{{high_priority_tasks}}` - Task ưu tiên cao

### Bước 4: Save và Test
1. Save template
2. Quay lại app và thử gửi email
3. Kiểm tra inbox: minhhoangnh6@gmail.com

## Template Settings chính xác:
```
Service: service_lsu6bpz
Template: template_blcfbq8
To: {{to_email}}
Subject: 📋 Báo cáo công việc ngày {{date}}
```

## Nếu vẫn lỗi:
1. Kiểm tra Gmail Settings có cho phép EmailJS gửi email không
2. Thử test với email khác
3. Kiểm tra Service ID có đúng không
