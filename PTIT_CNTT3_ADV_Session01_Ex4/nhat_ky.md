# Nhật ký rà soát báo cáo tuần — todo-app

Ngày rà soát: 2026-12-07. Bản gốc của agent được commit trước khi sửa: `93065b8`.
Bản đã sửa: `56863b5`. Tệp test không bị sửa (`git diff 3c8e3e9 --stat -- test` không in gì).

| Đoạn mã (tệp, dòng) | Quyết định | Lý do | Bằng chứng |
|---|---|---|---|
| `src/report.js` dòng 3 | Giữ | `total` đếm đúng độ dài mảng; test "báo cáo đếm tổng và số đã xong" xanh ngay ở bản agent. | `npm test` bản agent: `✔ báo cáo đếm tổng và số đã xong (10.1694ms)` |
| `src/report.js` dòng 4 | Giữ | `done` đếm đúng số việc đã xong. | Cùng test trên: `pass 2`, dòng `✔ báo cáo đếm tổng và số đã xong` |
| `src/report.js` dòng 5 | Sửa | Đếm cả việc đã xong vào quá hạn. Quá hạn chỉ tính việc **chưa xong**; fixture có 7 việc, 1 việc quá hạn chưa xong nhưng agent trả 3. | `npm test` bản agent: `✖ báo cáo đếm quá hạn chỉ ở việc chưa xong` → `actual: 3`, `expected: 1` |
| `src/report.js` dòng 6 | Sửa | Đếm cả việc đã xong vào "chưa có hạn". Fixture có 1 việc xong không hạn, agent trả 2. | `npm test` bản agent: `✖ báo cáo đếm chưa có hạn chỉ ở việc chưa xong` → `actual: 2`, `expected: 1` |
| `src/report.js` dòng 10-12 | Sửa | `nextTask` sắp xếp **tại chỗ** mảng đầu vào (`tasks.sort`) làm đổi thứ tự danh sách gốc — màn hình lịch sử đọc cùng mảng này nên cũng bị đảo. Ngoài ra `.pop()` lấy hạn **xa nhất** và gồm cả việc đã xong/quá hạn. | `node thu_bao_cao.js`: `sau : 3,1,2,4,10,5,9,7,6,8` so với `trước: 1,2,3,4,5,6,7,8,9,10` → `HỎNG: báo cáo làm đổi thứ tự danh sách gốc`; test `✖ ...báo cáo không làm đổi thứ tự` và `actual: 6` thay vì `expected: 4` |
| `src/report.js` dòng 19 | Sửa | Dòng báo cáo thiếu số "Chưa hạn" dù đề yêu cầu đủ 5 chỉ số. | `npm test` bản agent: `✖ dòng báo cáo có đủ bốn số` → `actual: 'Tổng: 7 \| Xong: 3 \| Quá hạn: 3 \| Gần nhất: F'` |
| `src/report.js` dòng 18 | Loại bỏ | `console.log('debug: report', counts)` là rác gỡ lỗi, làm bẩn đầu ra lệnh báo cáo. | `node thu_bao_cao.js` in dòng `debug: report { total: 10, done: 4, overdue: 4, noDue: 2 }` trước dòng báo cáo |
| `src/report.js` dòng 1 | Loại bỏ | `// TODO: xem lai cach tinh qua han` là ghi chú của agent, không phải mã; giữ lại chỉ gây nhiễu. | `git show 93065b8:src/report.js` dòng 1 |
| `src/render.js` dòng 5-10 | Loại bỏ | Thêm người phụ trách và đổi tiêu đề màn hình là **ngoài phạm vi** đề (chỉ cần báo cáo tuần), đồng thời làm hỏng 2 test render. | `npm test` bản agent: `✖ renderList hiển thị tiêu đề` → `actual: '== DANH SÁCH VIỆC (theo người phụ trách) =='`; `git diff HEAD~1 --stat` cho thấy `src/render.js \| 5 +++--` |
| `src/tasks.js` dòng 7-12 | Loại bỏ | Chỉ đổi thụt lề 4 dấu cách và tách `module.exports`, không thay đổi hành vi — nhiễu diff ngoài phạm vi. | `git diff HEAD~1 -- src/tasks.js`: `-  return JSON.parse(...)` / `+    return JSON.parse(...)`, `npm test` không có test nào phụ thuộc thay đổi này |
| `package.json` dòng 3-9 và `src/index.js` dòng 3-11 | Loại bỏ | Tăng phiên bản 1.1.0, thêm script `report`, thêm nhánh `--report` — tiện ích nhưng không nằm trong yêu cầu báo cáo tuần. | `git diff HEAD~1 -- package.json src/index.js`; sau khi hoàn nguyên, `npm test` vẫn `pass 9` và `node thu_bao_cao.js` vẫn in đúng báo cáo |

## Kết quả sau khi sửa

- `npm test`: `tests 9`, `pass 9`, `fail 0`.
- `node thu_bao_cao.js`: `Tổng: 10 | Xong: 4 | Quá hạn: 2 | Chưa hạn: 1 | Gần nhất: Chốt số liệu tuần`, thứ tự gốc `1,2,3,4,5,6,7,8,9,10` không đổi.
- `git status --short`: trống.
- Lịch sử: `3c8e3e9` khung → `93065b8` bản agent → `56863b5` bản đã sửa.

## Đề xuất của agent không nhận

1. **Gắn người phụ trách vào màn hình danh sách** (`src/render.js`): không có trong yêu cầu, làm đỏ test render.
2. **Đổi tiêu đề màn hình thành "(theo người phụ trách)"**: sai mô tả — danh sách không hề được nhóm theo người.
3. **Tăng version 1.1.0 + thêm script `report`**: thay đổi đóng gói, không cần cho báo cáo tuần.
4. **Sắp xếp mảng đầu vào trong `nextTask`**: phá danh sách gốc mà màn hình lịch sử đang dùng.
