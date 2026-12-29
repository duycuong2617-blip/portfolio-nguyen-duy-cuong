# HƯỚNG DẪN ROLLBACK — PORTFOLIO NGUYỄN DUY CƯỜNG

## Thông tin điểm phục hồi

| Mục | Giá trị |
|---|---|
| Đường dẫn repository | `/home/hai/portfolio-nguyen-duy-cuong` |
| Đường dẫn backup đầy đủ | `/home/hai/portfolio-nguyen-duy-cuong-backup-20261229-225356` |
| Thời gian tạo backup | `2026-12-29 22:53:56 +07:00` |
| Nhánh ban đầu | `main` (giữ nguyên, không sửa, không merge) |
| Commit HEAD ban đầu | `c44a7378f1ad15bfc3ed9605058d023e557e1e2a` |
| Git tag phục hồi cục bộ | `backup-pre-upgrade-20261229-225356` |
| Nhánh nâng cấp | `upgrade/academic-portfolio` |
| Kết quả xác minh backup | 55/55 tệp, 5.7M, `diff -rq` sạch, SHA-256 khớp 100% (xem [BACKUP-REPORT.md](file:///home/hai/portfolio-nguyen-duy-cuong/BACKUP-REPORT.md)) |

---

## Cách 1 — Dùng script an toàn `rollback.sh`

Mặc định script **chỉ chạy dry-run** (không thay đổi dữ liệu):

```bash
bash /home/hai/portfolio-nguyen-duy-cuong/rollback.sh
```

Khi thực sự muốn phục hồi **toàn bộ** repository từ backup (script sẽ **đổi tên** thư mục hiện tại sang `portfolio-nguyen-duy-cuong-before-rollback-YYYYMMDD-HHMMSS` để bảo toàn phiên bản nâng cấp, không xóa dữ liệu):

```bash
bash /home/hai/portfolio-nguyen-duy-cuong/rollback.sh --confirm-restore
```

> **Lưu ý:** Sau khi phục hồi, script không tự động `git push` hay thay đổi remote.

---

## Cách 2 — Phục hồi thủ công toàn bộ dự án

```bash
REPO="/home/hai/portfolio-nguyen-duy-cuong"
BACKUP="/home/hai/portfolio-nguyen-duy-cuong-backup-20261229-225356"
STAMP="$(date +%Y%m%d-%H%M%S)"

mv "$REPO" "${REPO}-before-rollback-${STAMP}"
rsync -aHAX --numeric-ids "$BACKUP/" "$REPO/"
```

---

## Cách 3 — Chỉ phục hồi một số tệp cụ thể

```bash
BACKUP="/home/hai/portfolio-nguyen-duy-cuong-backup-20261229-225356"
REPO="/home/hai/portfolio-nguyen-duy-cuong"

# Ví dụ chỉ khôi phục index.html và styles.css:
cp -p "$BACKUP/index.html" "$REPO/index.html"
cp -p "$BACKUP/styles.css" "$REPO/styles.css"
```

---

## Cách 4 — Quay lại phiên bản Git trước nâng cấp (giữ nguyên nhánh nâng cấp)

```bash
cd /home/hai/portfolio-nguyen-duy-cuong
git status
# Quay về nhánh main nguyên trạng ban đầu:
git checkout main
# Hoặc xem snapshot từ tag cục bộ (detached HEAD, chỉ đọc):
git checkout backup-pre-upgrade-20261229-225356
```

Nếu muốn tạo một nhánh mới từ trạng thái gốc:

```bash
git checkout -b restore/pre-upgrade backup-pre-upgrade-20261229-225356
```

---

## Lưu ý bảo mật

- Không đẩy thư mục backup `/home/hai/portfolio-nguyen-duy-cuong-backup-20261229-225356` lên GitHub.
- Không xóa bản backup cho đến khi nghiệm thu xong hoàn toàn website, PDF và nhánh `main`.
