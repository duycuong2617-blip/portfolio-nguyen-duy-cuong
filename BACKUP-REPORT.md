# BÁO CÁO BACKUP VÀ ĐIỂM PHỤC HỒI (`BACKUP-REPORT.md`)

*(Cập nhật ngày `29/12/2026` — bảo toàn nguyên vẹn cả 3 mốc sao lưu bên ngoài repository.)*

| Mốc | Thời điểm | Thư mục backup (ngoài repo) | Git Commit / Tag | Số tệp | Dung lượng | Kiểm chứng |
|---|---|---|---|---:|---:|---|
| **Original** | `2026-12-29 22:53:56` | `/home/hai/portfolio-nguyen-duy-cuong-backup-20261229-225356` | `c44a737` / `backup-pre-upgrade-20261229-225356` | `55` | `5.7M` | `diff -rq` sạch, 23/23 SHA-256 khớp |
| **V1 (Editorial)** | `2026-12-29 23:22:11` | `/home/hai/portfolio-nguyen-duy-cuong-backup-v1-20261229-232211` | `53b5c39` / `checkpoint-v1-20261229-232211` | `153` | `18M` | `diff -rq` sạch, `HEAD` khớp |
| **V2 (Creative AI)** | `2026-12-29 23:44:26` | `/home/hai/portfolio-nguyen-duy-cuong-backup-v2-20261229-234426` | `cc2d033` / `checkpoint-v2-20261229-234426` | `188` | `19M` | `diff -rq` sạch, `HEAD` khớp |

- **Phương thức:** `rsync -aHAX --numeric-ids` (giữ nguyên `.git`, tệp ẩn, quyền truy cập, symlink, tài liệu thô gốc `1/`, `2.docx`–`6.pdf`).
- **SHA-256 tài liệu gốc (không thay đổi xuyên suốt V1 → V2 → V3):**
  - `2.docx`: `e05fb684099aa2ad3bbfdbf15966b89091c76d734824e7cce07500781ffc14c2`
  - `3.docx`: `5072c13116a2e9a8d34ec8f9c7030ccd96564fdb228af84cb47182bcca6ac9fd`
  - `4.docx`: `1660e7a08c091a75e5131eea2f1e8d7c32ebc28cb6ba18a1acc771e6dd880947`
  - `5.pdf`: `f08d9739fa59738e04a1c6fa151ef315972af53cf6081cbba1ae50d6946f5ebc`
  - `6.pdf`: `9ef6be087fed81901c30c70bb7cd2e15388c59a90f141cd3c38fd060d2fc0d4b`
- **Nhánh đang triển khai V3:** `redesign/v3-final-portfolio` (`main` không bị sửa, không force-push).
