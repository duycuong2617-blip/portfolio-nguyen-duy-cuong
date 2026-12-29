# Portfolio Kỹ thuật số — Nguyễn Duy Cường

- **Họ và tên:** Nguyễn Duy Cường
- **Mã sinh viên:** `25063062`
- **Lớp:** `QHL4`
- **Học phần:** `VNU1001` — Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo
- **Chuyên ngành:** Luật Kinh doanh — Trường Đại học Luật, Đại học Quốc gia Hà Nội
- **Website trực tuyến (GitHub Pages):** https://duycuong2617-blip.github.io/portfolio-nguyen-duy-cuong/

> **Ghi chú nhánh nâng cấp:** Phiên bản nâng cấp toàn diện **Modern Legal Editorial** nằm trên nhánh riêng `upgrade/academic-portfolio`. Nhánh `main` vẫn được giữ nguyên tại commit `c44a737` cho đến khi được nghiệm thu.

## Cấu trúc dự án

```text
portfolio-nguyen-duy-cuong/
├── index.html                  # Trang chủ giới thiệu, điều hướng 6 bài tập & tổng quan xác minh
├── projects/
│   ├── bai-1.html              # Quản lý tệp tin & thư mục (10 ảnh thực hành gốc, cây 3 cấp, công cụ đặt tên)
│   ├── bai-2.html              # Tìm kiếm & đánh giá thông tin (8 toán tử, 12 nguồn & kiểm chứng độc lập)
│   ├── bai-3.html              # Viết Prompt hiệu quả (3 tác vụ × 9 Prompt gốc + mở rộng LTM 2005)
│   ├── bai-4.html              # Hợp tác trực tuyến (phân tách 4.docx & minh chứng trực tiếp Nhóm 19)
│   ├── bai-5.html              # Sáng tạo nội dung số với AI (Tiêu dùng xanh + Poster bổ sung)
│   └── bai-6.html              # Sử dụng AI có trách nhiệm (3 trường, SHTT, 6 nguyên tắc, luật 2025)
├── tong-ket.html               # Tổng kết, lộ trình, tự đối chiếu Rubric & Minh bạch AI
├── tai-lieu.html               # Trung tâm tải PDF Portfolio A4, 5 báo cáo PDF gốc & checklist
├── print-portfolio.html        # Nguồn dàn trang xuất bản PDF Portfolio A4 (9 trang)
├── styles.css                  # Design System Modern Legal Editorial (Light/Dark WCAG AA + print)
├── app.js                      # Tương tác thuần JS (theme, TOC spy, builder, filter, tabs, modal, accordion)
├── assets/
│   ├── favicon.svg             # Biểu tượng cân công lý SVG
│   ├── opt/                    # Ảnh biên tập & minh chứng đã tối ưu WebP / làm mờ thông tin riêng tư
│   └── bai1/                   # 10 ảnh thực hành Bài 1 dẫn xuất WebP (đã cắt taskbar)
├── docs/                       # PDF Portfolio A4 (9 trang) + 5 PDF báo cáo chuyển đổi (41 trang)
├── .nojekyll                   # Đảm bảo GitHub Pages phục vụ tệp tĩnh nguyên bản
└── [Báo cáo nghiệm thu]        # BACKUP-REPORT.md, ROLLBACK.md, SOURCE-INVENTORY.md,
                                # RUBRIC-MATRIX.md, UPGRADE-REPORT.md, TEST-REPORT.md, MISSING-EVIDENCE.md
```

*(Các tài liệu thô gốc `1/`, `2.docx`, `3.docx`, `4.docx`, `5.pdf`, `6.pdf` được giữ nguyên vẹn cục bộ và trong bản backup bên ngoài repository; không đẩy mặc định lên GitHub công khai.)*

## Xem trước cục bộ (Local Preview)

```bash
cd portfolio-nguyen-duy-cuong
python3 -m http.server 4173 --bind 127.0.0.1
```

Sau đó mở trình duyệt tại `http://127.0.0.1:4173/`.

## Xuất lại PDF Portfolio A4

Mở `http://127.0.0.1:4173/print-portfolio.html` bằng trình duyệt (khuyến nghị Firefox/Chrome), chọn **In / Lưu thành PDF**:
- Khổ giấy: **A4**, Lề: **0 mm** (file HTML đã tự căn lề và đánh số `Trang 2 / 9` → `Trang 9 / 9`).
- Bật **Background graphics (Đồ họa nền)**.
- Tắt tiêu đề/chân trang mặc định của trình duyệt (*Headers and footers*).
- Lưu đè tại `docs/Portfolio-NguyenDuyCuong-25063062-QHL4.pdf` (trên bản tự động đã xuất sẵn 9 trang bằng Firefox headless Marionette `WebDriver:Print`).

## Triển khai GitHub Pages

1. Nghiệm thu xong nhánh `upgrade/academic-portfolio`.
2. Kiểm tra kỹ danh sách tệp không chứa thông tin riêng tư (`git status`, `git diff --name-status`).
3. Hợp nhất vào `main` và bật **Settings → Pages → Source: Deploy from a branch (`main` / `/root`)**.
4. Tất cả đường dẫn trong mã nguồn đều là đường dẫn tương đối nên hoạt động đúng trên cả local lẫn GitHub Pages project site.

## Bảo trì & Sao lưu

- Trước khi chỉnh sửa lớn, xem hướng dẫn khôi phục tại [ROLLBACK.md](ROLLBACK.md).
- Khi sinh viên bổ sung minh chứng gốc (xem [MISSING-EVIDENCE.md](MISSING-EVIDENCE.md)), ưu tiên nén ảnh WebP sắc nét, ẩn thông tin cá nhân không cần thiết, cập nhật liên kết trong `projects/bai-*.html` và xuất lại PDF.
