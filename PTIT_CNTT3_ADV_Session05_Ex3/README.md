# starter-booking-app — Màn "Lịch theo phòng" & Quy ước `AGENTS.md`

Ứng dụng đặt phòng họp gồm 4 màn hình: **Phòng họp**, **Đặt phòng**, **Lịch của tôi** và màn mới **Lịch theo phòng** (dành cho lễ tân tra cứu nhanh theo từng phòng, chỉ xem).

## Cách chạy dự án

```bash
npm ci
npm run server   # API tại http://localhost:5191
npm run dev      # Giao diện tại http://localhost:5190
npm run build    # Kiểm tra đóng gói sản phẩm
```

---

## Bảng đối chiếu từng dòng quy ước trong `AGENTS.md`

| STT | Quy ước trong `AGENTS.md` | Kết quả | Đã bấm / cách kiểm chứng | Minh chứng |
| --- | --- | --- | --- | --- |
| 1 | Không cài thêm thư viện ngoài vào `package.json`; chỉ dùng React, Vite và API sẵn có của Node. | Đạt | Kiểm tra `package.json`: chỉ giữ nguyên `react`, `react-dom`, `vite`, `@vitejs/plugin-react`; chạy `npm ci` không thêm gói mới. | `package.json` |
| 2 | Toàn bộ nhãn giao diện, trạng thái rỗng và thông báo lỗi phải dùng tiếng Việt có dấu. | Đạt | Mở màn **Lịch theo phòng** kiểm tra nhãn `"Chọn phòng"`, `"Người đặt:"`, `"Phòng này hiện chưa có lịch đặt nào."`; gọi `/api/bookings?roomId=abc` nhận `{"error":"Mã phòng không hợp lệ"}`. | `evidence/04-lich-theo-phong-sen.png`, `evidence/06-lich-theo-phong-rong.png` |
| 3 | Màn mới gắn vào điều hướng `.app-nav` bằng nút `.nav-btn` trong `src/main.jsx`, không làm thay đổi hành vi 3 màn cũ (Phòng họp, Đặt phòng, Lịch của tôi). | Đạt | Bấm lần lượt 4 nút trên thanh điều hướng: **Phòng họp**, **Đặt phòng**, **Lịch của tôi**, **Lịch theo phòng**; đặt thử lịch mới và hủy thử lịch ở các màn cũ đều hoạt động bình thường. | `evidence/01-phong-hop.png`, `evidence/02-dat-phong.png`, `evidence/03-lich-cua-toi.png` |
| 4 | Tái sử dụng hệ class và biến màu trong `src/styles.css` (`.booking-card`, `.empty-state`, `.status-text`, `.error-text`, `--primary`...), không thêm CSS framework. | Đạt | Quan sát thẻ lịch, khung rỗng và nút tab đỏ `--primary` trên màn **Lịch theo phòng** đồng bộ với màn **Lịch của tôi**; kiểm tra `src/RoomSchedule.jsx` và `src/styles.css`. | `evidence/04-lich-theo-phong-sen.png`, `evidence/06-lich-theo-phong-rong.png` |
| 5 | Định dạng ngày giờ đồng nhất theo mẫu `Thứ X, DD/MM · HH:MM–HH:MM` (24h, dùng `·` và `–`) giống `src/MyBookings.jsx`. | Đạt | Đối chiếu chuỗi giờ trên màn **Lịch theo phòng** (`Thứ Hai, 14/12 · 09:00–10:00`, `Thứ Hai, 14/12 · 13:30–14:30`) khớp hoàn toàn với màn **Lịch của tôi**. | `evidence/03-lich-cua-toi.png`, `evidence/04-lich-theo-phong-sen.png`, `evidence/05-lich-theo-phong-truc.png` |
| 6 | Mọi danh sách lịch chỉ hiện lịch chưa hủy (`cancelled_at IS NULL`) và xếp tăng dần theo ngày rồi giờ bắt đầu. | Đạt | Hủy lịch `"Demo cho khách"` (Phòng Mai) ở màn **Lịch của tôi**, chuyển sang **Lịch theo phòng** chọn Phòng Mai -> lịch đã hủy không xuất hiện. Truy vấn SQL trong `server/index.js` luôn lọc `b.cancelled_at IS NULL` và `ORDER BY b.date ASC, b.start_time ASC`. | `evidence/06-lich-theo-phong-rong.png`, `server/index.js` |
| 7 | Mọi màn tải dữ liệu phải hiển thị lời nhắn rõ ràng cho 3 trạng thái: đang tải, lỗi và danh sách rỗng. | Đạt | Kiểm tra trạng thái rỗng khi chọn Phòng Mai lúc chưa có lịch (`.empty-state`: `"Phòng này hiện chưa có lịch đặt nào."`); kiểm tra code `src/RoomSchedule.jsx` có đủ `.status-text` khi tải phòng/lịch và `.error-text` khi API lỗi. | `evidence/06-lich-theo-phong-rong.png`, `src/RoomSchedule.jsx` |
| 8 | Giữ nguyên định dạng JSON trả về của `/api/rooms` và `/api/bookings` (camelCase); nếu cần lọc thêm thì mở rộng bằng query param. | Đạt | Gọi `GET /api/bookings?owner=Nam` trả nguyên cấu trúc cũ (`id`, `roomId`, `roomName`, `owner`, `title`, `date`, `startTime`, `endTime`); gọi `GET /api/bookings?roomId=1` lọc đúng theo phòng với cùng định dạng. | `server/index.js`, `ai-log.md` |
| 9 | Màn chỉ xem (như tra cứu lịch cho lễ tân) không được có nút tạo, sửa, đổi giờ hay hủy lịch. | Đạt | Kiểm tra trực quan và đếm DOM trên màn **Lịch theo phòng** (cả lúc có lịch lẫn lúc rỗng): `document.querySelectorAll('.room-schedule button').length === 0`. | `evidence/04-lich-theo-phong-sen.png`, `evidence/06-lich-theo-phong-rong.png` |
| 10 | Chạy `npm run build` không lỗi sau khi hoàn tất thay đổi. | Đạt | Chạy `npm run build` tại thư mục gốc -> thoát mã `0`, tạo `dist/` thành công không cảnh báo lỗi. | `ai-log.md` |

---

## Kiểm tra lại 3 màn cũ

- **Phòng họp (`evidence/01-phong-hop.png`):** Tải đúng 3 phòng (`Phòng Sen`, `Phòng Trúc`, `Phòng Mai`) cùng sức chứa và nút `"Đặt phòng này"`.
- **Đặt phòng (`evidence/02-dat-phong.png`):** Hiển thị đầy đủ trường chọn phòng, nội dung, ngày, giờ bắt đầu/kết thúc; thử đặt lại lịch `"Demo cho khách"` cho Phòng Mai trả về `"Đã đặt phòng"`.
- **Lịch của tôi (`evidence/03-lich-cua-toi.png`):** Hiển thị đúng lịch của Nam kèm định dạng ngày giờ thống nhất và đủ hai nút `"Đổi giờ"`, `"Hủy lịch"`; thử hủy lịch và xác nhận `"Chắc chắn hủy"` hoạt động đúng.

---

## Giải thích cá nhân

1. **Cách rút gọn `AGENTS.md` (tối đa 15 dòng, mỗi dòng kiểm được):**
   - Khi đọc mã nguồn gốc, nhiều chi tiết kỹ thuật (React 19, Vite 7, cổng 5190/5191, bảng SQLite, mã màu CSS) đã thể hiện sẵn trong code nên không đưa vào `AGENTS.md` để tránh lặp lại và gây loãng.
   - 10 quy ước được giữ lại đều là những ràng buộc mà nếu không ghi rõ, AI rất dễ làm lệch: tự cài thư viện ngoài, dùng nhãn tiếng Anh, định dạng ngày giờ khác với `MyBookings.jsx`, quên xử lý trạng thái rỗng/lỗi, phá vỡ contract API cũ, hoặc gắn nhầm nút sửa/hủy lên màn chỉ xem của lễ tân. Mỗi quy ước đều có thể kiểm chứng trực tiếp bằng thao tác bấm trên trình duyệt hoặc chạy lệnh.
2. **Thiết kế màn "Lịch theo phòng" cho lễ tân:**
   - Lễ tân cần trả lời điện thoại nhanh nên thao tác chọn phòng đặt ngay trên đầu màn hình bằng thẻ `<select>` (mặc định chọn phòng đầu tiên để xem được ngay mà không cần thêm bước bấm).
   - Mỗi thẻ lịch tái sử dụng `.booking-card` của `MyBookings.jsx`, làm nổi bật tiêu đề cuộc họp, người đặt (`Người đặt: ...`) và khung giờ theo đúng mẫu `Thứ X, DD/MM · HH:MM–HH:MM`, đồng thời loại bỏ hoàn toàn các nút thao tác để tránh bấm nhầm khi đang tra cứu.
3. **Bài học rút ra:**
   - Một file `AGENTS.md` ngắn, cụ thể và kiểm chứng được giúp định hướng AI bám sát phong cách dự án cũ, đồng thời trở thành chính bảng nghiệm thu (checklist) để rà soát lỗi trước khi hoàn thiện sản phẩm.
