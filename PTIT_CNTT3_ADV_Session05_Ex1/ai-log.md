# AI Log – Session 05 / Ex02 (Meeting Room Booking – Soft Delete)

## 1. Thông tin chung
- **Bài tập**: Session 05 – Ex02 (Viết `AGENTS.md` và triển khai quy tắc xóa mềm lịch đặt phòng họp)
- **Repository**: `CNTT3_AIDD_Session05_Ex02`
- **Mục tiêu phiên làm việc**: Hoàn thiện toàn bộ phần còn thiếu sau khi đã có `app/AGENTS.md`: sửa mã nguồn backend/frontend theo đúng 3 quy tắc nghiệp vụ, chạy kiểm chứng thực tế, lưu bằng chứng vào `evidence/`, viết `ai-log.md` và phần giải thích bằng lời (`README.md`), sau đó commit & push lên GitHub.

## 2. Nhật ký làm việc với AI

### Bước 1: Kiểm tra hiện trạng repo và đối chiếu `app/AGENTS.md`
- **Yêu cầu**: Rà soát cấu trúc thư mục và toàn bộ mã nguồn hiện có (`app/server/db.js`, `app/server/index.js`, `app/src/MyBookings.jsx`, `app/AGENTS.md`).
- **Phát hiện**:
  - `app/AGENTS.md` đã mô tả rõ 3 quy tắc nghiệp vụ (cột `cancelled_at`, API `PATCH /api/bookings/:id/cancel`, lọc `cancelled_at IS NULL` khi đọc & kiểm tra trùng lịch) cùng 5 tiêu chí kiểm chứng.
  - Tuy nhiên mã nguồn chưa được cập nhật:
    - `app/server/db.js` chưa có cột `cancelled_at` và chưa có migration cho `server/data.db` đã tồn tại.
    - `app/server/index.js` vẫn dùng `DELETE /api/bookings/:id` với `DELETE FROM bookings WHERE id = ?`, chưa lọc `cancelled_at IS NULL` ở `GET /api/bookings` và `POST /api/bookings`.
    - `app/src/MyBookings.jsx` vẫn gọi `DELETE /api/bookings/${id}`.
  - Chưa có `ai-log.md`, `evidence/` và `README.md` ở thư mục gốc của repo.

### Bước 2: Chỉnh sửa mã nguồn bám sát `app/AGENTS.md`
- **`app/server/db.js`**:
  - Thêm cột `cancelled_at TEXT` vào câu lệnh `CREATE TABLE IF NOT EXISTS bookings`.
  - Thêm đoạn kiểm tra `PRAGMA table_info(bookings)` và chạy `ALTER TABLE bookings ADD COLUMN cancelled_at TEXT` nếu cột chưa tồn tại để tương thích với `server/data.db` cũ.
- **`app/server/index.js`**:
  - Loại bỏ hoàn toàn `DELETE /api/bookings/:id` và `DELETE FROM bookings`.
  - Thêm `PATCH /api/bookings/:id/cancel` thực thi `UPDATE bookings SET cancelled_at = ? WHERE id = ? AND cancelled_at IS NULL` với thời gian chuẩn ISO-8601 (`new Date().toISOString()`). Trả `200` (`{ok: true}`) khi `changes > 0`, trả `404` (`{error: 'Không tìm thấy'}`) khi `changes === 0`.
  - Cập nhật `GET /api/bookings` (cả khi có và không có `owner`) chỉ lấy các bản ghi có `b.cancelled_at IS NULL`.
  - Cập nhật câu kiểm tra trùng giờ trong `POST /api/bookings` thêm điều kiện `AND cancelled_at IS NULL`.
- **`app/src/MyBookings.jsx`**:
  - Đổi lời gọi `fetch(\`/api/bookings/${id}\`, {method: 'DELETE'})` thành `fetch(\`/api/bookings/${id}/cancel\`, {method: 'PATCH'})`.

### Bước 3: Kiểm chứng thực tế theo 5 tiêu chí trong `app/AGENTS.md`
1. Chạy `npm run show:bookings` trên file `data.db` có sẵn: xác nhận cột `cancelled_at` được tự động thêm với giá trị `null` cho 3 dòng dữ liệu mẫu.
2. Khởi chạy API server (`node server/index.js`) và kiểm thử lần lượt:
   - `DELETE /api/bookings/1` → `404` (endpoint xóa cứng đã bị loại bỏ).
   - `PATCH /api/bookings/1/cancel` lần 1 → `200` (`{"ok": true}`).
   - `PATCH /api/bookings/1/cancel` lần 2 → `404` (`{"error": "Không tìm thấy"}`).
   - `GET /api/bookings` và `GET /api/bookings?owner=Nam` → không còn bản ghi `id = 1`.
   - `POST /api/bookings` với đúng khung giờ `roomId: 1, 2026-12-14, 09:00–10:00` → `201` (đặt lại thành công).
   - `POST /api/bookings` trùng lại khung giờ vừa đặt → `409` (chặn trùng lịch đang hoạt động).
3. Chạy lại `npm run show:bookings`: xác nhận dòng `id = 1` vẫn còn nguyên trong bảng `bookings` với `cancelled_at = '2026-12-13T19:36:23.389Z'`, đồng thời dòng mới `id = 4` có `cancelled_at = null`.
4. Cài dependencies (`npm ci`) và chạy `npm run build`: Vite build thành công không lỗi (`dist/` được tạo sạch).

### Bước 4: Đóng gói bằng chứng và tài liệu nộp bài
- Lưu kết quả kiểm chứng thực tế vào thư mục `evidence/`:
  - `evidence/api-verification.txt`
  - `evidence/show-bookings-output.txt`
  - `evidence/build-output.txt`
- Viết phần giải thích bằng lời trong `README.md` và hoàn thiện `ai-log.md`.
- Commit và push đầy đủ lên nhánh `main` của repository `https://github.com/Longle183/CNTT3_AIDD_Session05_Ex02`.
