# Hướng dẫn chạy website Minh Quang Resort

Tài liệu này hướng dẫn các cách mở, chạy thử và cập nhật website **Minh Quang Resort** (`e:\Thiet_Ke_Web\`).

---

## Cách 1: Xem trực tuyến trên GitHub Pages (Nhanh nhất)

Mở trình duyệt bất kỳ (Chrome, Edge, Safari, Firefox) và truy cập:

- **Trang chủ:** https://cudiepminhquang284-cmd.github.io/khu-ngh-d-ng-Minh-Quang-Resort/
- **Hạng phòng:** https://cudiepminhquang284-cmd.github.io/khu-ngh-d-ng-Minh-Quang-Resort/pages/rooms.html
- **Tiện ích & Bảng giá:** https://cudiepminhquang284-cmd.github.io/khu-ngh-d-ng-Minh-Quang-Resort/pages/amenities.html
- **Đặt phòng:** https://cudiepminhquang284-cmd.github.io/khu-ngh-d-ng-Minh-Quang-Resort/pages/booking.html

> Nếu vừa cập nhật code mà trang vẫn hiện bản cũ, nhấn **`Ctrl + Shift + R`** (hoặc mở tab Ẩn danh) để xóa cache trình duyệt.

---

## Cách 2: Mở trực tiếp từ máy tính (Không cần cài đặt)

1. Mở thư mục `e:\Thiet_Ke_Web\`.
2. Nhấp đúp chuột vào tệp `index.html` để mở bằng Chrome hoặc Edge.
3. Toàn bộ CSS, JavaScript và 7 ảnh JPG đều lưu cục bộ theo đường dẫn tương đối nên chạy được bình thường ngay cả khi mất mạng.

---

## Cách 3: Chạy bằng VS Code Live Server (Khuyên dùng khi chỉnh sửa code)

1. Mở thư mục `e:\Thiet_Ke_Web` trong **VS Code**.
2. Vào mục **Extensions** (`Ctrl + Shift + X`), tìm và cài **Live Server** (Ritwick Dey).
3. Nhấp chuột phải vào tệp `index.html` → chọn **Open with Live Server**.
4. Trình duyệt sẽ tự mở tại địa chỉ `http://127.0.0.1:5500/index.html` và tự tải lại mỗi khi bạn lưu file.

---

## Cách 4: Chạy máy chủ cục bộ bằng Node.js (PowerShell)

Mở Terminal trong VS Code (hoặc PowerShell), chạy lần lượt:

```powershell
cd e:\Thiet_Ke_Web
node -e "const http=require('http'),fs=require('fs'),path=require('path'),mime={'.html':'text/html;charset=utf-8','.css':'text/css;charset=utf-8','.js':'application/javascript;charset=utf-8','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml'};http.createServer((req,res)=>{let u=req.url.split('?')[0];if(u==='/')u='/index.html';let f=path.join('.',u);fs.readFile(f,(e,d)=>{if(e){res.writeHead(404);res.end('Not found');return;}res.writeHead(200,{'Content-Type':mime[path.extname(f).toLowerCase()]||'application/octet-stream'});res.end(d);});}).listen(5500,()=>console.log('Dang chay tai http://localhost:5500'));"
```

Sau đó mở trình duyệt vào: **http://localhost:5500** (muốn tắt server, nhấn `Ctrl + C` trong Terminal).

---

## Cách 5: Đẩy lại code lên GitHub khi bạn chỉnh sửa thêm

Nếu bạn sửa giao diện hoặc nội dung trong `e:\Thiet_Ke_Web\` và muốn cập nhật lên trang GitHub Pages:

```powershell
cd e:\Thiet_Ke_Web
git add -A
git commit -m "update: cap nhat noi dung website"
git push origin main
```

Đợi 1–2 phút để GitHub Actions build lại, sau đó nhấn `Ctrl + Shift + R` trên trang web để xem thay đổi.

---

## Lưu ý xử lý lỗi nhanh

- **Mất định dạng CSS hoặc không hiện ảnh:** Kiểm tra bạn đã mở đúng thư mục gốc `e:\Thiet_Ke_Web\` chưa (chứa `index.html`, `assets/`, `pages/`). Không di chuyển riêng lẻ `index.html` ra ngoài thư mục `assets/`.
- **Kiểm tra nhanh cú pháp JavaScript:** Chạy `node --check e:\Thiet_Ke_Web\assets\js\main.js` — không báo lỗi là hợp lệ.
