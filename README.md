# Creative Digital Portfolio & AI — Nguyễn Duy Cường

- **Sinh viên:** Nguyễn Duy Cường (`MSSV: 25063062` · Lớp `QHL4`)
- **Học phần:** `VNU1001` — Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo
- **Chuyên ngành:** Luật Kinh doanh — Trường Đại học Luật, Đại học Quốc gia Hà Nội
- **Live site (bản gốc `main`):** https://duycuong2617-blip.github.io/portfolio-nguyen-duy-cuong/

## Các nhánh Git hiện có (bảo toàn 3 mốc an toàn)

| Nhánh | Tag sao lưu | Mô tả |
|---|---|---|
| `main` @ `c44a737` | `backup-pre-upgrade-20261229-225356` | Phiên bản gốc ban đầu |
| `upgrade/academic-portfolio` @ `53b5c39` | `checkpoint-v1-20261229-232211` | **V1** — *Modern Legal Editorial* |
| **`redesign/v2-creative-ai`** *(hiện tại)* | — | **V2** — *Creative Digital Portfolio × AI Technology* (6 ứng dụng tương tác, `-77.4%` chữ mặc định) |

## Trải nghiệm số V2

- `index.html` — Hero nền động neural mesh + Bento Grid 12 cột + Command Palette (`⌘K`) + Dark/Light Mode.
- `projects/bai-1.html` — **Interactive File Explorer** (10 ảnh thật `1/`, filmstrip, ISO 8601 builder).
- `projects/bai-2.html` — **Digital Research Lab** (trình ghép 8 toán tử, lọc 12 nguồn & kiểm chứng độc lập).
- `projects/bai-3.html` — **AI Prompt Playground** (mô phỏng AI Chat Studio 3×9 Prompt gốc, Diff 3 cột, `S-C-A-L-E`).
- `projects/bai-4.html` — **Collaboration Workspace** (Kanban, Timeline 7 ngày, SVG động 4 công cụ, `Nhóm 19`).
- `projects/bai-5.html` — **AI Creative Studio** (*Tiêu dùng xanh*, Infographic tái dựng, `3A↔3B`, `V1↔V2`, Poster bổ sung).
- `projects/bai-6.html` — **Responsible AI Experience** (Decision Wizard 3 bước, Mini Quiz 5 câu bổ sung, Luật 2025).
- `tong-ket.html` — Hành trình 6 kỹ năng, lộ trình 3 giai đoạn, Rubric trung thực & AI Disclosure.
- `tai-lieu.html` — Trung tâm tải **PDF Portfolio A4 (9 trang)** & **5 báo cáo PDF gốc (41 trang)**.

## Xem trước cục bộ

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

Mở `http://127.0.0.1:4173/` (nhấn `⌘K` hoặc `Ctrl+K` để điều hướng nhanh).

## Rollback về V1 hoặc phiên bản gốc

Xem [ROLLBACK.md](ROLLBACK.md) hoặc chạy dry-run:

```bash
bash rollback.sh --target v1
bash rollback.sh --target original
```

## Báo cáo đi kèm

[REDESIGN-REPORT.md](REDESIGN-REPORT.md) · [TEST-REPORT.md](TEST-REPORT.md) · [RUBRIC-MATRIX.md](RUBRIC-MATRIX.md) · [MISSING-EVIDENCE.md](MISSING-EVIDENCE.md) · [SOURCE-INVENTORY.md](SOURCE-INVENTORY.md) · [UPGRADE-REPORT.md](UPGRADE-REPORT.md) · [BACKUP-REPORT.md](BACKUP-REPORT.md)
