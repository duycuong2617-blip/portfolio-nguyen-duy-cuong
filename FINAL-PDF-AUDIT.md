# Kiểm định bộ PDF V6.3 · 30/12/2026

Bản nền `cc735b2`. [Quy trình, backup và rollback](PDF-UPGRADE-REPORT.md). Kiểm kê theo đường dẫn, kể cả bản gốc nằm ngoài chỉ mục Git.

## Trước phát hành

|Đường dẫn|Trang|Byte|Vai trò ở V6.2|
|---|---:|---:|---|
|5.pdf|9|982022|Bản gốc cục bộ|
|6.pdf|8|825089|Bản gốc cục bộ|
|docs/Portfolio-NguyenDuyCuong-25063062-QHL4.pdf|9|3412564|Bản tổng hợp cũ, không được gọi|
|docs/Portfolio-NguyenDuyCuong-25063062-QHL4-v6.2.pdf|9|2302697|Bản in tự động dùng ở các trang chung và cả Bài 1|
|docs/bao-cao-bai-2-remote-work.pdf|7|223311|Bản xuất báo cáo 2.docx|
|docs/bao-cao-bai-3-prompt-engineering.pdf|10|160231|Bản xuất báo cáo 3.docx|
|docs/bao-cao-bai-4-hop-tac-truc-tuyen.pdf|7|260758|Bản xuất báo cáo 4.docx|
|docs/bao-cao-bai-5-tieu-dung-xanh.pdf|9|982022|Trùng từng byte với 5.pdf|
|docs/bao-cao-bai-6-ai-co-trach-nhiem.pdf|8|825089|Trùng từng byte với 6.pdf|

Bài 1 chỉ có bộ 10 ảnh. Năm PDF bài tập có tổng cộng 41 trang. Lưu trữ cũ và tệp gốc vẫn nằm trên đĩa. Bản phát hành chỉ theo dõi bảy PDF trong thư mục mới.

## Bản nộp và báo cáo độc lập

|Tài liệu|Trang|Byte|
|---|---:|---:|
|[Portfolio](docs/v6.3/Portfolio-Nguyen-Duy-Cuong-25063062.pdf)|10|1017015|
|[01 · Quản lý tệp tin và thư mục](docs/v6.3/01-quan-ly-tep.pdf)|3|276616|
|[02 · Tìm kiếm và đánh giá thông tin](docs/v6.3/02-danh-gia-nguon.pdf)|3|81689|
|[03 · Viết prompt hiệu quả cho các tác vụ học tập](docs/v6.3/03-viet-prompt.pdf)|4|78360|
|[04 · Cộng tác trên môi trường số](docs/v6.3/04-cong-tac-so.pdf)|2|431002|
|[05 · Sáng tạo nội dung số với AI](docs/v6.3/05-sang-tao-noi-dung.pdf)|3|86270|
|[06 · Sử dụng AI có trách nhiệm](docs/v6.3/06-ai-co-trach-nhiem.pdf)|3|81630|

## Căn cứ và giới hạn

Đã đọc thư mục 1, ba DOCX, hai PDF gốc, các trang web và [ma trận hiện có](RUBRIC-MATRIX.md). Quyết định 6012 của ĐHQGHN xác nhận tên và mã học phần, quy định dạng thức thi. Chưa có đề giao sáu bài hoặc rubric do giảng viên ban hành riêng trong kho. Tiêu đề bám nội dung và thứ tự dự án trên web. Bìa 3.docx ghi bài 2, 6.pdf ghi bài 4. Giữ chú giải khác biệt này. Không chuyển điểm dự kiến trong ma trận thành kết quả.

|Tiêu chí trong ma trận|Đối chiếu bản nộp|Giới hạn và xử lý|
|---|---|---|
|Cấu trúc · 3|Trang 1–2, 10, tám liên kết mục lục, URL và bookmark|Đánh giá bằng màn hình, chưa in giấy|
|Bài 1 · 1|Trang 3 và mười hình ở báo cáo 01|Hai tệp rỗng. Phân biệt xóa DiChuyen với khôi phục GhiChuQuanTrong. Không kết luận toàn vẹn nội dung|
|Bài 2 · 1|Trang 4, bốn truy vấn và bảng 12 dòng ở 02|Tạm loại 01–08 và 11 khỏi lập luận do thiếu căn cứ thư mục. Dòng 09 có hai văn bản. Thay địa chỉ bình luận mục 12, bỏ Microsoft Academic khỏi quy trình hiện tại|
|Bài 3 · 1|Trang 5 và chín prompt ở 03|Chỉ trích đầu ra lưu ở mục III. Không có lịch sử chat đầy đủ. So sánh có biến nhiễu về số câu hỏi, chỉ ra ngoại lệ bị bỏ sót|
|Bài 4 · 1|Trang 6 và hai bảng ở 04|Tách nhật ký tự thuật 10/11 khỏi ảnh Meet 12/11 và video Nhóm 19. Phần 5 theo phân công. Không có lịch sử sửa Trello/Docs. Bỏ ô chờ và URL lỗi|
|Bài 5 · 1|Trang 7, bài viết, đồ họa và prompt 3B ở 05|Trang 6 bản gốc thiếu ảnh Canva. Dàn lại từ văn bản, ghi nhãn. Không gộp poster luật vào dự án tiêu dùng. Không có nhật ký xác nhận phiên bản mô hình hoặc đo tác động|
|Bài 6 · 1|Trang 8, đối chiếu ba trường và nhật ký Gemini ở 06|Hình trang 8 gốc chỉ 14×16 px. Dàn lại sáu nguyên tắc. Phân biệt chính sách từng cơ sở và căn cứ pháp luật|
|Tổng kết · 1|Trang 9|Tự đánh giá bằng minh chứng, nêu kế hoạch cho học kỳ tới, làm nhóm và thực tập|

## Kiểm tra trực quan

Poppler render từng trang ở 96 dpi, xem trực tiếp ảnh 794 × 1123 px. Đã sửa vùng cắt thanh địa chỉ, thứ tự hình 5–6, tách dấu tiếng Việt trong prompt và bookmark dính chữ. Xuất, render và kiểm tra lại các trang liên quan. Kết quả theo thứ tự trang dưới đây.

|PDF|Kết quả từng trang|
|---|---|
|01|1 · Ba đường dẫn rõ, mục riêng đã che. 2 · Hình 4–6 đúng thứ tự, cây khớp hình 5. 3 · Menu, hộp xóa, Restore và hình cuối đúng chú thích, chữ giao diện nhỏ do ảnh gốc 960 × 540|
|02|1 · Bốn truy vấn trọn dòng. 2 · Đủ 12 hàng, cột nguồn không tràn. 3 · Bảng điều khoản và bốn nguồn nằm gọn|
|03|1 · Đủ ba cấp và nhận xét dù trang dày. 2 · Khối 2.3 xuống dòng đúng. 3 · Ví dụ định dạng trong prompt 3.3 đầy đủ. 4 · Bảng ba tác vụ, khung và nguồn không chạm chân trang|
|04|1 · Ảnh họp đúng tỷ lệ, năm vai trò và link video rõ. 2 · Nhật ký và hai cột bài học thẳng hàng|
|05|1 · Trích dẫn tách khỏi bài biên tập. 2 · Đủ bốn bước và ba câu hỏi. 3 · Bảng công cụ, prompt 3B và chú giải đầy đủ|
|06|1 · Tên trường và liên kết vừa cột. 2 · Câu hỏi Gemini và ba hàng đối chiếu đọc được. 3 · Sáu nguyên tắc, tình huống và nguồn không chồng|
|Portfolio 1–5|1 · Bìa, thông tin và URL đầy đủ. 2 · Tám mục khớp trang 3–10. 3 · Hình thư mục cha đúng, Restore rõ. 4 · Bảng phân loại đủ nhóm. 5 · Trích đoạn và bảng so sánh không cắt chữ|
|Portfolio 6–10|6 · Ảnh và chú thích liền nhau. 7 · Trích dẫn và bốn bước cân đối. 8 · Sáu mục cùng trang. 9 · Bảng, ba hướng phát triển và khai báo AI rõ. 10 · Tài liệu tham khảo, video và URL vừa lề|

Không thấy trang trắng, hình méo, chồng chữ, tiêu đề rơi, chú thích rời hoặc sai số trang. Poppler nhận cả 28 trang A4, văn bản trích xuất được ở từng trang và số chân trang đúng. Tất cả font có nhúng tập con và ánh xạ Unicode. MuPDF đọc 28 bookmark. Tám đích nội bộ p3–p10 đúng trang. Không có liên kết file cục bộ trong danh sách URL.

## Nguồn rà soát

Danh sách URL tra cứu trong [links.json](publication/links.json). 18 địa chỉ khác nhau gắn trong PDF trả HTTP 200 khi kiểm tra. Mã phản hồi xác nhận khả năng truy cập lúc thử, không xác nhận nội dung hay quyền tải video của mọi tài khoản.

- [ĐHQGHN 6012/QĐ-ĐHQGHN](https://idt.vnu.edu.vn/api/media/file/Q%C4%90%20ban%20h%C3%A0nh%20D%E1%BA%A1ng%20th%E1%BB%A9c%20%C4%91%E1%BB%81%20thi%20Nh%E1%BA%ADp%20m%C3%B4n%20c%C3%B4ng%20ngh%E1%BB%87%20s%E1%BB%91%20v%C3%A0%20%E1%BB%A9ng%20d%E1%BB%A5ng%20tr%C3%AD%20tu%E1%BB%87%20nh%C3%A2n%20t%E1%BA%A1o.pdf), [Giới thiệu học phần](https://idt.vnu.edu.vn/tin-tuc/hop-tac-phat-trien/sinh-vien-dhqghn-se-hoc-ai-va-cong-nghe-so-tu-nam-nhat), [ĐHBK Hà Nội 12160](https://sdh.hust.edu.vn/Upload/19/files/Quyche/2024/QD%20ban%20hanh%20LCHT.pdf), [UEH 4002](https://daotao.ueh.edu.vn/quy-dinh-ve-viec-kiem-soat-xu-ly-hanh-vi-dao-van-su-dung-tri-tue-nhan-tao-ai-trong-cac-san-pham-hoc-thuat-tai-dai-hoc-kinh-te-thanh-pho-ho-chi-minh/).
- [Bộ luật Lao động, Điều 14 và 21](https://vanban.chinhphu.vn/?docid=198540&pageid=27160), [Nghị định 145/2020](https://vanban.chinhphu.vn/?docid=201967&pageid=27160), [Bộ luật Dân sự, Điều 21, 125, 129, 601](https://vanban.chinhphu.vn/?docid=183188&pageid=27160), [Bộ luật Hình sự, Điều 10–11](https://vanban.chinhphu.vn/?docid=183216&pageid=27160).
- [Luật SHTT hợp nhất 160, Điều 6, 12a, 14](https://vanban.chinhphu.vn/?docid=219876&pageid=27160), [Luật 91/2025](https://vanban.chinhphu.vn/?docid=214590&pageid=27160), [Nghị định 356/2025](https://vanban.chinhphu.vn/?docid=216387&pageid=27160), [Luật 134/2025](https://vanban.chinhphu.vn/?docid=216334&pageid=27160), [USCO, Part 2](https://www.copyright.gov/newsnet/2025/1060.html).
- [File Explorer](https://support.microsoft.com/en-us/windows/experience/fileexplorer/file-explorer-in-windows), [Phuoc & Partners](https://phuoc-partner.com/vi/xay-dung-chinh-sach-lam-viec-tu-xa-chia-khoa-lam-viec-hieu-qua/), [OpenAI về GPT-4o](https://help.openai.com/en/articles/20001051-retiring-gpt-4o-and-other-chatgpt-models), [Video Nhóm 19](https://drive.google.com/file/d/1WGAnrti5B0h424XMDHwG-BF3KCPYiV4H/view?usp=sharing).

[ILO 2021](https://www.ilo.org/publications/major-publications/working-home-invisibility-decent-work) và [CDPA 1988, §9(3)](https://www.legislation.gov.uk/ukpga/1988/48/section/9?view=plain) được đối chiếu qua bản web. Yêu cầu trực tiếp lần lượt nhận 403 và 202 nên PDF chỉ ghi thông tin thư mục. Tên công cụ trong nhật ký phản ánh tài liệu sinh viên, chưa xác thực từng phiên chạy. Nội dung pháp lý chỉ phục vụ đối chiếu học tập.
