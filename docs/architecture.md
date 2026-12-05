# Kiến trúc mã nguồn — Minh Quang Resort

## 1. Tổng quan tổ chức tệp
Website được xây dựng theo kiến trúc đa trang tĩnh (4 trang HTML5) không phụ thuộc framework bên thứ ba:
- `index.html`: Trang chủ giới thiệu thương hiệu và không gian nghỉ dưỡng.
- `pages/rooms.html`: Danh mục 6 hạng phòng và bộ lọc phân loại.
- `pages/amenities.html`: Quy trình 5 bước, bảng giá tham khảo và tiện ích đi kèm.
- `pages/booking.html`: Thông tin liên hệ lễ tân và biểu mẫu yêu cầu đặt phòng.

## 2. Kiến trúc CSS phân tầng (`assets/css/`)
1. `tokens.css`: Định nghĩa biến màu sắc (`--color-bg: #faf8f5`, `--color-ink-bg: #132422`, `--color-accent: #1d5c52`, `--color-gold-on-dark: #e6c27a`), typography (`system-ui` & `Noto Serif`), fluid text (`clamp()`), khoảng cách và bo góc.
2. `base.css`: Thiết lập `box-sizing: border-box`, `.skip-link`, `:focus-visible`, `.eyebrow` và `.visually-hidden`.
3. `layout.css`: `.container` (`min(100% - 2rem, 75rem)`), `.site-header` sticky, `.site-nav` có `[aria-current="page"]`, hệ thống lưới `.grid-cards`, `.grid-two`, `.grid-three` và `.site-footer`.
4. `components.css`: `.hero`, `.page-banner`, `.card`, `.filter-bar`, `.process-list`, `.table-wrapper` + `.pricing-table` (`@container (width < 600px)`), `.info-panel` và `.booking-form` (`:is(:user-invalid, .user-invalid-fallback)`).
5. `responsive.css`: Breakpoints `<= 768px`, `>= 1200px`, `@media (pointer: coarse)` và `@media (prefers-reduced-motion: reduce)`.

## 3. Tương tác JavaScript (`assets/js/main.js`)
- **Menu mobile:** Ẩn/hiện `#primary-nav` theo `matchMedia("(max-width: 768px)")`, cập nhật `aria-expanded` và hỗ trợ phím `Escape`.
- **Bộ lọc hạng phòng:** Lọc phần tử `[data-category]`, cập nhật `aria-pressed` và thông báo số phòng hiển thị qua `#filter-status` (`aria-live="polite"`).
- **Biểu mẫu đặt phòng:** Đọc tham số `?room=...` để chọn sẵn hạng phòng, kiểm tra `checkout-date > checkin-date`, đồng bộ `aria-invalid` + `aria-describedby` khi `:user-invalid` (có fallback `WeakMap` cho trình duyệt cũ) và hiển thị xác nhận đặt phòng ở `#form-status`.

