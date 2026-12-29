# BÁO CÁO KIỂM THỬ — V3 FINAL (`TEST-REPORT.md`)

- **Ngày kiểm thử:** `29/12/2026`
- **Nhánh:** `redesign/v3-final-portfolio`
- **Môi trường:** Linux · Firefox `162.0` headless (Marionette) · Python `http.server` · `pdfinfo` / `pdftotext` / Pillow
- **Giới hạn công cụ:** Không có Chromium/Chrome/Lighthouse trong môi trường → **chưa chạy Lighthouse chính thức** (không tự bịa điểm).

## 1. Kết quả kiểm thử V3

| Hạng mục | Kết quả thực tế | Trạng thái |
|---|---|---|
| **Tương phản WCAG AA (Dark — Midnight Aurora)** | **`9/9` trang `lowD = []`** (`>= 4.5:1`) | ✅ PASS |
| **Tương phản WCAG AA (Light — Digital Blue)** | **`9/9` trang `lowL = []`** (đã nâng active nav `index.html` từ `4.33` → **`5.61:1`**) | ✅ PASS |
| **Responsive 6 kích thước bắt buộc** | `1920×1080`, `1920×1200`, `1366×768`, `768×1024`, `390×844`, `360×800`: **`0 px` tràn ngang** | ✅ PASS |
| **Duplicate ID / Input nhãn** | `0` duplicate ID (kể cả sau zoom modal Poster Bài 5), `0` input thiếu nhãn | ✅ PASS |
| **Liên kết nội bộ & PDF** | `27/27` tệp cục bộ tồn tại & hợp lệ *(1 cảnh báo regex `Tự thuật 4.docx` chỉ là `data-src` chữ mô tả modal Kanban, không phải URL)* | ✅ PASS |
| **Liên kết bên ngoài** | Chi tiết tại [LINK-AUDIT.md](LINK-AUDIT.md): `5` hoạt động (`HTTP 200`), `3` Drive/Docs lỗi `HTTP 404`, `1` domain sai (`phuoc-partners.com`) đã đính chính | ✅ PASS |
| **PDF Viewer modal** | Mở tạo `iframe.pdf-frame` hợp lệ (`pdfModalOpen: true`), đóng `Escape` tự dọn sạch (`pdfModalCleared: true`) | ✅ PASS |
| **Bài 1 — File Explorer** | Tua bước `07` đồng bộ highlight cây trái (`07 · Menu Delete (.txt..rar)`), builder lọc ký tự cấm → `20261229_VNU1001_BT_HDTest_v1.0.pdf` | ✅ PASS |
| **Bài 2 — Research Lab** | Bộ lọc `issue=6` chính xác; chip ghép truy vấn hoạt động | ✅ PASS |
| **Bài 3 — AI Prompt Studio** | Chuyển tác vụ `t2` + `So sánh 3 cột` (`3` cột) + replay + giải mã `S-C-A-L-E` | ✅ PASS |
| **Bài 4 — Collaboration** | Mở modal Kanban (`bai4_modal: true`), chuyển tab `Timeline 7 ngày` OK | ✅ PASS |
| **Bài 5 — Creative Studio** | Zoom Poster `0` trùng ID, chuyển `3A/3B` OK | ✅ PASS |
| **Bài 6 — Responsible AI** | Wizard dữ liệu nhạy cảm → `"Dừng lại — rủi ro dữ liệu"`; Quiz câu 1 → `"1/5 đúng"` | ✅ PASS |
| **PDF Portfolio A4 (V3)** | `docs/Portfolio-NguyenDuyCuong-25063062-QHL4.pdf`: **`9` trang A4** (`596×842 pts`), `3.412.564 bytes`, đủ `Trang 2 / 9` → `Trang 9 / 9` | ✅ PASS |
| **3 Backup & SHA-256** | Original (`55` tệp), V1 (`153` tệp), V2 (`188` tệp) nguyên vẹn; dry-run cả 3 mốc OK; SHA-256 `2.docx`–`6.pdf` khớp 100% | ✅ PASS |
| **Lighthouse** | Thiếu Chromium/Chrome/Lighthouse trong môi trường | ⛔ UNAVAILABLE |

## 2. Ảnh đã kiểm tra trực tiếp bằng mắt

`v3_dark_index.png`, `v3_dark_index_projects.png`, `v3_light_index.png`, `v3_light_index_projects.png`, `v3_dark_projects_bai-1.png`, `v3_dark_projects_bai-3.png`, `v3_light_projects_bai-3.png`, `v3_dark_projects_bai-4.png`, `v3_dark_projects_bai-5.png`, `v3_dark_projects_bai-6.png`, `v3_dark_tong-ket.png`, `v3_dark_tai-lieu.png`, `v3_mobile_360x800.png`, PDF `page-1.png` & `page-2.png`, [v1-v2-v3-home.jpg](file:///home/hai/portfolio-nguyen-duy-cuong/docs/comparisons/v1-v2-v3-home.jpg).

## 3. Hạn chế còn tồn tại

- Chưa chạy Lighthouse chính thức và chưa kiểm thử trên Safari/iOS hoặc điện thoại thật của giảng viên.
- 3 liên kết Drive/Docs Bài 4 trả `HTTP 404` và một số thiếu sót minh chứng trong tài liệu gốc được liệt kê đầy đủ tại [MISSING-EVIDENCE.md](MISSING-EVIDENCE.md).
