# Minh Quang Resort — Website Giới Thiệu Khách Sạn & Khu Nghỉ Dưỡng

> **Học phần:** FIT4014 – Thiết kế web và triển khai hệ thống phần mềm  
> **Trường:** Đại học Đại Nam | **Giảng viên:** ThS. Lê Thái Bảo  
> **Sinh viên:** Cù Diệp Minh Quang (MSV: `2071020159` — Lớp `CNTT 20-02`)  
> **Bài tập lớn:** A3 — Xây dựng & triển khai website tĩnh HTML5/CSS3  
> **Phiên bản:** `v1.0.0`

---

## 1. Mục tiêu dự án

Website tĩnh giới thiệu Khách sạn & Khu nghỉ dưỡng **Minh Quang Resort** (tọa lạc tại Bãi biển An Bàng, TP. Hội An), hướng tới du khách tìm hiểu các hạng phòng & villa, hành trình đón tiếp 5 bước, bảng giá tham khảo, tiện ích đi kèm và gửi yêu cầu đặt phòng trực tuyến trên cả điện thoại lẫn máy tính.

- **R1:** Xem tổng quan khu nghỉ dưỡng (Hero toàn khung & 4 hạng phòng nổi bật trên Trang chủ), duyệt đầy đủ 6 hạng phòng thuộc 4 phân loại (`Tiêu chuẩn`, `Hướng Biển`, `Villa & Bungalow`, `Gia Đình`) kèm diện tích, sức chứa và mức giá tham khảo trên `pages/rooms.html`.
- **R2:** Nắm rõ hành trình lưu trú 5 bước, bảng giá 6 hạng phòng, các tiện ích miễn phí, quy định nhận/trả phòng và điều hướng mượt giữa 4 trang với chỉ báo `aria-current="page"`.
- **R3:** Gửi yêu cầu đặt phòng qua biểu mẫu có kiểm tra hợp lệ (`:user-invalid`, đồng bộ `aria-invalid`, ràng buộc ngày trả phòng sau ngày nhận phòng và tự động chọn phòng từ tham số `?room=...`), truy cập thuận tiện trên màn hình hẹp (`<= 768px`) lẫn màn hình rộng (`>= 1200px`).

---

## 2. Cấu trúc thư mục

```text
/
├── index.html                  ← Trang chủ (Hero toàn khung, 4 hạng phòng nổi bật, tiện ích, CTA đặt phòng)
├── README.md                   ← Tài liệu tổng quan & hướng dẫn chạy/deploy
├── .gitignore                  ← Loại trừ tệp tạm hệ điều hành, trình soạn thảo & log
├── .nojekyll                   ← Tắt xử lý Jekyll mặc định khi deploy GitHub Pages
├── pages/
│   ├── rooms.html              ← Danh mục 6 hạng phòng & bộ lọc tương tác theo phân loại
│   ├── amenities.html          ← Hành trình 5 bước, bảng giá responsive (@container) & quy định
│   └── booking.html            ← Thông tin lễ tân & form đặt phòng có kiểm tra hợp lệ
├── assets/
│   ├── css/
│   │   ├── tokens.css          ← Design tokens (màu sắc Warm Sand & Emerald, typography, spacing, shadow)
│   │   ├── base.css            ← Reset, skip-link, :focus-visible, kiểu chữ cơ bản
│   │   ├── layout.css          ← Container, header/nav, footer, hệ thống lưới 3 & 4 cột
│   │   ├── components.css      ← Hero, card, filter pills, bảng giá @container, quy trình, form
│   │   └── responsive.css      ← Media queries (<= 768px, >= 1200px, coarse pointer, reduced motion)
│   ├── images/                 ← 7 ảnh JPG kiến trúc & phòng nghỉ lưu nội bộ (không phụ thuộc link ngoài)
│   │   ├── hero-resort.jpg
│   │   ├── room-deluxe.jpg
│   │   ├── room-ocean.jpg
│   │   ├── room-villa.jpg
│   │   ├── room-family.jpg
│   │   ├── room-suite.jpg
│   │   └── room-bungalow.jpg
│   └── js/
│       └── main.js             ← Menu mobile toggle, lọc hạng phòng, ?room=..., kiểm tra form đặt phòng
└── docs/
    ├── architecture.md         ← Tài liệu kiến trúc mã nguồn & quyết định kỹ thuật
    ├── RELEASE_NOTES.md        ← Ghi chú phát hành phiên bản v1.0.0
    ├── AI_LOG.md               ← Nhật ký khai báo các hạng mục có AI hỗ trợ
    ├── Bao_cao_A3_Minh_Quang_Resort.docx ← Báo cáo bài tập lớn A3 hoàn chỉnh
    ├── wireframe-desktop.png   ← Wireframe màn hình rộng (>= 1200px)
    ├── wireframe-mobile.png    ← Wireframe màn hình hẹp (<= 768px)
    ├── design-system-spec.png  ← Bảng quy chuẩn màu sắc, kiểu chữ & khoảng cách
    └── responsive-comparison.png ← Đối chiếu giao diện Desktop & Mobile
```

---

## 3. Hướng dẫn mở & chạy local

### Cách 1: Mở trực tiếp từ hệ thống tệp
1. Tải hoặc giải nén thư mục dự án về máy (`git clone https://github.com/cudiepminhquang284-cmd/khu-ngh-d-ng-Minh-Quang-Resort.git`).
2. Nhấp đúp vào `index.html` để mở bằng trình duyệt (Chrome, Edge, Firefox...).
3. Toàn bộ liên kết và tài nguyên sử dụng đường dẫn tương đối (`assets/...`, `pages/...`, `../assets/...`), hoạt động độc lập không cần máy chủ.

### Cách 2: Chạy qua Live Server (khuyến nghị khi kiểm thử)
1. Mở thư mục dự án trong **VS Code**.
2. Cài đặt extension **Live Server** (Ritwick Dey).
3. Nhấp chuột phải vào `index.html` → chọn **Open with Live Server**.

---

## 4. Hướng dẫn đẩy lên GitHub & bật GitHub Pages

```bash
# 1. Kiểm tra trạng thái và tạo commit cho bản v1.0.0
git add -A
git commit -m "feat: complete Minh Quang Resort website & documentation v1.0.0"

# 2. Gắn remote GitHub và đẩy nhánh main
git remote add origin https://github.com/cudiepminhquang284-cmd/khu-ngh-d-ng-Minh-Quang-Resort.git
git branch -M main
git push -u origin main

# 3. Gắn tag phát hành v1.0.0
git tag -a v1.0.0 -m "Release v1.0.0 - Bai tap lon A3 FIT4014"
git push origin v1.0.0
```

Sau khi push thành công:
1. Vào repository trên GitHub → chọn **Settings** → **Pages**.
2. Tại mục **Build and deployment**, chọn **Source: Deploy from a branch**.
3. Chọn nhánh `main`, thư mục `/ (root)` → nhấn **Save**.
4. Đợi 1–3 phút để GitHub Actions hoàn tất build; URL công khai: https://cudiepminhquang284-cmd.github.io/khu-ngh-d-ng-Minh-Quang-Resort/

- **Repository:** https://github.com/cudiepminhquang284-cmd/khu-ngh-d-ng-Minh-Quang-Resort
- **Website công khai:** https://cudiepminhquang284-cmd.github.io/khu-ngh-d-ng-Minh-Quang-Resort/

---

## 5. Cách kiểm tra URL khớp phiên bản / commit

1. Vào tab **Actions** trên GitHub → mở workflow **pages build and deployment** mới nhất và đối chiếu mã commit (SHA 7 ký tự đầu) với lệnh `git log -1 --oneline` trên máy.
2. Mở URL GitHub Pages trong tab ẩn danh (hoặc nhấn `Ctrl + Shift + R` để bỏ qua cache trình duyệt).
3. Kiểm tra cả 4 đường dẫn trên subpath:
   - https://cudiepminhquang284-cmd.github.io/khu-ngh-d-ng-Minh-Quang-Resort/index.html
   - https://cudiepminhquang284-cmd.github.io/khu-ngh-d-ng-Minh-Quang-Resort/pages/rooms.html
   - https://cudiepminhquang284-cmd.github.io/khu-ngh-d-ng-Minh-Quang-Resort/pages/amenities.html
   - https://cudiepminhquang284-cmd.github.io/khu-ngh-d-ng-Minh-Quang-Resort/pages/booking.html
4. Mở **DevTools → Network** để chắc chắn không có tài nguyên nào trả về mã lỗi `404`.

---

## 6. Giới hạn đã biết

- Website là ứng dụng tĩnh thuần HTML5/CSS3/JS: form đặt phòng chỉ kiểm tra hợp lệ phía trình duyệt và hiển thị thông báo xác nhận mẫu, chưa lưu vào cơ sở dữ liệu hay gửi email thật.
- Địa chỉ khu nghỉ dưỡng (`Lô 12, Đường Lạc Long Quân, Bãi biển An Bàng, TP. Hội An`), số điện thoại (`0905.123.456`) và email (`booking@minhquangresort.vn`) là dữ liệu minh họa cho bài tập lớn.
- Hình ảnh phòng nghỉ sử dụng 7 tệp JPG lưu nội bộ trong `assets/images/` để đảm bảo tải ổn định và không phụ thuộc liên kết ảnh bên ngoài.
