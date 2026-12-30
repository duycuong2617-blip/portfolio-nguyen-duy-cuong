# HƯỚNG DẪN ROLLBACK (`ROLLBACK.md`)

Bảo toàn nguyên vẹn **5 mốc sao lưu** bên ngoài repository (không ghi đè bất kỳ bản nào):

| Mốc | Đường dẫn backup | Nhánh / HEAD trong backup | Git tag cục bộ | Quy mô |
|---|---|---|---|---|
| **Original** | `/home/hai/portfolio-nguyen-duy-cuong-backup-20261229-225356` | `main` @ `c44a737` | `backup-pre-upgrade-20261229-225356` | `5.7M` |
| **V1** | `/home/hai/portfolio-nguyen-duy-cuong-backup-v1-20261229-232211` | `upgrade/academic-portfolio` @ `53b5c39` | `checkpoint-v1-20261229-232211` | `18M` |
| **V2** | `/home/hai/portfolio-nguyen-duy-cuong-backup-v2-20261229-234426` | `redesign/v2-creative-ai` @ `cc2d033` | `checkpoint-v2-20261229-234426` | `19M` |
| **V3** | `/home/hai/portfolio-nguyen-duy-cuong-backup-v3-20261230-075304` | `redesign/v3-final-portfolio` @ `65b45f1` | `checkpoint-v3-20261230-075304` | `22M` |
| **V5 (trước V6)** | `/home/hai/portfolio-nguyen-duy-cuong-backup-v5-20261230-075725` | `redesign/v5-portfolio` (working tree V5, HEAD `65b45f1`) | `checkpoint-v5-20261230-075725` (`15c217b`) | `22M` |

- **Nhánh nâng cấp hiện tại (V6):** `redesign/v5-portfolio` (tiếp tục từ checkpoint `15c217b`)
- **Dry-run (mặc định, không sửa tệp):** `bash rollback.sh --target v5|v3|v2|v1|original`
- **Khôi phục thật (đổi tên bản hiện tại trước khi khôi phục):** `bash rollback.sh --target v5 --confirm-restore`
- **Xem nhanh bằng Git:**
  - `git checkout checkpoint-v5-20261230-075725` (V5)
  - `git checkout redesign/v3-final-portfolio` (V3)
  - `git checkout redesign/v2-creative-ai` (V2)
  - `git checkout upgrade/academic-portfolio` (V1)
  - `git checkout main` (Website gốc)
