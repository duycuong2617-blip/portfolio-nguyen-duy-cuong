# HƯỚNG DẪN ROLLBACK (`ROLLBACK.md`)

Bảo toàn nguyên vẹn **4 mốc sao lưu** bên ngoài repository:

| Mốc | Đường dẫn backup | Nhánh / Commit | Git tag cục bộ | Quy mô |
|---|---|---|---|---|
| **Original** | `/home/hai/portfolio-nguyen-duy-cuong-backup-20261229-225356` | `main` @ `c44a737` | `backup-pre-upgrade-20261229-225356` | `5.7M` |
| **V1** | `/home/hai/portfolio-nguyen-duy-cuong-backup-v1-20261229-232211` | `upgrade/academic-portfolio` @ `53b5c39` | `checkpoint-v1-20261229-232211` | `18M` |
| **V2** | `/home/hai/portfolio-nguyen-duy-cuong-backup-v2-20261229-234426` | `redesign/v2-creative-ai` @ `cc2d033` | `checkpoint-v2-20261229-234426` | `19M` |
| **V3** | `/home/hai/portfolio-nguyen-duy-cuong-backup-v3-20261230-075304` | `redesign/v3-final-portfolio` @ `65b45f1` | `checkpoint-v3-20261230-075304` | `22M` |

- **Nhánh V5 hiện tại:** `redesign/v5-portfolio`
- **Dry-run (mặc định, không sửa tệp):** `bash rollback.sh --target v3|v2|v1|original`
- **Khôi phục thật (đổi tên bản hiện tại trước khi copy):** `bash rollback.sh --target v3 --confirm-restore`
- **Xem nhanh bằng Git:** `git checkout redesign/v3-final-portfolio` (hoặc `redesign/v2-creative-ai`, `upgrade/academic-portfolio`, `main`).
