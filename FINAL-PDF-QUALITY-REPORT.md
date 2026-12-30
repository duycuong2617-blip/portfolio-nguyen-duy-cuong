# Nghiệm thu V7.0 · bản duyệt cục bộ

Ngày 30/12/2026. Nhánh `academic/v7`. Không triển khai Pages, không merge hoặc push. Website công khai vẫn dùng V6.3. [Nguồn](SOURCE-INVENTORY.md) · [28 tiêu chí và danh sách cần bổ sung](RUBRIC-AUDIT-V7.md).

## Tệp và phân trang

|Tên|Phần chính|Kèm theo|Tổng trang|Byte|
|---|---:|---|---:|---:|
|[01-Quan-ly-tep-tin-va-thu-muc.pdf](docs/v7.0/01-Quan-ly-tep-tin-va-thu-muc.pdf)|5|10 hình nằm trong bài|5|304444|
|[02-Tim-kiem-va-danh-gia-thong-tin.pdf](docs/v7.0/02-Tim-kiem-va-danh-gia-thong-tin.pdf)|4|Bảng đánh giá và Harvard|6|118952|
|[03-Ky-thuat-viet-prompt.pdf](docs/v7.0/03-Ky-thuat-viet-prompt.pdf)|4|Bảng và trích bản ghi|5|323286|
|[04-Cong-tac-truc-tuyen.pdf](docs/v7.0/04-Cong-tac-truc-tuyen.pdf)|5|Ảnh, video và bảng trong bài|5|692594|
|[05-Sang-tao-noi-dung-voi-AI.pdf](docs/v7.0/05-Sang-tao-noi-dung-voi-AI.pdf)|5|Đồ họa, ba trang bài viết gốc|9|528771|
|[06-Su-dung-AI-co-trach-nhiem.pdf](docs/v7.0/06-Su-dung-AI-co-trach-nhiem.pdf)|5|Infographic trong bài|5|105850|
|07-Ho-so-lam-viec-nhom.pdf|3|Bản riêng, chưa ký|3|160985|
|[08-Portfolio-Nguyen-Duy-Cuong.pdf](docs/v7.0/08-Portfolio-Nguyen-Duy-Cuong.pdf)|10|Tám đích mục lục và sáu liên kết báo cáo|10|734920|
|[Infographic-AI-co-trach-nhiem.pdf](docs/v7.0/Infographic-AI-co-trach-nhiem.pdf)|1|Vector riêng|1|54691|

Bản 07 và `07-Ho-so-lam-viec-nhom.docx` (20.838 byte) nằm trong `~/codex-v7-88c30d9/private/`. Cả hai dùng cho nhóm rà soát, không phát hành. Không có tên tệp 07 trong nút tải website. Giữ riêng các tệp nguồn gốc. Thư mục `docs/v7.0/preview/` chứa bảy ảnh bìa được render từ tệp tương ứng.

## Kiểm tra trực quan

Đã render và xem trực tiếp 49 trang A4, gồm 48 trang của tám hồ sơ và một tờ infographic. Bản render ở `~/codex-v7-88c30d9/render/`. Kiểm tra lại sau khi sửa tràn ở 01 tr. 4, 03 tr. 5 và 05 tr. 4, thay liên kết, che thông tin ở ảnh họp, bổ sung bài gốc và cân lại bảng DOCX. Một số chữ trong ảnh chụp cũ nhỏ do độ phân giải nguồn. Không dựng lại ảnh giao diện.

|Bản|Ghi nhận theo trang|
|---|---|
|01|1 · đường dẫn và mục riêng được che. 2 · hai tên tệp và ảnh đích đọc được. 3 · cây và hai vị trí khớp. 4 · H.7–10 đúng chú thích, hai cách xóa và Restore vừa trang. 5 · bảng đủ năm lệnh.|
|02|1 · bốn chuỗi tìm kiếm vừa lề. 2 · bốn kênh và quyết định lọc. 3 · điều khoản và hai tình huống. 4 · tổng hợp và ba phép thử. 5 · đủ 12 dòng riêng biệt. 6 · thứ tự tác giả, DOI, thông tin trích dẫn khớp mã.|
|03|1–3 · mỗi trang ba phiên bản cùng tác vụ, giữ dấu, ví dụ mẫu và xuống dòng. 4 · ba đối chiếu pháp lý. 5 · ba vùng trích đặt liền chú thích, bảng so sánh và kết luận vừa trang.|
|04|1 · ba khung đúng thời gian và tỷ lệ video. 2 · tuyến công cụ, bảng bốn dòng. 3 · mốc tuần và số liệu tự thuật tách rõ. 4 · quyền và tên tệp đọc được. 5 · ảnh đã che thông tin các bạn trước khi nhúng, đủ ba tình huống.|
|05|1 · bản rút gọn có chỉ dẫn tới bản gốc. 2 · bảng và prompt 3B không bị cắt. 3 · hình lời nhắc và lỗi biểu đạt. 4 · ba lần sửa và chú giải tỷ lệ. 5 · ba đoạn phân tích chính trên 200 từ theo cách đếm cách trắng. 6 · đồ họa biên tập có ghi nguồn. 7–9 · bài thực tế gồm mở bài, bốn mục và kết, đánh dấu nhận định chưa kiểm chứng.|
|06|1 · bảng ba cơ sở. 2 · hai prompt và hai tóm tắt. 3 · đối chiếu quốc gia. 4 · ba rủi ro. 5 · đường nối, sáu biểu tượng, thông điệp và điểm dừng. Bản rời dùng cùng đồ họa, số trang 01/01.|
|07|1 · danh sách năm người, bảng phân công và đường dẫn phim. 2 · ảnh họp được mô tả riêng với bảng tiến độ bảy ngày, tương tác và ba điều chỉnh theo 4.docx. 3 · công cụ, tổng kết, đủ bảy cột đánh giá, khoảng ký. Trạng thái chưa xác nhận hiện ở đầu và cuối. Ô trống có chủ đích để nhóm điền.|
|08|1 · bìa và URL. 2 · tám liên kết đúng đích. 3 · thư mục và Restore. 4 · phân loại nguồn gốc và bổ sung. 5 · hai đoạn prompt và bảng. 6 · khung video, đúng người trình bày. 7 · trích bài viết, bốn bước. 8 · sáu nguyên tắc. 9 · tự đánh giá, kế hoạch và công bố AI. 10 · nguồn và video vừa trang.|

Không phát hiện trang trắng, tràn lề, chữ chồng, hình méo, tiêu đề lẻ, số trang sai hoặc ô giữ chỗ chưa giải thích trong bản công khai. Kiểm tra bằng màn hình và trình đọc, chưa in thử trên giấy.

## Kiểm thử kỹ thuật và tích hợp

- PyMuPDF, Poppler và Chromium kiểm tra trang, chữ, kích thước, metadata, font nhúng dạng tập con và ánh xạ Unicode. Mỗi PDF có bookmark. Không có ảnh giả, mã SV đầy đủ của bạn khác hoặc URL 404 đã loại trong phần PDF công khai.
- Kiểm 33 địa chỉ ngoài khác nhau, mỗi địa chỉ trả 200 trong lần thử cuối tương ứng. Ba DOI ban đầu chuyển đến cổng có 403, đã giữ nguyên DOI và liên kết đến bản ghi Crossref. Hai URL tải ILO chuyển sang kho nghiên cứu của ILO. Mã phản hồi không bảo đảm mọi người có quyền toàn văn.
- Bấm thử trong Chromium mở sáu báo cáo từ chân trang 3–8 của 08 qua đường dẫn tương đối. Giữ nguyên tên và cùng thư mục. Một số ứng dụng có thể hạn chế mở tệp cạnh nhau. Liên kết Web tới tên miền công khai vẫn sử dụng bản đang phát hành cho đến khi được duyệt.
- Hai chế độ màu tại 1366 × 768, chín trang mỗi chế độ, 29 thao tác mở modal và 15 lượt tải trực tiếp mỗi chế độ. Không ghi nhận ngoại lệ JS khi chạy lại sau khi giới hạn script đặt theme thử nghiệm ở cửa sổ chính. Tại 1440 × 900 đã mở bảy viewer ở trang tài liệu, đối chiếu MIME, tên tệp, nút tab mới, 14 lượt tải từ modal và thẻ cùng lượt tải infographic ở Bài 6. Tệp tải khớp từng byte. Ảnh ở `~/codex-v7-88c30d9/viewer/`.
- Không sửa styles.css, app.js, theme-init.js hay vendor. Chỉ cập nhật đường dẫn, thông tin PDF, ảnh xem trước, nút tải. Thư mục V6.3 còn nguyên để đối chiếu. Chưa đưa tệp nào lên mạng.

## Xuất lại và mở website

Dùng Node 22, Noto Sans, Noto Serif và Poppler. JetBrains Mono kèm giấy phép. Chromium dùng bản dàn trang riêng trong publication, độc lập với HTML của website. Chỉ cài phụ thuộc cục bộ nếu máy thiếu.

```bash
cd ~/portfolio-nguyen-duy-cuong
(cd publication && npm ci && npx playwright install chromium)
node publication/build.cjs
bash publication/previews.sh
python3 -m http.server 8770 --bind 127.0.0.1
```

Ở cửa sổ khác chạy `xdg-open http://127.0.0.1:8770/tai-lieu.html` và `node publication/check.cjs http://127.0.0.1:8770/`. Sau khi đổi nội dung cần cập nhật nhãn trang, dung lượng rồi kiểm tra lại. Tệp ảnh gốc 01 nếu thiếu sẽ dùng bộ WebP. Dữ liệu bài nằm trong content.cjs, prompts.json, article.json, links.json và excerpts. Bản 07 chỉnh trực tiếp trên bản sao DOCX riêng đã điền, xuất PDF qua LibreOffice sau khi xác nhận. Không đưa hồ sơ riêng vào docs.

## An toàn

Bản đầy đủ trước sửa tại `~/codex-v7-88c30d9/original/`. Mẫu và sáu ảnh được thêm trong lúc làm đã được sao lưu bổ sung tại `~/codex-v7-88c30d9/sources/`. Đã so byte các tệp gốc và bản trước. Các checkpoint là `checkpoint/v7-v62` (cc735b2), `checkpoint/before-v7` (88c30d9) và `checkpoint/v7-review` (bản duyệt). Muốn xem lại nền ban đầu, chạy `git worktree add --detach ../portfolio-before-v7 checkpoint/before-v7`. Tệp chưa theo dõi Git lấy từ bản sao đầy đủ. Không cần reset.
