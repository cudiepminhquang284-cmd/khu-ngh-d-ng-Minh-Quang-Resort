# Nhật ký sử dụng AI (AI_LOG) — Bài tập lớn A3 (FIT4014)

> **Dự án:** Website tĩnh giới thiệu Khách sạn & Khu nghỉ dưỡng **Minh Quang Resort**  
> **Sinh viên:** Cù Diệp Minh Quang (MSV: 2071020159 — Lớp CNTT 20-02)  
> **Ngày ghi nhận:** 2026-12-01  
> **Mục đích:** Khai báo minh bạch các hạng mục có sự hỗ trợ của công cụ AI, phần sinh viên tự kiểm tra/chỉnh sửa và trách nhiệm đối với sản phẩm cuối cùng.

---

| STT | Hạng mục | Vai trò của AI | Phần sinh viên tự kiểm tra & chịu trách nhiệm |
|---|---|---|---|
| 1 | Kiến trúc đa trang & nội dung chủ đề | Chuyển đổi kiến trúc 4 trang từ dự án mẫu sang chủ đề khách sạn nghỉ dưỡng **Minh Quang Resort** | Rà soát toàn bộ nội dung tiếng Việt, thông số phòng, giá tham khảo và chính sách đặt phòng |
| 2 | Hệ thống CSS phân tầng (`tokens.css`, `base.css`, `layout.css`, `components.css`, `responsive.css`) | Đề xuất bảng màu Warm Sand & Coastal Emerald, bảng giá `@container` và style `:user-invalid` | Kiểm tra trực quan trên trình duyệt tại `http://localhost:5500` ở các kích thước màn hình |
| 3 | Hình ảnh minh họa chân thực (`assets/images/*.jpg`) | Tạo 7 hình ảnh JPG kiến trúc & phòng nghỉ khách sạn chân thực thay thế hình minh họa vector ban đầu | Kiểm tra hiển thị thực tế từng ảnh trên Trang chủ và trang Hạng phòng, kiểm tra HTTP 200 |
| 4 | Mã JavaScript (`assets/js/main.js`) | Viết script điều khiển menu mobile, bộ lọc hạng phòng, tự chọn phòng qua `?room=...`, ràng buộc ngày và đồng bộ `aria-invalid` | Chạy `node --check`, thử nghiệm các thao tác lọc phòng, nhập sai/đúng trên form đặt phòng |
| 5 | Tài liệu & Báo cáo Word A3 | Soạn khung báo cáo theo mẫu A3 FIT4014 và kết xuất tệp `Bao_cao_A3_Minh_Quang_Resort.docx` | Đối chiếu từng số liệu trong báo cáo với mã nguồn thực tế, tự thực hiện kiểm thử trình duyệt & bổ sung ảnh chụp màn hình trước khi nộp |

