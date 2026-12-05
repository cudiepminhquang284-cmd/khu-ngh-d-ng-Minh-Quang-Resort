# Minh Quang Resort — Boutique Hotel & Resort

Website tĩnh HTML5 / CSS3 / Vanilla JS giới thiệu khách sạn & khu nghỉ dưỡng **Minh Quang Resort** (xây dựng dựa trên kiến trúc 4 trang của dự án gốc).

## Cấu trúc thư mục

```text
hotel-resort/
├── index.html                  ← Trang chủ (Hero, hạng phòng nổi bật, tiện ích, CTA)
├── README.md                   ← Hướng dẫn sử dụng
├── pages/
│   ├── rooms.html              ← Danh sách 6 hạng phòng & bộ lọc theo phân loại
│   ├── amenities.html          ← Trải nghiệm 5 bước, bảng giá responsive & quy định
│   └── booking.html            ← Thông tin lễ tân & form đặt phòng có kiểm tra hợp lệ
└── assets/
    ├── css/
    │   ├── tokens.css          ← Bảng màu (Warm Sand & Coastal Emerald), typography, spacing
    │   ├── base.css            ← Reset, skip-link, focus-visible, visually-hidden
    │   ├── layout.css          ← Container, header/nav, footer, grid
    │   ├── components.css      ← Hero, card, filter, bảng giá @container, form :user-invalid
    │   └── responsive.css      ← Media queries (<= 768px, >= 1200px, reduced motion)
    ├── images/                 ← 7 minh họa SVG vector tự tạo (chạy hoàn toàn offline)
    └── js/
        └── main.js             ← Menu mobile, lọc phòng, tự động chọn phòng từ URL & validate form
```

## Cách mở và chạy

1. Mở trực tiếp `hotel-resort/index.html` bằng trình duyệt (Chrome, Edge, Firefox...), hoặc
2. Nhấp chuột phải vào `hotel-resort/index.html` trong VS Code → chọn **Open with Live Server**.
