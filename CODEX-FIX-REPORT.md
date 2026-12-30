> **V6.2** · [Báo cáo cập nhật, ảnh, kiểm thử và rollback](CODEX-V6.2-REPORT.md). Phần dưới lưu lịch sử V6.

# Bàn giao Portfolio V6 · 30/12/2026

Nhánh `redesign/v5-portfolio` · mốc gốc `dc581ae`. Xem [nguyên nhân và đối chiếu V5](CODEX-AUDIT.md). Không merge main, không push hoặc triển khai.

## Mở website

```bash
cd ~/portfolio-nguyen-duy-cuong
python -m http.server 8765 --bind 127.0.0.1
```

Mở [Trang chủ](http://127.0.0.1:8765/) hoặc [Tổng kết](http://127.0.0.1:8765/tong-ket.html). Nếu máy chủ đang chạy trên cổng này, mở trực tiếp liên kết.

## Thay đổi

- `tong-ket.html` dùng tiêu đề chuyển sắc cạnh phần tự phản ánh, lưới 3×2 dẫn tới từng bài, biểu tượng nét và lộ trình ba giai đoạn. Giữ 8 dòng rubric và minh bạch AI. PDF vẫn ở header, kho tài liệu ở banner cuối trang.
- `projects/bai-1.html`, `projects/bai-2.html`, `projects/bai-3.html`, `projects/bai-4.html`, `projects/bai-5.html`, `projects/bai-6.html` và `tai-lieu.html` trở về đúng bộ sưu tập. Bài 3 đổi nhãn sang “So sánh”. Kho tài liệu tăng diện tích ảnh xem trước.
- `styles.css` phục hồi Aurora, lưới nền và Canvas, tăng vùng hiển thị dấu tiếng Việt, phân cấp liên kết chân trang, điều chỉnh khung PDF, bố cục prompt, tổng kết và tài liệu. Giữ Midnight Aurora, Digital Blue và bố cục bất đối xứng trang chủ.
- `app.js` xử lý timeline, hover và chuyển động xuất hiện cùng CSS, cập nhật ScrollTrigger, chỉ báo menu và quản lý focus khi mở, đóng hộp thoại. Trang chủ nhận các thay đổi chung qua CSS và JS, không cần sửa index.html.
- `print-portfolio.html` thêm quy tắc cho màn hình. Giữ nguyên CSS in và các PDF có sẵn.

## Kết quả kiểm thử Chromium bằng Playwright

| Kích thước | Trang web mỗi lượt | Mẫu in mỗi lượt | Ảnh trước / sau |
|---|---|---|---|
| 1366×768 | 9 × 2 màu | 1 | 19 / 19 |
| 1920×1080 | 9 × 2 màu | 1 | 19 / 19 |
| 1920×1200 | 9 × 2 màu | 1 | 19 / 19 |

Đã xem trực tiếp các ảnh toàn trang qua bảng ảnh thu nhỏ và phóng lớn các phần cần kiểm tra. Đã chụp lại các trang sau lần chỉnh cuối. Mẫu in dùng màu cố định. Không thấy mất CSS, hamburger, tràn ngang trang hay nội dung bị ẩn sau khi cuộn. Không ghi nhận lỗi hoặc cảnh báo console trong lượt cuối.

- Đã thử chuyển màu và giữ lựa chọn khi chuyển trang, Grid/Index và hover, 10 ảnh Bài 1, các bộ lọc 2/4/6/12 nguồn, 4 tác vụ × 4 chế độ prompt, phóng to minh chứng Bài 4–6 và đóng hộp thoại. Liên kết quay lại đặt bộ sưu tập cách đỉnh khoảng 90px.
- Đã mở 6 PDF ở cả hai màu trong Chromium có trình xem PDF và xem ảnh hộp thoại A4. pdfinfo xác nhận lần lượt 9, 7, 10, 7, 9 và 8 trang.
- Đã kiểm tra 44 URL nội bộ gồm cả fragment và tài nguyên, không gặp liên kết hỏng. 5 đích ngoài trong thẻ liên kết trả HTTP 200 khi kiểm tra bằng curl. Mã HTTP không bảo đảm quyền phát video trên mọi tài khoản.
- Kiểm tra cuộn trang tổng kết ở chế độ thường, giảm chuyển động và thiếu ScrollTrigger. Đã sửa ngưỡng xuất hiện roadmap ở 768px sau lần kiểm tra đầu và chạy lại thành công. Kiểm tra cú pháp JS và git diff --check đạt.

## Ảnh, backup và rollback

Thư mục `~/codex-v6-dc581ae/` nằm ngoài repo. Các thư mục `before/` và `after/` chứa 114 ảnh theo chiều cao màn hình. Có thêm `viewer-dark.jpg`, `viewer-light.jpg`, `index-list.jpg`, script Playwright và log. Xem `after.log` cùng `prompt.log`, `summary.log`, `print.log`, `repeat.log` và `final-check.log` cho các lượt kiểm tra cuối.

Bản sao `original/` tạo bằng cp -a trước khi sửa, gồm cả .git và các tài liệu Git bỏ qua. Đã đối chiếu bằng diff -qr. Giữ nguyên các backup cũ. Để mở lại bản gốc đầy đủ trong thư mục mới, không ghi đè thư mục làm việc hiện tại, chạy

```bash
dest=$(mktemp -d "$HOME/portfolio-v6-XXXXXXXX")
cp -a "$HOME/codex-v6-dc581ae/original/." "$dest/"
git -C "$dest" status -sb
echo "$dest"
```

Nếu chỉ cần hoàn tác bản sửa trên nhánh hiện tại, kiểm tra cây làm việc sạch, xác nhận commit có thông điệp bên dưới rồi dùng git revert. Checkpoint `checkpoint/codex-v6-dc581ae` vẫn trỏ tới `dc581ae`.

```bash
git status -sb
fix=$(git log -1 --format=%H --fixed-strings --grep='fix(v6): restore desktop layers and rebuild the reflection layout')
git show --stat "$fix"
git revert "$fix"
```

## Giới hạn

Đã thử Chromium desktop local. Chưa kiểm tra các trình duyệt khác hoặc thiết bị vật lý. Google Fonts và video Drive phụ thuộc mạng. URL công khai /tong-ket.html trả 404 trong lúc kiểm tra. Bản sửa chưa được triển khai. Các nguồn 404 được ghi chú trong bài tập vẫn là hạn chế của minh chứng gốc.
