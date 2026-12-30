# Nguồn học liệu V7.0

Đối chiếu ngày 30/12/2026. Tệp đầu vào riêng nằm tại gốc kho trên máy của chủ sở hữu. Không đóng gói các tệp này vào website. Bản kiểm kê cũ vẫn có ở commit 88c30d9. [Bảng rubric](RUBRIC-AUDIT-V7.md) và [nghiệm thu](FINAL-PDF-QUALITY-REPORT.md) dùng số tài liệu 01–08.

## Đề bài và mẫu

Sáu ảnh ở gốc kho có tiền tố `ChatGPT Image Dec 30, 2026, ` và đuôi ` AM.webp`. Đã đọc phần yêu cầu, cách nộp và bảng bốn mức. Số trên thanh tiêu đề của ảnh lặp giữa các nhóm bài. Ghép theo chủ đề.

|Giờ trong tên ảnh|Số trên ảnh|Nội dung|PDF|
|---|---:|---|---|
|10_14_54|1|Thao tác cơ bản với tệp tin và thư mục|01|
|10_15_04|2|Tìm kiếm và đánh giá thông tin học thuật|02|
|10_15_07|2|Viết prompt hiệu quả cho các tác vụ học tập|03|
|10_15_10|3|Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm|04|
|10_15_14|2|Sử dụng AI tạo sinh để hỗ trợ sáng tạo nội dung|05|
|10_15_17|4|Sử dụng AI có trách nhiệm trong học tập và nghiên cứu|06|

`vnu1001---mau-ho-so-lam-viec-nhom.docx` trùng từng byte với [mẫu DOCX](https://vudmvn.github.io/VNU-CN-AI/vnu1001---mau-ho-so-lam-viec-nhom.docx) tại [trang bài tập nhóm VNU1001](https://vudmvn.github.io/VNU-CN-AI/Rubric_BaiTapNhom_GiuaKy.html). SHA-256 `5731e01bda87914d8628a5aaf145912bdc53246a75b4c6c34d04888ada8286ac`. Bản riêng 07 dùng trực tiếp mẫu này, giữ bốn phần, năm bảng gốc, thêm bảng tiến độ cá nhân, giữ vị trí ký và thêm dòng đánh giá thành viên thứ năm. Không dùng ví dụ làm dữ liệu.

Chưa tìm thấy ảnh rubric riêng của Portfolio. Ma trận tại `RUBRIC-MATRIX.md` là tài liệu đối chiếu cũ trong kho, không xác nhận là đề của giảng viên. Không dùng rubric bài nhóm để chấm 08.

## Chuỗi nguồn theo dự án

|Nguồn đầu vào|Đối chiếu và cách sử dụng|
|---|---|
|10 PNG 960 × 540 trong `1/`|Đối chiếu tên, vị trí, kiểu, thời gian, Recycle Bin và hộp xác nhận. Thứ tự hình 1–10 theo tiền tố tệp lần lượt là 957927443, 957157787, 958278392, 958084686, 957927865, 958279723, 957928216, 958278494, 957928303, 958774750. Hình đầu lấy bản đã che `assets/bai1/step-01*`. Hình 2–10 ưu tiên PNG. 08 chỉ chọn hình 5 và 9.|
|2.docx|Giữ đề tài quyền lợi, nghĩa vụ lao động từ xa ở Việt Nam. Bảng và danh mục gốc có 12 dòng. Không tái dùng thứ hạng chưa đủ căn cứ. Bài 02 tr. 2 giải thích việc loại và tách mục. Bảng tr. 5 được đánh mã mới theo thứ tự Harvard ở tr. 6.|
|3.docx|Mục II cung cấp chín prompt ở `publication/prompts.json`, chuẩn hóa khoảng trắng. Mục III lưu lựa chọn đầu ra. Hình 1–3 là vùng trích từ bản xuất `docs/bao-cao-bai-3-prompt-engineering.pdf`, tr. 6–8, lưu ở `publication/excerpts/30–32.png`. Không có ảnh chụp hay tệp xuất phiên chat gốc.|
|4.docx|Bảng thẻ, bảng quyền, ưu nhược điểm, nhật ký và ba thách thức là lời tự thuật ngày 10/11. Sinh viên xác nhận đây là dự án video Nhóm 19 về ứng dụng AI trong lĩnh vực pháp luật. Đã dùng cho 04, 07 và 08. Các lượt cập nhật và tương tác vẫn là số tự báo cáo. Các khung chờ ảnh thiếu dữ liệu. Ba DOCX 2–4 không chứa ảnh nhúng trong word/media.|
|Ảnh Meet, phân công, video|Dùng `assets/opt/evidence-bai4-meet-clean.webp`, che thêm tên và ảnh riêng trong PDF 04. Phân vai theo `projects/bai-4.html`. Riêng 07 lấy danh sách cần xác nhận từ bản trước khi che ở cc735b2. [Video trên Drive](https://drive.google.com/file/d/1WGAnrti5B0h424XMDHwG-BF3KCPYiV4H/view?usp=sharing) dài 467,665 giây. Đã đọc khung hình theo khoảng 20 giây. Tệp v350, v390, v450 trong `publication/excerpts/` trích 05:50, 06:30, 07:30 đúng phần trình bày của Cường. Không suy ra nhiệm vụ quay, dựng.|
|5.pdf|Tr. 2–4 có prompt, ba phiên bản mở bài, mô tả chỉnh sửa. Năm vùng trích 50–54.png. Tr. 4–6 có bài hoàn chỉnh tại mục 2.2, chép lại trong `publication/article.json`. Tr. 6 có chữ và khung rỗng, không có tranh Canva. Tr. 7–9 có so sánh công cụ và tự ước lượng. Không ghép poster hợp đồng.|
|6.pdf|Tr. 3–4 ghi hai prompt, đầu ra tóm tắt và bảng hiệu chỉnh. Các phần chính sách, đạo đức và sáu quy tắc đối chiếu lại với văn bản nguồn. Tr. 8 chỉ có ảnh 14 × 16 và lớp mặt nạ. Đồ họa đường nối và sáu biểu tượng là bản vector mới.|
|Website và tài nguyên|Đọc trang chủ, sáu trang bài, tổng kết, tài liệu và mẫu in cũ. Ảnh bìa 08 dùng `assets/hero-banner.jpg`. Các ảnh preview cũ và ảnh so sánh giao diện chỉ phản ánh phiên bản web, không tính là ảnh thực hành. Không phục hồi các URL Drive/Docs lỗi trong LINK-AUDIT.md.|

## Lịch sử và kiểm tra chéo

Đã so lại năm PDF xuất bài 2–6 cũ (7, 10, 7, 9, 8 trang), hai bản Portfolio chín trang ở docs và bảy tệp V6.3 (28 trang). Năm và sáu trùng byte với tệp gốc tương ứng. Dùng lịch sử b62bc5d để nhận diện danh mục cũ, c44a737 cho diễn giải bài nhóm, cc735b2 cho giao diện, 88c30d9 cho hệ thống in. Các audit kỹ thuật, kế hoạch, báo cáo nâng cấp, kiểm thử, sao lưu, MISSING-EVIDENCE, FINAL-PDF-AUDIT và PDF-UPGRADE-REPORT là nguồn kiểm tra chéo, không dùng làm chứng cứ điểm.

## Nghiên cứu bổ sung ngày 30/12/2026

- Đọc bản ghi Crossref, tóm tắt và phần nội dung truy cập được. Sáu DOI khớp tác giả, nhan đề, tạp chí và trang hoặc mã bài. Năm theo số in. Không cam kết đã đọc toàn văn qua thuê bao. [Barrero và cộng sự](https://api.crossref.org/works/10.1257/jep.37.4.23), [Bloom và cộng sự 2015](https://api.crossref.org/works/10.1093/qje/qju032), [Bloom và cộng sự 2024](https://www.nature.com/articles/s41586-024-07500-2), [Dingel và Neiman](https://doi.org/10.1016/j.jpubeco.2020.104235), [Wang và cộng sự](https://pmc.ncbi.nlm.nih.gov/articles/PMC7675760/), [Yang và cộng sự](https://www.nature.com/articles/s41562-021-01196-4). Các lượt trích dẫn là ảnh chụp chỉ số Crossref tại ngày tra, có thể thay đổi.
- [Chuyên khảo ILO 2021](https://researchrepository.ilo.org/esploro/outputs/report/Working-from-home-from-invisibility-to/995218635902676), [hướng dẫn ILO 2020](https://researchrepository.ilo.org/esploro/outputs/workingPaper/Teleworking-during-the-COVID-19-pandemic-and/995219451102676), [Bộ luật Lao động hợp nhất](https://vanban.chinhphu.vn/?docid=217002&pageid=27160). Phân biệt công trình quốc tế với căn cứ pháp luật Việt Nam.
- [Quy định UEH](https://daotao.ueh.edu.vn/quy-dinh-ve-viec-kiem-soat-xu-ly-hanh-vi-dao-van-su-dung-tri-tue-nhan-tao-ai-trong-cac-san-pham-hoc-thuat-tai-dai-hoc-kinh-te-thanh-pho-ho-chi-minh/), [USCO](https://www.copyright.gov/newsnet/2025/1060.html), [CDPA §9](https://www.legislation.gov.uk/ukpga/1988/48/section/9?view=plain), [Luật SHTT hợp nhất](https://vanban.chinhphu.vn/?docid=219876&pageid=27160). Các URL còn lại lưu tại [publication/links.json](publication/links.json). Mỗi nguồn chỉ áp dụng trong phạm vi đã nêu trong báo cáo.
