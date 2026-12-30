# Phát hành PDF V6.3

[Kiểm kê trước và sau, đối chiếu rubric, kiểm tra từng trang và nguồn](FINAL-PDF-AUDIT.md) · [Portfolio chính thức](docs/v6.3/Portfolio-Nguyen-Duy-Cuong-25063062.pdf) · [Kho tài liệu](https://duycuong2617-blip.github.io/portfolio-nguyen-duy-cuong/tai-lieu.html)

## Nội dung và kỹ thuật

- Sáu báo cáo độc lập dài tổng cộng 18 trang. Portfolio 10 trang có bố cục riêng, chọn một vấn đề cần giải quyết cho từng dự án, nối kết bằng phần tự đánh giá, định hướng và danh mục chọn lọc.
- Nguồn biên tập ở `publication/content.cjs`, chín prompt ở `prompts.json`, nguồn tra cứu ở `links.json`. Khi tài liệu học tập thay đổi, cần đối chiếu và biên tập lại các tệp này. Trình xuất không tự diễn giải DOCX.
- `print.css` dùng A4, lề dọc 16 mm và ngang 18 mm, nền trắng, tiêu đề #20242C, chữ #24272D, nhấn #92764E, chữ phụ #626872, đường #E2DED5, nền nhạt #F5F3EE. Dùng sắc nâu đậm hơn cho nhãn nhỏ. Noto Serif cho đề mục, Noto Sans cho nội dung 10,5–11,6 pt và JetBrains Mono 10,5 pt cho prompt. Bản TTF đơn khắc phục lỗi khoảng cách khi sao chép.
- `build.cjs` kiểm tra tràn khung, số tờ, nhúng vùng ảnh cần đọc, xuất chữ vector bằng Chromium và gắn metadata, bookmark bằng pdf-lib. Ảnh đầu dùng bản che thư mục riêng. Các ảnh còn lại ưu tiên PNG cục bộ, dự phòng bằng WebP theo bước. Không cần mạng để hiển thị PDF.
- Cập nhật đích, nhãn và dung lượng trên trang chủ, tổng kết, tài liệu và sáu dự án. Bài 1 có mục riêng dùng đúng mẫu sẵn có. Hình xem trước tài liệu học tập vẫn là ảnh gốc. Không sửa CSS, JS, theme hay chuyển động của web. Che phần cuối mã sinh viên của bốn bạn trong bảng phân công và che mã phòng, mã sinh viên ở ghi chú kỹ thuật cũ.
- Bỏ theo dõi bằng `git rm --cached` đối với bảy PDF cũ, HTML in cũ, ảnh Explorer và Meet chưa che. Đã so sánh byte với backup sau thao tác. Các bản này còn trên đĩa, trong checkpoint và lịch sử Git. Lịch sử đã công khai trước đây không được viết lại. Không xuất bản thư mục 1, DOCX, PDF gốc, node_modules hay bản sao lưu mới.

## Tái tạo

Môi trường thử dùng Node 22, npm, Noto Sans và Noto Serif cài hệ thống (thường, đậm, nghiêng, hỗ trợ tiếng Việt). JetBrains Mono và giấy phép OFL đi kèm. Từ gốc kho, chạy trong bản sao làm việc riêng khi muốn giữ file phát hành hiện tại.

```bash
cd publication
npm ci
npx playwright install chromium
node build.cjs
cd ..
mkdir -p ../pdf-proof
for f in docs/v6.3/*.pdf; do
  pdfinfo "$f"
  pdffonts "$f"
  mutool show "$f" outline
  pdftoppm -r 96 -png "$f" "../pdf-proof/$(basename "$f" .pdf)"
done
pdfinfo -dests docs/v6.3/Portfolio-*.pdf
```

Ví dụ `node publication/build.cjs 01` tạo lại Portfolio (0) và Bài 1 (1). Đã thử xuất cả bộ từ chỉ mục Git sạch khi thiếu PNG riêng. Cùng số trang, chất lượng ảnh và dung lượng có thể khác. Sau khi đổi nguồn, kiểm tra lại hình, số trang và dung lượng KB thập phân trong HTML.

## Nghiệm thu web

Đã thử bằng Chromium ở 1440 × 900 dưới tiền tố giống Pages. Cả 43 nút hoặc liên kết PDF trên chín trang dẫn tới đúng bản V6.3. Mở bảy modal tại kho tài liệu, kiểm tra URL iframe, nút mở tab, MIME application/pdf, tên và nội dung 14 lượt tải (từ modal và từ thẻ). Trùng từng byte với bản nộp. Không có ngoại lệ JS hay tài nguyên nội bộ trả lỗi trong lần chạy. Đã kiểm tra trực tiếp ảnh viewer. Không thử máy in vật lý. Biên bản này ghi kết quả trước khi push. Kiểm tra lại bản công khai sau khi Pages báo đúng commit bằng lệnh cuối.

```bash
# Cửa sổ thứ nhất, chạy từ thư mục dự án
site=$(mktemp -d)
ln -s "$PWD" "$site/portfolio-nguyen-duy-cuong"
python3 -m http.server 8763 --bind 127.0.0.1 --directory "$site"

# Cửa sổ thứ hai
xdg-open http://127.0.0.1:8763/portfolio-nguyen-duy-cuong/
node publication/check.cjs
node publication/check.cjs https://duycuong2617-blip.github.io/portfolio-nguyen-duy-cuong/
```

## Sao lưu và khôi phục

Bản sao đầy đủ có cả .git tại `~/codex-v63-cc735b2/original/`, đã đối chiếu trước khi sửa. Ảnh kiểm định nằm ở `~/codex-v63-cc735b2/render/`. Checkpoint V6.2 là `checkpoint/v63-cc735b2`, main trước phát hành là `checkpoint/main-before-v63` (c44a737). Không đưa nhánh checkpoint lên mạng.

Để xem V6.2 mà không ảnh hưởng cây đang làm việc, chạy `git worktree add --detach ../review-v62 checkpoint/v63-cc735b2`. Muốn khôi phục cả nguồn riêng, sao chép thư mục original sang đường dẫn mới. Để hoàn tác trên main ngay sau phát hành, tạo commit phục hồi từ một worktree sạch. Chọn checkpoint phù hợp, kiểm tra các file riêng và liên kết cũ trước khi xuất bản. Không áp dụng nguyên cây nếu đã có thay đổi tiếp theo cần giữ.

```bash
git fetch origin
git worktree add -b restore-v63 ../restore-v63 origin/main
cd ../restore-v63
git restore --source=checkpoint/main-before-v63 --staged --worktree -- .
git diff --cached --stat
# Sau khi rà soát và che lại dữ liệu riêng trong phiên bản cũ
git commit -m "Restore pre-release site"
git push origin HEAD:main
```
