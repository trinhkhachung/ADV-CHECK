# Quy ước dự án (Meeting Room Booking)

## 1. Dữ liệu & Xóa mềm (Soft Delete)
- Bảng `bookings` trong `server/db.js` bắt buộc có cột `cancelled_at TEXT` (mặc định `NULL`).
- Khi khởi tạo `server/db.js`, phải tương thích với file `server/data.db` đã tồn tại: kiểm tra `PRAGMA table_info(bookings)` và chạy `ALTER TABLE bookings ADD COLUMN cancelled_at TEXT` nếu chưa có cột `cancelled_at`.
- **Cấm dùng `DELETE FROM bookings`** cho chức năng hủy lịch. Hủy lịch chỉ được cập nhật thời điểm hủy theo chuẩn ISO-8601 (ví dụ `new Date().toISOString()`) vào cột `cancelled_at`:
  `UPDATE bookings SET cancelled_at = ? WHERE id = ? AND cancelled_at IS NULL`.
- Dòng lịch đã hủy phải còn nguyên trong bảng `bookings` để bộ phận kế toán đối chiếu qua `npm run show:bookings`.

## 2. Hợp đồng API (Backend & Frontend)
- API hủy lịch bắt buộc là **`PATCH /api/bookings/:id/cancel`** (không dùng `DELETE /api/bookings/:id`).
  - Thành công (lịch tồn tại và `cancelled_at IS NULL`): trả HTTP `200` kèm JSON (ví dụ `{ok: true}`).
  - Không tìm thấy hoặc lịch đã hủy trước đó (`changes === 0`): trả HTTP `404` kèm `{error: 'Không tìm thấy'}`.
- Frontend (`src/MyBookings.jsx`) phải gọi đúng `PATCH /api/bookings/${id}/cancel` khi người dùng xác nhận hủy lịch.

## 3. Lọc lịch đã hủy & Đặt lại khung giờ
- `GET /api/bookings` (cả khi có và không có query `owner`) chỉ trả về lịch chưa hủy (`WHERE b.cancelled_at IS NULL`). Lịch đã hủy không được xuất hiện trong danh sách.
- `POST /api/bookings` khi kiểm tra trùng giờ chỉ xét các lịch chưa hủy (`AND cancelled_at IS NULL`), đảm bảo khung giờ của lịch đã hủy có thể đặt lại được.

## 4. Tiêu chí kiểm chứng trước khi hoàn thành
Sau khi sửa code, bắt buộc tự kiểm tra đủ các mục sau và đối chiếu bằng dữ liệu thực tế:
1. Gọi `PATCH /api/bookings/:id/cancel` trả `200`; gọi lại lần 2 cho cùng `id` trả `404`.
2. Chạy `npm run show:bookings`: dòng lịch vừa hủy vẫn còn trong bảng `bookings` và cột `cancelled_at` có giá trị thời gian (không phải `null`).
3. Gọi `GET /api/bookings` (và `GET /api/bookings?owner=...`): lịch vừa hủy không còn trong kết quả trả về.
4. Gọi `POST /api/bookings` với đúng `roomId`, `date`, `startTime`, `endTime` của lịch vừa hủy: trả `201` (đặt lại thành công).
5. Chạy `npm run build` thành công không lỗi.
