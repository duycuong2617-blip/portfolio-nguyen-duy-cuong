# BÁO CÁO AUDIT TOÀN DIỆN — PORTFOLIO KỸ THUẬT SỐ NGUYỄN DUY CƯỜNG

- **Repository:** `https://github.com/duycuong2617-blip/portfolio-nguyen-duy-cuong` (commit `c44a7378`, nhánh `main`)
- **Website trực tuyến:** `https://duycuong2617-blip.github.io/portfolio-nguyen-duy-cuong/`
- **Chủ sở hữu:** Nguyễn Duy Cường · MSSV: `25063062` · Lớp: `QHL4` · Ngành: Luật Kinh doanh · Trường Đại học Luật – ĐHQGHN
- **Ngày thực hiện audit:** 29/12/2026
- **Phạm vi:** Chỉ phân tích, kiểm thử và lập kế hoạch. **Không sửa mã nguồn, không commit, không push lên GitHub.**

> **Ghi chú minh bạch về Rubric & phương pháp kiểm thử:**
> 1. Trong yêu cầu người dùng có nhắc *"rubric đính kèm"*, nhưng **không có tệp rubric riêng** được đính kèm trong tin nhắn hoặc trong repository. Do đó báo cáo này đối chiếu trực tiếp theo **bảng Rubric 8 tiêu chí / 10.0 điểm** đang nhúng tại [index.html](file:///home/hai/portfolio-nguyen-duy-cuong/index.html#L1178-L1188), kết hợp các dấu vết yêu cầu gốc còn lại trong `README.md` và commit đầu tiên `8a0f87f8` (*"3 trang: Giới thiệu, Dự án Bài 1–6, Tổng kết"* và *"VI. Hình thức nộp bài: URL website + file PDF lưu trữ"*). Khi giảng viên/người dùng cung cấp bản rubric chi tiết đầy đủ mô tả Mức 1–4, bảng điểm có thể được tinh chỉnh chính xác hơn.
> 2. Kiểm thử trình duyệt thực tế được thực hiện trên **website live** bằng **Mozilla Firefox 162.0 headless (Marionette)**, đối chiếu HTTP/TLS bằng `curl`, và xác minh văn bản pháp luật/tài liệu tham khảo qua tìm kiếm web. **Giới hạn kỹ thuật:** Firefox headless trên desktop có chiều rộng cửa sổ tối thiểu `500px`, nên các lần đo `390×844` và `360×740` thực tế render ở `innerWidth: 500px`; cần kiểm tra lại trên điện thoại thật hoặc DevTools Mobile Emulation ở 360px/390px. Ngoài ra, `transferSize` của 2 stylesheet cross-origin (Font Awesome & Google Fonts) bị trình duyệt ẩn còn `300 B` do thiếu header `Timing-Allow-Origin`, nên dung lượng thật được đối chiếu bổ sung bằng `curl`.

---

## 1. Tóm tắt điều hành (Executive Summary)

**Điểm dự kiến hiện tại:** **`6.70 / 10.0`** *(dao động thực tế khoảng **6.5 – 7.0** tùy mức độ nghiêm khắc của giảng viên về minh chứng và trích dẫn)*.

Website live **đồng bộ hoàn toàn** với commit `c44a7378` trên GitHub (`diff` byte-by-byte giống hệt cho `index.html`, `styles.css`, `app.js`). Dự án có nền tảng thị giác ấn tượng, cấu trúc mạch lạc, các tiện ích tương tác hoạt động tốt (lọc dự án, tạo tên tệp ISO 8601, lọc 12 nguồn, so sánh Prompt, lọc/mở modal Kanban, phóng to Poster, accordion 7 nguyên tắc, đổi Dark/Light) và gắn chặt bản sắc sinh viên **Luật Kinh doanh × Gym × LegalTech**.

Tuy nhiên, dự án **chưa thể đạt 9–10 điểm** ở thời điểm hiện tại do **4 nhóm vấn đề nghiêm trọng**:

1. **Liên kết minh chứng hỏng (P0):** **3 / 4 đường dẫn Google Drive & Google Docs ở Bài 4 trả `HTTP 404`** (*không tìm thấy / không tồn tại*). Chỉ duy nhất liên kết Video nhóm (`Nhóm 19 _QHL4 Ứng dụng AI trong lĩnh vực pháp luật.mp4`) truy cập được (`HTTP 200`).
2. **Sai sót xác thực nguồn & liêm chính học thuật (P0):** Dù Portfolio nhấn mạnh nguyên tắc *"Zero Blind Citation"*, **Bài 2** lại ghi đã sử dụng **Microsoft Academic** (đã ngừng hoạt động từ **31/12/2021**), dẫn **sai tên miền** `https://phuoc-partners.com` (chính thức là `phuoc-partner.com`), **sai NXB** của 2 cuốn sách có thật (#7, #8), **sai số kỳ** nguồn #5, và có **nhiều bài báo không khớp mục lục thật** (đáng chú ý nhất là #6 *Mark Lim 2024* trên *AJLS* 11(1) và #3 *Tạp chí Luật học* 6(277)).
3. **Thiếu minh chứng thực tế & hụt nội dung sau redesign (P1):** **Bài 3** chưa có ảnh chụp/link output thật từ AI; **Bài 1** có 2 tệp `.txt.` dính dấu chấm thừa & dung lượng `0 KB`; **Bài 5** bị cắt mất bảng quy trình tạo ảnh & prompt gốc; **Bài 6** chưa cập nhật **Nghị định 13/2023/NĐ-CP đã hết hiệu lực từ 01/01/2026** (thay bằng NĐ 356/2025/NĐ-CP). Commit redesign `3c8ffb74` đã vô tình xóa nhiều nội dung tốt có sẵn ở commit đầu `8a0f87f8` (thư mục `03_DuAn_MootCourt_NghienCuu`, bảng quy chuẩn ISO 8601, bảng CRAAP, bảng quy trình 5 bước Bài 5, checklist nộp bài).
4. **Lỗi UI/UX, độ tương phản & khả năng truy cập (P1):** **Light Mode trượt nặng chuẩn WCAG 2.1 AA** (nhiều nhãn chỉ đạt **`1.54:1 – 2.37:1`**); lỗi CSS specificity làm huy hiệu `"✓ Đủ minh chứng"` ở Hero Dark Mode bị xám (`3.45:1`); lỗi `duplicate id="posterArtifact"` khi mở modal; `#loader` chặn hiển thị; tổng tải ban đầu **~1.92 MB transfer / > 2.2 MB decoded**; thiếu `<nav>`, skip link, `:focus-visible`, `prefers-reduced-motion` (CSS), và `og:image` dùng đường dẫn tương đối.

---

## 2. Kiểm kê mã nguồn, tài nguyên & lịch sử Git

### 2.1. Cấu trúc tệp hiện tại

| Tệp | Số dòng | Dung lượng giải nén | Vai trò & Nhận xét |
|---|---:|---:|---|
| [index.html](file:///home/hai/portfolio-nguyen-duy-cuong/index.html) | 1,242 | 97,233 B (22.9 KB transfer) | 8 section (Hero, About, Skills, Projects + Dossier 1–6, Workflow, Timeline, Reflection + Rubric, Contact). Có **58 thuộc tính inline `style=`**, **43 `id` tĩnh** (không trùng ở trạng thái mặc định). |
| [styles.css](file:///home/hai/portfolio-nguyen-duy-cuong/styles.css) | 1,783 | 47,077 B (10.2 KB transfer) | Dark Cyber-Glass + Light theme + Responsive + `@media print` A4. Có **28 `!important`**. |
| [app.js](file:///home/hai/portfolio-nguyen-duy-cuong/app.js) | 385 | 14,540 B (5.3 KB transfer) | Loader, toast, copy, theme toggle, mobile menu, scroll progress, typing, particles canvas, IntersectionObserver, filters, tree, filename builder, rank filter, prompt tabs, kanban modal, poster modal, accordion. |
| [README.md](file:///home/hai/portfolio-nguyen-duy-cuong/README.md) | 16 | 902 B | **Đã lỗi thời:** vẫn mô tả *"Nội dung 3 trang"* và *"Giao diện biên tập ngành Luật"* (từ bản cũ trước redesign). |
| `.nojekyll` | 0 | 0 B | Tắt Jekyll trên GitHub Pages — đúng kỹ thuật. |

### 2.2. Tài nguyên hình ảnh (`assets/`)

| Tệp | Định dạng & Kích thước gốc | Dung lượng | Kích thước hiển thị (desktop 1440px) | Số lần dùng trong HTML | Đánh giá trực quan |
|---|---|---:|---|---:|---|
| [hero-banner.jpg](file:///home/hai/portfolio-nguyen-duy-cuong/assets/hero-banner.jpg) | JPEG 1344×756 RGB | 438,697 B (428 KB) | 460×287 | 1 (+ `og:image`) | Ảnh đẹp, sạch, nhưng **nền kem sáng lệch tông** với Dark Cyber-Glass theme (hài hòa hơn hẳn ở Light Mode). Kích thước file quá nặng so với vùng hiển thị. |
| [contract-review-art.jpg](file:///home/hai/portfolio-nguyen-duy-cuong/assets/contract-review-art.jpg) | JPEG 1344×756 RGB | 429,976 B (420 KB) | 367×158 (thẻ) & 463×261 (poster) | 2 | Minh họa biên tập không chữ chất lượng cao, rất hợp Poster Bài 5; nên nén sang WebP (~60–90 KB). |
| [evidence-bai1-explorer.png](file:///home/hai/portfolio-nguyen-duy-cuong/assets/evidence-bai1-explorer.png) | PNG 1366×768 RGBA | 89,152 B (87 KB) | 367×158 (thẻ) & 1092×614 (dossier) | 2 | Ảnh thật Windows File Explorer (17/10/2026). Phát hiện **2 tệp `.txt.` có dấu chấm thừa và 0 KB**; crop trên thẻ Bài 1 để lộ nhiều nền trắng trống. |
| [evidence-bai2-report.png](file:///home/hai/portfolio-nguyen-duy-cuong/assets/evidence-bai2-report.png) | PNG 1366×768 RGB | 165,249 B (161 KB) | 367×158 (thẻ) & 536×301 (dossier) | 2 | Ảnh thật trang 1/7 PDF báo cáo ĐHQGHN. **Không hiện họ tên/MSSV** trên trang 1; badge phủ đè tiêu đề ở thẻ Bài 2. |
| [evidence-bai4-meet.jpg](file:///home/hai/portfolio-nguyen-duy-cuong/assets/evidence-bai4-meet.jpg) | JPEG 2000×1125 RGB | 187,157 B (183 KB) | 367×158 (thẻ) & 1092×614 (dossier) | 2 | Ảnh thật Google Meet tối 12/11/2026 đủ 5 thành viên. **Cả 5 người tắt mic & cam**, lộ mã phòng họp `tvh-iiir-obs`, tab LMS và badge Zalo (5+). |

### 2.3. Phát hiện quan trọng từ lịch sử Git

- Commit `8a0f87f8` (21:28 ngày 29/12/2026): Phiên bản đầu theo giao diện **sáng biên tập ngành Luật** (rất hợp `hero-banner.jpg` & `contract-review-art.jpg`), gồm 3 trang đúng yêu cầu và **có sẵn**: thư mục `03_DuAn_MootCourt_NghienCuu`, bảng giải thích ISO 8601, bảng đánh giá CRAAP, bảng quy trình 5 bước + lý do tách ảnh AI của Bài 5, đoạn dẫn nhập chi tiết Bài 6 và Checklist nộp bài mục VI.
- Commit `2b05dbce` – `3c8ffb74` (21:38): Redesign sang **Dark Cyber-Glass** 8 section (1,113 dòng HTML bị xóa), gây **thất thoát nhiều nội dung thực chất** dù giao diện bắt mắt hơn.
- Commit `cf30c44e` – `c44a7378` (21:47–21:50): Bổ sung lại báo cáo 12 nguồn Bài 2 và câu chuyện 5 bước Bài 4. Tuy nhiên, **3 liên kết Google Drive/Docs đã hỏng ngay từ commit đầu tiên `8a0f87f8`**.

---

## 3. Kết quả kiểm tra liên kết & hạ tầng bên ngoài

| Liên kết / Tài nguyên | Nguồn xuất hiện | HTTP / TLS | Kết quả xác minh thực tế |
|---|---|---|---|
| Website GitHub Pages | README / Live | `200 OK` (HTTP/2) | Đồng bộ byte-for-byte với `HEAD` (`c44a7378`), TTFB 315ms. |
| 5 ảnh `assets/*`, `styles.css`, `app.js` | HTML | `200 OK` | Tải đầy đủ, không ảnh vỡ (`naturalWidth > 0`). |
| Repo GitHub `portfolio-nguyen-duy-cuong` | `#contact` | `200 OK` | Truy cập công khai bình thường. |
| Video nhóm Drive (`1WGAnrti5B0h...`) | Hero, Bài 4, Bài 5, Contact | `200 OK` | Tiêu đề thật: **`Nhóm 19 _QHL4 Ứng dụng AI trong lĩnh vực pháp luật.mp4`** (có thể xem công khai!). |
| **Thư mục Drive nhóm** (`1H2bPQ8NK0o...`) | **Bài 4** | **`404 Not Found`** | **HỎNG** — Trang Google trả `Error 404 (Không Tìm thấy)!!1`. |
| **Google Docs: Kịch bản chung** (`1bepr0ZkTt...`) | **Bài 4** | **`404 Not Found`** | **HỎNG** — `<title>Không tìm thấy trang</title>`, thông báo tệp **không tồn tại**. |
| **Google Docs: Báo cáo từng phần** (`1CkWf0SMHn...`) | **Bài 4** | **`404 Not Found`** | **HỎNG** — `<title>Không tìm thấy trang</title>`, thông báo tệp **không tồn tại**. |
| Font Awesome 6.5.1 CDN (`cdnjs`) | `<head>` | `200 OK` | Tải thành công (102.6 KB CSS decoded), **thiếu SRI `integrity`**. |
| Google Fonts (`Be Vietnam Pro`, `JetBrains Mono`) | `<head>` | `200 OK` | Tải thành công nhưng dư weight `JetBrains Mono 500` không dùng. |
| Citation URL `https://phuoc-partners.com` | Bài 2 (`<details>` #8) | **TLS Error (`000`)** | **SAI TÊN MIỀN** (dư chữ `s`); `http://phuoc-partners.com/` trả `<title>Trang đang xây dựng</title>`. Tên miền chính thức của Phuoc & Partners là **`https://phuoc-partner.com`**. |
| Anchor nội bộ `#about`..`#reflection` | Navbar / Hero | OK | Không có anchor chết (`broken anchor targets = []`). |
| `target="_blank"` | HTML | OK | Tất cả liên kết ngoài đều có `rel="noopener noreferrer"`. |

---

## 4. Kiểm tra UI/UX, Responsive, Hiệu năng, Khả năng truy cập & In PDF

### 4.1. UI/UX & Thiết kế trực quan (đối chiếu ảnh chụp Firefox thực tế)

- **Điểm mạnh:** Phân cấp thị giác rõ ràng; card kính mờ hiện đại; bảng màu Dark Mode dịu mắt; Poster Bài 5 sắc nét; chuyển chế độ Dark/Light lưu `localStorage` hoạt động đúng; tất cả **7 nhóm tương tác** (`filter-pill`, `treeExpand/Collapse`, `fnResult`, `rank-btn`, `prompt-mode`, `kanbanFilter` + modal, `posterModal`, `accordion`) đều hoạt động chuẩn về mặt chức năng.
- **Lỗi UI/UX cụ thể:**
  1. **Mâu thuẫn thẩm mỹ giữa ảnh minh họa & nền tối:** `hero-banner.jpg` nền kem sáng chọi mạnh trên khung neon cyan/tím ở Dark Mode (nhìn ở Light Mode hài hòa hơn hẳn). Poster Bài 5 nền kem cũng tạo bước nhảy sáng đột ngột trên Dark Mode.
  2. **Overlay đè nội dung:** Trên **Hero**, chip nổi `Gym & Kỷ luật` (`.chip-bottom`) lấn vào góc trái `.hero-frame-footer`, sát ngay dưới dòng `Business Law × LegalTech × AI Ethics`. Trên **lưới 6 thẻ dự án**, badge `BÀI 02 · MỤC 2.4` và `✓ Báo cáo thật` phủ lên tiêu đề thật của trang PDF; `object-fit: cover` khung `367×158` (`2.32:1`) cắt mất phần lớn nội dung ảnh Bài 1 và Bài 4.
  3. **Bố cục bị rớt dòng xấu:**
     - Hero CTA ở desktop 1440px rớt 1 nút mồ côi (`Video nhóm (07:47)`) xuống dòng thứ 2.
     - Thẻ Bài 1 ngắt giữa đường dẫn `D:` / `\ThucHanh_NguyenDuyCuong`.
     - Tiêu đề Poster Bài 5 rớt chữ mồ côi `Mại` ở dòng 2.
     - Bảng Rubric cột `MỤC TIÊU` gãy thành `MỤC` / `TIÊU`; tên các bài gãy thành `(Bài` / `1)`.
  4. **Khoảng trống thừa & nhãn thiếu ở Bài 2:** Cột trái (`Hình 2.1`) ngắn hơn cột phải nên xuất hiện **khoảng đen rỗng khá lớn ngay dưới ảnh**; thanh biểu đồ xanh `12 nguồn` (`width: 10%`) không có chữ nhãn bên trong.
  5. **Lỗi CSS specificity ở Dark Mode:** `.hero-frame-footer span { color: var(--text-muted); }` (`0,1,1`) ghi đè `.badge-green { color: #34d399; }` (`0,1,0`), khiến huy hiệu **`✓ Đủ minh chứng`** trên ảnh Hero hiển thị **màu xám** (`#708096`, tương phản `3.45:1`) thay vì xanh lá!
  6. **Navbar nền mờ (Light Mode):** Khi cuộn qua nội dung, chữ nền (`"lặp giữa các thành viên."`) vẫn lộ rõ phía sau tên **`Nguyễn Duy Cường`** trên thanh điều hướng do `rgba(245,247,251,0.86)`.
  7. **Độ dài trang cực lớn:** `scrollHeight = 18,196 px` ở 1440×900 (~20 màn hình!). Khi toàn bộ 6 dossier mở đồng thời, người chấm phải cuộn rất xa; đồng thời 4 ảnh minh chứng bị lặp lại 2 lần (trên thẻ và trong dossier).
  8. **Lỗi `duplicate id` khi mở modal Poster:** [app.js](file:///home/hai/portfolio-nguyen-duy-cuong/app.js#L348) dùng `posterModalBody.innerHTML = src.outerHTML`, nhân đôi `id="posterArtifact"` trong DOM (`dupIdsAfterPosterModal: [["posterArtifact", 2]]`).
  9. **Hiệu ứng `.reveal` dễ kẹt ẩn:** 16 khối nội dung khởi tạo `opacity: 0` trong CSS và chỉ hiện khi `IntersectionObserver` kích hoạt (`threshold: 0.08`). Trong thử nghiệm nhảy tới `#reflection` và `#contact`, một số khối (`contact-box`, `radar-grid`) chưa kịp hiện sau `0.8s–1.0s` — và nếu JS lỗi hoặc tắt JS, **toàn bộ 16 khối sẽ biến mất vĩnh viễn**.
  10. **Lỗi trạng thái Accordion:** [app.js](file:///home/hai/portfolio-nguyen-duy-cuong/app.js#L375) dùng cờ cục bộ `allOpen = false`, không kiểm tra trạng thái thực tế của các `.acc-item` khi người dùng mở/đóng thủ công từng mục.
  11. **Icon cây thư mục Bài 1 dùng emoji thô** (`📁`, `📄`) — hiển thị không đồng đều giữa Windows/Linux/macOS và khi in PDF.
  12. **Scroll-spy lệch biên:** `secIds` trong [app.js](file:///home/hai/portfolio-nguyen-duy-cuong/app.js#L98) có 8 ID (`hero`, `about`..`contact`) nhưng navbar chỉ có 6 link.

### 4.2. Kiểm tra Responsive

| Viewport | `innerWidth` thực tế | Tràn ngang (`scrollW > innerW`) | Menu / Bố cục | Ghi chú |
|---|---:|---|---|---|
| 1440×900 | 1440 | Không | 1 dòng sạch (72px) | Hero CTA rớt nút 3 xuống dòng 2. |
| 1280×720 | 1280 | Không | 1 dòng sạch | Tương tự 1440. |
| 1024×768 | 1024 | Không | 1 dòng sạch | Các lưới chuyển 2 cột ổn. *(Ghi nhận box `bib-list` ẩn trong `<details>` báo rộng 1060px nhưng không làm tràn trang.)* |
| 768×1024 | 768 | Không | Hamburger hoạt động | **`.hero-stats` bị xếp thành 4 thanh dọc 1 cột** quá cao (chiếm hết màn hình đầu thay vì lưới `2×2`!). |
| 390×844 / 360×740 | 500 *(giới hạn headless)* | Không | Menu dropdown mở gọn | Nút `Xuất PDF` ẩn `<span>` thành hình bầu dục nhỏ hơi mất cân đối; `.table-wrap` cuộn ngang nội bộ tốt (`table` rộng ~482px). **Cần kiểm tra bổ sung ở 360px/390px thật.** |

### 4.3. Hiệu năng (Performance)

- **Timing thực tế (Firefox headless, mạng sạch):** `TTFB = 315ms`, `FCP = 822ms`, `DCL = 806ms`, `load = 1,148ms`, **thời điểm tắt `#loader` = `2,660ms`**.
- **Tổng tài nguyên (39 requests):** **`1,919.0 KB` transfer / `2,123.3 KB` decoded** *(thực tế **> 2.2 MB decoded** khi tính đủ 102.6 KB CSS Font Awesome cross-origin)*.
  - Hình ảnh (5 tệp): **1,281.0 KB** (**66.8%** tổng transfer!) — **0/5 ảnh** có `loading="lazy"`, **0/5 ảnh** có `width`/`height` (nguy cơ CLS), chưa dùng WebP/AVIF hay `srcset`.
  - Webfonts & icon fonts: **599.8 KB** transfer / **688.7 KB** decoded!
    - `fa-solid-900.woff2` (156.5 KB) + `fa-brands-400.woff2` (**117.4 KB chỉ để vẽ duy nhất 1 icon GitHub** ở `#contact`!).
    - Google Fonts tải cả 6 weight `Be Vietnam Pro` (kể cả `italic` 400 × 3 subsets) + `JetBrains Mono` (weight `500` **chưa từng dùng**, trạng thái `unloaded`!).
- **Tải render & CPU:**
  - `#loader` chủ động giữ màn che `350ms` sau `load` (fallback `1800ms`) — ảnh chụp ngay sau `load` chỉ thấy `<NDC.Law /> LOADING DIGITAL PORTFOLIO`, làm giảm trải nghiệm tải lần đầu và chỉ số LCP thực tế.
  - `#particles-canvas` chạy vòng lặp `requestAnimationFrame` **O(n²)** vô hạn (kể cả khi ẩn tab `document.hidden`), chưa nhân `devicePixelRatio` và không debounce `resize`.
  - 3 khối `.blob` dùng `filter: blur(95px)` kèm animation 22s tốn GPU trên thiết bị yếu/mobile.

### 4.4. Khả năng truy cập (Accessibility — WCAG 2.1 AA)

#### Đo tương phản màu sắc thực tế (chuẩn AA: văn bản thường `>= 4.5:1`, cỡ lớn `>= 3.0:1`)

- **Dark Mode (mặc định) — đa số đạt, còn 2 lỗi nhỏ:**
  - `.hero-frame-footer .badge-green` (`✓ Đủ minh chứng`): **`3.45:1` ✗** (do bug CSS specificity biến thành màu xám!).
  - `.field label` & `.resource-card small`: **`4.29:1` ✗** (sát ngưỡng, do `--text-muted: #708096`).
- **Light Mode — TRƯỢT NẶNG ở hầu hết nhãn nhấn & badge:**

| Bộ chọn CSS | Foreground / Background (Light) | Tỷ lệ | Chuẩn 4.5:1 |
|---|---|---:|---|
| `.goal-item.gold small` | `rgb(245,185,66)` / `rgb(239,239,241)` | **`1.54:1`** | **✗ Rất kém** |
| `.score-pill small` & `.info-box.gold strong.lbl` | `rgb(245,185,66)` / `rgb(252,243,227)` | **`1.60:1`** | **✗ Rất kém** |
| `.hero-badge` & `.section-label` | `rgb(6,182,212)` / `rgb(210,230,236)` | **`1.88:1`** | **✗ Rất kém** |
| `.goal-item small` & `.builder-out code` | `rgb(6,182,212)` / `rgb(239,239,241)` & `rgb(16,185,129)` / `rgb(221,238,233)` | **`2.11:1`** | **✗ Rất kém** |
| `.info-box strong.lbl` | `rgb(6,182,212)` / `rgb(243,244,245)` | **`2.20:1`** | **✗ Kém** |
| `.tl-date` | `rgb(6,182,212)` / `rgb(248,248,249)` | **`2.29:1`** | **✗ Kém** |
| `.goal-item.purple small` | `rgb(167,139,250)` / `rgb(239,239,241)` | **`2.37:1`** | **✗ Kém** |
| `.nav-brand-text span` | `rgb(100,116,139)` / `rgb(227,229,233)` | **`3.77:1`** | **✗ Không đạt** |
| `.badge-red` | `rgb(190,18,60)` / `rgb(239,192,205)` | **`3.92:1`** | **✗ Không đạt** |
| `.footer p` | `rgb(100,116,139)` / `rgb(233,235,239)` | **`3.99:1`** | **✗ Không đạt** |
| `.k-meta`, `.badge-gold`, `.field label`, `.resource-card small`, `.badge-cyan` | Các sắc thái muted/nhấn | **`4.20–4.38:1`** | **✗ Dưới chuẩn** |

*(Lưu ý kỹ thuật: công cụ đo báo `.btn-gold` Dark Mode = `1.03:1` là **dương tính giả** do nút dùng `background-image: linear-gradient(...)` thay vì `background-color`; quan sát ảnh chụp `desktop_dark_bai5.png` cho thấy chữ `#111827` trên nền vàng cam rõ nét.)*

#### Các lỗi A11y khác
- **Thiếu skip link** (`Bỏ qua tới nội dung chính`).
- **Thiếu thẻ `<nav aria-label="...">`** bao quanh `.nav-menu`.
- **2 điều khiển form thiếu nhãn (`label`/`aria-label`):** `#fnExt` (chọn đuôi tệp Bài 1) và `#kanbanFilter` (lọc thành viên Bài 4).
- **Không có `:focus-visible` / `:focus` tùy chỉnh** trong `styles.css`.
- **Thiếu `@media (prefers-reduced-motion: reduce)`** trong `styles.css` (chỉ JS particles có kiểm tra; blobs, `pulse-dot`, `chipBob`, `typing-cursor`, smooth scroll vẫn chạy).
- **`#hamburger` thiếu `aria-expanded`**, **`#themeToggle` thiếu `aria-pressed`**.
- **`.hero-typing` gắn `aria-live="polite"`** khiến trình đọc màn hình đọc liên tục từng ký tự gõ (`S`, `Si`, `Sin`...).
- **Modal (`#taskModal`, `#posterModal`) thiếu quản lý tiêu điểm (focus trap & trả focus về nút kích hoạt khi đóng)**.
- **Hơn 25 quy tắc CSS có `font-size < 12px` (`0.66rem – 0.74rem`)**, khó đọc trên màn hình nhỏ hoặc bản in.

### 4.5. SEO, Bảo mật & In PDF A4

- **SEO/Chia sẻ mạng xã hội:**
  - `og:image` dùng đường dẫn tương đối (`assets/hero-banner.jpg`) — **lỗi preview trên Facebook/Zalo/LinkedIn** (cần URL tuyệt đối).
  - Thiếu `og:url`, `og:type`, `twitter:card`, `link[rel="canonical"]`, `theme-color`.
- **Bảo mật:**
  - Link CDN Font Awesome 6.5.1 **thiếu `integrity` (SRI)** và `crossorigin="anonymous"`.
  - [app.js](file:///home/hai/portfolio-nguyen-duy-cuong/app.js#L328) dùng `taskModalBody.innerHTML = ...` nội suy `dataset.*` (hiện là dữ liệu tĩnh nên rủi ro thấp, nhưng dùng DOM API/`textContent` chuẩn an toàn hơn).
- **In PDF (`@media print`):**
  - `.gold-text` **không có override `-webkit-text-fill-color`** như `.gradient-text` → nguy cơ mất chữ `"AI-Literate Future"` khi in PDF!
  - `.dossier-article` kết hợp `break-inside: avoid` + `break-before: page` trong khi Bài 2 & Bài 4 dài hơn 1 trang A4 → dễ tạo khoảng trắng lớn hoặc cắt trang lỗi.
  - In cả 6 project cards **và** cả 6 dossier đầy đủ làm lặp lại toàn bộ 4 ảnh minh chứng 2 lần trong PDF.

---

## 5. Rà soát chi tiết cả 6 bài tập (Nội dung, Minh chứng, Chức năng)

### Bài 1 · Mục 1.4 — Quản lý tệp tin và thư mục khoa học
- **Hiện có:** Ảnh thật `evidence-bai1-explorer.png` (17/10/2026), cây thư mục 3 cấp tương tác (`Mở hết`/`Thu gọn`), bộ tạo tên tệp tự động (`stripVN` chuyển tiếng Việt có dấu sang `PascalCase` không dấu chính xác).
- **Vấn đề phát hiện:**
  - **Trong ảnh minh chứng thật:** 2 tệp `DiChuyen.txt.` và `GhiChuQuanTrong.txt.` có **dấu chấm thừa sau `.txt`** và dung lượng **`0 KB` (0 bytes)**; thư mục `TaiLieu` không hiển thị nội dung bên trong (chưa minh chứng được thao tác di chuyển/phân loại tệp có nội dung thực).
  - **Khuyết số thư mục `03_`:** Cây chuẩn hóa đi từ `00_`, `01_`, `02_` rồi nhảy thẳng tới `04_PhatTrienBanThan_Gym`, `99_` (do commit redesign xóa mất `03_DuAn_MootCourt_NghienCuu` của bản đầu `8a0f87f8`).
  - **Thiếu giải thích chi tiết:** Chỉ ghi nhãn `ISO 8601` và `Backup 3-2-1`, bị cắt mất bảng giải nghĩa từng thành phần tên tệp và mô tả quy tắc sao lưu 3 bản – 2 phương tiện – 1 ngoại vi.
  - **Chức năng/A11y:** `#fnExt` thiếu `aria-label`; ngày mặc định hardcode `2026-12-29`; chưa có nút kiểm tra/gợi ý độ dài tên tệp hoặc nhãn `DRAFT`.

### Bài 2 · Mục 2.4 — Tìm kiếm học thuật & đánh giá nguồn tin (12 nguồn)
- **Hiện có:** Ảnh thật trang 1/7 báo cáo ĐHQGHN, 4 thẻ truy vấn có nút Copy, 4 thẻ phát hiện bám sát BLLĐ 2019, bảng 12 nguồn lọc theo nhóm hạng (`5 / 3 / 4 / 12` hoạt động chuẩn), `<details>` danh mục 13 tài liệu.
- **Vấn đề NGHIÊM TRỌNG về xác thực nguồn & liêm chính học thuật:**
  1. **Microsoft Academic đã ngừng hoạt động từ 31/12/2021** — nhưng dòng 578 lại ghi là CSDL đã dùng cho báo cáo tháng 10/2026!
  2. **URL sai tên miền (dòng 738):** `https://phuoc-partners.com` (dư `s`, lỗi TLS, HTTP trả `"Trang đang xây dựng"`). Domain thật: `https://phuoc-partner.com`.
  3. **Nguồn #6 (`Lim, M. 2024`, *Asian Journal of Law and Society*, 11(1), pp. 78–95):** Số 11(1) tháng 3/2024 trên Cambridge Core là số chuyên đề *“Crime and Punishment in Greater China”* (các bài từ trang 1–69 về Macao, Hong Kong, Taiwan, Trung Quốc) — **không tìm thấy bài báo của Mark Lim về Teleworking ở Đông Nam Á**.
  4. **Nguồn #3 (`Trần Văn Nam, 2023`, *Tạp chí Luật học*, 6(277), tr. 50–62):** Mục lục chính thức số 6(277) trên `hlu.edu.vn` gồm các bài khác (Quang Đức/Thị Hà, Minh Thùy/Hải Giang, Trần Thị Hiền, Quang Vinh, Thanh Hiếu) — **không khớp bài của Trần Văn Nam**.
  5. **Nguồn #5 (`Đỗ Ngân Bình, 2021`, *Tạp chí Nhà nước và Pháp luật*, 8(390), tr. 34–42):** Thực tế số **390** thuộc **Số 10/2020** (không phải Số 8/2021; số 8/2020 là số 388). *TS. Đỗ Ngân Bình là chuyên gia có thật tại ĐH Luật Hà Nội, nhưng số kỳ tạp chí bị lệch.*
  6. **Nguồn #7 (`Nguyễn Hữu Chí & Nguyễn Văn Bình, 2021`, *Bình luận khoa học BLLĐ 2019*):** Sách có thật, nhưng **sai NXB** — ghi `NXB CTQG Sự thật`, thực tế xuất bản bởi **NXB Tư pháp**.
  7. **Nguồn #8 (`ĐH Luật Hà Nội, 2022`, *Giáo trình Luật Lao động VN*):** Sách có thật (2 tập), nhưng **sai NXB** — ghi `NXB Tư pháp`, thực tế xuất bản bởi **NXB Công an nhân dân**.
  8. **Các nguồn #1 (`Nguyễn Thị Hoa, 2022`, *NCLP* 15(463)), #2 (`Lê Thị Châu, 2023`, *KHPLVN* 4(164)), #4 (`Phạm Minh Tuấn, 2022`, *LĐ&XH* 672), #11 (`Bùi Sỹ Lợi, 2022`):** *Chưa xác minh khớp trên mục lục trực tuyến* — bắt buộc sinh viên đối chiếu lại tệp PDF gốc/DOI/trang tạp chí! *(Riêng BLLĐ 45/2019/QH14, NĐ 145/2020/NĐ-CP và báo cáo ILO 2021 là **nguồn thật, chuẩn xác**.)*
- **Lưu ý khác ở Bài 2:**
  - Chưa có liên kết xem/tải tệp **PDF 7 trang gốc**; ảnh trang 1 không hiển thị tên/MSSV.
  - Ghi `"6 toán tử"` nhưng hiển thị **4 thẻ truy vấn** (lồng 8 ký hiệu: `" "`, `site:`, `filetype:`, `intitle:`, `OR`, `( )`, `-`, `after:`).
  - Biểu đồ thanh `~46%`, `~20%` **không kèm số lượng kết quả thực đo** và bỏ mất chữ *"minh họa"* so với commit đầu `8a0f87f8` — dễ bị hiểu nhầm là số liệu bịa.
  - Thẻ ngoài gắn nhãn `CRAAP`, nhưng bảng đánh giá bên trong đã bị thay bằng 5 tiêu chí khác mà không còn đối chiếu CRAAP.
  - `<details>` ghi `"12 mục nguồn / 13 văn bản"`, không ghi chuẩn trích dẫn (Harvard?), số TT trong bảng xếp hạng không liên kết chéo với `<ol>`.

### Bài 3 · Mục 3.4 — Prompt Engineering cho học tập Luật Thương mại
- **Điểm mạnh:** Kiến thức pháp lý lõi **chính xác**: Điều 301 LTM 2005 (trần phạt 8% tính trên **phần nghĩa vụ bị vi phạm** → 20% × 1 tỷ = 200 triệu → tối đa **16 triệu**, không phải 80 triệu), Điều 302–304 (bồi thường thiệt hại), Điều 307 (áp dụng đồng thời khi có thỏa thuận phạt vi phạm). Chế độ chuyển tab so sánh hoạt động mượt.
- **Vấn đề phát hiện:**
  - **Thiếu hoàn toàn minh chứng output thật từ AI:** Không có ảnh chụp màn hình hoặc link chia sẻ cuộc hội thoại ChatGPT/Gemini — chỉ là tóm tắt tự thuật *"Kết quả:"*. Không thể chứng minh Prompt C.R.A.F.T. thực sự tạo ra bảng 5 tiêu chí và 3 bẫy đề thi như mô tả!
  - Không ghi **công cụ AI, phiên bản model, ngày thực nghiệm**.
  - Nhãn khung `[Role] [Context] [Task] [Format] [Constraint]` chưa nhất quán với chữ viết tắt **`C.R.A.F.T.`** và chưa giải nghĩa từ viết tắt.
  - Thiếu **nút Copy Prompt**; chưa nhắc ngoại lệ trần 8% (Điều 266 LTM 2005 — dịch vụ giám định sai).

### Bài 4 · Mục 4.4 — Hợp tác trực tuyến (Nhóm 5 thành viên QHL4)
- **Điểm mạnh:** Ảnh thật Google Meet (`12/11/2026`, `22:12`) có đúng 5 người khớp bảng phân công & MSSV (`25063065`, `25063057`, `25063069`, `25063061`, `25063062`); Video nhóm (`Nhóm 19`) hoạt động `HTTP 200`; Kanban tương tác + modal + 5 bước thực hiện + 3 khó khăn & bài học chân thực.
- **Vấn đề phát hiện:**
  - **3 / 4 liên kết Google Drive / Docs trả `HTTP 404`** (Folder Drive, Kịch bản chung, Báo cáo từng phần) — **lỗi nghiêm trọng nhất** khiến giảng viên không thể chấm minh chứng làm việc nhóm thực tế!
  - Chưa ghi tên chính thức **"Nhóm 19"** (có trong tên tệp video Drive) trên website.
  - Ảnh Meet cả **5 thành viên đều tắt mic và tắt cam**, đồng thời để lộ **mã phòng họp `tvh-iiir-obs`**, tab hệ thống đào tạo và biểu tượng Zalo (`5+`).
  - Bảng Kanban dùng cột theo phần (`PHẦN 1 & 2`..`PHẦN 5 · CHỐT`) thay vì trạng thái luồng công việc (`Backlog / Doing / Review / Done`), thiếu ảnh **Version History / bình luận cộng tác** và giải thích **phân quyền RBAC trên Drive**.
  - Dung lượng clip các thành viên chênh lệch bất thường: `7 MB` (Diệp) vs `986.9 MB` (Thế Cường), tổng **`1,255 MB (~1.23 GB)`** — cần ghi chú lý do (clip thô 4K chưa nén hay lỗi ghi nhầm đơn vị) nếu đúng dữ liệu thật.
  - `#kanbanFilter` thiếu `<label>`/`aria-label`.

### Bài 5 · Mục 5.4 — Sáng tạo nội dung số hỗ trợ bởi AI (Poster + Video 07:47)
- **Điểm mạnh:** Poster thiết kế tinh tế, tách biệt tranh AI không chữ (`contract-review-art.jpg`) với lớp typography HTML/CSS sắc nét (giải quyết triệt để lỗi dấu tiếng Việt của AI tạo ảnh). Nội dung 5 điểm rà soát hợp đồng chính xác, có nhãn minh bạch AI. Video nhóm `07:47` truy cập được.
- **Vấn đề phát hiện:**
  - Redesign `3c8ffb74` đã **cắt mất bảng quy trình sản xuất 5 bước, công cụ AI sử dụng, lý do thiết kế tránh lỗi dấu & prompt tạo ảnh gốc**.
  - Chưa ghi rõ **tên công cụ AI tạo ảnh** cho `contract-review-art.jpg` và `hero-banner.jpg`.
  - Video `07:47` trùng lặp với Bài 4 nhưng chưa phân định rõ **phần đóng góp cá nhân của Nguyễn Duy Cường** (Phần 5: Kết luận & Định hướng) so với sản phẩm nhóm.
  - Không có nút **tải/xuất riêng Poster (PNG/PDF)**; modal phóng to bị **`duplicate id="posterArtifact"`**; tiêu đề rớt chữ mồ côi `Mại`.
  - Mục 04 trên Poster nên bổ sung ngắn gọn `Đ.307` để đồng bộ với Bài 3.

### Bài 6 · Mục 6.4 — 7 Nguyên tắc sử dụng AI có trách nhiệm
- **Điểm mạnh:** Bám sát nghề luật (*Mata v. Avianca*, ẩn danh hóa NDA, *Human-in-the-Loop*), kiểm chứng đúng 3 đạo luật năm 2025:
  - **Luật Trí tuệ nhân tạo `134/2025/QH15`** — ban hành `10/12/2025`, hiệu lực `01/03/2026` ✓
  - **Luật Bảo vệ dữ liệu cá nhân `91/2025/QH15`** — thông qua `26/06/2025`, hiệu lực `01/01/2026` ✓
  - **Luật Công nghiệp công nghệ số `71/2025/QH15`** — thông qua `14/06/2025`, hiệu lực `01/01/2026` ✓
- **Vấn đề phát hiện:**
  - **Viện dẫn Nghị định hết hiệu lực (P1):** Dòng 978 và 1011 vẫn nhắc **`Nghị định 13/2023/NĐ-CP`** như văn bản hiện hành mà **không ghi chú đã hết hiệu lực từ 01/01/2026**, được thay thế bởi **Luật 91/2025/QH15** và **Nghị định 356/2025/NĐ-CP** (ban hành `31/12/2025`, hiệu lực `01/01/2026`).
  - **Mâu thuẫn nội tại:** Cam kết *"Không trích dẫn mù"* ở Bài 6 nhưng chưa kiểm chứng sạch trích dẫn ở Bài 2.
  - **Thiếu AI Disclosure Log cho chính Portfolio:** Chưa minh bạch công cụ AI nào đã hỗ trợ viết code HTML/CSS/JS, redesign và tạo 2 ảnh `hero-banner.jpg` / `contract-review-art.jpg`.
  - Commit redesign làm mất đoạn dẫn nhập *"Góc nhìn đặc thù sinh viên Luật"* và các ví dụ/hành động cụ thể từng nguyên tắc từ commit `8a0f87f8`.

---

## 6. Đối chiếu Rubric & Chấm điểm dự kiến

*(Đối chiếu theo bảng 8 tiêu chí / 10.0 điểm trong [index.html](file:///home/hai/portfolio-nguyen-duy-cuong/index.html#L1178-L1188) do không có tệp rubric rời đính kèm.)*

| # | Tiêu chí | Trọng số | Tự chấm trên web | **Dự kiến Audit** | Căn cứ chấm điểm & Khoảng hụt chính |
|---|---|---:|---:|---:|---|
| 1 | **Thiết kế & cấu trúc** | 3.0 | Mức 4 | **2.20 / 3.0** | Đẹp, tương tác tốt, có Dark/Light & print A4; **trừ 0.80** do Light Mode trượt nặng WCAG AA (`1.54–4.38:1`), bug badge Hero xám, `chip-bottom` đè viền, ảnh sáng lệch nền tối, trang quá dài (18,196px), nặng 1.92MB/39req, `#loader` chặn FCP/LCP, `.reveal` dễ kẹt ẩn, thiếu a11y (`<nav>`, skip link, labels, `:focus-visible`, reduced-motion), `duplicate id`, `.gold-text` in PDF, `og:image` tương đối, mất checklist & lệch `README.md`. |
| 2 | **Quản lý tệp (Bài 1)** | 1.0 | Mức 4 | **0.65 / 1.0** | Ảnh thật + cây 3 cấp + filename builder chuẩn; **trừ 0.35** do 2 tệp `.txt.` dính dấu chấm & 0 KB, `TaiLieu` trống, khuyết `03_`, mất bảng giải nghĩa ISO 8601 & quy trình sao lưu 3-2-1. |
| 3 | **Tìm kiếm & đánh giá (Bài 2)** | 1.0 | Mức 4 | **0.45 / 1.0** | Báo cáo thật 7 trang, cú pháp boolean đúng, lọc 12 nguồn mượt; **trừ 0.55** do Microsoft Academic (ngừng 2021), sai URL `phuoc-partners.com`, sai NXB #7/#8, sai số kỳ #5, #6 & #3 không khớp mục lục thật, chưa xác minh #1/#2/#4/#11, thiếu PDF gốc, số `%` không ghi chú minh họa, mất bảng CRAAP. |
| 4 | **Viết Prompt (Bài 3)** | 1.0 | Mức 4 | **0.65 / 1.0** | Pháp lý LTM 2005 chính xác (16tr vs 80tr), so sánh trực quan, giải thích LLM tốt; **trừ 0.35** do **không có ảnh/link output thật từ AI**, không ghi model/ngày, nhãn `C.R.A.F.T.` lệch, thiếu Copy Prompt & ngoại lệ Đ.266. |
| 5 | **Hợp tác trực tuyến (Bài 4)** | 1.0 | Mức 4 | **0.55 / 1.0** | Ảnh Meet thật 5 người, Video `Nhóm 19` sống (`200 OK`), Kanban + bảng phân công + 5 bước; **trừ 0.45** do **3/4 link Drive/Docs bị `404`**, ảnh Meet tắt mic/cam + lộ mã phòng, thiếu bằng chứng Version History/RBAC, chênh lệch dung lượng `7MB` vs `986.9MB`. |
| 6 | **Sáng tạo AI (Bài 5)** | 1.0 | Mức 4 | **0.70 / 1.0** | Poster sắc nét, tách ảnh AI không chữ, có video Canva; **trừ 0.30** do mất bảng quy trình 5 bước & prompt gốc, thiếu phân định đóng góp cá nhân trong video, không có tải riêng Poster, lỗi `duplicate id`, rớt chữ `Mại`. |
| 7 | **AI có trách nhiệm (Bài 6)** | 1.0 | Mức 4 | **0.75 / 1.0** | 7 nguyên tắc gắn nghề luật, đúng 3 luật 2025; **trừ 0.25** do viện dẫn NĐ 13/2023 chưa chú thích hết hiệu lực từ 01/01/2026 (thay bởi NĐ 356/2025), mâu thuẫn với lỗi nguồn Bài 2, thiếu AI Disclosure Log của chính Portfolio. |
| 8 | **Tổng kết & đánh giá** | 1.0 | Mức 4 | **0.75 / 1.0** | Ẩn dụ Gym × Luật chân thực, có Radar & định hướng rõ; **trừ 0.25** do tự chấm "Mức 4" toàn bộ 8/8 thiếu phản biện khách quan, thiếu ngày trên Timeline Bài 2–3, Radar thiếu chú thích thang đo. |
| | **TỔNG CỘNG** | **10.0** | **8/8 Mức 4** | **`6.70 / 10.0`** | **Mục tiêu nâng cấp khả thi: `9.0 – 9.6 / 10.0`** sau khi xử lý P0 + P1 + P2 (và sinh viên cung cấp dữ liệu minh chứng thật). |

---

## 7. Phân loại vấn đề theo mức độ ưu tiên

### P0 — Nghiêm trọng / Chặn điểm cao (Cần sửa ngay trước khi nộp)
1. **Bài 4:** 3 / 4 liên kết Google Drive/Docs trả **`HTTP 404`** (Folder Drive, Kịch bản chung, Báo cáo từng phần).
2. **Bài 2:** Nghi vấn trích dẫn sai / không xác minh được (**#6 Mark Lim 2024**, **#3 Trần Văn Nam 2023**, **#5 Đỗ Ngân Bình sai số kỳ**, **#7/#8 sai NXB**, chưa xác minh #1/#2/#4/#11); ghi dùng **Microsoft Academic** (đã đóng 31/12/2021); sai domain **`phuoc-partners.com`**.
3. **Rubric tự đánh giá:** Đang ghi "Mức 4" cho cả 8/8 tiêu chí dù còn link chết và trích dẫn chưa sạch → làm giảm uy tín học thuật.

### P1 — Quan trọng / Ảnh hưởng trực tiếp đến chất lượng & WCAG
4. **Bài 3:** Bổ sung **minh chứng output thật từ AI** (ảnh chụp/link), ghi rõ công cụ/model/ngày thực hiện, nút Copy Prompt, sửa lệch chữ `C.R.A.F.T.` & nhắc ngoại lệ Đ.266.
5. **Bài 1:** Làm rõ/bổ sung minh chứng thao tác tệp có nội dung (không phải 0 KB / không dấu chấm thừa `.txt.`), khôi phục thư mục `03_`, khôi phục bảng quy chuẩn ISO 8601 & chiến lược sao lưu 3-2-1.
6. **Bài 2:** Gắn PDF báo cáo 7 trang gốc (hoặc ảnh trang có tên/MSSV), bổ sung số liệu kết quả thực đo hoặc ghi rõ `"minh họa"`, khôi phục bảng **CRAAP**, xóa khoảng trống dưới Hình 2.1, sửa nhãn thanh `12 nguồn`.
7. **Bài 5:** Khôi phục bảng quy trình 5 bước, công cụ AI & prompt gốc, phân tách đóng góp cá nhân trong video `Nhóm 19`, thêm xuất Poster riêng, sửa rớt chữ `Mại`.
8. **Bài 6:** Cập nhật hiệu lực **NĐ 13/2023/NĐ-CP → NĐ 356/2025/NĐ-CP (01/01/2026)**, khôi phục ví dụ/hành động cụ thể từng nguyên tắc, bổ sung **AI Disclosure Log** cho toàn bộ Portfolio.
9. **Tương phản Light Mode (WCAG 2.1 AA):** Sửa 12+ nhóm selector đang trượt nặng (`1.54:1 – 4.38:1`), sửa bug CSS `.hero-frame-footer span` đè `.badge-green` (`3.45:1`) và navbar nền mờ Light Mode lộ chữ.
10. **In PDF A4 & `.reveal`:** Thêm fix `.gold-text` trong `@media print`, tránh `break-inside: avoid` trên dossier quá 1 trang, tránh nhân đôi ảnh khi in, không để `.reveal` khóa `opacity: 0` vô hạn khi nhảy anchor/tắt JS.
11. **Lỗi DOM & layout nhìn thấy:** Sửa `duplicate id="posterArtifact"`, `.chip-bottom` đè viền Hero, nút Hero CTA rớt mồ côi, badge đè tiêu đề PDF ở card Bài 2, `.hero-stats` xếp 1 cột ở tablet 768px, bảng Rubric gãy từ xấu.
12. **Đồng bộ chủ đề & tài liệu:** Cân nhắc thống nhất bảng màu giữa ảnh biên tập sáng (`hero-banner.jpg`, Poster) và nền web, khôi phục **Checklist nộp bài**, cập nhật **`README.md`**.

### P2 — Tối ưu hóa / Đánh bóng để chạm 9.3–9.8
13. **Hiệu năng:** Nén 5 ảnh sang WebP + `srcset`, thêm `width`/`height` & `loading="lazy"`, loại bỏ `#loader` trì hoãn nhân tạo, bỏ `JetBrains Mono 500`, thay `fa-brands` (117 KB cho 1 icon GitHub) bằng inline SVG, tạm dừng particles khi `document.hidden` + hỗ trợ `devicePixelRatio` + debounce `resize`.
14. **Accessibility nâng cao:** Thêm skip link, `<nav aria-label>`, nhãn cho `#fnExt` và `#kanbanFilter`, `:focus-visible`, `@media (prefers-reduced-motion: reduce)`, `aria-expanded` cho `#hamburger`, `aria-pressed` cho `#themeToggle`, bỏ `aria-live="polite"` khỏi typing text, focus trap cho 2 modal, nâng các cỡ chữ `< 12px` lên tối thiểu `0.75rem–0.8rem`.
15. **SEO / Bảo mật / Mã sạch:** Đổi `og:image` sang URL tuyệt đối, thêm `canonical` + `og:url` + `og:type` + `twitter:card` + `theme-color`, thêm SRI `integrity` cho Font Awesome CDN, bỏ `innerHTML` ở modal Kanban (`textContent`), sửa biến `allOpen` của accordion, thay emoji cây thư mục bằng icon đồng bộ, thu gọn 58 inline `style=`, che/cắt gọn mã phòng Meet `tvh-iiir-obs` & Zalo (5+) nếu muốn bảo vệ quyền riêng tư nhóm (trên bản sao, giữ bản gốc đối chiếu).

---

## 8. Ảnh chụp kiểm thử (lưu tạm ngoài repo)

Các ảnh chụp kiểm thử thực tế bằng Firefox 162.0 headless được lưu tại thư mục scratch để giữ nguyên trạng repository:
- `desktop_dark_hero.png`, `desktop_light_hero.png`
- `desktop_dark_about.png`, `desktop_dark_projects.png`
- `desktop_dark_bai1.png` .. `desktop_dark_bai6.png`, `desktop_light_bai5.png`
- `reflection_direct.png`, `reflection_radar.png`, `desktop_dark_reflection.png`, `desktop_dark_contact.png`
- `tablet_dark_hero.png`, `mobile_dark_hero.png`, `mobile_dark_menu.png`, `mobile_dark_bai2.png`
- `browser_audit.json` *(dữ liệu DOM, resource timing, font, contrast, interactive & responsive)*

*(Đường dẫn: `/home/hai/.gemini/antigravity-cli/brain/fd0b4a5a-7a91-4946-953b-230af198d67a/scratch/`)*
