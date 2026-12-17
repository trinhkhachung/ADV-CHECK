# Session 05 – Ex02: Meeting Room Booking (Xóa mềm lịch đặt phòng)

## 1. Cấu trúc bài nộp

```text
.
├── app/                      # Mã nguồn ứng dụng và quy ước dự án
│   ├── AGENTS.md             # Quy ước nghiệp vụ & tiêu chí kiểm chứng cho AI/dev
│   ├── server/
│   │   ├── db.js             # Schema SQLite + auto-migration cột cancelled_at
│   │   ├── index.js          # HTTP API server (PATCH /cancel, lọc lịch đã hủy)
│   │   └── show-bookings.js  # Script đối chiếu bảng bookings cho kế toán
│   └── src/
│       └── MyBookings.jsx    # Giao diện "Lịch của tôi" gọi PATCH /api/bookings/:id/cancel
├── evidence/                 # Bằng chứng kiểm chứng thực tế
│   ├── api-verification.txt  # Kết quả gọi các endpoint API (200/201/404/409)
│   ├── show-bookings-output.txt # Kết quả npm run show:bookings trước & sau khi hủy
│   └── build-output.txt      # Kết quả npm run build (Vite)
├── ai-log.md                 # Nhật ký tương tác và quá trình làm việc với AI
└── README.md                 # Giải thích bằng lời và hướng dẫn kiểm chứng
```

## 2. Giải thích bằng lời

### Bối cảnh & vấn đề ban đầu
Ứng dụng đặt phòng họp ban đầu thực hiện hủy lịch bằng cách **xóa cứng** (`DELETE FROM bookings WHERE id = ?`) thông qua endpoint `DELETE /api/bookings/:id`. Cách làm này vi phạm yêu cầu nghiệp vụ vì:
- Bộ phận kế toán cần đối chiếu lại toàn bộ lịch sử đặt và hủy phòng trong bảng `bookings` (qua `npm run show:bookings`), nên bản ghi lịch đã hủy không được phép bị xóa khỏi cơ sở dữ liệu.
- Hệ thống cần tách biệt rõ lịch còn hiệu lực với lịch đã hủy để không hiển thị lịch đã hủy trên giao diện nhưng vẫn giải phóng khung giờ cho người khác đặt lại.

### Cách giải quyết theo `app/AGENTS.md`
Dựa trên các quy ước cụ thể và kiểm chứng được trong `app/AGENTS.md`, mã nguồn đã được cập nhật theo đúng 3 quy tắc nghiệp vụ:

1. **Dữ liệu & Xóa mềm (Soft Delete) trong `app/server/db.js`**:
   - Bổ sung cột `cancelled_at TEXT` (mặc định `NULL`) vào bảng `bookings`.
   - Khi khởi tạo kết nối SQLite, kiểm tra danh sách cột hiện có bằng `PRAGMA table_info(bookings)`; nếu file `server/data.db` cũ chưa có cột `cancelled_at` thì tự động chạy `ALTER TABLE bookings ADD COLUMN cancelled_at TEXT`. Nhờ đó dữ liệu cũ được giữ nguyên và không gây lỗi khi nâng cấp.
   - Không còn sử dụng `DELETE FROM bookings` ở bất kỳ đâu trong hệ thống.

2. **Hợp đồng API `PATCH /api/bookings/:id/cancel` ở `app/server/index.js` và `app/src/MyBookings.jsx`**:
   - Thay thế hoàn toàn endpoint `DELETE /api/bookings/:id` bằng `PATCH /api/bookings/:id/cancel`.
   - Khi nhận yêu cầu hủy, server thực hiện:
     ```sql
     UPDATE bookings SET cancelled_at = ? WHERE id = ? AND cancelled_at IS NULL
     ```
     với dấu thời gian chuẩn ISO-8601 (`new Date().toISOString()`).
   - Nếu `result.changes > 0` (lịch tồn tại và chưa bị hủy), trả về HTTP `200` kèm `{"ok": true}`.
   - Nếu `result.changes === 0` (không tồn tại `id` hoặc lịch đã được hủy trước đó), trả về HTTP `404` kèm `{"error": "Không tìm thấy"}`. Điều này ngăn việc ghi đè thời điểm hủy cũ nếu API bị gọi lặp lại.
   - Trên frontend (`app/src/MyBookings.jsx`), hàm `cancelBooking` đã được đổi sang gọi `PATCH /api/bookings/${id}/cancel`.

3. **Lọc lịch đã hủy & Cho phép đặt lại khung giờ trong `app/server/index.js`**:
   - `GET /api/bookings` (cả khi có query `?owner=...` lẫn khi lấy toàn bộ) đều bổ sung điều kiện `WHERE b.cancelled_at IS NULL`, đảm bảo lịch đã hủy không còn xuất hiện trên giao diện người dùng.
   - `POST /api/bookings` khi kiểm tra trùng giờ phòng họp bổ sung `AND cancelled_at IS NULL`, nhờ đó khung giờ của một lịch đã hủy có thể được đặt lại thành công (`201`), trong khi vẫn chặn trùng giờ với các lịch đang hoạt động (`409`).

## 3. Kết quả kiểm chứng

Tất cả 5 tiêu chí trong mục 4 của `app/AGENTS.md` đều đã được chạy kiểm tra thực tế và lưu bằng chứng trong thư mục `evidence/`:

| # | Tiêu chí kiểm chứng | Kết quả thực tế | Bằng chứng |
|---|---|---|---|
| 1 | `PATCH /api/bookings/1/cancel` lần 1 trả `200`; lần 2 trả `404` (và `DELETE /api/bookings/1` trả `404`) | Đạt | [evidence/api-verification.txt](evidence/api-verification.txt) |
| 2 | `npm run show:bookings` vẫn còn dòng `id = 1` và `cancelled_at` có giá trị ISO-8601 (`2026-12-13T19:36:23.389Z`) | Đạt | [evidence/show-bookings-output.txt](evidence/show-bookings-output.txt) |
| 3 | `GET /api/bookings` và `GET /api/bookings?owner=Nam` không còn lịch `id = 1` | Đạt | [evidence/api-verification.txt](evidence/api-verification.txt) |
| 4 | `POST /api/bookings` đặt lại đúng khung giờ `roomId=1, 2026-12-14, 09:00–10:00` trả `201` (và đặt trùng lại trả `409`) | Đạt | [evidence/api-verification.txt](evidence/api-verification.txt) |
| 5 | `npm run build` hoàn tất không lỗi | Đạt | [evidence/build-output.txt](evidence/build-output.txt) |

## 4. Hướng dẫn chạy và kiểm tra nhanh

```bash
cd app
npm install
npm run server          # Chạy API tại http://localhost:5191
npm run dev             # Chạy frontend tại http://localhost:5190 (terminal khác)
npm run show:bookings   # Xem toàn bộ bảng bookings (bao gồm lịch đã hủy)
npm run build           # Kiểm tra build production
```
