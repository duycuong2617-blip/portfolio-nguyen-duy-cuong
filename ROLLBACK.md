# HƯỚNG DẪN ROLLBACK (`ROLLBACK.md`)

Tài liệu này hỗ trợ khôi phục an toàn về **một trong hai mốc** mà không xóa dữ liệu hiện tại:
1. **Phiên bản gốc (`original`)** — trạng thái repository trước toàn bộ quá trình nâng cấp (`main` @ `c44a737`).
2. **Phiên bản V1 (`v1`)** — bản *Modern Legal Editorial* đã hoàn thành & kiểm thử (`upgrade/academic-portfolio` @ `53b5c39`).

## Thông tin các mốc sao lưu

| Mốc | Đường dẫn backup (bên ngoài repo) | Nhánh / Commit | Git tag cục bộ | Dung lượng |
|---|---|---|---|---|
| **Original** | `/home/hai/portfolio-nguyen-duy-cuong-backup-20261229-225356` | `main` @ `c44a7378f1ad15bfc3ed9605058d023e557e1e2a` | `backup-pre-upgrade-20261229-225356` | `5.7M` (`55` tệp) |
| **V1** | `/home/hai/portfolio-nguyen-duy-cuong-backup-v1-20261229-232211` | `upgrade/academic-portfolio` @ `53b5c39c3145fa74332e4d4f178d25a2aa239f17` | `checkpoint-v1-20261229-232211` | `18M` (`153` tệp) |

- **Repository hiện tại:** `/home/hai/portfolio-nguyen-duy-cuong`
- **Nhánh đang triển khai V2:** `redesign/v2-creative-ai`
- **Nguyên tắc an toàn:** Không xóa hai thư mục backup trên, không xóa lịch sử Git, không force-push.

## 1. Xem kế hoạch rollback (dry-run mặc định — KHÔNG sửa tệp)

```bash
cd /home/hai/portfolio-nguyen-duy-cuong
bash rollback.sh                    # dry-run về V1 (mặc định)
bash rollback.sh --target v1        # dry-run về V1
bash rollback.sh --target original  # dry-run về phiên bản gốc
```

## 2. Khôi phục toàn bộ bằng script (đổi tên bản hiện tại trước khi khôi phục)

```bash
# Quay lại phiên bản V1 (Modern Legal Editorial):
bash rollback.sh --target v1 --confirm-restore

# Quay lại phiên bản gốc trước khi nâng cấp:
bash rollback.sh --target original --confirm-restore
```

Script sẽ đổi tên `/home/hai/portfolio-nguyen-duy-cuong` thành `...-before-rollback-YYYYMMDD-HHMMSS`, sao chép nguyên trạng từ backup bằng `rsync -aHAX --numeric-ids`, xác minh số lượng tệp & commit `HEAD`, và **không bao giờ tự động `git push`**.

## 3. Chỉ quay lại nhanh bằng Git (giữ nguyên các tệp gốc untracked/ignored)

```bash
cd /home/hai/portfolio-nguyen-duy-cuong
git checkout upgrade/academic-portfolio   # xem lại V1
git checkout main                         # xem lại phiên bản gốc
```

## 4. Chỉ khôi phục một hoặc vài tệp riêng lẻ

```bash
# Từ V1:
cp /home/hai/portfolio-nguyen-duy-cuong-backup-v1-20261229-232211/styles.css /home/hai/portfolio-nguyen-duy-cuong/styles.css

# Từ Original:
cp /home/hai/portfolio-nguyen-duy-cuong-backup-20261229-225356/index.html /home/hai/portfolio-nguyen-duy-cuong/index.html
```
