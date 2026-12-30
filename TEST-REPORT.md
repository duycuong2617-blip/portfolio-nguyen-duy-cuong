# BÁO CÁO KIỂM THỬ V6 (`TEST-REPORT.md`)

- **Ngày kiểm thử:** `30/12/2026`
- **Môi trường:** Firefox headless `162.0` + Marionette (không có Chromium/Playwright/Lighthouse trong môi trường hiện tại — **không bịa điểm Lighthouse hoặc FPS phần cứng**).
- **Script kiểm thử:** `verify_v6.py` (chạy trên máy chủ HTTP cục bộ `127.0.0.1`).

## 1. Kiểm thử độ phân giải Desktop & Laptop (0px horizontal overflow)

| Độ phân giải | Kích thước thực đo | Overflow ngang | Ghi chú |
|---|---|---:|---|
| `1366 × 768` | `1366 × 768` | `0 px` | Hero + marquee vừa khung laptop |
| `1440 × 900` | `1440 × 900` | `0 px` | Đã kiểm toàn bộ 9 trang |
| `1536 × 864` | `1536 × 864` | `0 px` | Đạt |
| `1920 × 1080` | `1920 × 1080` | `0 px` | Đạt |
| `1920 × 1200` | `1920 × 1200` | `0 px` | Dark + Light Hero/Gallery/Index/Journey |
| `2560 × 1600` | `2560 × 1600` | `0 px` | Khung `max-width: 1480px` không kéo giãn |

## 2. Kết quả kỹ thuật & chức năng

| Hạng mục | Kết quả | Chi tiết thực tế |
|---|---|---|
| Thư viện motion cục bộ (`vendor/`) | **PASS** | `gsap: object`, `ScrollTrigger: function`, `Lenis: function`, `navPillW: 92.5px` |
| Trạng thái curtain khi rảnh | **PASS** | `curtainVisibility: "hidden"` |
| Chuyển trang bằng curtain thật | **PASS** | Click từ Home → `/projects/bai-3.html` thành công |
| Canvas generative (`#ambientCanvas`) | **PASS** | `1920×1200`, `1097` pixel alpha > 0 được lấy mẫu |
| Tương phản WCAG AA (Dark & Light, 9 trang) | **PASS** | `0` lỗi dưới ngưỡng `4.5:1` (hoặc `3.0:1` chữ lớn) |
| Ảnh hỏng / đường dẫn nội bộ / Duplicate ID | **PASS** | `0` ảnh lỗi, `0` liên kết gãy, `0` ID trùng (kể cả khi mở zoom Poster Bài 5) |
| Rò rỉ markdown / token cũ (quiz/wizard...) | **PASS** | `0` dấu `**` / backtick, `0` token V3 thừa |
| Cú pháp JavaScript (`node --check app.js`) | **PASS** | Exit code `0` |
| Gallery `Grid` ↔ `Index` + Floating Preview | **PASS** | `6` hàng Index, hover hiển thị `preview-bai3-report.webp` |
| Bài 1 Filmstrip 10 ảnh | **PASS** | Chọn `07` → `step-07-menu-xoa-tep.webp`, Next → `step-08-xoa-vinh-vien.webp` |
| Bài 2 Bộ lọc 12 nguồn | **PASS** | `ok=2`, `err=6`, `unv=4`, `all=12` |
| Bài 3 Prompt Comparison Viewer | **PASS** | Mặc định `3` cột, chuyển `t2/v3` → `"2.3 · Nâng cao"`, `ext/compare` → `3` cột |
| PDF Viewer Modal + `Escape` | **PASS** | Mở `Portfolio-NguyenDuyCuong-25063062-QHL4.pdf`, `Escape` đóng và dọn iframe |
| Backup & Checksum 5 tài liệu gốc + `1/` | **PASS** | `cmp -s` & `diff -rq` sạch; `rollback.sh --target v5` dry-run sạch |

## 3. Hạn chế chưa thể đo trong môi trường hiện tại
- Không có Chromium/Lighthouse nên chưa có số điểm Lighthouse hoặc đo FPS thực tế trên GPU tích hợp laptop của người dùng.
- `3/4` liên kết Google Drive/Docs của Nhóm 19 (`4.docx`) vẫn trả `HTTP 404 Not Found` (chi tiết tại [LINK-AUDIT.md](LINK-AUDIT.md) và [MISSING-EVIDENCE.md](MISSING-EVIDENCE.md)).
- Chưa xác minh được FPS phần cứng / Lighthouse; riêng bản sửa 1 dòng `.q-item > code` trên `projects/bai-2.html` đã được chụp và kiểm tra trực quan lại (**PASS**).
