# BÁO CÁO KIỂM KÊ & XÁC MINH LIÊN KẾT (`LINK-AUDIT.md`)

- **Ngày kiểm tra thực tế (chưa đăng nhập):** `29/12/2026`
- **Phạm vi quét:** Toàn bộ lịch sử Git (`8a0f87f8`, `2b05dbce`, `3c8ffb74`, `c44a737`), XML/rels của `2.docx`, `3.docx`, `4.docx`, annotation & text của `5.pdf`, `6.pdf`, và toàn bộ mã nguồn V3.
- **Phân loại chuẩn:** Hoạt động (`HTTP 200`) · Yêu cầu đăng nhập (`LOGIN`) · Yêu cầu cấp quyền (`HTTP 403`) · Đã hỏng (`HTTP 404` / lỗi TLS) · Chưa xác minh.

## 1. Liên kết bên ngoài & trạng thái thực tế

| Liên kết (URL) | Nguồn phát hiện | Kết quả kiểm tra | Phân loại | Cách xử lý trong V3 |
|---|---|---|---|---|
| `https://drive.google.com/file/d/1WGAnrti5B0h424XMDHwG-BF3KCPYiV4H/view?usp=sharing` *(Video Nhóm 19 · 07:47)* | `git:8a0f87f8..c44a737` | `HTTP 200 OK` | ✅ **Hoạt động** | Gắn trực tiếp ở Bài 4, Bài 5 & `tai-lieu.html` dưới dạng thẻ sản phẩm có nút **Xem Video ↗** |
| `https://github.com/duycuong2617-blip/portfolio-nguyen-duy-cuong` | `git:3c8ffb74, c44a737` | `HTTP 200 OK` | ✅ **Hoạt động** | Liên kết tại Footer |
| `https://duycuong2617-blip.github.io/portfolio-nguyen-duy-cuong/` | `git:c44a737` | `HTTP 200 OK` | ✅ **Hoạt động** | Gắn trong PDF A4 & tài liệu bàn giao |
| `https://phuoc-partner.com/vi/xay-dung-chinh-sach-lam-viec-tu-xa-chia-khoa-lam-viec-hieu-qua/` | Xác minh thay thế cho `2.docx` | `HTTP 200 OK` | ✅ **Hoạt động (đã sửa tên miền)** | Trình bày rõ tại mục *Nguồn thay thế đã xác minh* (Bài 2) |
| `https://gemini.google.com/` | `6.pdf` (APA 7) | `HTTP 200 OK` | ✅ **Hoạt động** | Ghi nhận trong trích dẫn APA 7 (Bài 6) |
| `https://phuoc-partners.com` *(có chữ `s`)* | `2.docx`, `git:c44a737` | `ERR URLError` (TLS) / HTTP *"Trang đang xây dựng"* | ❌ **Đã hỏng (sai tên miền)** | Đánh dấu cảnh báo đỏ trong Bài 2, không gắn làm link bấm, cung cấp domain đúng `phuoc-partner.com` |
| `https://drive.google.com/drive/folders/1H2bPQ8NK0o0i9i7bx8ienZZ98CPfCzhdC?usp=drive_link` | `git:8a0f87f8..c44a737` | `HTTP 404 Not Found` | ❌ **Đã hỏng** *(không phải 403/login)* | Không tạo iframe trống hay nút giả; hiển thị thẻ trạng thái rõ ràng chờ SV cấp URL mới |
| `https://docs.google.com/document/d/1bepr0ZkTtogBSqJddQOJvmWMOZDukKiuhCPnZZvSCQ/edit?usp=sharing` *(Kịch bản)* | `git:8a0f87f8..c44a737` | `HTTP 404 Not Found` | ❌ **Đã hỏng** *(không phải 403/login)* | Báo trung thực trên Bài 4 & [MISSING-EVIDENCE.md](MISSING-EVIDENCE.md) |
| `https://docs.google.com/document/d/1CkWf0SMHn2b4ZqrTUyOaAb5uxrRZCAYONLc_cWDmnH8/edit?usp=sharing` *(Báo cáo nhóm)* | `git:8a0f87f8..c44a737` | `HTTP 404 Not Found` | ❌ **Đã hỏng** *(không phải 403/login)* | Báo trung thực trên Bài 4 & [MISSING-EVIDENCE.md](MISSING-EVIDENCE.md) |

*(Ghi chú: Các URL kỹ thuật chuẩn XML như `purl.org/dc/*` nằm trong metadata Word, không phải liên kết học thuật nên không đưa lên website.)*

## 2. Sản phẩm & tài liệu cục bộ trong Portfolio (xem trực tiếp qua Modal / PDF Viewer)

| Sản phẩm | Đường dẫn cục bộ | Loại | Trình xem trong V3 |
|---|---|---|---|
| Portfolio A4 độc lập (9 trang) | `docs/Portfolio-NguyenDuyCuong-25063062-QHL4.pdf` | PDF | PDF Viewer modal + Mở tab mới + Tải xuống |
| Báo cáo Bài 2 (7 trang) | `docs/bao-cao-bai-2-remote-work.pdf` | PDF (từ `2.docx`) | PDF Viewer modal + Tải xuống |
| Báo cáo Bài 3 (10 trang) | `docs/bao-cao-bai-3-prompt-engineering.pdf` | PDF (từ `3.docx`) | PDF Viewer modal + Tải xuống |
| Báo cáo Bài 4 (7 trang) | `docs/bao-cao-bai-4-hop-tac-truc-tuyen.pdf` | PDF (từ `4.docx`) | PDF Viewer modal + Tải xuống |
| Báo cáo Bài 5 (9 trang) | `docs/bao-cao-bai-5-tieu-dung-xanh.pdf` | PDF (`5.pdf`) | PDF Viewer modal + Tải xuống |
| Báo cáo Bài 6 (8 trang) | `docs/bao-cao-bai-6-ai-co-trach-nhiem.pdf` | PDF (`6.pdf`) | PDF Viewer modal + Tải xuống |
| 10 ảnh thực hành Bài 1 | `assets/bai1/step-01..10-*.webp` | WebP (từ `1/`) | Lightbox + Interactive File Explorer |
| Ảnh họp Google Meet Nhóm 19 | `assets/opt/evidence-bai4-meet-clean.webp` | WebP (ẩn mã phòng/Zalo) | Lightbox |
| 5 ảnh preview trang 1 báo cáo | `assets/opt/evidence-bai2-report.webp`, `preview-bai3/5/6-*.webp`, `contract-review-art.webp` | WebP | Bento Grid Home + Lightbox |
