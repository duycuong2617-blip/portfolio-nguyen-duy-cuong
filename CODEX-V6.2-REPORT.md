# Portfolio V6.2 · Luxury Tech

Bàn giao ngày 30/12/2026 trên nhánh `redesign/v5-portfolio`. Mốc trước sửa là `1303c85`. Các báo cáo V6 cũ mô tả trạng thái trước V6.2.

## Mở bản local

```bash
cd ~/portfolio-nguyen-duy-cuong
python -m http.server 8765 --bind 127.0.0.1
```

Mở [Trang chủ](http://127.0.0.1:8765/), [Bài 4](http://127.0.0.1:8765/projects/bai-4.html), [Tổng kết](http://127.0.0.1:8765/tong-ket.html) hoặc [Tài liệu](http://127.0.0.1:8765/tai-lieu.html). Nếu cổng này đã phục vụ repo, dùng trực tiếp các liên kết.

## Dọn minh chứng

Truy vấn GET ẩn danh có theo chuyển hướng ngày 30/12/2026 xác nhận ba đích dưới đây trả 404. V6 đã bỏ href nhưng còn hai thẻ trạng thái. V6.2 gỡ cả thẻ, dòng chờ, mã HTTP và thông báo tương ứng trên HTML lẫn bản A4 mới. Bài 4 giữ một hàng hai cột gồm video 07:47 và báo cáo cá nhân 7 trang. Ảnh Meet, phần tự thuật, phân công nhóm, RBAC và giới hạn minh chứng trong rubric vẫn được giữ.

| Minh chứng | URL lưu nội bộ |
|---|---|
| Thư mục nhóm | `https://drive.google.com/drive/folders/1H2bPQ8NK0o0i9i7bx8ienZZ98CPfCzhdC?usp=drive_link` |
| Kịch bản | `https://docs.google.com/document/d/1bepr0ZkTtogBSqJddQOJvmWMOZDukKiuhCPnZZvSCQ/edit?usp=sharing` |
| Báo cáo chung | `https://docs.google.com/document/d/1CkWf0SMHn2b4ZqrTUyOaAb5uxrRZCAYONLc_cWDmnH8/edit?usp=sharing` |

Đã đối chiếu với [kiểm kê liên kết cũ](LINK-AUDIT.md). Không loại nguồn vì cần đăng nhập hoặc cấp quyền. HTTP 404 ở chế độ ẩn danh không chứng minh chủ sở hữu đã xóa tệp. Năm đích ngoài còn liên kết từ HTML trả 200, gồm video Drive và bài Phuoc & Partners. Trạng thái HTTP không đảm bảo video phát được ở mọi tài khoản.

## Tệp và giao diện

- `styles.css` tập trung token màu, ánh sáng, chuyển động, điều hướng, nút, trạng thái tương tác, thanh cuộn, gallery, modal và PDF Viewer. Giữ màu riêng của các sản phẩm học tập và hình ảnh gốc.
- `theme-init.js` nạp lựa chọn sáng/tối trước CSS để tránh chớp nền tối. Mặc định tối. `assets/favicon.svg` dùng bảng màu mới.
- `index.html`, `projects/bai-1.html` đến `projects/bai-6.html`, `tong-ket.html`, `tai-lieu.html` đồng bộ màu khởi động và liên kết bản A4. Bài 2 giữ đính chính nguồn. Tổng kết giữ 6 năng lực, lộ trình và 8 tiêu chí.
- `print-portfolio.html` và [PDF V6.2](docs/Portfolio-NguyenDuyCuong-25063062-QHL4-v6.2.pdf) cập nhật bìa, màu, liên kết và nội dung trưng bày. Xuất riêng 9 trang bằng Chromium. PDF tổng hợp cũ, 5 PDF bài tập, DOCX và ảnh gốc không bị ghi đè. Thanh công cụ bên trong iframe PDF do trình duyệt quản lý.
- `app.js` giữ GSAP, ScrollTrigger, Lenis, parallax và canvas nền. Dải lụa dùng các đường Bézier trên Canvas 2D, giới hạn độ phân giải và vẽ khoảng 20–25 lần/giây. Tắt vòng vẽ lụa khi khuất hoặc tab ẩn. Mesh có giới hạn riêng. Chuyển màu dùng View Transition khi khả dụng, có đường lui CSS. Chế độ giảm chuyển động bỏ qua hiệu ứng lớn.
- Trong Index, ảnh thật đi theo chuột ở bên phải tên và chuyển bằng mặt nạ. Khi đi từ Grid hoặc Index, trang đích dùng ảnh và tọa độ cũ để chuyển sang khối sản phẩm đầu tiên trong 650 ms. Với bài có sản phẩm HTML, ảnh mở ra để lộ nội dung tương tác. Lưu chế độ xem và vị trí theo mục lịch sử. Truy cập trực tiếp vẫn dùng liên kết thông thường.
- Sáu điểm SVG liên kết với sáu mô tả khi rê chuột hoặc focus. Không quy đổi thành điểm số. Dùng kích thước đã render để tránh đứt đường nối khi thay đổi tỷ lệ. Phản sáng trên sản phẩm dùng chuyển vị và các tween tái sử dụng. Nhịp chuyển động chính 190 / 340 / 580 ms.

| Token | Obsidian & Champagne | Ivory & Ink |
|---|---|---|
| Nền | #0C0D0F | #F5F3EE |
| Bề mặt | #181A1E | #FFFFFF |
| Nhấn | #D6BC91 | #92764E |
| Chữ | #F4F2ED | #20242C |
| Chữ phụ | #A4A9B2 | #676B73 |
| Viền | #2B2D32 | #E2DED5 |
| Hover | #22252A | #EDE9E1 |

Tỷ lệ tương phản tính trên nền phẳng cho chữ chính / phụ là 17,38 / 8,24 ở chế độ tối và 14,03 / 4,82 ở chế độ sáng. Màu nhấn sáng trên nền ngà chỉ đạt 3,85 nên dùng #745934 cho chữ và nền nút, đạt 5,88 trên ngà và 6,52 với trắng. Dùng #5B5F67 cho một số chữ nhỏ trên bề mặt hover để đạt 5,29.

## Sao lưu và khôi phục

Bản sao đầy đủ ở `~/codex-v62-1303c85/original/`, đã so sánh bằng diff -qr trước khi chỉnh sửa. Bao gồm .git và tệp Git bỏ qua. Nhánh checkpoint `checkpoint/v62-1303c85` trỏ tới `1303c85`. Không thay đổi các backup trước.

Để mở lại toàn bộ phiên bản trước trong thư mục riêng

```bash
dest=$(mktemp -d "$HOME/portfolio-pre-v62-XXXXXXXX")
cp -a "$HOME/codex-v62-1303c85/original/." "$dest/"
git -C "$dest" status -sb
echo "$dest"
```

Để hoàn tác bằng một commit mới khi cây làm việc sạch, xác nhận đúng commit trước khi chạy revert

```bash
git status -sb
fix=$(git log -1 --format=%H --fixed-strings --grep='feat(v6.2): Luxury Tech visual upgrade and broken evidence cleanup')
git show --stat "$fix"
git revert "$fix"
```

## Nghiệm thu

Đã dùng Playwright với Chromium local, cuộn để kích hoạt hiệu ứng rồi chờ nội dung hiển thị trước khi chụp toàn trang. Xem trực tiếp các bảng ảnh, ảnh chi tiết và các khung hình chuyển động. Đối chiếu 9 trang A4 được render từ PDF mới. Mẫu in độc lập chỉ có một bảng màu.

| Màn hình | 9 trang × 2 màu | Mẫu in | Ảnh trước / sau |
|---|---|---|---|
| 1366×768 | 18 đạt | 1 | 19 / 19 |
| 1440×900 | 18 đạt | 1 | 19 / 19 |
| 1536×864 | 18 đạt | 1 | 19 / 19 |
| 1920×1080 | 18 đạt | 1 | 19 / 19 |
| 1920×1200 | 18 đạt | 1 | 19 / 19 |
| 2560×1600 | 18 đạt | 1 | 19 / 19 |

- Không phát hiện tràn ngang trang hoặc header, thiếu stylesheet, ảnh không tải, hai khối bị loại hay cảnh báo và lỗi console trong các lượt cuối. Kiểm tra 45 URL nội bộ gồm tài nguyên và fragment. So sánh các tham chiếu với 1303c85, chỉ đổi đích PDF tổng hợp và thêm script màu.
- Đã thử 10 ảnh Bài 1, bộ lọc 2/4/6/12 nguồn, 4 tác vụ × 4 chế độ prompt, phóng to minh chứng và 6 PDF ở hai chế độ. Kiểm tra chuyển trang từ Index, Grid và quay lại đúng chế độ tại vị trí cuộn 680 px. Đã thử giảm chuyển động, thiếu ScrollTrigger, lưu lựa chọn màu và chặn lưu trữ.
- Đã sửa chớp nền khi mở trang sáng, đường SVG đứt, cảnh báo GSAP khi nghiêng ảnh và chi phí vẽ Hero. Sau khi thử các cấu hình, giữ 45 nét lụa với chiều rộng canvas tối đa 1230 px, chuyển mặt nạ vào gradient, bỏ blur header. Đo nhịp requestAnimationFrame trong khoảng 3 giây mỗi vùng khi di chuột ở 1366×768, không quay video đồng thời. Hero từ khoảng 36 lên 59,3 FPS, Index và Tổng kết khoảng 60 FPS. Đây là nhịp khung hình của trình duyệt thử nghiệm. Chưa đo GPU vật lý cụ thể, Firefox hoặc Safari.
- Không push, không merge main, chưa triển khai GitHub Pages.

### Tài sản kiểm thử bên ngoài repo

Thư mục `~/codex-v62-1303c85/` chứa các tệp bên dưới. Mở trang so sánh bằng `xdg-open ~/codex-v62-1303c85/review.html`.

| Tệp | Nội dung |
|---|---|
| `review.html` | Đổi trang, kích thước, màu và xem hai ảnh cạnh nhau |
| `before/`, `after/` | 228 ảnh toàn trang chia theo chiều cao màn hình |
| `signatures.webm` | Video thao tác trên Chromium ở 1366×768, 25 khung hình/giây |
| `a4/`, `viewer-dark.jpg`, `viewer-light.jpg` | 9 trang PDF và trình xem |
| `external.log`, `final.log`, `home.log`, `check-final.log` | Liên kết, 108 lượt thử và 12 lượt chụp lại Hero sau tối ưu |
| `record.log`, `interact-final.log`, `probe.log`, `performance.log` | Điều hướng, thao tác, màu khung hình đầu và đo hiệu năng |
