# BÁO CÁO KIỂM THỬ CẬP NHẬT — V2 (`TEST-REPORT.md`)

- **Ngày kiểm thử V2:** `29/12/2026`
- **Nhánh:** `redesign/v2-creative-ai`
- **Môi trường:** Linux · Firefox `162.0` headless (Marionette WebDriver) · Python `http.server` · `pdfinfo` / `pdftotext` / Pillow
- **Giới hạn công cụ (trung thực):** Không có `chromium`, `google-chrome`, `playwright` hoặc `lighthouse` trong môi trường → **không chạy được Lighthouse chính thức** (không tự tạo điểm số).

## 1. Kết quả kiểm thử V2

| Hạng mục | Kết quả thực tế V2 | Trạng thái |
|---|---|---|
| **Mật độ văn bản mặc định** | `16.367` từ (V1) → **`3.699` từ (V2) = `-77.4%`**; giữ nguyên học thuật trong `<details>` & PDF | ✅ PASS |
| **Liên kết nội bộ** | `24/24` đường dẫn duy nhất hợp lệ, **`0` lỗi 404** | ✅ PASS |
| **Trùng ID / Nhãn input / `rel`** | `0` duplicate ID (kể cả sau zoom modal Poster Bài 5), `0` input thiếu nhãn | ✅ PASS |
| **Tương phản WCAG AA (Dark)** | **`9/9` trang `lowD = []`** (tất cả phần tử kiểm tra `>= 4.5:1`) | ✅ PASS |
| **Tương phản WCAG AA (Light)** | **`9/9` trang `lowL = []`** (đã xác minh riêng `bai-4.html` sau khi chuyển theme ổn định: `6.17–13.41:1`) | ✅ PASS |
| **Responsive Desktop/Tablet** | `1920×1200`, `1920×1080`, `1440×900`, `1366×768`, `768×1024`: **`0 px` tràn ngang**, `navWrap: []` | ✅ PASS |
| **Responsive Mobile chính xác** | `390×844` (`sw=390`), `360×800` (`sw=360`): **`0 px` tràn ngang**, menu mobile mở gọn | ✅ PASS |
| **Command Palette (`⌘K`)** | Mở modal, gõ `"prompt"` lọc chính xác còn `1` mục, đóng bằng `Escape` | ✅ PASS |
| **Bài 1 — File Explorer** | Tua sang Bước `07` cập nhật đúng breadcrumb `TaiLieu`, caption `.txt..rar`, đồng bộ highlight cây trái; builder lọc ký tự cấm & dấu chấm thừa | ✅ PASS |
| **Bài 2 — Research Lab** | Chip `filetype:pdf` ghép đúng vào truy vấn; bộ lọc `issue=6`, `verified=2` chính xác | ✅ PASS |
| **Bài 3 — AI Prompt Playground** | Chuyển tác vụ `t2`, chế độ `So sánh 3 cột` (`3` cột), replay mô phỏng & giải mã `S-C-A-L-E` OK | ✅ PASS |
| **Bài 4 — Workspace** | Mở/đóng modal Kanban `review` OK; tab `Timeline 7 ngày`, `Luồng 4 công cụ` (SVG động) & `Minh chứng Nhóm 19` OK | ✅ PASS |
| **Bài 5 — Creative Studio** | Zoom Poster `0` trùng ID; chuyển `3A/3B` & `V1/V2` OK | ✅ PASS |
| **Bài 6 — Wizard & Mini Quiz** | Chọn `exam` → trả `"KHÔNG ĐƯỢC PHÉP — GIAN LẬN HỌC THUẬT"`; chọn đáp án Q1 → `"Điểm: 1 / 5 (1/5 câu)"` | ✅ PASS |
| **Backup gốc, V1 & Rollback** | Cả 2 thư mục backup còn nguyên; tag `backup-pre-upgrade-20261229-225356` & `checkpoint-v1-20261229-232211` đúng; `rollback.sh --target original|v1` dry-run OK; **SHA-256 `2.docx`–`6.pdf` khớp 100%** | ✅ PASS |
| **PDF A4 độc lập** | `docs/Portfolio-NguyenDuyCuong-25063062-QHL4.pdf`: `9` trang A4 (`596×842 pts`), `3.509.430 bytes`, giữ nguyên vẹn từ V1 | ✅ PASS |
| **Lighthouse** | Thiếu Chromium/Chrome/Lighthouse trong môi trường | ⛔ UNAVAILABLE |

## 2. Ảnh đã kiểm tra trực tiếp bằng mắt

- **V2 Desktop/Mobile:** `v2_dark_index.png`, `v2_dark_index_bento.png`, `v2_light_index.png`, `v2_dark_projects_bai-2.png`, `v2_app_bai1_explorer.png`, `v2_app_bai3_playground.png`, `v2_app_bai3_compare.png`, `v2_light_projects_bai-3.png`, `v2_app_bai4_flow.png`, `v2_app_bai4_evidence.png`, `v2_app_bai5_infographic.png`, `v2_app_bai6_wizard.png`, `v2_app_bai6_quiz.png`, `v2_dark_tong-ket.png`, `v2_mobile_360x800.png`.
- **Đối chiếu V1 vs V2:** [v1-vs-v2-home.jpg](file:///home/hai/portfolio-nguyen-duy-cuong/docs/comparisons/v1-vs-v2-home.jpg), [v1-vs-v2-bai3.jpg](file:///home/hai/portfolio-nguyen-duy-cuong/docs/comparisons/v1-vs-v2-bai3.jpg), [v1-vs-v2-bai1.jpg](file:///home/hai/portfolio-nguyen-duy-cuong/docs/comparisons/v1-vs-v2-bai1.jpg).

## 3. Hạn chế còn tồn tại

- Chưa chạy Lighthouse chính thức và chưa kiểm trên Safari/iOS hoặc điện thoại thật của giảng viên.
- Trong bài kiểm thử tự động, ảnh chụp lúc mới bấm chuyển tab `So sánh 3 cột` (`bai-3`) hoặc `Luồng 4 công cụ` (`bai-4`) do độ trễ `transition: 0.18s` nên khung hình chụp hơi sớm giữa hiệu ứng mờ (trạng thái thực tế sau `0.25s` hoạt động bình thường).
- Các báo cáo gốc có khoảng trống minh chứng (xem [MISSING-EVIDENCE.md](file:///home/hai/portfolio-nguyen-duy-cuong/MISSING-EVIDENCE.md)).
