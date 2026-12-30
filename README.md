# Digital Portfolio — Nguyễn Duy Cường (V6.3)

Portfolio học phần **Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo (`VNU1001` · Lớp `QHL4`)** — ngành **Luật Kinh doanh**, Trường Đại học Luật, Đại học Quốc gia Hà Nội.

- **Sinh viên:** Nguyễn Duy Cường (`MSSV: 25063062`)
- Nhánh phát hành `main` · [Bản nộp A4](docs/v6.3/Portfolio-Nguyen-Duy-Cuong-25063062.pdf) · [Kiểm định](FINAL-PDF-AUDIT.md) · [Quy trình xuất](PDF-UPGRADE-REPORT.md)
- **Website gốc (GitHub Pages):** https://duycuong2617-blip.github.io/portfolio-nguyen-duy-cuong/
- **Mục tiêu thiết bị V6:** Desktop & Laptop (`1366×768` → `2560×1600`, ưu tiên `1920×1200` và `1366×768`)

## Cấu trúc dự án

- `index.html` — Hero điện ảnh, dải marquee, Gallery 6 dự án (chế độ **Grid** & **Index** kèm ảnh xem trước bay theo chuột), Hành trình học tập.
- `projects/bai-1.html` … `projects/bai-6.html` — 6 trang case study 2 cột (`sản phẩm` + `tóm tắt 99–119 từ`), dữ liệu gốc giữ nguyên tính trung thực.
- `tong-ket.html`, `tai-lieu.html` — Tổng kết, Rubric, Minh bạch AI và kho PDF/liên kết đã kiểm tra.
- `styles.css`, `app.js` — Design system Obsidian & Champagne (Dark mặc định) / Ivory & Ink (Light) và motion engine.
- `vendor/` — Bản lưu cục bộ `gsap.min.js` (`3.13.0`), `ScrollTrigger.min.js` (`3.13.0`), `lenis.min.js` (`1.3.11`), `lenis.css`.
- `docs/v6.3/` — Portfolio A4 (10 trang) và sáu báo cáo độc lập (18 trang).
- `assets/bai1/`, `assets/opt/` — Ảnh minh chứng thực tế (WebP tối ưu, đã ẩn thông tin cá nhân).
- `1/`, `2.docx`, `3.docx`, `4.docx`, `5.pdf`, `6.pdf` — Tài liệu gốc cục bộ (không push lên Git công khai).

## Khởi chạy local

```bash
cd /home/hai/portfolio-nguyen-duy-cuong
python3 -m http.server 4173 --bind 127.0.0.1
```

Mở trình duyệt tại: `http://127.0.0.1:4173/`

## Sao lưu & Rollback

Có đầy đủ **5 bản backup độc lập** bên ngoài repository (chi tiết trong [BACKUP-REPORT.md](BACKUP-REPORT.md) và [ROLLBACK.md](ROLLBACK.md)):

```bash
bash rollback.sh --target v5                  # dry-run (mặc định, an toàn)
bash rollback.sh --target v3                  # kiểm tra mốc V3
bash rollback.sh --target original            # kiểm tra bản gốc
```

## Báo cáo đi kèm

- [REDESIGN-REPORT.md](REDESIGN-REPORT.md) · [TEST-REPORT.md](TEST-REPORT.md) · [RUBRIC-MATRIX.md](RUBRIC-MATRIX.md)
- [LINK-AUDIT.md](LINK-AUDIT.md) · [SOURCE-INVENTORY.md](SOURCE-INVENTORY.md) · [MISSING-EVIDENCE.md](MISSING-EVIDENCE.md)
- [BACKUP-REPORT.md](BACKUP-REPORT.md) · [ROLLBACK.md](ROLLBACK.md)
