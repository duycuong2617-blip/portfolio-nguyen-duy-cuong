# BÁO CÁO THIẾT KẾ LẠI — V6 CREATIVE DESKTOP EXPERIENCE (`REDESIGN-REPORT.md`)

- **Phiên bản:** V6 — *Minimal Content · Rich Visual Experience · Desktop First*
- **Nhánh Git:** `redesign/v5-portfolio` (tiếp tục từ checkpoint V5 `15c217b` / tag `checkpoint-v5-20261230-075725`)
- **Backup V5 trước V6:** `/home/hai/portfolio-nguyen-duy-cuong-backup-v5-20261230-075725` (`22M`, `diff -rq` sạch)
- **Phạm vi thiết bị:** Desktop & Laptop Only (`1366×768`, `1440×900`, `1536×864`, `1920×1080`, `1920×1200`, `2560×1600`)

## 1. Tham chiếu Art Direction & Motion
Rút trích nguyên lý thiết kế (không sao chép nguyên mẫu) từ **Dennis Snellenberg** (macro-typography, nút magnetic, chế độ Index kèm ảnh xem trước bay theo chuột, màn chuyển trang curtain), **Lusion** (chiều sâu không gian 3D perspective, cuộn mượt Lenis + GSAP ScrollTrigger đồng bộ), và **p5aholic** (Canvas generative nhẹ gồm sóng silk parametric và chòm sao node phản hồi chuột).

## 2. Hệ thống Motion & Hiệu ứng đã triển khai (100% cục bộ trong `vendor/`)
- **Thư viện lưu nội bộ (`132K`, không phụ thuộc CDN):** `vendor/gsap.min.js` (`3.13.0`), `vendor/ScrollTrigger.min.js` (`3.13.0`), `vendor/lenis.min.js` (`1.3.11`) + `vendor/lenis.css`.
- **Background:** Aurora Mesh động + Architectural Grid + `#ambientCanvas` (`46` node + `3` sóng silk phản hồi con trỏ, `dpr ≤ 1.5`, tự tạm dừng khi ẩn tab qua `visibilitychange`).
- **Typography & Scroll:** Masked line-reveal ở Hero và tiêu đề case study, gradient shimmer nhẹ, ScrollTrigger clip-path stagger cho gallery, Hero parallax, marquee concept ribbon, scroll progress line.
- **Mouse Interaction:** Soft cursor lighting aura (`gsap.quickTo`), nút `.magnetic` đàn hồi, sân khấu Hero 3D có 2 lớp floating counter-parallax (`06 Dự án`, `09 tr. PDF A4`), nghiêng 3D perspective + viền gradient spotlight trên 6 thẻ gallery, **Grid / Index** switcher với `#floatPreview` bay theo chuột (đã preload ảnh).
- **Navigation & Transitions:** Thanh trượt `navPill` chạy mượt giữa các mục menu, màn chuyển trang `.page-curtain` (`0.34s` đóng / `0.48s` mở, tự ẩn hoàn toàn bằng `visibility: hidden` khi rảnh), modal Lightbox/PDF có scale/opacity mượt và khóa Lenis khi mở.
- **Tôn trọng `prefers-reduced-motion`:** Tắt canvas, aura, curtain và các chuyển động dài khi người dùng yêu cầu giảm chuyển động.

## 3. Tinh gọn nội dung & loại bỏ tính năng thừa
Đã **gỡ hoàn toàn** khỏi giao diện chính: Mini Quiz, Decision Wizard, Query Composer giả lập, Kanban/Timeline giả lập, hiệu ứng gõ chữ AI giả lập (typewriter replay), bảng thống kê dashboard giả và menu mobile thừa.

| Trang | Số từ tóm tắt hiển thị mặc định (`.cs-aside`) | Chức năng chính giữ lại |
|---|---:|---|
| `projects/bai-1.html` | `99` từ | Filmstrip 10 ảnh thật (`1/`), Lightbox, Copy mẫu ISO 8601 |
| `projects/bai-2.html` | `119` từ | Ảnh `2.docx`, 4 truy vấn Copy, lọc 12 nguồn, PDF 7 tr. |
| `projects/bai-3.html` | `107` từ | Prompt Comparison Viewer (3×3 gốc + LTM 2005), Copy, PDF 10 tr. |
| `projects/bai-4.html` | `103` từ | Ảnh Meet 12/11, bảng Nhóm 19, Video `200 OK`, báo lỗi `404` trung thực |
| `projects/bai-5.html` | `108` từ | Infographic 4 bước tái dựng + Poster bổ sung, zoom, PDF 9 tr. |
| `projects/bai-6.html` | `101` từ | Infographic 2×3 tái dựng, bảng 3 trường, APA 7 Copy, PDF 8 tr. |
| `tong-ket.html` | `86` từ | 6 cột mốc năng lực, lộ trình, Rubric & Minh bạch AI |

## 4. Lỗi thị giác đã tự phát hiện và khắc phục trong vòng kiểm thử
1. **`.page-curtain` che nửa dưới ảnh chụp full-page:** Đổi sang `visibility: hidden; opacity: 0;` mặc định, chỉ thêm `.active` khi chuyển trang.
2. **Ảnh thẻ gallery `03–06` chớp do `loading="lazy"`:** Gỡ `loading="lazy"` trên 6 ảnh trang chủ và preload cho Index `#floatPreview`.
3. **Khoảng trống trên Hero `1920×1200`/`2560×1600` & huy hiệu `09 tr.` đè caption:** Điều chỉnh `min-height: clamp(620px, 82vh, 880px)` (để lộ nhẹ marquee gợi cuộn) và dời `.hero-float.bot-right` lên `bottom: 64px`.
4. **`.q-item code` làm xuống dòng `gov.vn` / `OR` ở Bài 2:** Đổi sang `.q-item > code`.
5. **Tăng nhẹ độ rõ Canvas generative** (`0.15` wave, `0.24` thread, `0.56–0.88` node) để cảm nhận rõ chất công nghệ số & AI ở cả Dark & Light Mode.

Ảnh trực quan: [v6-desktop-showcase.jpg](docs/comparisons/v6-desktop-showcase.jpg)
