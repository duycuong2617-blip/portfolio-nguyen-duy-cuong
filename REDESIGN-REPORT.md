# BÁO CÁO FINAL REDESIGN V3 (`REDESIGN-REPORT.md`)

- **Nhánh Git:** `redesign/v3-final-portfolio` *(nhánh `main` giữ nguyên `c44a737`, V1 `upgrade/academic-portfolio` giữ `53b5c39`, V2 `redesign/v2-creative-ai` giữ `cc2d033`)*
- **Ngày hoàn thiện:** `29/12/2026`
- **3 mốc sao lưu ngoài repository:**
  - Original: `/home/hai/portfolio-nguyen-duy-cuong-backup-20261229-225356` (`55` tệp, `5.7M`)
  - V1: `/home/hai/portfolio-nguyen-duy-cuong-backup-v1-20261229-232211` (`153` tệp, `18M`)
  - V2: `/home/hai/portfolio-nguyen-duy-cuong-backup-v2-20261229-234426` (`188` tệp, `19M`)

## 1. Khắc phục triệt để các hạn chế từ V1 & V2

| Vấn đề V1/V2 | Cách giải quyết ở V3 Final |
|---|---|
| Màu sắc chưa hài hòa / nhiều màu nhấn | Áp dụng nghiêm ngặt **70 / 20 / 10** với **Midnight Aurora** (`#090E1A`, `#151D30`, `#818CF8`, `#22D3EE`) mặc định và **Digital Blue** (`#F5F7FC`, `#FFFFFF`, `#2563EB`, `#7C3AED`) cho Light Mode; thống nhất qua CSS custom properties |
| Thẻ dự án thiếu hình ảnh thật | Trích xuất thêm **3 ảnh preview WebP thật** từ trang 1 báo cáo gốc (`preview-bai3-report.webp`, `preview-bai5-cover.webp`, `preview-bai6-cover.webp`) → **6/6 dự án** trên trang chủ đều có ảnh minh chứng thật, thẳng hàng đáy ngang |
| Quá nhiều văn bản hiển thị mặc định | Rút từ `16.367` từ (V1) xuống **`3.083` từ (V3) — giảm `-81.2%`**; tuân thủ quy tắc **5–30–60**, mọi trang mở bằng dải **5 câu hỏi nhanh** + sản phẩm chính trước |
| Liên kết/PDF rải rác dạng chữ | Gom thành **Product Shelf** thống nhất (thumbnail, tên, loại, nút **Xem** qua PDF Viewer modal tích hợp + **Tải xuống**); kiểm kê toàn diện trong [LINK-AUDIT.md](LINK-AUDIT.md) |
| Chưa tách rõ sản phẩm web vs PDF | Website gọn, trực quan, tương tác; **PDF A4 (9 trang)** đồng bộ Midnight Aurora (bìa) + Digital Blue (ruột) để giảng viên đọc, tìm kiếm và chấm độc lập |

## 2. Dữ liệu & sản phẩm đã khôi phục từ lịch sử Git & tài liệu gốc

- **Từ commit `8a0f87f8` / `c44a737`:** cây thư mục 3 cấp `03_DuAn_MootCourt_NghienCuu`, bảng quy chuẩn ISO 8601, ví dụ **LTM 2005** (Đ.266, 301–304, 307), **Poster Rà soát Hợp đồng** bổ sung Đ.307, ảnh họp Google Meet `12/11/2026` (ẩn mã phòng/Zalo), liên kết Video `Nhóm 19` (`HTTP 200 OK`).
- **Từ 41 trang tài liệu gốc & 10 ảnh `1/`:** đầy đủ 10 bước File Explorer (`.txt.`, `0 KB`), 8 toán tử & kiểm chứng 12 nguồn `2.docx`, 3 tác vụ × 9 Prompt gốc `3.docx`, báo cáo tự thuật `4.docx`, bài chuyên đề *Tiêu dùng xanh* `5.pdf`, chính sách ĐHQGHN/HUST/UEH (`QĐ 4002`), SHTT 2022, APA 7 & 6 nguyên tắc `6.pdf`.
- **Lưu ý đánh số tài liệu gốc:** Trang 1 của `3.docx` ghi *"BÁO CÁO BÀI TẬP 2"* và trang 1 của `6.pdf` ghi *"BÁO CÁO BÀI TẬP 4"* theo thứ tự nộp trên lớp; giữ nguyên tệp gốc và chú thích rõ trong Portfolio (xếp Bài 3 & Bài 6 theo rubric).

## 3. Rút gọn mật độ văn bản (V1 → V3)

| Trang | V1 (từ) | V3 (từ) | Thay đổi | Chiều cao (1440px) |
|---|---:|---:|---:|---:|
| `index.html` | 1.122 | **409** | `-63.5%` | `3.450px` |
| `projects/bai-1.html` | 1.491 | **233** | `-84.4%` | `1.739px` |
| `projects/bai-2.html` | 2.285 | **421** | `-81.6%` | `2.198px` |
| `projects/bai-3.html` | 2.443 | **428** | `-82.5%` | `1.691px` |
| `projects/bai-4.html` | 1.609 | **302** | `-81.2%` | `1.823px` |
| `projects/bai-5.html` | 2.696 | **441** | `-83.6%` | `2.159px` |
| `projects/bai-6.html` | 2.049 | **580** | `-71.7%` | `3.367px` |
| `tong-ket.html` | 1.756 | **236** | `-86.6%` | `1.073px` |
| `tai-lieu.html` | 916 | **256** | `-72.1%` | `1.188px` |

*(Số đo thực tế từ DOM sau render trong Firefox headless; phần phân tích chuyên sâu nằm gọn trong `<details>`, bảng nguồn và PDF A4.)*

## 4. Ảnh so sánh trước / sau

- [v1-v2-v3-home.jpg](file:///home/hai/portfolio-nguyen-duy-cuong/docs/comparisons/v1-v2-v3-home.jpg) — Tiến hóa trang chủ V1 → V2 → V3 Final.
- [v2-vs-v3-projects.jpg](file:///home/hai/portfolio-nguyen-duy-cuong/docs/comparisons/v2-vs-v3-projects.jpg) — Selected Projects V2 vs V3 (Dark & Light).
- [v1-vs-v2-bai1.jpg](file:///home/hai/portfolio-nguyen-duy-cuong/docs/comparisons/v1-vs-v2-bai1.jpg) · [v1-vs-v2-bai3.jpg](file:///home/hai/portfolio-nguyen-duy-cuong/docs/comparisons/v1-vs-v2-bai3.jpg)

## 5. Các quyết định tự thực hiện & sửa lỗi trong V3

- Dùng **2 font native tiếng Việt** (`Be Vietnam Pro` + `JetBrains Mono`) thay vì `Space Grotesk` (thiếu subset tiếng Việt đầy đủ).
- Trên Dark Mode primary button (`#818CF8`), dùng màu chữ **`#090E1A`** (`6.50:1` WCAG AA thay vì chữ trắng `2.99:1`).
- Trên Light Mode nav đang xem (`aria-current="page"`), chỉnh nhẹ từ `#2563EB` (`4.33:1` trên nền tinted) sang **`#1D4ED8`** (**`5.61:1`** WCAG AA).
- Khóa chiều cao ảnh `.proj-media { height: 228px; }` trên desktop để các hàng Bento `5/7` và `7/5` thẳng hàng ngang tuyệt đối; trên mobile quay về `aspect-ratio: 16 / 10`.
- Trình xem PDF modal chỉ nạp `<iframe>` khi bấm mở tệp cục bộ đã xác minh và tự xóa khi đóng `Escape` (không bao giờ tạo iframe trống cho link ngoài lỗi `404`).
