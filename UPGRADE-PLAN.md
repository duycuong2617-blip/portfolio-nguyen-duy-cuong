# KẾ HOẠCH NÂNG CẤP PORTFOLIO HƯỚNG TỚI 9–10 ĐIỂM

- **Dự án:** `portfolio-nguyen-duy-cuong` — Nguyễn Duy Cường (`25063062` · Lớp `QHL4` · Trường Đại học Luật – ĐHQGHN)
- **Điểm xuất phát (theo [AUDIT.md](file:///home/hai/portfolio-nguyen-duy-cuong/AUDIT.md)):** **`6.70 / 10.0`**
- **Mục tiêu sau nâng cấp:** **`9.2 – 9.6 / 10.0`**
- **Nguyên tắc bắt buộc:** **Giữ nguyên thông tin cá nhân và minh chứng thực tế. Tuyệt đối không bịa liên kết, trích dẫn, số liệu, ngày tháng, ảnh chụp hay kết quả AI.** Mọi mục cần dữ liệu gốc chưa có trong repo được đánh dấu **`[CẦN SINH VIÊN CUNG CẤP]`**.

> **Lưu ý về trạng thái:** Giai đoạn này **chỉ lập kế hoạch** — chưa sửa `index.html`, `styles.css`, `app.js`, `README.md` hay `assets/`, chưa commit và chưa push lên GitHub.

---

## Lộ trình tổng quan (3 giai đoạn)

```text
Hiện tại: 6.70/10
   │
   ├─► Giai đoạn 1 (P0 · Sửa lỗi chí mạng & liêm chính học thuật) ──► ~8.1–8.4/10
   │
   ├─► Giai đoạn 2 (P1 · Minh chứng thật, khôi phục nội dung, WCAG & Print) ──► ~9.0–9.3/10
   │
   └─► Giai đoạn 3 (P2 · Tối ưu hiệu năng, A11y nâng cao, SEO/Bảo mật) ──► ~9.3–9.6/10
```

---

## Danh sách đầu vào **`[CẦN SINH VIÊN CUNG CẤP]`** trước khi code

Để đạt 9–10 điểm **mà không bịa bất kỳ nội dung nào**, bạn cần chuẩn bị trước:

1. **Tệp Rubric chính thức của giảng viên** (nếu có bản PDF/DOCX mô tả chi tiết Mức 1–4) để khớp chính xác từng từ khóa chấm điểm.
2. **Bài 4 — 3 liên kết Google Drive / Docs đang bị `404`:**
   - Link mới (hoặc bật lại chia sẻ *"Bất kỳ ai có liên kết đều có thể xem"*) cho **Thư mục Drive sản phẩm nhóm**, **Google Docs Kịch bản chung**, và **Google Docs Báo cáo từng phần**.
   - Xác nhận tên nhóm chính thức là **`Nhóm 19`** (theo tên file video `Nhóm 19 _QHL4...mp4`).
   - Ảnh chụp **Google Docs Version History** hoặc **bình luận cộng tác** / bảng phân quyền Drive (nếu còn lưu), và giải thích chênh lệch dung lượng clip `7 MB` vs `986.9 MB` (có đúng là video thô chưa nén không?).
3. **Bài 2 — Tệp PDF báo cáo gốc 7 trang & kiểm chứng lại 12 nguồn:**
   - Gửi/đặt **tệp PDF gốc 7 trang** (đã có tên/MSSV hoặc giữ nguyên bản nộp) để tải lên `assets/` hoặc Google Drive công khai.
   - Kiểm chứng lại từng tài liệu trong **12 nguồn** (đặc biệt #6 *Mark Lim 2024*, #3 *Trần Văn Nam 2023*, #5 *Đỗ Ngân Bình*, #7 & #8 *NXB*, và #1/#2/#4/#11) — **xóa hoặc thay bằng nguồn thật có DOI/URL/PDF đã đọc**.
   - Ghi nhận lại **CSDL thật đã dùng** (loại bỏ Microsoft Academic nếu không dùng bản lưu trữ lịch sử), sửa URL `https://phuoc-partner.com` (chọn đúng bài viết đã đọc).
   - Cung cấp **số lượng kết quả tìm kiếm thật** trên Google/Scholar nếu muốn vẽ biểu đồ tỷ lệ lọc nhiễu định lượng; nếu không có, giữ dạng minh họa khái niệm (ghi rõ chữ *"Minh họa"*).
4. **Bài 1 — Minh chứng thư mục có tệp thật (nếu muốn nâng tối đa):**
   - Ảnh chụp thêm bên trong thư mục `TaiLieu` / cây thư mục học kỳ thật (với tệp có nội dung > 0 KB và không có dấu chấm thừa `.txt.`), **giữ ảnh gốc 17/10/2026** làm mốc "Trước khi chuẩn hóa" nếu có ảnh mới "Sau khi chuẩn hóa"!
5. **Bài 3 — Minh chứng đầu ra thật từ AI:**
   - Ảnh chụp màn hình hoặc link chia sẻ thật 2 cuộc hội thoại (Prompt gốc vs Prompt cải tiến) trên ChatGPT/Gemini, kèm **tên model & ngày thực hiện** (và output bảng 5 tiêu chí + 3 bẫy đề thi thật nếu có).
6. **Bài 5 — Thông tin sản xuất thật:**
   - Tên công cụ AI đã dùng tạo `hero-banner.jpg` và `contract-review-art.jpg` + câu prompt tạo ảnh thật (nếu còn lưu).
   - Xác nhận rõ phần đóng góp cá nhân của Cường trong Video `07:47` (thời lượng / phút thứ mấy đến phút thứ mấy).
7. **Timeline & Liên hệ (tùy chọn):**
   - Ngày hoàn thành thật của **Bài 2** và **Bài 3** để đồng bộ với Bài 1 (`17/10/2026`), Bài 4 (`12/11/2026`), Bài 5 (`29/11/2026`).
   - Email sinh viên VNU hoặc kênh liên hệ công khai (chỉ thêm nếu bạn **muốn công khai** trên GitHub Pages).
8. **AI Disclosure Log cho chính Portfolio:**
   - Liệt kê ngắn gọn công cụ AI nào đã hỗ trợ viết code, redesign hoặc rà soát cho trang web này.

---

## GIAI ĐOẠN 1 — P0: Khắc phục lỗi chí mạng & Liêm chính học thuật *(→ ~8.1–8.4 / 10)*

| ID | Tệp tác động | Việc cần làm | Tiêu chí hoàn thành (Acceptance Criteria) |
|---|---|---|---|
| **P0-1** | `index.html` (Bài 4) | **`[CẦN SINH VIÊN CUNG CẤP]`** Thay thế 3 liên kết Drive/Docs bị `404` bằng link hoạt động ở chế độ *Anyone with the link can view*. Nếu tài liệu không còn, **gỡ thẻ link chết** và ghi chú trung thực lý do (chỉ giữ lại các link sống). Bổ sung nhãn **`Nhóm 19 · QHL4`**. | 100% liên kết ngoài trên trang trả `HTTP 200` (hoặc trang Drive yêu cầu xem công khai, không `404`). Kiểm tra ở cửa sổ ẩn danh! |
| **P0-2** | `index.html` (Bài 2) | **`[CẦN SINH VIÊN CUNG CẤP]`** Rà soát & sửa toàn bộ metadata sai của 12 nguồn: (a) Xóa **Microsoft Academic** (ngừng 31/12/2021) khỏi danh sách CSDL đã dùng; (b) Sửa `https://phuoc-partners.com` → `https://phuoc-partner.com` (đúng bài viết gốc); (c) Sửa NXB nguồn **#7** → `NXB Tư pháp`, nguồn **#8** → `NXB Công an nhân dân`; (d) Xác minh hoặc thay thế nguồn **#6, #3, #5, #1, #2, #4, #11** bằng nguồn thật có link/DOI kiểm chứng được. | Mọi tài liệu trong bảng và `<ol>` đều kiểm chứng được nguồn gốc; 0 link lỗi TLS/404; chuẩn trích dẫn nhất quán (Harvard hoặc IEEE/TLTK VN). |
| **P0-3** | `index.html` (Rubric `#reflection`) | Sửa bảng tự đánh giá Rubric từ `"Mức 4"` đồng loạt thành **tự đánh giá trung thực** (cột: *Tiêu chí · Trọng số · Đạt được · Điểm mạnh · Điểm còn cải thiện*), phản ánh tư duy phản biện học thuật nghiêm túc. | Không còn tự nhận hoàn hảo khi thiếu minh chứng; khớp đúng thực tế trang web. |

---

## GIAI ĐOẠN 2 — P1: Bổ sung minh chứng, Khôi phục nội dung, WCAG Light Mode & In PDF *(→ ~9.0–9.3 / 10)*

### 2A. Nâng cấp nội dung 6 bài tập (dùng lại nội dung thật từng có ở commit `8a0f87f8` + dữ liệu mới của sinh viên)

| ID | Bài tập | Việc cần làm |
|---|---|---|
| **P1-1** | **Bài 1** (`index.html`, `app.js`) | (1) Khôi phục thư mục **`03_DuAn_MootCourt_NghienCuu`** (bị mất sau redesign) để cây liền mạch `00_`–`04_`–`99_`; (2) Khôi phục **bảng giải nghĩa 5 thành phần tên tệp ISO 8601** & mô tả ngắn gọn **chiến lược sao lưu 3-2-1** (từ commit `8a0f87f8`); (3) Chú thích trung thực ảnh 17/10/2026 là *"mốc thực hành ban đầu"* (giải thích nguyên nhân `.txt.` nếu cần) và **`[CẦN SINH VIÊN CUNG CẤP]`** đặt ảnh **Sau khi chuẩn hóa** (có tệp > 0 KB) ngay bên cạnh để tạo so sánh *Trước → Sau*; (4) Thay emoji `📁`/`📄` bằng icon Font Awesome; (5) Bỏ hardcode ngày `2026-12-29` trong `app.js` (dùng ngày hiện tại hoặc mặc định có chủ đích). |
| **P1-2** | **Bài 2** (`index.html`, `styles.css`) | (1) **`[CẦN SINH VIÊN CUNG CẤP]`** Gắn nút **Xem/Tải PDF báo cáo gốc 7 trang**; (2) Khôi phục **bảng đánh giá CRAAP** cho 4 nhóm nguồn (từ commit `8a0f87f8`) hoặc giải thích rõ mối ánh xạ giữa 5 tiêu chí báo cáo và CRAAP; (3) Sửa tiêu đề `"6 toán tử"` cho khớp số thẻ (`4 truy vấn mẫu kết hợp 8 toán tử: " ", site:, filetype:, intitle:, OR, ( ), -, after:`); (4) Ghi rõ chữ **`Minh họa`** trên biểu đồ lọc nhiễu (hoặc thay bằng số kết quả thật **`[CẦN SINH VIÊN CUNG CẤP]`**) và sửa nhãn bị trống trên thanh `12 nguồn`; (5) Sửa khoảng đen trống dưới `Hình 2.1` (căn `align-items: start` hoặc cân đối 2 cột). |
| **P1-3** | **Bài 3** (`index.html`, `app.js`) | (1) **`[CẦN SINH VIÊN CUNG CẤP]`** Nhúng ảnh chụp màn hình **output thật của Prompt gốc vs Prompt cải tiến** (kèm tên model AI, ngày thử nghiệm); (2) Giải nghĩa rõ viết tắt framework Prompt (`C.R.A.F.T.` hay `R.C.T.F.C.` cho nhất quán với 5 thẻ `[Role] [Context] [Task] [Format] [Constraint]`); (3) Thêm nút **Copy Prompt** cho cả 2 khung; (4) Bổ sung chú thích ngoại lệ **Điều 266 LTM 2005** (giám định sai) của trần phạt 8%. |
| **P1-4** | **Bài 4** (`index.html`) | (1) Đổi tên cột Kanban thành luồng quy trình hoặc thêm huy hiệu trạng thái thực tế + **`[CẦN SINH VIÊN CUNG CẤP]`** ảnh chụp **Version History / bình luận cộng tác** & quy tắc phân quyền **RBAC trên Drive**; (2) Giải thích ngắn gọn dung lượng `7 MB` vs `986.9 MB` (tránh giảng viên nghi ngờ nhầm đơn vị); (3) Cân nhắc che mờ mã phòng họp `tvh-iiir-obs` và biểu tượng Zalo (5+) trên bản ảnh hiển thị công khai (giữ nguyên tên 5 thành viên & timestamp). |
| **P1-5** | **Bài 5** (`index.html`, `app.js`) | (1) Khôi phục **bảng quy trình sản xuất 5 bước & quyết định tách ảnh AI khỏi chữ tiếng Việt** từ commit `8a0f87f8` + **`[CẦN SINH VIÊN CUNG CẤP]`** tên công cụ AI & prompt tạo ảnh; (2) Làm rõ vai trò đóng góp cá nhân của Cường trong Video `Nhóm 19` (07:47); (3) Sửa lỗi `duplicate id="posterArtifact"` khi mở modal (bỏ `id` khỏi bản clone trong `app.js`); (4) Sửa chữ mồ côi `Mại` trên tiêu đề Poster (`text-wrap: balance` hoặc `max-width`); (5) Bổ sung `Đ.307` ngắn gọn ở mục 04 Poster; (6) Cân nhắc thêm nút **In/Tải riêng Poster** (chế độ `body.print-poster-only`). |
| **P1-6** | **Bài 6 & AI Disclosure** (`index.html`, `app.js`) | (1) Cập nhật chú thích **Nghị định 13/2023/NĐ-CP đã hết hiệu lực từ 01/01/2026**, thay thế bởi **Luật 91/2025/QH15** và **Nghị định 356/2025/NĐ-CP** (ban hành `31/12/2025`, hiệu lực `01/01/2026`); (2) Khôi phục đoạn dẫn nhập *"Góc nhìn đặc thù sinh viên Luật"* và cấu trúc *Hành động cụ thể* từng nguyên tắc từ `8a0f87f8`; (3) **`[CẦN SINH VIÊN CUNG CẤP]`** Thêm hộp **AI Disclosure Log cho chính Portfolio này**; (4) Sửa logic `allOpen` của nút `#expandAllPrinciples` (tính theo trạng thái thực tế `.acc-item.open`). |

### 2B. Sửa lỗi giao diện, độ tương phản (WCAG 2.1 AA), bố cục & In PDF

| ID | Tệp tác động | Việc cần làm | Tiêu chí hoàn thành |
|---|---|---|
| **P1-7** | `styles.css` | **Sửa toàn bộ lỗi tương phản Light Mode & Dark Mode:** Tạo biến màu chữ nhấn riêng cho Light Mode (ví dụ `--cyan-text: #0e7490`, `--gold-text: #92400e`, `--purple-text: #6d28d9`, `--green-text: #047857`, `--text-muted-light: #475569`) và nâng `--text-muted` Dark Mode từ `#708096` lên `#8b9bb4` (`>= 5.3:1`). Đổi nền `.navbar.scrolled` Light Mode đặc hơn (`rgba(245,247,251,0.95)`) để chữ nền không lộ qua. | **100%** cặp màu đo lại đạt **`>= 4.5:1`** (WCAG 2.1 AA) ở cả Dark và Light! |
| **P1-8** | `styles.css` | **Sửa bug CSS specificity Hero:** Đổi `.hero-frame-footer span` → `.hero-frame-footer > div > span` để `.badge-green` (`✓ Đủ minh chứng`) giữ đúng màu xanh lá ở Dark Mode. | Huy hiệu xanh đúng màu ở cả 2 theme, tương phản `>= 4.5:1`. |
| **P1-9** | `styles.css`, `index.html` | **Đồng nhất thị giác ảnh sáng × giao diện:** Cân nhắc 1 trong 2 phương án *(khuyến nghị **A**)*: **(A)** Chuyển **Light Editorial Legal** làm mặc định (rất hợp `hero-banner.jpg`, Poster & ngành Luật — vẫn giữ Dark Mode làm tùy chọn với viền/khung kem tinh tế hoặc `filter: brightness(0.92)`); hoặc **(B)** Giữ Dark Mode làm mặc định nhưng thiết kế viền sáng dịu/hiệu ứng card đồng bộ cho `hero-banner.jpg` & Poster. | Không còn cảm giác "chắp nối" giữa ảnh sáng và nền tối. |
| **P1-10** | `styles.css`, `index.html` | **Tinh chỉnh layout:** (1) Đặt lại `.chip-bottom` ra ngoài vùng đè chữ `.hero-frame-footer`; (2) Xếp lại 3 nút Hero CTA cân đối 1 dòng hoặc 2 nút chính + link phụ gạch chân; (3) Trên 6 thẻ dự án, đặt badge **`BÀI 01`** dưới ảnh hoặc thêm gradient scrim tối ở mép trên ảnh (`height: 54px`), chuyển tỉ lệ khung ảnh về `16/10` (`object-position: top center` cho Bài 1 & 2); (4) Tablet 768px: `.hero-stats` chuyển sang `grid-template-columns: repeat(2, 1fr)`; (5) Dùng `white-space: nowrap` cho badge `Mức 4` & cột `Mục tiêu` bảng Rubric; (6) Dùng `<span class="mono">` hợp lý để `D:\ThucHanh...` không gãy sau `D:`. | Sạch lỗi đè chữ & rớt dòng ở 1440 / 1280 / 1024 / 768 / 390 / 360px. |
| **P1-11** | `styles.css`, `app.js` | **Giảm cảm giác quá dài (`18,196px`) & sửa `.reveal`:** Mặc định chỉ mở Bài 1 (hoặc thu gọn dossier dạng tab/accordion với nút *"Mở tất cả 6 hồ sơ"* để rút chiều cao ban đầu xuống ~5,000–6,000px — vẫn tự bung cả 6 khi in PDF!). Với `.reveal`, dùng progressive enhancement (`html.js .reveal` và `rootMargin: "0px 0px -20px 0px"`, `threshold: 0.01`, cộng fallback tự hiện các phần tử phía trên viewport) để **không bao giờ kẹt `opacity: 0`** khi nhảy anchor hay tắt JS! | Chiều cao cuộn ban đầu gọn gàng; nhảy `#reflection`/`#contact` hoặc tắt JS vẫn đọc được 100% nội dung. |
| **P1-12** | `styles.css`, `index.html` | **Hoàn thiện `@media print` (PDF A4):** (1) Fix `.gold-text { -webkit-text-fill-color: #92400e !important; background: none !important; }`; (2) Gỡ `break-inside: avoid` khỏi `.dossier-article` (chỉ giữ trên `.info-box`, `.evidence-figure`, `tr`, `.poster-shell`) để Bài 2 & Bài 4 không tạo khoảng trống thừa; (3) Ẩn 6 thẻ tóm tắt lặp ảnh hoặc chuyển thành mục lục ngắn khi in; (4) Buộc `<details>` mở bằng thuộc tính `open` khi in; (5) Bổ sung **Checklist hoàn thiện trước khi nộp** (khôi phục từ `8a0f87f8`, đánh dấu `no-print` hoặc tách gọn). | Mở Print Preview → Lưu PDF A4 không mất chữ, không lặp ảnh 2 lần, không trang trắng bất thường. |
| **P1-13** | `README.md`, `index.html` | Cập nhật `README.md` khớp đúng kiến trúc thực tế, bổ sung hướng dẫn chạy/xuất PDF, bảng kiểm tra liên kết và **`[CẦN SINH VIÊN CUNG CẤP]`** kênh liên hệ ở `#contact` nếu muốn. Thêm số liệu chú giải thang điểm (0–100) cho biểu đồ **Radar** ở `#reflection`. | Tài liệu nhất quán 100% với website. |

---

## GIAI ĐOẠN 3 — P2: Tối ưu hiệu năng, A11y nâng cao, SEO & Bảo mật *(→ ~9.3–9.6 / 10)*

| ID | Tệp tác động | Việc cần làm | Mục tiêu đo lường |
|---|---|---|---|
| **P2-1** | `assets/*`, `index.html` | Chuyển đổi 5 ảnh sang **WebP** (giữ PNG/JPG dự phòng bằng `<picture>` nếu cần): `hero-banner.webp` (~960px wide, < 90 KB), `contract-review-art.webp` (< 90 KB), `evidence-bai4-meet.webp` (~1400px, < 100 KB), ảnh chụp PNG tối ưu lossless/WebP. Thêm `width`, `height`, `loading="lazy"` (trừ `hero-banner`), `decoding="async"`. | Tổng ảnh giảm từ **1.28 MB → < 400 KB** (`-68%+`), CLS = `0`. |
| **P2-2** | `index.html`, `styles.css`, `app.js` | (1) Gỡ độ trễ nhân tạo `#loader` (hoặc bỏ hẳn để FCP = hiển thị ngay nội dung thật); (2) Bỏ `JetBrains Mono` weight `500` không dùng & cân nhắc bỏ italic 400 nếu không cần thiết; (3) Thay `fa-brands-400.woff2` (**117 KB chỉ cho 1 icon GitHub**) bằng inline `<svg>` → tiết kiệm ~117 KB; (4) Tạm dừng `#particles-canvas` khi `document.hidden`, nhân `devicePixelRatio`, debounce `resize`. | Tổng tải trang giảm từ **~1.92 MB → < 700–850 KB**, LCP < `1.5s`, CPU rảnh khi đổi tab. |
| **P2-3** | `index.html`, `styles.css`, `app.js` | **A11y nâng cao:** Thêm `.skip-link` (*"Bỏ qua tới nội dung chính"*); bọc `.nav-menu` trong `<nav aria-label="Điều hướng chính">`; thêm `aria-label` cho `#fnExt` và `#kanbanFilter`; thêm `:focus-visible { outline: 2px solid ...; outline-offset: 2px; }`; thêm `@media (prefers-reduced-motion: reduce)` trong CSS tắt animations/blobs/transitions; cập nhật `aria-expanded` cho `#hamburger` và `aria-pressed` cho `#themeToggle`; bỏ `aria-live="polite"` khỏi `.hero-typing`; thêm **focus trap & restore focus** cho `#taskModal` và `#posterModal`; nâng các cỡ chữ `< 12px` lên `>= 0.75rem`. | Đạt chuẩn **Lighthouse Accessibility 98–100**, điều hướng bàn phím hoàn hảo. |
| **P2-4** | `index.html`, `app.js`, `styles.css` | **SEO, Bảo mật & Bảo trì:** Đổi `og:image` sang URL tuyệt đối (`https://duycuong2617-blip.github.io/portfolio-nguyen-duy-cuong/assets/...`); bổ sung `og:url`, `og:type="website"`, `twitter:card="summary_large_image"`, `<link rel="canonical">`, `<meta name="theme-color">`; thêm SRI `integrity` + `crossorigin="anonymous"` cho Font Awesome CDN; thay `taskModalBody.innerHTML` bằng `document.createElement` + `textContent`; gom 58 inline `style=` vào utility classes trong `styles.css`; đồng bộ scroll-spy `secIds` với navbar; đổi favicon emoji sang SVG monogram/cân công lý đồng nhất mọi hệ điều hành. | Bảo mật CDN, xem trước link chuẩn trên Facebook/Zalo/LinkedIn, mã sạch dễ bảo trì. |

---

## Quy trình kiểm thử nghiệm thu sau khi hoàn thành (Verification Plan)

1. **Kiểm tra liên kết:** `curl` + mở ẩn danh xác nhận 100% URL (Repo, Video, Drive Folder, 2 Docs, URL trích dẫn Bài 2, CDN) trả `200 OK` / quyền xem công khai.
2. **Kiểm tra trình duyệt & Responsive:** Kiểm tra bằng DevTools / Firefox / Chromium ở **1440×900**, **1280×720**, **1024×768**, **768×1024**, **390×844** và **360×740** trên điện thoại thật hoặc Mobile Emulation (cả Dark & Light).
3. **Lighthouse / Axe audit:** Đảm bảo Performance `>= 90`, Accessibility `>= 98`, Best Practices `>= 95`, SEO `>= 95`; 0 lỗi console; 0 `duplicate id`.
4. **Kiểm tra tương tác:** Lọc 6 bài tập, cây thư mục Bài 1, tạo tên tệp tiếng Việt có dấu, lọc hạng 12 nguồn Bài 2, chuyển tab & copy Prompt Bài 3, lọc & modal Kanban Bài 4, mở/đóng Poster modal Bài 5 (Escape + trả focus), accordion Bài 6 (mở tay rồi bấm nút tổng), đổi Dark/Light & reload giữ nguyên.
5. **Kiểm tra bản in PDF A4:** Xuất thử PDF bằng Chrome & Firefox (*Save as PDF*, bật *Background graphics*, khổ A4, lề mặc định), duyệt từng trang xác nhận font tiếng Việt, độ rõ ảnh, không mất `.gold-text`, không lặp ảnh 2 lần, không trang trắng trống.
6. **Kiểm tra nội dung pháp lý & chính tả:** Rà soát lần cuối toàn bộ số hiệu điều luật (BLLĐ 2019, LTM 2005 Đ.266/301–304/307, Luật 71/2025, 91/2025 + NĐ 356/2025, 134/2025), MSSV `25063062`, lớp `QHL4`, tên 5 thành viên và ngày tháng thực tế.

---

## Ghi chú quản trị repo trước khi bắt tay sửa mã

- Hai tệp `AUDIT.md` và `UPGRADE-PLAN.md` hiện là tệp mới chưa được git theo dõi (*untracked*) — **không có tệp mã nguồn nào bị sửa, chưa commit, chưa push**.
- Trước khi triển khai Giai đoạn 1–3, bạn nên quyết định đưa `AUDIT.md` / `UPGRADE-PLAN.md` vào `.gitignore` (nếu không muốn hiển thị công khai trên GitHub repo) hoặc lưu trữ riêng ngoài repo.
