# BÁO CÁO KIỂM THỬ (`TEST-REPORT.md`)

- **Ngày kiểm thử:** `29/12/2026`
- **Môi trường:** Linux · Firefox `162.0` (headless qua Marionette WebDriver) · Python `http.server` cục bộ · `pdfinfo` / `pdftotext` / `pdftoppm` / `pypdf` / Pillow (`PIL`)
- **Giới hạn công cụ (khai báo trung thực):** Môi trường **không có** `chromium`, `google-chrome`, `chromium-browser`, `playwright`, `lighthouse` → **không thể chạy Lighthouse chính thức** và **chưa có số điểm Lighthouse** (tuyệt đối không bịa điểm).

## 1. Kết quả kiểm thử chức năng & kỹ thuật

| Nhóm kiểm thử | Hạng mục cụ thể | Kết quả thực tế | Trạng thái |
|---|---|---|---|
| **Liên kết nội bộ** | Quét toàn bộ `href`/`src` trên 9 trang HTML | `32/32` đường dẫn hợp lệ, **`0` lỗi 404** | ✅ PASS |
| **Liên kết ngoài** | Video `Nhóm 19`, GitHub Pages, GitHub repo, `phuoc-partner.com` | **4/4 trả `HTTP 200 OK`** *(3 link Drive/Docs cũ của Bài 4 đã ghi nhận `404` trung thực trong nội dung)* | ✅ PASS |
| **Tài nguyên ảnh** | Kiểm tra decode toàn bộ ảnh `<img>` trên cả 10 tệp HTML | **14/14 tệp WebP hợp lệ** (tổng **`339.7 KB`**) | ✅ PASS |
| **Lỗi Console / JS** | Thu thập lỗi runtime trên cả 9 trang | **`0` console errors** | ✅ PASS |
| **HTML & A11y cơ bản** | `lang="vi"`, skip link, `<nav aria-label>`, `<main id="main">`, nhãn input/select, `rel="noopener"` | **9/9 trang đạt đầy đủ**, `0` duplicate ID, `0` input thiếu nhãn | ✅ PASS |
| **Tương phản WCAG AA (Light)** | Kiểm tra tự động các nhóm màu chữ/nền chính trên cả 9 trang | **0 phần tử `< 4.5:1`** (`5.32:1` → `12.01:1`) | ✅ PASS |
| **Tương phản WCAG AA (Dark)** | Kiểm tra tự động trên cả 9 trang (gồm `.poster-foot .badge-brass` & `.toc-actions a.btn-primary`) | **0 phần tử `< 4.5:1`** (`5.32:1` → `12.32:1`) | ✅ PASS |
| **Responsive (Desktop/Tablet)** | `1920×1200`, `1920×1080`, `1440×900`, `1366×768`, `768×1024` | `overflowX: false` trên cả 5 kích thước, `headerH: 68px`, `navWrap: []` | ✅ PASS |
| **Responsive (Mobile chính xác)** | `390×844` và `360×800` (qua iframe cùng nguồn để tránh giới hạn min-width 500px của Firefox desktop) | `390×844`: `sw=390` (`PASS`); `360×800`: `sw=360` sau sửa CSS (`PASS`), menu mobile hiển thị & mở được | ✅ PASS |
| **Bài 1 tương tác** | Công cụ tạo tên tệp (lọc ký tự cấm Windows + cảnh báo `.txt.`), đóng/mở cây, lightbox + Escape | `res: 20261229_VNU1001_BT_HopDongKiemTra_v1.0.pdf`, tree `7→0`, lightbox mở & đóng `Escape` OK | ✅ PASS |
| **Bài 2 bộ lọc** | Lọc theo trạng thái (`Phát hiện sai lệch` / `Đã xác minh` / `Tất cả`) | `6` / `2` / `12` nguồn khớp chính xác | ✅ PASS |
| **Bài 3 Prompt Lab** | Chuyển tab Tác vụ 2 & chế độ chỉ xem `v3` | `visibleTasks: ["task-2"]`, class `prompt-triple mode-v3` | ✅ PASS |
| **Bài 4 Kanban & Modal** | Lọc `review` + mở chi tiết tác vụ + đóng `Escape` | `dimmed: 4`, mở đúng modal *"4. Phản biện chéo và tiếp thu chỉnh sửa"* | ✅ PASS |
| **Bài 5 Poster Zoom** | Mở modal zoom Poster & kiểm tra trùng ID | `dupIdsInModal: []` (**0 duplicate ID** nhờ nhân bản sạch template) | ✅ PASS |
| **Bài 6 Accordion** | Mở thủ công tất cả + bấm nút đồng bộ thu gọn tất cả | Nhãn đổi thành `"Thu gọn tất cả"` → bấm đóng còn `0` mục mở | ✅ PASS |
| **Hoạt động khi tắt JS** | Profile Firefox riêng với `javascript.enabled = false` | Cả 5 trang chính trả đủ HTML (`20–31 KB`), có `<h1>` & `<main>`, **0 bẫy `opacity: 0`** | ⚠️ PASS có lưu ý* |
| **PDF Portfolio A4** | `docs/Portfolio-NguyenDuyCuong-25063062-QHL4.pdf` | **9 trang A4** (`596×842 pts`), `3.509.430 bytes`, font `Be Vietnam Pro`/`Lora`/`JetBrains Mono` đã tải đủ, `19.784+` ký tự tiếng Việt chọn/tìm được, **4 liên kết bấm được**, đủ **`Trang 2 / 9` → `Trang 9 / 9`**, `Tagged: yes` | ✅ PASS |
| **Bộ 5 PDF báo cáo gốc** | Kiểm tra `pdfinfo` từng tệp trong `docs/` | Bài 2 (`7` tr.), Bài 3 (`10` tr.), Bài 4 (`7` tr.), Bài 5 (`9` tr.), Bài 6 (`8` tr.) — tổng `41` trang hợp lệ | ✅ PASS |
| **Backup & Rollback** | Đối chiếu SHA-256 + `bash rollback.sh` dry-run | **23/23 checksum khớp 100%** với `BACKUP-REPORT.md`; `main` nguyên tại `c44a737`; dry-run an toàn | ✅ PASS |
| **Lighthouse** | Performance / Accessibility / Best Practices / SEO | Không có Chromium/Chrome/Lighthouse trong môi trường | ⛔ UNAVAILABLE |

*\*Lưu ý không JS:* Nội dung chính, bảng biểu và danh mục nguồn hiển thị đầy đủ khi tắt JS; riêng các panel tab phụ (`bai-3` tác vụ 2/3, `bai-5` bản nháp V1/V2) và accordion `bai-6` mặc định thu gọn cho đến khi JS hoạt động.

## 2. Dung lượng tải trang (trên localhost, chưa nén Brotli/Gzip)

| Trang | Số request | Transfer (KB) | Decoded (KB) | `minFontPx` |
|---|---:|---:|---:|---:|
| `index.html` | 31 | 442.7 *(gồm Google Fonts)* | 536.2 | `12.0` |
| `projects/bai-1.html` | 10 | 86.6 | 162.2 | `12.0` |
| `projects/bai-2.html` | 6 | 130.8 | 195.9 | `11.7` |
| `projects/bai-3.html` | 5 | 78.0 | — | `12.0` |
| `projects/bai-4.html` | 5 | 27.5 | 92.9 | `11.7` |
| `projects/bai-5.html` | 10 | 76.3 | 206.4 | `12.0` |
| `projects/bai-6.html` | 5 | 25.4 | 90.7 | `11.7` |
| `tong-ket.html` | 5 | 22.4 | 87.8 | `12.0` |
| `tai-lieu.html` | 5 | 62.9 | — | `12.0` |

*(Các trang con tải cực nhẹ do trình duyệt cache sẵn font & CSS từ `index.html`.)*

## 3. Kiểm tra trực quan bằng screenshot

Đã xem trực tiếp ảnh chụp màn hình:
- **Web:** `light_index.png`, `dark_index.png`, `vp_1920x1080_index.png`, `vp_768x1024_index.png`, `mobile_390x844_index.png`, `mobile_360x800_index.png`, `mobile_360x800_menu.png`, `bai1_gallery.png`, `bai2_sources.png`, `bai3_task1.png`, `bai4_group.png`, `dark_projects_bai-5.png`, `bai5_infographic.png`, `bai5_poster.png`, `bai6_infographic.png`, `dark_tong-ket.png`, `tongket_rubric.png`, `light_tai-lieu.png`.
- **PDF A4:** Đã xem toàn bộ **9/9 trang** (lượt 1: 11 trang phát hiện tràn trang 4 & 11 + lỗi `*...*` + thiếu số trang; lượt 2: xác nhận lại trang 2, 3, 7, 8, 9; lượt 3: xác nhận lại trang 3 và 9 sau khi thêm header/footer chạy `Trang 2 / 9`–`Trang 9 / 9`).

## 4. Hạn chế còn tồn tại & Lưu ý kiểm thử tiếp theo

- **Kiểm tra `loading="lazy"` trong script QA:** Trong lượt chạy tự động, thao tác `window.scrollTo` đồng bộ không chờ sự kiện `load` của ảnh lazy nên JSON đánh dấu `complete=false` tạm thời cho một số ảnh dưới màn hình gập; đã xác minh bổ sung bằng Pillow (14/14 tệp WebP hợp lệ) và bằng mắt qua screenshot gallery.
- **Chưa kiểm thử trên trình duyệt Chromium/Safari thật & điện thoại vật lý:** Khuyến nghị sinh viên mở nhanh URL GitHub Pages trên điện thoại (Chrome/Safari) trước khi nộp.
- **Chưa chạy Lighthouse chính thức:** Nếu máy cá nhân có Google Chrome, chạy DevTools → Lighthouse ở chế độ Incognito để ghi nhận điểm thực tế.
