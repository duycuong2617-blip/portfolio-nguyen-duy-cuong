# BÁO CÁO NÂNG CẤP TOÀN DIỆN (`UPGRADE-REPORT.md`)

- **Dự án:** Digital Portfolio học thuật — Nguyễn Duy Cường (`MSSV: 25063062` · Lớp `QHL4` · Học phần `VNU1001`)
- **Nhánh nâng cấp:** `upgrade/academic-portfolio` *(nhánh `main` giữ nguyên tại `c44a7378f1ad15bfc3ed9605058d023e557e1e2a`)*
- **Ngày hoàn thiện:** `29/12/2026`
- **Phương thức triển khai:** HTML5, CSS3 và JavaScript thuần (không framework nặng, không CDN icon), tương thích GitHub Pages project site

## 1. So sánh Trước và Sau nâng cấp

| Hạng mục | Trước nâng cấp (`c44a737`) | Sau nâng cấp (`upgrade/academic-portfolio`) |
|---|---|---|
| **Kiến trúc & Chiều dài** | 1 trang SPA cuộn dài `~18.196 px` | **9 trang tĩnh chuyên biệt** (`index.html`, `projects/bai-1..6.html`, `tong-ket.html`, `tai-lieu.html`) — trang chủ chỉ `4.114 px` |
| **Phong cách thị giác** | Dark neon lệch tông 2 ảnh biên tập sáng | **Modern Legal Editorial** (Light mặc định trắng ngà `#FAF8F3` / navy `#10213A` / vàng đồng `#7F5C17`; Dark navy sâu `#0C1524` chuẩn AA) |
| **Độ tương phản WCAG AA** | Light Mode trượt nhiều phần tử (`1.54–4.38:1`) | **100% đạt WCAG AA** (`5.32:1` → `12.32:1`) trên cả 9 trang, cả Light và Dark Mode |
| **Tài nguyên & Ảnh** | PNG/JPG gốc nặng (~1.8 MB+); Font Awesome CDN; particles/loader/blur blobs | **14 ảnh WebP tối ưu (`339.7 KB` tổng)**; inline SVG vector; không Font Awesome CDN; bỏ loader/particles |
| **Mức độ khớp tài liệu gốc** | Bài 3 chỉ có 1 ví dụ LTM 2005; Bài 5 thay nhầm bằng Poster hợp đồng; Bài 2 có biểu đồ `%` thiếu số liệu | **Khai thác trọn vẹn 41 trang báo cáo (`2.docx`–`6.pdf`) & 10 ảnh gốc `1/`**, phân biệt rõ minh chứng trực tiếp, tự thuật và kiểm chứng độc lập |
| **Bản PDF nộp giảng viên** | Chỉ gọi `window.print()` (dễ cắt trang) | **PDF Portfolio A4 độc lập 9 trang** (`3.5 MB`, chữ chọn/tìm được, số trang `Trang 2 / 9`–`Trang 9 / 9`, 4 liên kết bấm được) + **5 PDF báo cáo gốc (41 trang)** |
| **Tràn ngang mobile** | Chưa kiểm soát đầy đủ | **0 px overflow** trên cả 7 kích thước (`360×800`, `390×844`, `768×1024`, `1366×768`, `1440×900`, `1920×1080`, `1920×1200`) |
| **Quyền riêng tư trong ảnh** | Lộ mã phòng Meet `tvh-iiir-obs`, Zalo `5+`, 3 thư mục khác trên ổ D | Tạo bản dẫn xuất WebP đã cắt taskbar & làm mờ mã phòng Meet, Zalo và 3 thư mục cá nhân; ảnh gốc vẫn giữ nguyên trong backup |
| **Điểm Rubric dự kiến** | `6.70 / 10` | **`8.20 – 8.75 / 10`** *(không tự nhận 10/10 — xem [RUBRIC-MATRIX.md](file:///home/hai/portfolio-nguyen-duy-cuong/RUBRIC-MATRIX.md))* |

## 2. Nội dung khôi phục từ lịch sử Git (`8a0f87f8` / `c5939177`)

- Định hướng **giao diện sáng biên tập (Light Editorial)** phù hợp với `hero-banner.jpg` và `contract-review-art.jpg`.
- Thư mục `03_DuAn_MootCourt_NghienCuu` trong cây thư mục đề xuất 3 cấp của Bài 1.
- Bảng phân tích quy chuẩn đặt tên tệp **ISO 8601** (Bài 1).
- Checklist kiểm tra trước khi nộp bài (tại trang `tai-lieu.html`).
- Các thành phần mở rộng có giá trị chuyên ngành Luật Kinh doanh: ví dụ **LTM 2005 (Đ.266, 301, 302–304, 307)** ở Bài 3 và **Poster Rà soát Hợp đồng** (đã bổ sung Đ.307) ở Bài 5 — đặt tách biệt để không lấn át đề tài chính thức.

## 3. Nội dung khai thác mới từ tài liệu gốc & kiểm chứng độc lập

- **Bài 1 (`1/` — 10 ảnh PNG gốc `17/10/2026`):** Sắp xếp lại đúng thứ tự đồng hồ (`12:53` → `13:03`) nhờ contact sheet đối chiếu trực tiếp; phát hiện và phân tích **dấu chấm thừa `.txt.`** (từ menu WinRAR `"GhiChuQuanTrong.txt..rar"`) và tệp thực hành **`0 KB`**.
- **Bài 2 (`2.docx` — 7 trang):** Khôi phục đầy đủ 4 truy vấn / 8 toán tử, 12 nguồn, tiêu chí đánh giá và 4 phát hiện pháp lý; kiểm chứng độc lập phát hiện: **Microsoft Academic** đã ngừng hoạt động `31/12/2021`, tên miền đúng là `phuoc-partner.com`, đính chính NXB sách #7 (**NXB Tư pháp**) và #8 (**NXB Công an nhân dân**), số kỳ #5 (`Số 390 = 10/2020`), mục lục không khớp ở #6 và #3, 4 nguồn (#1, #2, #4, #11) chưa xác minh được trực tuyến. Gỡ bỏ biểu đồ `%` không có dữ liệu đo.
- **Bài 3 (`3.docx` — 10 trang):** Khôi phục trọn vẹn **3 tác vụ × 3 phiên bản = 9 Prompt gốc**, đoạn văn Đ.601 dùng chung, bảng 5 tiêu chí và khung **S-C-A-L-E**. Kiểm chứng chính xác Đ.601 BLDS 2015, K2 Đ.10 & K1 Đ.11 BLHS 2015, Đ.21/122–133/125/129 BLDS 2015. Chỉnh lại diễn đạt khoa học: Prompt Engineering *giảm rủi ro ảo giác*, không loại bỏ hoàn toàn.
- **Bài 4 (`4.docx` — 7–8 trang + minh chứng `Nhóm 19 · QHL4`):** Phân tách minh bạch nội dung tự thuật (Trello, Docs, Drive, Discord, Kanban 5 tác vụ, RBAC, 3 thách thức/giải pháp, placeholder chưa điền, 0 ảnh nhúng) khỏi minh chứng trực tiếp (ảnh Meet `12/11/2026`, Video `HTTP 200 OK`, 3 link `HTTP 404`).
- **Bài 5 (`5.pdf` — 9 trang):** Đưa đúng đề tài *“Tiêu dùng xanh ở giới trẻ đô thị Việt Nam — Từ ‘trào lưu sống ảo’ đến thói quen bền vững”* lên vị trí chính; dàn trang tạp chí số; khôi phục Prompt 1/2/3A/3B, V1→V2, tỷ trọng ước tính `~35%/~65%`, quy tắc *3 câu hỏi – 72 giờ*, dấu chân carbon/nước của AI; tái dựng **Infographic 4 bước HTML/CSS** (ghi nhãn rõ thay thế khung trống tr.6).
- **Bài 6 (`6.pdf` — 8 trang):** Kiểm chứng **UEH QĐ `4002/QĐ-ĐHKT-NCPTGKTC` (18/12/2025)** vs định hướng chung ĐHQGHN/HUST; xác minh USCO, UK CDPA 1988 s.9(3)/s.12(7), Luật SHTT `07/2022/QH15` K1 Đ.12a & K3 Đ.14; cập nhật hiệu lực pháp lý **2025–2026** (`NĐ 13/2023/NĐ-CP` đã hết hiệu lực `01/01/2026`, thay bởi **Luật BVDLCN `91/2025/QH15` + `NĐ 356/2025/NĐ-CP`**, cùng `71/2025/QH15` và `134/2025/QH15`); tái dựng **Infographic 2×3 HTML/CSS** thay cho ảnh lỗi tr.8; bổ sung tuyên bố minh bạch sử dụng AI cho chính Portfolio này.

## 4. Các lỗi phát hiện và đã sửa trong quá trình triển khai & QA

1. **Ánh xạ sai thứ tự ảnh `1/` & làm mờ chưa khít ảnh Meet:** Đối chiếu bằng contact sheet có nhãn tên tệp để ánh xạ đúng cả 10 bước; đo lại tọa độ pixel làm mờ kín mã phòng `tvh-iiir-obs` (URL bar, tab, góc trái) và biểu tượng Zalo `5+`.
2. **Độ đặc hiệu CSS `.toc a` ghi đè `.btn-primary`:** Khiến nút `Mở PDF X trang` ở sidebar có chữ tối trên nền xanh đậm khó đọc → đổi selector thành `.toc ol a` (tương phản đạt **`12.01:1` Light / `10.27:1` Dark**).
3. **`.poster-foot .badge-brass` trong Dark Mode tụt tương phản còn `1.31:1`:** Do nền poster giữ màu kem `#E8E0CF` nhưng badge nhận biến màu sáng của Dark Mode → khóa màu giấy sáng cho `.poster-foot .badge-brass` (**`5.32:1`**).
4. **Tràn ngang `+5 px` ở mobile `360×800`:** Do header quá rộng khi kèm 3 nút → thu gọn padding/gap/icon ở `@media (max-width: 480px)`, đạt `sw = 360 = iw`.
5. **Hero stat `"41 trang + 10 ảnh"` xuống dòng lẻ chữ `ảnh`:** Điều chỉnh `grid-template-columns` cột thứ 4 lên `1.35fr`, hiển thị gọn trên 1 dòng.
6. **Cỡ chữ nhỏ nhất `10.1–11.8 px`:** Cập nhật `code { font-size: max(0.75rem, 0.86em); }`, đưa cỡ chữ tối thiểu toàn site lên `11.7–12 px`.
7. **PDF Portfolio ban đầu tràn thành 11 trang (2 trang lẻ) & không hiện số trang `Trang X / 9`:** Do ảnh Bài 1 và bảng Tổng kết hơi cao + Firefox không render `@page` margin boxes khi đặt `margin: 0` → tinh chỉnh bố cục, gắn header/footer chạy cố định từng `<section class="a4-sheet">`, sửa ký tự markdown `*...*` thành `<em>`, rút tiêu đề Bài 6 về 1 dòng, bỏ `overflow: hidden` làm cắt `Trang 3 / 9`. Kết quả cuối: **9 trang A4 cân đối, đầy đủ `Trang 2 / 9` → `Trang 9 / 9`**.

## 5. Các quyết định tự chủ (khi chưa có chỉ dẫn cụ thể)

- **Giữ tài liệu gốc ngoài commit Git đẩy lên công khai:** Theo yêu cầu *"Không đẩy toàn bộ tài liệu gốc lên GitHub một cách mặc định"*, thư mục `1/`, `2.docx`, `3.docx`, `4.docx`, `5.pdf`, `6.pdf` (và các ảnh gốc `assets/*.jpg|png` chưa chỉnh sửa) được giữ nguyên trên đĩa cục bộ & bản backup; Git commit trên nhánh nâng cấp chỉ đưa mã nguồn web, ảnh dẫn xuất WebP đã làm sạch, các bản PDF phục vụ giảng viên và bộ báo cáo. *(Lưu ý: `docs/bao-cao-bai-*.pdf` chỉ nên đẩy lên nhánh public sau khi sinh viên rà soát lại thông tin cá nhân/nhóm.)*
- **Dùng Firefox Marionette `WebDriver:Print`:** Vì môi trường không có Chromium/Playwright/WeasyPrint, sử dụng Firefox headless `162.0` để xuất PDF vector sắc nét, chữ chọn/tìm được và giữ hyperlink.
- **Giữ nguyên tên miền GitHub Pages dự kiến:** Toàn bộ đường dẫn nội bộ đều là đường dẫn tương đối (`../assets/...`, `projects/bai-1.html`), bảo đảm chạy đúng trên `https://duycuong2617-blip.github.io/portfolio-nguyen-duy-cuong/`.
