# HƯỚNG DẪN ROLLBACK (`ROLLBACK.md`)

Tài liệu này hỗ trợ khôi phục an toàn về **một trong ba mốc đã sao lưu và kiểm chứng SHA-256** (không xóa dữ liệu hiện tại):

| Mốc | Đường dẫn backup (ngoài repo) | Nhánh / Commit | Git tag cục bộ | Quy mô |
|---|---|---|---|---|
| **Original** | `/home/hai/portfolio-nguyen-duy-cuong-backup-20261229-225356` | `main` @ `c44a7378f1ad15bfc3ed9605058d023e557e1e2a` | `backup-pre-upgrade-20261229-225356` | `5.7M` (`55` tệp) |
| **V1** | `/home/hai/portfolio-nguyen-duy-cuong-backup-v1-20261229-232211` | `upgrade/academic-portfolio` @ `53b5c39c3145fa74332e4d4f178d25a2aa239f17` | `checkpoint-v1-20261229-232211` | `18M` (`153` tệp) |
| **V2** | `/home/hai/portfolio-nguyen-duy-cuong-backup-v2-20261229-234426` | `redesign/v2-creative-ai` @ `cc2d033c25738b6042c81504a85ab9c3e03e7798` | `checkpoint-v2-20261229-234426` | `19M` (`188` tệp) |

- **Nhánh đang triển khai V3 (Final):** `redesign/v3-final-portfolio`
- **Nguyên tắc:** Không xóa 3 thư mục backup trên, không xóa lịch sử Git, không force-push, không tự merge vào `main`.

## 1. Dry-run mặc định (không thay đổi tệp)

```bash
cd /home/hai/portfolio-nguyen-duy-cuong
bash rollback.sh --target v2        # kiểm tra kế hoạch quay về V2
bash rollback.sh --target v1        # kiểm tra kế hoạch quay về V1
bash rollback.sh --target original  # kiểm tra kế hoạch quay về bản gốc
```

## 2. Khôi phục toàn bộ an toàn (đổi tên bản hiện tại trước khi khôi phục)

```bash
bash rollback.sh --target v2 --confirm-restore
bash rollback.sh --target v1 --confirm-restore
bash rollback.sh --target original --confirm-restore
```

## 3. Xem nhanh bằng Git (không đụng tới tệp thô untracked/ignored)

```bash
git checkout redesign/v2-creative-ai     # V2
git checkout upgrade/academic-portfolio  # V1
git checkout main                        # Bản gốc
```
