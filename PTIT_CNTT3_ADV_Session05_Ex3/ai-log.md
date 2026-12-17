# Nhật ký làm việc với AI (`ai-log.md`)

## Chặng 1: Phân tích codebase và soạn `AGENTS.md`
- **Mục tiêu:** Đọc dự án `starter-booking-app` (3 màn sẵn có: Phòng họp, Đặt phòng, Lịch của tôi) và soạn `AGENTS.md` tối đa 15 dòng, mỗi dòng đều kiểm được, loại bỏ những chi tiết code đã thể hiện rõ.
- **Thao tác với AI:**
  1. Đưa đề bài và yêu cầu nghiệp vụ màn "Lịch theo phòng" cho lễ tân.
  2. AI đọc toàn bộ file trong `src/`, `server/`, `package.json`, `vite.config.js`.
  3. Lược bỏ thông tin hiển nhiên trong code (phiên bản React/Vite, cổng 5190/5191, tên bảng SQLite, mã màu cụ thể `#b3121b`...).
  4. Chốt 11 dòng (1 tiêu đề + 10 quy ước kiểm được) và lưu vào `AGENTS.md`.

## Chặng 2: Dựng màn "Lịch theo phòng" theo `AGENTS.md`
- **Các thay đổi thực hiện:**
  - `server/index.js`: Mở rộng `GET /api/bookings` hỗ trợ query param `roomId` (kiểm tra `roomId` hợp lệ, trả lỗi 400 tiếng Việt nếu không hợp lệ), giữ nguyên điều kiện `b.cancelled_at IS NULL`, sắp xếp `ORDER BY b.date ASC, b.start_time ASC` và giữ nguyên cấu trúc JSON camelCase cũ.
  - `src/RoomSchedule.jsx`: Tạo màn chỉ xem cho lễ tân:
    - Tải danh sách phòng từ `/api/rooms`, mặc định chọn phòng đầu tiên, hiển thị tên phòng kèm sức chứa.
    - Khi đổi phòng, gọi `/api/bookings?roomId=...` để lấy lịch chưa hủy của phòng đó.
    - Hiển thị từng lịch bằng `.booking-card` gồm tiêu đề cuộc họp, `Người đặt: ...` và định dạng ngày giờ `Thứ X, DD/MM · HH:MM–HH:MM` giống `src/MyBookings.jsx`.
    - Có đủ 3 trạng thái: đang tải (`.status-text`), lỗi (`.error-text`) và phòng trống (`.empty-state` với lời nhắn `"Phòng này hiện chưa có lịch đặt nào."`).
    - Không có bất kỳ nút tạo, sửa, đổi giờ hay hủy lịch nào.
  - `src/main.jsx`: Thêm mục `'schedule': 'Lịch theo phòng'` vào `TITLES`, gắn nút `.nav-btn` trong `.app-nav` và render `<RoomSchedule />`, giữ nguyên hành vi 3 màn cũ.
  - `src/styles.css`: Thêm 3 rule gọn (`.room-schedule-filter`, `.room-schedule-filter label`, `.room-schedule .empty-state p`) tái sử dụng biến màu `--border` và bo góc `12px` có sẵn.

## Chặng 3: Kiểm thử, build và thu thập minh chứng (`evidence/`)
- **Build kiểm chứng:** Chạy `npm ci` (không đổi `package.json`) và `npm run build` -> thành công (`dist/` tạo ra sau 791ms, 0 lỗi).
- **Kiểm chứng API:**
  - `GET /api/rooms` -> `200`, trả đủ 3 phòng (`Phòng Sen`, `Phòng Trúc`, `Phòng Mai`).
  - `GET /api/bookings?roomId=1` -> `200`, trả đúng lịch của Phòng Sen dạng camelCase.
  - `GET /api/bookings?owner=Nam` -> `200`, giữ nguyên contract cũ cho màn "Lịch của tôi".
  - `GET /api/bookings?roomId=999` -> `200 []`.
  - `GET /api/bookings?roomId=abc` -> `400 {"error":"Mã phòng không hợp lệ"}`.
- **Kiểm chứng giao diện thực tế (lưu tại `evidence/`):**
  - `evidence/01-phong-hop.png`: Màn cũ **Phòng họp** hiển thị đủ 3 phòng và nút "Đặt phòng này".
  - `evidence/02-dat-phong.png`: Màn cũ **Đặt phòng** hiển thị đầy đủ biểu mẫu và đặt lại được lịch mẫu thành công ("Đã đặt phòng").
  - `evidence/03-lich-cua-toi.png`: Màn cũ **Lịch của tôi** hiển thị lịch của Nam với nút "Đổi giờ" và "Hủy lịch".
  - `evidence/04-lich-theo-phong-sen.png`: Màn **Lịch theo phòng** chọn Phòng Sen -> hiện `"Họp nhóm tuần"`, `"Người đặt: Nam"`, `"Thứ Hai, 14/12 · 09:00–10:00"`, 0 nút thao tác.
  - `evidence/05-lich-theo-phong-truc.png`: Đổi sang Phòng Trúc -> hiện `"Phỏng vấn"`, `"Người đặt: Hà"`, `"Thứ Hai, 14/12 · 13:30–14:30"`.
  - `evidence/06-lich-theo-phong-rong.png`: Sau khi hủy lịch "Demo cho khách" của Phòng Mai ở màn "Lịch của tôi", quay lại "Lịch theo phòng" chọn Phòng Mai -> lịch đã hủy không hiện, hiển thị `"Phòng này hiện chưa có lịch đặt nào."`, 0 nút thao tác. Sau đó đặt lại lịch mẫu để giữ dữ liệu ban đầu sạch sẽ.
