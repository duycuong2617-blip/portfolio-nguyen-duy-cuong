# Audit Portfolio V6 · 30/12/2026

Đối chiếu `15c217b` với `dc581ae` trên nhánh `redesign/v5-portfolio`. Đã kiểm tra 9 trang web, mẫu in độc lập, CSS, mã ứng dụng, các tham chiếu tệp và quá trình khởi tạo thư viện trong Chromium. Xem [báo cáo sửa và cách khôi phục](CODEX-FIX-REPORT.md).

## Kết luận về trang tổng kết

V6 local tải được `styles.css` và `vendor/lenis.css`. Các trang bài tập dùng đúng tiền tố `../`. Ảnh trước sửa thể hiện đầy đủ màu, kiểu chữ, điều hướng, bảng và khung bên phải. Không tái hiện được trạng thái mất toàn bộ CSS hay hamburger trên desktop.

- V5 dùng `.brief-grid` và `.journey-list`. V6 thay bằng `.cs-split` chia 1.32fr và 0.68fr, rồi dùng `.journey-rows` của trang chủ ở cột trái. Grid chỉ chia hai vùng lớn. Mỗi dòng năng lực chỉ chia số thứ tự và nội dung. Sáu dòng xếp dọc đúng theo CSS cũ. Media query dưới 1420px chỉ thu khoảng cách, trên 1850px chỉ đổi hero và ảnh dự án.
- V5 có `#menuToggle` và CSS chỉ hiện khi chiều rộng tối đa 820px. V6 đã bỏ phần tử đó. Nút biểu tượng kế PDF trong V6 là `#themeToggle`. Không gán nguyên nhân cho cache hay CSS cũ khi thiếu bằng chứng.
- Đường dẫn công khai [tong-ket.html](https://duycuong2617-blip.github.io/portfolio-nguyen-duy-cuong/tong-ket.html) trả HTTP 404 khi kiểm tra riêng, dù trang gốc công khai trả 200. Cần phân biệt bản đang phục vụ trên Pages với mã kiểm thử local. Chưa xác định nguồn triển khai của Pages.

## Lỗi và rủi ro khác

| Vị trí | Nguyên nhân và bằng chứng | Xử lý |
|---|---|---|
| Nền toàn site | Các lớp fixed có z-index từ −3 đến −1 nằm dưới nền đặc của body. Canvas có chạy nhưng nền và lưới biến mất trong ảnh trước sửa. | Tạo stacking context riêng cho body. |
| Kho tài liệu | Timeline của mọi tiêu đề bài tập gọi cả hai selector không tồn tại trên trang này. Ghi nhận 2 cảnh báo GSAP mỗi lần tải, 12 lần trong 6 ca. | Chỉ chạy tween khi tìm thấy phần tử. |
| Hiệu ứng cuộn | CSS đặt opacity 0 ngay khi có GSAP. Nếu thiếu ScrollTrigger thì không có tween đưa nội dung về 1. Lọc, đổi prompt và mở chi tiết cũng làm thay đổi chiều cao. | Để GSAP quản lý trạng thái ban đầu khi có đủ thư viện. Tính lại vị trí khi main đổi kích thước. |
| Điều hướng | Chỉ báo đo trước khi font tải xong có thể lệch. Liên kết về bộ sưu tập chỉ trỏ đến đầu trang. | Đo lại sau fonts.ready và dùng #gallery. |
| Bài 3 | Ở tác vụ đầu, ba prompt dài 60, 330 và 802 ký tự. Ba cột bằng nhau kéo hai vùng ngắn theo chiều cao vùng dài nhất. | Xếp hai prompt ngắn cùng bên, tăng chiều rộng bản nâng cao. |
| PDF và phóng to | Khung 76vh cộng thanh công cụ, padding và giới hạn 92vh có thể gây cuộn lồng. Chỉ opacity và pointer-events không loại được nút đã đóng khỏi thứ tự Tab. | Cho iframe chiếm phần còn lại, dùng inert và tách cuộn khỏi Lenis. |
| Mẫu in | Khi xem trên màn hình, bìa rộng 210mm nhưng các trang sau giãn theo cửa sổ và giữ chiều cao cố định. | Giới hạn chiều rộng giấy, căn giữa, chỉ áp dụng khi xem trên màn hình. |

Các class `hero-mask` và `js-copy` là điểm gắn hành vi JavaScript. Không tìm thấy selector V5 còn bắt buộc để hiển thị trang V6. Phần ảnh và dòng chữ chạy ở hero có nội dung rộng hơn khung để phục vụ hiệu ứng. Không có cuộn ngang toàn trang trong ba kích thước đã thử.

## Dữ liệu và phạm vi

Bản sao trước sửa nằm tại `~/codex-v6-dc581ae/original/`, checkpoint Git là `checkpoint/codex-v6-dc581ae`. Ảnh gốc kiểm thử nằm trong `~/codex-v6-dc581ae/before/{768,1080,1200}/`. Đã giữ nguyên các minh chứng, PDF, giới hạn nguồn và liên kết hỏng lịch sử nêu trong rubric. Không kiểm định lại nội dung pháp lý hoặc thay thế minh chứng.
