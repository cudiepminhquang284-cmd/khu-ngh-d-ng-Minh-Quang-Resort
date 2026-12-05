# Release Notes — Minh Quang Resort

## v1.0.0 (2026-12-01)

### Tính năng chính
- **Trang chủ (`index.html`):** Hero giới thiệu khu nghỉ dưỡng **Minh Quang Resort** bên biển An Bàng (Hội An), 3 chỉ số nổi bật (`42 Phòng`, `50 m`, `4.9 / 5`), 3 hạng phòng tiêu biểu, tóm tắt tiện ích và khối kêu gọi đặt phòng.
- **Trang Hạng phòng (`pages/rooms.html`):** Trưng bày 6 hạng phòng & Villa (`Deluxe Hướng Vườn`, `Premier Ban Công Biển`, `Villa Hồ Bơi Riêng`, `Family Suite 2 Phòng Ngủ`, `Executive Ocean Suite`, `Bungalow Gần Biển`) kèm bộ lọc tương tác (`Tất cả`, `Tiêu chuẩn`, `Hướng Biển`, `Villa & Bungalow`, `Gia Đình`).
- **Trang Tiện ích & Bảng giá (`pages/amenities.html`):** Hành trình trải nghiệm 5 bước, bảng giá phòng niêm yết responsive (dạng bảng có sticky header trên desktop và thẻ xếp chồng qua `@container (width < 600px)` trên màn hình nhỏ), danh sách tiện ích miễn phí và quy định nhận/trả phòng.
- **Trang Đặt phòng & Liên hệ (`pages/booking.html`):** Thông tin lễ tân 24/7, quyền lợi đặt trực tiếp và biểu mẫu đặt phòng có kiểm tra hợp lệ theo chuẩn `:user-invalid`, đồng bộ `aria-invalid` / `aria-describedby`, ràng buộc ngày trả phòng sau ngày nhận phòng và tự động điền hạng phòng từ tham số URL (`?room=...`).

### Tài nguyên & Chất lượng
- 7 hình ảnh JPG chụp kiến trúc và phòng nghỉ chân thực lưu cục bộ tại `assets/images/*.jpg`.
- Hệ thống CSS3 phân tầng 5 module (`tokens.css`, `base.css`, `layout.css`, `components.css`, `responsive.css`).
- Đạt chuẩn tương phản màu sắc, hỗ trợ bàn phím (`skip-link`, `:focus-visible`, `Escape` đóng menu mobile) và trình đọc màn hình (`aria-current="page"`, `aria-pressed`, `aria-live="polite"`).

### Giới hạn đã biết
- Website tĩnh chưa kết nối máy chủ backend hoặc cơ sở dữ liệu; việc gửi biểu mẫu chỉ xác thực và hiển thị thông báo phản hồi ở phía trình duyệt (client-side).
- Chưa triển khai lên GitHub Pages công khai; hiện đang chạy kiểm thử cục bộ tại `http://localhost:5500`.

