# BÁO CÁO REDESIGN V2 — CREATIVE DIGITAL PORTFOLIO × AI TECHNOLOGY (`REDESIGN-REPORT.md`)

- **Nhánh Git:** `redesign/v2-creative-ai` *(nhánh V1 `upgrade/academic-portfolio` giữ nguyên tại `53b5c39`, `main` giữ nguyên tại `c44a737`)*
- **Backup V1:** `/home/hai/portfolio-nguyen-duy-cuong-backup-v1-20261229-232211` (`153` tệp, `18M`, tag `checkpoint-v1-20261229-232211`)
- **Backup gốc:** `/home/hai/portfolio-nguyen-duy-cuong-backup-20261229-225356` (`55` tệp, `5.7M`, tag `backup-pre-upgrade-20261229-225356`)
- **Ngày hoàn thiện:** `29/12/2026`

## 1. Vì sao phải tái thiết kế toàn diện từ V1 → V2?

Phiên bản V1 (*Modern Legal Editorial*) giải quyết đúng tính trung thực học thuật nhưng lại có cảm giác **báo cáo học thuật chuyển thành website** (`16.367` từ hiển thị mặc định, trang con cuộn dài `5.000–7.180 px`, thiếu chiều sâu thị giác và thiếu bản sắc *Công nghệ số & AI*).

V2 áp dụng nguyên tắc **Visual First, Content Second** và quy tắc **5–30–60**:
- **5 giây:** Nhận diện ngay tên **Nguyễn Duy Cường** nổi bật với typography gradient, học phần `VNU1001 · QHL4`, nền động mạng lưới nơ-ron/chòm sao và 2 CTA nam châm.
- **30 giây:** Nắm trọn 6 dự án qua **Bento Grid bất đối xứng 12 cột** (mỗi ô có preview UI/ảnh riêng và bảng màu nhấn riêng).
- **60 giây:** Mở bất kỳ dự án nào cũng gặp **ứng dụng tương tác ngay phía trên nếp gấp** (File Explorer, Query Composer, AI Prompt Playground, Workspace Kanban/Flow, Creative Studio, Responsible AI Wizard + Quiz).

**Tách biệt rõ hai sản phẩm:**
- **Website V2:** Ấn tượng, ít chữ, trực quan, giàu tương tác, dùng để trình diễn năng lực số.
- **PDF A4 (9 trang):** `docs/Portfolio-NguyenDuyCuong-25063062-QHL4.pdf` giữ bố cục học thuật gọn sạch, đầy đủ phân tích, minh chứng và danh mục tham khảo để nộp giảng viên.

## 2. Giảm mạnh mật độ văn bản hiển thị mặc định (**-77.4%**)

Đo trực tiếp số từ hiển thị mặc định trong `<main>` (loại trừ `<details>` đóng mặc định, panel ẩn và `<script>`/`<svg>`):

| Trang | V1 (từ mặc định) | V2 (từ mặc định) | Thay đổi | Chiều cao trang (1440px) |
|---|---:|---:|---:|---:|
| `index.html` | 1.122 | 605 | **-46.1%** | `4.114px` → **`2.917px`** |
| `projects/bai-1.html` | 1.491 | 349 | **-76.6%** | `6.480px` → **`1.962px`** |
| `projects/bai-2.html` | 2.285 | 692 | **-69.7%** | `6.150px` → **`2.592px`** |
| `projects/bai-3.html` | 2.443 | 233 | **-90.5%** | `6.911px` → **`1.733px`** |
| `projects/bai-4.html` | 1.609 | 198 | **-87.7%** | `5.634px` → **`1.653px`** |
| `projects/bai-5.html` | 2.696 | 506 | **-81.2%** | `7.182px` → **`2.516px`** |
| `projects/bai-6.html` | 2.049 | 455 | **-77.8%** | `5.233px` → **`3.409px`** |
| `tong-ket.html` | 1.756 | 347 | **-80.2%** | `4.892px` → **`1.957px`** |
| `tai-lieu.html` | 916 | 314 | **-65.7%** | `3.606px` → **`1.373px`** |
| **TỔNG CỘNG** | **16.367** | **3.699** | **-77.4%** | **Giảm >60% cuộn trang** |

*Toàn bộ nội dung học thuật gốc (`1/`, `2.docx`–`6.pdf`, 9 prompt, 12 nguồn kiểm chứng, 3 trường ĐH, luật 2025, minh bạch AI) **không hề bị xóa** — được chuyển vào giao diện tương tác, mục mở rộng `<details>` và bộ PDF.*

## 3. Sáu trải nghiệm số tương tác

1. **01 · Interactive File Explorer (`projects/bai-1.html`):** Cửa sổ Explorer kính mờ, chuyển đổi cây *Thực tế (17/10)* vs *Đề xuất 3 cấp*, filmstrip tua 10 ảnh gốc (`01`→`10`) đồng bộ breadcrumb + cây thư mục, công cụ tạo tên tệp ISO 8601 có kiểm tra lỗi Windows & dấu chấm thừa `.txt.`.
2. **02 · Digital Research Lab (`projects/bai-2.html`):** Thanh ghép 8 toán tử tìm kiếm (chèn chip trực tiếp + 4 mẫu từ `2.docx` + giải thích hạn chế, không tạo kết quả tìm giả), bộ lọc 12 nguồn với thanh tin cậy và cảnh báo MS Academic/URL/NXB/số kỳ.
3. **03 · AI Prompt Playground (`projects/bai-3.html` — Flagship):** Giao diện mô phỏng AI Chat Studio, rail chọn 3 tác vụ `3.docx` + mở rộng LTM 2005, chuyển *Cơ bản / Cải tiến / Nâng cao / So sánh 3 cột*, phát lại hiệu ứng mô phỏng đầu ra từ báo cáo *(ghi nhãn rõ: offline replay, không gọi API thật)*, giải mã tương tác khung `S-C-A-L-E`.
4. **04 · Digital Collaboration Workspace (`projects/bai-4.html`):** Chuyển đổi 4 chế độ app: *Kanban* (tái hiện `4.docx` + modal chi tiết) | *Timeline 7 ngày* | *Sơ đồ SVG động kết nối Trello → Drive → Docs → Discord* | *Minh chứng trực tiếp Nhóm 19* (ảnh Meet, Video `200 OK`, báo cáo trung thực 3 link `404`).
5. **05 · AI Creative Studio (`projects/bai-5.html`):** Hero xanh ô-liu tạp chí số cho *Tiêu dùng xanh*, Infographic 4 bước tái dựng HTML/CSS, thanh tỷ trọng `~35% / ~65%` tự ước tính, bộ chuyển `3A ↔ 3B` & `V1 ↔ V2`, và Poster Rà soát Hợp đồng bổ sung (Đ.307).
6. **06 · Responsible AI Experience (`projects/bai-6.html`):** **Sơ đồ ra quyết định 3 bước** cho khuyến nghị tức thì theo UEH QĐ 4002 & NĐ 356/2025, Infographic 2×3, **Mini Quiz 5 câu tương tác** *(ghi nhãn rõ: nội dung bổ sung, không phải bài tập gốc)*, thẻ so sánh ĐHQGHN/HUST/UEH và cập nhật Luật 2025.

## 4. Hệ thống thị giác & chuyển động (pure CSS/JS, 0 thư viện nặng)

- **Bảng màu kép:** Mặc định **Obsidian Midnight** (`#050811`, kính mờ, cyan phát sáng `#22D3EE`, nhấn hổ phách Luật `#F5B955`); nút chuyển sang **Architectural Light** (`#F3F5FA`, xanh cổ vịt `#0B5C73`, đồng sẫm `#7C4D07`). Toàn bộ 9/9 trang đạt **WCAG AA `>=4.5:1`** cả Dark và Light Mode.
- **Typography:** Native Vietnamese `Be Vietnam Pro` (`400–800`, tracking `-0.045em` ở Hero), `JetBrains Mono` (`400–700`) và `Lora` italic làm điểm nhấn. *(Đã kiểm tra `Space Grotesk` thiếu subset tiếng Việt nên loại bỏ.)*
- **Motion:** Hero neural constellation `<canvas>` tương tác chuột (tự tạm dừng khi cuộn qua & tắt với `prefers-reduced-motion`), Floating Glass Pill Nav + **Command Palette `⌘K`**, spotlight & 3D tilt nhẹ (`±4°`), nút nam châm `.magnetic`, marquee dừng khi hover, `@view-transition`, scroll reveal an toàn sau `html.js-ready` (không ẩn chữ khi tắt JS).

## 5. Ảnh đối chiếu V1 vs V2

- [v1-vs-v2-home.jpg](file:///home/hai/portfolio-nguyen-duy-cuong/docs/comparisons/v1-vs-v2-home.jpg) — So sánh trang chủ V1 (Editorial) vs V2 (Creative AI Portfolio).
- [v1-vs-v2-bai3.jpg](file:///home/hai/portfolio-nguyen-duy-cuong/docs/comparisons/v1-vs-v2-bai3.jpg) — So sánh Bài 3 dạng bảng dài vs AI Prompt Playground.
- [v1-vs-v2-bai1.jpg](file:///home/hai/portfolio-nguyen-duy-cuong/docs/comparisons/v1-vs-v2-bai1.jpg) — So sánh lưới 10 ảnh tĩnh vs Interactive File Explorer + Filmstrip.

## 6. Lỗi phát hiện & đã sửa trong kiểm thử V2

1. **Thanh menu kính mờ bị lộ chữ bên dưới khi cuộn:** Tăng độ mờ đục `--header-bg` (`0.88` Dark / `0.94` Light) → sạch bóng, dễ đọc.
2. **Tương phản Light Mode một số chip/nhãn hơi thấp (`3.5–4.4:1`):** Làm đậm đồng bộ bảng token Light (`--cyan: #0B5C73`, `--amber: #7C4D07`, `--ok: #065F46`, `--danger: #9F1239`, `--ink-muted: #3D4C63`) → **9/9 trang `lowL=[]`, `lowD=[]`**.
3. **Scroll reveal giữ `opacity: 0` khi tải trực tiếp & cuộn nhanh trên Bài 4:** Giảm ngưỡng `IntersectionObserver` xuống `0.01`, mở rộng `rootMargin: 160px`, gắn thêm kiểm tra `scroll`.
4. **Click Filmstrip Bài 1 chưa đồng bộ highlight ở cây thư mục trái:** Đã đồng bộ `.tree-btn.active` với `step.n`.
5. **Chữ SVG luồng 4 công cụ Bài 4 cố định màu trắng:** Đổi sang biến CSS `var(--ink)` / `var(--ink-muted)` để tương thích cả Light Mode.
6. **Lỗi gõ sót markdown (`*Tiêu dùng xanh*` ở `index.html`, `` `.txt.` `` ở `tong-ket.html`):** Đã sửa sang `<em>` / `<code>` và quét lại toàn bộ 9 tệp HTML (`0` lỗi).
