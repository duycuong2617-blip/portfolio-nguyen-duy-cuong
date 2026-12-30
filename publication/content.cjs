const fs = require("node:fs");
const path = require("node:path");
const links = require("./links.json");
const titles = ["Portfolio học phần VNU1001", "Quản lý tệp tin và thư mục", "Tìm kiếm và đánh giá thông tin", "Viết prompt hiệu quả cho các tác vụ học tập", "Cộng tác trên môi trường số", "Sáng tạo nội dung số với AI", "Sử dụng AI có trách nhiệm trong học tập và nghiên cứu"];
const filenames = ["Portfolio-Nguyen-Duy-Cuong-25063062", "01-quan-ly-tep", "02-danh-gia-nguon", "03-viet-prompt", "04-cong-tac-so", "05-sang-tao-noi-dung", "06-ai-co-trach-nhiem"].map(n=>n+".pdf");
const documents=Array.from({length:7},()=>[]);
const add=(n,...blocks)=>documents[n].push(blocks.join(""));
const link=(k,text)=>`<a href="${links[k]}">${text}</a>`;
const head=(section,title,lead)=>`<div><label>${section}</label><h1>${title}</h1><p class="lead">${lead}</p></div>`;
const para=(title,body)=>`<div><h2>${title}</h2><p>${body}</p></div>`;
const note=(title,body)=>`<div class="note"><label>${title}</label>${body}</div>`;
const mono=(title,body)=>`<pre><label>${title}</label>${body.replaceAll("&","&amp;").replaceAll("<","&lt;")}</pre>`;
const quote=text=>`<blockquote>“${text}”</blockquote>`;
const cols=(a,b)=>`<div class="cols">${a}${b}</div>`;
const src=text=>`<div class="source">${text}</div>`;
const table=(label,...lines)=>`<div><label>${label}</label><table>${lines.map((row,i)=>{
  const tag=i?'td':'th';
  return '<tr>'+row.split('|').map(v=>'<'+tag+'>'+v+'</'+tag+'>').join('')+'</tr>';
}).join('')}</table></div>`;
const steps=list=>`<div class="steps">${list.map(([t,d],i)=>'<div class="step"><b>0'+(i+1)+'</b>'+para(t,d)+'</div>').join('')}</div>`;
const refs=(...rows)=>'<div>'+rows.map(s=>'<div class="ref">'+s+'</div>').join('')+'</div>';
const files=fs.readdirSync(path.resolve(__dirname,"../assets/bai1")).filter(s=>s.endsWith(".webp")).sort();
// Prefer lossless screen captures. Never embed the unredacted first frame.
const originals = [null, '957157787_1654307879829942_4566410005429259328_n.png', '958278392_1018852134203474_6868415349041145434_n.png', '958084686_2408765486633162_614085478994147260_n.png', '957927865_1672594657117643_3836864546791134874_n.png', '958279723_1717796720069768_7760172659374819445_n.png', '957928216_1835535484398557_2581799127761723402_n.png', '958278494_1002135082746880_8513427092658554005_n.png', '957928303_1743724644004126_1578131284696528488_n.png', '958774750_30156088354015868_1434009808569743074_n.png'];
function shot(i,caption,x=100,y=30,w=490,h=110){
  const png = "../1/"+originals[i-1];
  const source = i>1 && fs.existsSync(path.resolve(__dirname,png)) ? png : "../assets/bai1/"+files[i-1];
  if(x<115) {x=96; y=36;}
  return `<figure><img class="capture" data-window="${x},${y},${w},${h}" src="data:image/${path.extname(source).slice(1)};base64,${fs.readFileSync(path.resolve(__dirname,source)).toString("base64")}"><figcaption>${caption}</figcaption></figure>`;
}
const meet='<figure><img src="../assets/opt/evidence-bai4-meet-clean.webp"><figcaption>Hình 1 · Google Meet, 22:12 ngày 12/11/2026. Năm ô người dự họp. Đường dẫn và mã phòng đã được che.</figcaption></figure>';
const video=link("video","Video thuyết trình Nhóm 19 · 07:47");
const prompts = require("./prompts.json");
const getPrompt=(i,j)=>prompts[3*(i-1)+j-1];
const law=link("ld","Bộ luật Lao động 45/2019/QH14");
const ds=link("ds","Bộ luật Dân sự 91/2015/QH13");
const hs=link("hs","Bộ luật Hình sự 100/2015/QH13");
const ip=link("ip","Luật Sở hữu trí tuệ, bản hợp nhất 160/VBHN-VPQH");
const gd=link("data","Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15");
const ilo="<i>Working from home: From invisibility to decent work</i>";
const green=[
 ["Dùng hết đồ đang có","Giữ bình còn tốt. Đặt túi vải vào ba lô để nhớ mang theo khi mua đồ."],
 ["Bỏ dụng cụ dùng một lần","Khi đặt đồ ăn về phòng, chọn không lấy thìa đũa nếu đã có sẵn."],
 ["Chờ 72 giờ","Để món đồ trong giỏ. Trả lời ba câu hỏi về cách phối, số lần mặc và lý do mua."],
 ["Trao đổi và sửa chữa","Đổi giáo trình cuối kỳ, tìm đồ đã qua sử dụng hoặc sửa món đồ cũ trước khi thay."]
];
const ethics=[
 ["Tự nghĩ trước","Dành 15–20 phút đọc đề và ghi giả thuyết riêng trước khi hỏi."],
 ["Trở về nguồn","Kiểm tra văn bản, điều khoản, ngày hiệu lực và phạm vi áp dụng."],
 ["Viết bằng lập luận riêng","Tách dữ kiện khỏi suy luận. Bỏ nội dung không kiểm chứng được."],
 ["Khai báo hỗ trợ","Ghi công cụ, ngày, câu hỏi, phần đã dùng và nội dung tự sửa."],
 ["Giữ kín dữ liệu","Loại thông tin nhận dạng. Kiểm tra quyền dùng tài liệu trước khi tải lên."],
 ["Tự kiểm tra","Đóng cửa sổ AI rồi giải thích lại kết luận và một phản ví dụ."]
];

add(1,head("Windows File Explorer · 17.10.2026",titles[1],"Khi hai tệp đều có dung lượng 0 KB, tên và đường dẫn là những dấu hiệu quan trọng nhất để phân biệt chúng."),
para("Bắt đầu từ ổ D","Tôi tạo một thư mục riêng cho bài thực hành. Để kiểm tra vị trí, tôi đọc thanh địa chỉ, rồi so sánh tên mục đang chọn với cột loại tệp trước khi mở hoặc đổi tên."),
shot(1,"Hình 1 · Thư mục thực hành ở cấp gốc của ổ D. Các mục riêng đã được làm mờ.",95,26,490,125),
shot(2,"Hình 2 · Tạo tệp văn bản GhiChuQuanTrong.txt. Cột kích thước hiển thị 0 KB."),
shot(3,"Hình 3 · Sau khi đổi tên, danh sách hiển thị GhiChu.txt. Tên ngắn hơn nhưng chưa mô tả chủ đề."),
note("Cách đọc chuỗi ảnh","Mười hình là các thời điểm riêng lẻ trong buổi thực hành. Tên GhiChuQuanTrong xuất hiện trở lại ở những hình sau. Không có nhật ký đủ để kết luận mọi hình đều theo dõi cùng một tệp."));

add(1,head("Tổ chức thư mục","Đọc đường dẫn trước khi di chuyển","Khi hai thư mục có tệp cùng tên, thanh địa chỉ cho biết bản nào đang mở."),
shot(4,"Hình 4 · TaiLieu nằm trong thư mục thực hành và đã có GhiChuQuanTrong.",100,26,490,105),
shot(5,"Hình 5 · Thư mục cha có TaiLieu cùng hai tệp văn bản trước bước di chuyển.",100,26,490,115),
shot(6,"Hình 6 · Mở TaiLieu để kiểm tra tệp DiChuyen đã đến đúng nơi.",100,26,490,100),
mono("Cây thư mục đọc từ hình 5","D:\\ThucHanh_NguyenDuyCuong\\\n├── TaiLieu\\\n├── DiChuyen.txt.\n└── GhiChuQuanTrong.txt."),
para("Áp dụng cho hồ sơ học tập","Mẫu đề xuất <code>20261017_VNU1001_GhiChu_v01.txt</code> đặt ngày theo thứ tự năm, tháng, ngày để dễ sắp xếp. Tên môn và nội dung giúp nhận diện tệp ngoài thư mục gốc. Tăng số phiên bản khi sửa và lưu bản nộp riêng."));

add(1,head("Xóa và khôi phục","Hai thao tác, hai kết quả","Hộp xác nhận xóa vĩnh viễn và cửa sổ khôi phục trong bộ ảnh ghi hai tên tệp khác nhau."),
'<div class="narrow">'+cols(shot(7,"Hình 7 · Menu của GhiChuQuanTrong. Tên gợi ý khi nén có hai dấu chấm trước rar.",260,74,330,387),shot(8,"Hình 8 · Windows hỏi có xóa vĩnh viễn DiChuyen hay không.",294,140,392,227))+"</div>",
'<div class="narrow">'+cols(shot(9,"Hình 9 · Properties của GhiChuQuanTrong trong Recycle Bin, có nút Restore.",481,71,315,361),'<div>'+shot(10,"Hình 10 · Tệp xuất hiện trong TaiLieu ở lần kiểm tra cuối.",94,29,470,145)+'<p style="margin-top:4mm">Tên và vị trí trong hai hình khớp nhau. Nút Restore cho biết thao tác khôi phục có sẵn ở thời điểm chụp.</p></div>')+"</div>",
para("Giới hạn của kết quả","Hình 9–10 phù hợp với việc khôi phục GhiChuQuanTrong. Chúng không chứng minh có thể lấy lại DiChuyen sau khi xóa vĩnh viễn. Hai tệp rỗng cũng chưa kiểm tra được tính toàn vẹn của nội dung."),
src("Lần sau, tôi sẽ bật hiển thị đuôi tệp, thử với văn bản có nội dung và so sánh bản khôi phục với bản sao độc lập. Hướng dẫn thao tác · "+link("ms","Microsoft Support, File Explorer in Windows")+"."));

add(2,head("Nghiên cứu pháp luật lao động",titles[2],"Khi nhân viên chuyển từ văn phòng sang làm tại nhà, điều gì cần được ghi rõ trong thỏa thuận lao động?"),
para("Phạm vi và công cụ","Bài khảo sát giai đoạn 2019–2026. Tôi tách ba việc: tìm thuật ngữ và bài nghiên cứu qua Google Scholar, tra thông tin xuất bản trong danh mục thư viện, sau đó đọc văn bản quy phạm từ nguồn chính thức."),
mono("01   Văn bản trên miền cơ quan nhà nước",'"làm việc từ xa" "Bộ luật Lao động 2019" site:gov.vn'),
mono("02   Tìm tài liệu có cụm từ trong tiêu đề",'intitle:"làm việc từ xa" "pháp luật lao động" filetype:pdf'),
mono("03   Mở rộng thuật ngữ tiếng Anh",'("remote work" OR "telework" OR "hybrid work") "Vietnam labor law"'),
mono("04   Giới hạn thời gian và loại tin tuyển dụng",'"làm việc từ xa" "quyền lợi người lao động" after:2021-01-01 -"tuyển dụng"'),
para("Cách đọc kết quả","Dấu ngoặc kép giữ cụm từ. OR mở rộng cách gọi, nhưng làm việc kết hợp chỉ giao một phần với làm việc tại nhà. Miền cơ quan và định dạng PDF giúp lọc tài liệu, chưa xác nhận hiệu lực hoặc chất lượng nghiên cứu."),
src("Bốn chuỗi trên là mẫu truy vấn trong portfolio, dùng cho tìm kiếm web. Cú pháp có thể khác trên từng cơ sở dữ liệu. Microsoft Academic đã ngừng hoạt động năm 2021 nên được loại khỏi quy trình tái kiểm tra."));

add(2,head("Đối chiếu danh mục","Mười hai mục trong báo cáo gốc","Mỗi dòng dưới đây là một đầu mối cần kiểm tra. Mục 09 gộp hai văn bản, vì vậy số dòng khác số tài liệu riêng lẻ."),
table("Bảng 1 · Quyết định sử dụng","Mã và nguồn|Dữ kiện ghi trong 2.docx|Xử lý khi biên tập",
"01 · Hoa|Nghiên cứu Lập pháp, 2022|Cần đối chiếu toàn văn và số 15(463).",
"02 · Châu|Khoa học Pháp lý Việt Nam, 2023|Chưa xác nhận tác giả và trang của bài.",
"03 · Nam|Luật học, 6(277), 2023|Thông tin mục lục còn lệch. Tạm loại.",
"04 · Tuấn|Lao động và Xã hội, số 672|Chưa có bản in để xác định bài.",
"05 · Bình|Nhà nước và Pháp luật, 8(390)|Cần kiểm tra lại cặp năm và số kỳ.",
"06 · Lim|Asian Journal of Law and Society, 11(1)|Chưa khớp tên bài với mục lục kỳ.",
"07 · Chí, Bình|Bình luận Bộ luật Lao động|Thông tin nhà xuất bản khác nhau. Cần trang bản quyền.",
"08 · ĐH Luật Hà Nội|Giáo trình Luật Lao động Việt Nam|Cần xác định tập, lần in và nhà xuất bản.",
"09 · Nhà nước|Bộ luật 2019 và Nghị định 145/2020|Dùng văn bản gốc cho vấn đề thuộc phạm vi điều chỉnh.",
"10 · ILO|Working from home, 2021|Dùng cho bối cảnh quốc tế.",
"11 · Lợi|Kỷ yếu hội thảo, 2022|Cần bìa, mục lục và đơn vị tổ chức.",
"12 · Hãng luật|Bình luận về làm việc từ xa|Thay địa chỉ bằng bài truy cập được, không gán tác giả cũ."),
src("Nguồn đối chiếu · Bảng 3 và mục 4.2 của 2.docx. Các mục 01–08 và 11 không được dùng làm căn cứ kết luận. Thiếu dữ liệu thư mục không chứng minh một bài viết không tồn tại."));

add(2,head("Từ nguồn đến kết luận","Địa điểm làm việc và hình thức hợp đồng","Một hợp đồng có thể được giao kết bằng phương tiện điện tử. Điều đó chưa trả lời người lao động sẽ thực hiện công việc ở đâu."),
table("Bảng 2 · Đọc đúng câu hỏi","Điểm tra cứu|Nội dung liên quan|Điều còn phải kiểm tra",
"Điều 14.1|Giao kết điện tử dưới dạng thông điệp dữ liệu theo pháp luật về giao dịch điện tử.|Bằng chứng về nội dung và chủ thể giao kết.",
"Điều 21.1.c|Công việc và địa điểm làm việc là nội dung chủ yếu.|Phạm vi địa điểm các bên đã thỏa thuận.",
"Điều 21.2|Thỏa thuận bảo vệ bí mật kinh doanh, công nghệ khi công việc liên quan trực tiếp.|Loại thông tin cần bảo vệ và phạm vi nghĩa vụ."),
para("Áp dụng vào tình huống","Nếu hợp đồng hiện chỉ ghi địa chỉ văn phòng, tôi sẽ yêu cầu xem điều khoản địa điểm và thỏa thuận thay đổi trước khi kết luận về việc làm ở nhà. Một email gửi lịch họp trực tuyến chưa đủ để xác định hai bên đã sửa hợp đồng."),
note("Bài học về độ tin cậy","Tôi kiểm tra tính cập nhật, mức liên quan, thẩm quyền, độ chính xác và mục đích công bố. Báo cáo ILO giúp đặt câu hỏi về thời gian làm việc. Bài bình luận gợi ý cách viết chính sách. Căn cứ pháp lý cần quay về điều khoản cụ thể."),
para("Tài liệu đã rà soát","Ưu tiên bản gốc và kiểm tra các sửa đổi trước khi áp dụng vào vụ việc."),
refs("Quốc hội (2019). "+law+", Điều 14 và 21.","Chính phủ (2020). "+link("nd","Nghị định 145/2020/NĐ-CP")+" về điều kiện lao động và quan hệ lao động.","ILO (2021). "+ilo+". Geneva, International Labour Office.",link("firm","Phuoc & Partners · Xây dựng chính sách làm việc từ xa")+". Nguồn bình luận thực hành."));

const promptBlocks=i=>[1,2,3].map(j=>mono(i+"."+j+"   "+["","Cơ bản","Cải tiến","Nâng cao"][j],getPrompt(i,j)));
add(3,head("Tác vụ 1 · Tóm tắt",titles[3],"Tôi thử thay đổi cách giao nhiệm vụ để xem bản tóm tắt có giữ được điều kiện và ngoại lệ của Điều 601 Bộ luật Dân sự hay không."),
...promptBlocks(1),
note("Đầu ra được chép trong 3.docx, mục III","Bản 1.1 viết “Việc ai đền phụ thuộc vào việc giao tài sản hợp pháp hay không.” Bản 1.2 đã chia ba ý nhưng gộp phần chuyển giao. Bản 1.3 tách quy định và vận dụng, song câu ghi nhớ vẫn bỏ sót tình thế cấp thiết."),
src("Ba trang đầu trình bày 9 prompt theo tài liệu gốc, đã chuẩn hóa xuống dòng. Bìa 3.docx ghi Bài tập 2. Trong portfolio, đây là dự án thứ ba. Đầu vào dùng chung và đối chiếu pháp lý ở trang 4."));
add(3,head("Tác vụ 2 · Giải thích","Hai thái độ đối với hậu quả","Cùng thấy trước rủi ro, điều gì phân biệt việc bỏ mặc với tin rằng hậu quả có thể tránh được?"),
...promptBlocks(2),
src("Kết quả ghi trong báo cáo · 2.1 dùng hai tình huống rời nhau. 2.2 phân tách lý trí và ý chí. 2.3 giữ chung một bối cảnh để so sánh các dấu hiệu phòng ngừa. Xem phần phản biện ở trang 4."));
add(3,head("Tác vụ 3 · Tạo câu hỏi","Kiểm tra khả năng vận dụng","Thay đổi dạng câu hỏi để buộc người học nhận ra ngoại lệ của quy tắc chung."),
...promptBlocks(3),
src("Trích đầu ra trong 3.docx · 3.1 hỏi “Giao dịch dân sự vô hiệu là gì?”. 3.2 đưa ra trắc nghiệm và nhận định. Bản 3.3 đặt vấn đề liệu mọi vi phạm về hình thức đều làm giao dịch vô hiệu."));
add(3,head("Đánh giá đầu ra","Khi câu trả lời nghe có vẻ đúng","Báo cáo ghi nhận ChatGPT và Gemini nhưng không lưu bản xuất hội thoại, phiên bản theo từng lượt hay kết quả chạy lặp. Nhận xét dưới đây dựa trên phần đầu ra đã được ghi lại."),
para("Đầu vào dùng chung của tác vụ 1","Đoạn đọc trong 3.docx mô tả nguồn nguy hiểm cao độ, ví dụ phương tiện cơ giới, hệ thống tải điện và thú dữ. Đoạn văn nêu trách nhiệm cả khi không có lỗi, hai nhóm ngoại lệ và vấn đề chuyển giao quyền chiếm hữu, sử dụng."),
table("Bảng 1 · Đối chiếu với điều luật","Tác vụ|Chi tiết đầu ra|Cách sửa hoặc kiểm tra",
"1 · Điều 601|Câu nhớ 1.3 quy trách nhiệm cho người nắm quyền chiếm hữu hợp pháp.|Đọc cả khoản 2–4. Xét thỏa thuận khác, chiếm hữu trái pháp luật và điều kiện của từng ngoại lệ.",
"2 · Điều 10–11|Cùng tình huống bẫy chuột, bản 2.3 thay đổi địa điểm và biện pháp cảnh báo.|Việc có biển báo chỉ là một dấu hiệu. Cần phân tích thái độ đối với hậu quả. Nhiều yếu tố cùng đổi khiến khó tách nguyên nhân.",
"3 · Điều 129|Câu 3.3 dùng cụm “đương nhiên vô hiệu trong mọi trường hợp”.|Cần xét dạng vi phạm, mức thực hiện ít nhất hai phần ba nghĩa vụ, yêu cầu của một hoặc các bên và quyết định của Tòa án."),
para("Điều tôi sẽ thay đổi","Tôi sẽ giữ cố định đoạn đọc, công cụ và số câu hỏi. Riêng tác vụ 3 đã đổi từ năm câu xuống bốn nên không thể quy mọi khác biệt cho cách viết prompt. Mỗi lần thử cần lưu cả đầu ra, đánh dấu từng điều kiện bị bỏ và nêu căn cứ sửa."),
note("Khung S-C-A-L-E trong bài","Xác định vai trò và bối cảnh, chia việc thành bước, cho mẫu, đặt giới hạn rồi kiểm tra lại. Ví dụ mẫu giúp thống nhất định dạng nhưng có thể truyền cả lỗi của người ra đề."),
src("Đối chiếu · "+ds+", Điều 21, 125, 129 và 601. "+hs+", khoản 2 Điều 10 và khoản 1 Điều 11."));

add(4,head("Nhóm 19 · QHL4",titles[4],"Năm phần việc cần dẫn đến một kết luận chung. Tôi phụ trách phần cuối, nơi phải phân biệt nội dung nhóm đã làm với định hướng còn đề xuất."),
meet,
table("Bảng 1 · Phân vai theo hồ sơ Nhóm 19","Phần|Phụ trách|Nhiệm vụ",
"01|Vũ Ngọc Diệp|Điều phối",
"02|Nguyễn Thị Khánh Chi|Tra cứu",
"03|Nguyễn Huy Dũng|Thiết kế prompt",
"04|Lê Thế Cường|Lợi ích và rủi ro",
"05|Nguyễn Duy Cường|Kết luận và định hướng"),
para("Phạm vi minh chứng","Ảnh cho thấy buổi họp và danh sách người tham gia. Phân công phần 5 được ghi trên trang dự án. Không dùng thời gian hiện diện để suy ra khối lượng công việc của từng người."),
src(video+" · Tệp trên Google Drive. Bảng đã lược mã sinh viên của các thành viên khác."));
add(4,head("Báo cáo cá nhân · 10.11.2026","Một tuần quản lý công việc","Báo cáo cá nhân 4.docx mô tả quy trình một tuần nhưng không định danh đề tài. Tôi tách nhật ký này khỏi bằng chứng cuộc họp Nhóm 19 ngày 12/11."),
table("Bảng 2 · Nhật ký tự thuật trong báo cáo","Mốc|Việc được ghi lại|Dấu vết nên lưu",
"Ngày 1|Lập thẻ Trello và cấu trúc Drive.|Ảnh bảng việc có người nhận và hạn.",
"Ngày 2|Thu thập và tóm tắt nguồn.|Bảng nguồn kèm đường dẫn gốc.",
"Ngày 3–4|Soạn phần nội dung trên Docs.|Phiên bản trước khi phản biện.",
"Ngày 5–6|Đề xuất sửa và xử lý góp ý.|Bình luận cùng lý do chấp nhận.",
"Ngày 7|Chốt tệp và rà quyền xem.|Bản bàn giao và kết quả mở thử."),
para("Khi quyết định bị trôi trong cuộc trò chuyện","Discord tiện trao đổi nhanh nhưng khó truy vết một thay đổi đã chốt. Báo cáo đề xuất tách kênh thông báo khỏi thảo luận. Tôi sẽ ghi quyết định cuối cùng và hạn mới ngay trên thẻ Trello tương ứng."),
cols(para("Xung đột khi soạn thảo","Trên Google Docs, chỉ sửa trực tiếp phần mình phụ trách. Với phần khác, dùng Đề xuất để người viết có thể chấp nhận hoặc từ chối."),para("Ghi đè bản nộp","Trên Drive, đồng đội có thể nhận xét bản nháp và chỉ xem bản chốt. Hạn chế quyền chỉnh sửa ở thư mục lưu trữ.")),
note("Điều cần cải thiện","Báo cáo không kèm ảnh lịch sử Trello, Discord hay Docs để đối chiếu các con số tự báo cáo. Lần sau, tôi sẽ xuất lịch sử phiên bản và lưu một ví dụ góp ý trước – sau, sau khi che thông tin riêng."),
src("Nguồn · 4.docx, các mục quản lý tác vụ, cấu trúc lưu trữ và ba thách thức. Trang 1 dùng minh chứng riêng của Nhóm 19."));

const artPrompt="Editorial flat vector illustration in warm olive green, terracotta, and cream tones. A young Vietnamese university student sitting at a minimalist Hanoi sidewalk cafe table, holding a stainless steel tumbler next to a canvas tote bag and a laptop. Soft morning sunlight filtering through green tree leaves. Clean composition, no text, no watermark, magazine feature art style, aspect ratio 16:9.";
add(5,head("Sáng tạo nội dung số với AI · Chuyên đề","Tiêu dùng xanh ở giới trẻ đô thị","Từ trào lưu trên mạng đến thói quen bền vững. Bản biên tập rút gọn từ bài viết trong 5.pdf, trang 4–6."),
quote("Mua một chiếc bình giữ nhiệt mới vì màu pastel hợp xu hướng, gom năm chiếc túi vải tote chỉ để cất trong góc tủ, nhưng tối đến vẫn đều đặn đặt đồ ăn giao tận cửa kèm bộ thìa đũa nhựa dùng một lần."),
para("Chiếc túi để quên","Một chiếc túi được tặng ở hội thảo. Một chiếc khác đến cùng đơn hàng đủ mức miễn phí vận chuyển. Lúc xuống cửa hàng tiện lợi, cả hai lại nằm trên giá sách. Câu hỏi đáng đặt ra là làm sao để một trong hai chiếc có mặt ở quầy tính tiền lần tới."),
para("Khi nhãn “xanh” chưa giải thích được gì","Bao bì giấy hay dòng chữ “Eco” dễ nhận thấy hơn thông tin về nguyên liệu, độ bền và khả năng sửa chữa. Trước khi trả thêm tiền, hãy tìm xem nhà sản xuất đang nói về phần bao bì, bản thân sản phẩm hay cả quá trình sản xuất. Nếu câu trả lời mơ hồ, ta vẫn có thể hoãn mua."),
para("Bắt đầu ngay tại phòng trọ","Một thay đổi nhỏ là gấp chiếc túi thường dùng vào ngăn ngoài ba lô. Với bữa tối giao tận cửa, kiểm tra tùy chọn dụng cụ ăn uống trước khi bấm đặt món. Cả hai quyết định đều có thể thực hiện bằng đồ đang có."),
note("Câu hỏi của bài viết","Trước khi tìm một món đồ được quảng cáo là bền vững, mình có thể dùng món nào lâu hơn? Trang sau chuyển câu hỏi này thành bốn lựa chọn trong tuần."),
src("Độc giả · Sinh viên đô thị. Những tình huống trên là ví dụ biên tập. Không dùng chúng để ước tính thói quen của toàn bộ sinh viên hoặc lượng phát thải tránh được."));

add(5,head("Đồ họa thông tin · 01","Bốn lựa chọn trước khi mua","Một hướng dẫn ngắn để dùng tại cửa hàng, trên ứng dụng đặt món hoặc khi mua sắm trực tuyến."),
steps(green),note("Ba câu hỏi sau 72 giờ","01 &nbsp; Mình có ít nhất ba cách phối với quần áo đang có không?<br>02 &nbsp; Mình có định mặc món này hơn 30 lần không?<br>03 &nbsp; Mình mua vì cần hay vì đang được giảm giá?"),
para("Vì sao đặt câu hỏi thay cho số liệu?","Mốc 72 giờ tạo khoảng dừng để xem lại nhu cầu. Số lần mặc là dự định của người mua. Cả hai đều là gợi ý tự kiểm tra, không phải ngưỡng môi trường đã được đo hay kết quả khảo sát."),
src("Đồ họa chữ được dàn lại từ nội dung trang 6 của 5.pdf. Ô ảnh trong tệp gốc trống, vì vậy đây là bản dựng biên tập, không phải hình xuất từ Canva."));

add(5,head("Nhật ký sáng tạo","Từ dàn ý đến bản đọc","Mục tiêu biên tập là giữ góc nhìn của sinh viên, tránh giọng khuyên bảo và biến mỗi đề xuất thành một thao tác cụ thể."),
table("Bảng 1 · Vai trò công cụ theo nhật ký","Bước|Đề xuất từ công cụ|Quyết định của người viết",
"1 · Dàn ý|ChatGPT gợi ý nghịch lý mua đồ xanh. Gemini gợi tình huống ở trường.|Gộp ý lặp, giữ ví dụ phù hợp với người sống ở phòng trọ.",
"2 · Bản nháp|Đoạn mở đi từ “Trong bối cảnh biến đổi khí hậu…” tới một nhận xét chung về Gen Z.|Thử câu hỏi về túi vải trong tủ rồi mở bài bằng cảnh mua bình và đặt đồ ăn.",
"3 · Minh họa|Prompt 3A tả sinh viên ở Hà Nội. Báo cáo ghi nhận chữ trên biển hiệu bị sai.|Ở 3B, xác định chất liệu, ánh sáng, tỷ lệ khung và loại chữ khỏi ảnh.",
"4 · Bố cục|Canva Magic Design đề xuất mẫu. Nhật ký có nhắc Magic Grab.|Sắp lại chữ, kiểm tra dấu tiếng Việt và giảm mật độ chi tiết."),
mono("Prompt 3B · Trích trang 3, 5.pdf",artPrompt),
para("Kiểm tra khả năng tái lập","Báo cáo ngày 20/11/2026 ghi GPT-4o và DALL·E 3. Không có nhật ký dịch vụ để xác nhận phiên bản. OpenAI đã thông báo rút GPT-4o khỏi ChatGPT trong năm 2026. Vì vậy tên mô hình chỉ được ghi nhận theo hồ sơ gốc."),
src("Nguồn · 5.pdf, mục 1.2, 2.1 và 3.2. "+link("gpt","OpenAI, Retiring GPT-4o and other ChatGPT models")+". Lần sau cần lưu ảnh đầu ra, tệp thiết kế và từng bản sửa để đối chiếu trực tiếp."));

add(6,head("Liêm chính học thuật · VNU1001",titles[6],"Một công cụ có thể được phép dùng để tìm ý nhưng bị giới hạn khi làm bài độc lập. Cần kiểm tra đúng văn bản và đúng nhiệm vụ."),
table("Bảng 1 · Ba nguồn có phạm vi khác nhau","Cơ sở|Căn cứ công khai|Cách đọc trong bài này",
"ĐHQGHN|"+link("vn","Giới thiệu học phần công nghệ số và AI")+" và "+link("vnu","Quyết định 6012/QĐ-ĐHQGHN")+".|Cho biết định hướng đào tạo và dạng thức thi VNU1001. Không suy ra tỷ lệ AI cho mọi bài tập.",
"ĐH Bách khoa Hà Nội|"+link("hust","Quyết định 12160/QĐ-ĐHBK, 27/12/2023")+".|Quy định về liêm chính học thuật. Không quy đổi thành một ngưỡng riêng cho AI.",
"ĐH Kinh tế TP.HCM|"+link("ueh","Quyết định 4002/QĐ-ĐHKT-NCPTGKTC, 18/12/2025")+".|Nêu trách nhiệm của người dùng AI và yêu cầu minh bạch. Phạm vi áp dụng thuộc UEH."),
para("Tình huống cần quyết định","Khi được giao tự phân tích một điều luật, tôi có thể ghi ra các cách hiểu của mình trước. Nếu đề bài cho phép dùng AI, tôi có thể yêu cầu công cụ nêu phản ví dụ. Tôi vẫn phải đọc điều khoản, chọn nguồn và giải thích vì sao chấp nhận hoặc bác bỏ ví dụ đó."),
note("Nguy cơ của việc dùng sai căn cứ","Một tỷ lệ do công cụ phát hiện văn bản sinh tự động không cho biết người viết đã đọc tài liệu hay chưa. Cần xem quy định của bài, bản nháp, lịch sử chỉnh sửa và khả năng giải thích lập luận."),
src("Nguồn gốc · 6.pdf, phần 1. Tài liệu ghi “Bài tập 4” theo thứ tự riêng. Portfolio xếp nội dung này ở dự án 6. Bảng trên không thay thế hướng dẫn của giảng viên QHL4."));

add(6,head("Nghiên cứu tình huống · 20.11.2026","Ai sáng tạo phần biểu đạt?","Nhật ký Google Gemini trong 6.pdf ghi hai lượt hỏi về quyền tác giả. Lượt đầu so sánh quốc tế, lượt sau tập trung vào pháp luật Việt Nam."),
mono("Câu hỏi thứ hai · Trích trang 3","Dựa trên Luật Sở hữu trí tuệ Việt Nam hiện hành, hãy phân tích ngắn gọn xem sản phẩm hoàn toàn do AI tạo ra có thỏa mãn khái niệm 'tác giả' và 'tác phẩm' hay không, và chỉ ra khoảng trống pháp lý cần hoàn thiện."),
para("Giới hạn trong câu hỏi và câu trả lời","Bản tóm lược đầu ra gắn quyền tác giả với lao động trí tuệ của con người nhưng chưa dẫn điều khoản. Ngay câu hỏi cũng trộn hai đối tượng. Cần hỏi riêng ai có thể là tác giả và phần biểu đạt nào có thể được bảo hộ."),
table("Bảng 2 · Kiểm tra trước khi dùng kết luận","Nguồn|Kết quả đối chiếu",
link("us","Hoa Kỳ · USCO, 2025")+"|Cần xem phần biểu đạt sáng tạo do con người quyết định. Chỉ cung cấp prompt chưa đủ để mặc nhiên nhận quyền đối với mọi đầu ra.",
"Anh · CDPA 1988, s. 9(3)|Có quy tắc riêng về người thực hiện các sắp xếp cần thiết cho một số tác phẩm do máy tính tạo. Cần xét phạm vi trước khi so sánh.",
"Việt Nam|Khoản 1 Điều 12a và khoản 3 Điều 14 đặt trọng tâm vào người trực tiếp sáng tạo. Khoản 5 Điều 6 còn đề cập đối tượng được tạo với hệ thống AI."),
note("Kết luận đã biên tập","Đối với một ấn phẩm có hỗ trợ AI, cần tách bản nháp của máy, lựa chọn bố cục, nội dung tự viết và sửa đổi có thể chứng minh. Số lượt nhập prompt không đo được mức sáng tạo của người làm."),
src("Đọc thêm · "+ip+". Câu trả lời của Gemini được dùng làm đối tượng phân tích, không làm căn cứ pháp luật."));

add(6,head("Quy tắc cá nhân · Đồ họa 01","Sáu việc trước khi nộp bài","Quy trình tự kiểm tra từ lúc nhận đề đến khi giải trình về sản phẩm. Các mốc thời gian là lựa chọn cá nhân."),
steps(ethics),
para("Tình huống bảo mật","Nếu cần phân tích hợp đồng thực tập, tôi sẽ kiểm tra quyền sử dụng trước, bỏ tên, mã định danh và điều khoản nội bộ. Khi bối cảnh vẫn có thể nhận diện các bên, tôi sẽ dùng tình huống giả định độc lập thay vì gửi hợp đồng lên dịch vụ bên ngoài."),
note("Khai báo cho tình huống ở trang 2","Theo 6.pdf, Google Gemini được dùng ngày 20/11/2026 để gợi ý hướng so sánh và thuật ngữ. Phần đối chiếu điều luật và kết luận do người viết chịu trách nhiệm. Bản gốc lưu tóm lược, chưa có toàn bộ bản xuất hội thoại."),
src("Đồ họa dàn lại từ phần 4 của 6.pdf vì hình cuối tệp không đủ độ phân giải. Tham chiếu · "+gd+", "+link("nd356","Nghị định 356/2025/NĐ-CP")+" và "+link("ai","Luật Trí tuệ nhân tạo 134/2025/QH15")+"."));

const chapters=["Giới thiệu và mục lục","01   Quản lý tệp tin và thư mục","02   Tìm kiếm và đánh giá thông tin","03   Viết prompt cho tác vụ học tập","04   Cộng tác trên môi trường số","05   Sáng tạo nội dung số với AI","06   Sử dụng AI có trách nhiệm","Tổng kết và định hướng","Tài liệu tham khảo"];
const toc=chapters.slice(1).map((t,i)=>`<a href="#p${i+3}"><span>${t}</span><b>${String(i+3).padStart(2,"0")}</b></a>`).join("");
add(0,head("Đại học Quốc gia Hà Nội · Trường Đại học Luật","Portfolio<br>học phần","Nhập môn công nghệ số và ứng dụng trí tuệ nhân tạo"),
'<img src="../assets/hero-banner.jpg" alt="Minh họa bìa portfolio Luật Kinh doanh">',
cols(para("Nguyễn Duy Cường","Mã sinh viên 25063062<br>Ngành Luật Kinh doanh"),para("VNU1001","Lớp QHL4<br>Hồ sơ thực hành · 2026")),
'<div><label>Website học tập</label>'+link("site",links.site)+'</div>');
add(0,head("Giới thiệu","Từ một tệp ghi chú đến một lập luận có căn cứ","Trong quá trình học Luật Kinh doanh, tôi thường phải trả lời hai câu hỏi. Tài liệu này đến từ đâu? Điều gì cho phép tôi tin vào kết luận đang viết?"),
para("Cách tôi chọn minh chứng","Sáu dự án lần lượt đi từ tổ chức dữ liệu, tra cứu và thử câu lệnh đến hợp tác, sáng tạo và tự kiểm tra. Mỗi phần giữ một sản phẩm hoặc một quyết định quan trọng, cùng căn cứ để người đọc có thể kiểm tra lại."),
'<div class="toc"><label>Mục lục · Chọn tên mục để chuyển trang</label>'+toc+'</div>',
note("Đọc hồ sơ","Ảnh thao tác chứng minh trạng thái tại một thời điểm. Nhật ký cá nhân ghi lại cách thực hiện. Phần phân tích giải thích điều có thể kết luận từ hai loại dữ liệu này. Các đề xuất cải thiện được ghi riêng."),
src("Số thứ tự theo sáu dự án của portfolio. Hai báo cáo về prompt và trách nhiệm AI có số bài trên bìa khác thứ tự này. Bản PDF có thể đọc độc lập. "+link("site","Mở phiên bản web và bộ báo cáo chi tiết")+"."));

add(0,head("01   /   Tổ chức dữ liệu",titles[1],"Bài thực hành Windows File Explorer ngày 17/10/2026 đặt ra một phép thử nhỏ: làm sao biết mình vừa khôi phục đúng tệp?"),
shot(5,"Hình 1 · TaiLieu và hai tệp văn bản trước khi di chuyển. Các tệp đều có kích thước 0 KB.",95,29,485,109),
cols(shot(9,"Hình 2 · Cửa sổ Properties trong Recycle Bin ghi vị trí gốc và nút Restore.",480,75,327,354),
'<div>'+para("Dấu vết cần đối chiếu","Tôi so sánh tên trước khi xóa, vị trí gốc và thư mục đích sau khi khôi phục. DiChuyen xuất hiện trong hộp xác nhận xóa vĩnh viễn. Tệp trong thùng rác là GhiChuQuanTrong.")+'<br>'+para("Kết quả","Ảnh cuối cho thấy GhiChuQuanTrong đã có trong TaiLieu. Với tệp rỗng, tôi chỉ kiểm tra được tên và vị trí. Lần sau cần so sánh cả nội dung.")+'</div>'),
mono("Quy tắc đề xuất · Ngày, môn, nội dung, phiên bản","VNU1001/01_ThucHanh/TaiLieu/\n20261017_VNU1001_GhiChu_v01.txt"),
src("Nguồn · Bộ 10 ảnh File Explorer. Bật hiển thị phần mở rộng để tránh nhầm dấu chấm trong tên với đuôi tệp. Xem "+link("ms","hướng dẫn của Microsoft")+"."));

add(0,head("02   /   Tra cứu pháp luật",titles[2],"Có thể suy ra quyền làm việc tại nhà từ việc hợp đồng được ký trực tuyến hay không?"),
mono("Mẫu tìm kiếm trên web",'"làm việc từ xa" "Bộ luật Lao động 2019" site:gov.vn\n("telework" OR "hybrid work") "Vietnam labor law"'),
para("Từ khóa và phạm vi","Tôi dùng từ đồng nghĩa để tìm tài liệu so sánh, giới hạn miền để tìm nguồn nhà nước và kiểm tra từng điều khoản. Từ khóa cho nhiều kết quả không bảo đảm tìm đúng vấn đề."),
table("Bảng 1 · Phân loại 12 dòng trong bảng gốc","Nhóm|Cách dùng sau khi kiểm tra",
"09 · Văn bản|Đọc riêng Bộ luật Lao động và Nghị định 145/2020/NĐ-CP, dù báo cáo xếp cùng một dòng.",
"10 · ILO|Đặt câu hỏi về thời gian làm việc và ranh giới công việc với đời sống riêng.",
"12 · Bình luận|Thay địa chỉ cũ bằng bài viết truy cập được. Chỉ tham khảo thực tiễn xây dựng chính sách.",
"01–08, 11|Tạm gác vì thiếu toàn văn hoặc thông tin số kỳ, tác giả, nhà xuất bản cần đối chiếu thêm."),
note("Kết luận đối với câu hỏi ban đầu","Khoản 1 Điều 14 đề cập hình thức giao kết. Điểm c khoản 1 Điều 21 đề cập công việc và địa điểm làm việc. Để trả lời về làm việc tại nhà, cần đọc điều khoản địa điểm và thỏa thuận thay đổi, nếu có."),
para("Thay đổi trong cách làm","Tôi sẽ lưu thêm trang bản quyền, mục lục số báo và ngày truy cập. Việc chấm điểm một tài liệu khi chưa xác định đúng ấn bản có thể tạo ấn tượng sai về độ tin cậy."),
src("Căn cứ · "+law+" và bảng kiểm nguồn trong 2.docx. Danh mục chọn lọc ở trang 10."));

add(0,head("03   /   Thiết kế câu lệnh","Viết prompt cho tác vụ học tập","Tôi đối chiếu chín câu lệnh trong ba tác vụ. Khác biệt đáng chú ý nhất là một câu trả lời được trình bày tốt vẫn có thể thiếu điều kiện của quy tắc pháp lý."),
mono("Trích prompt 1.1",getPrompt(1,1)),
mono("Trích prompt 1.3","Trình bày bản tóm tắt theo cấu trúc Cornell Note chuẩn học thuật gồm: (1) Từ khóa trọng tâm, (2) Nội dung cốt lõi (tối đa 4 gạch đầu dòng, giữ nguyên thuật ngữ pháp lý chính xác)"),
table("Bảng 2 · Những gì 3.docx ghi nhận","Tác vụ|Cơ bản và cải tiến|Nâng cao và điểm cần kiểm tra",
"Tóm tắt|Từ “ai đền” đến dàn ý ba phần.|Tách quy tắc và vận dụng, nhưng câu ghi nhớ thiếu tình thế cấp thiết.",
"Giải thích|Từ hai ví dụ rời đến so sánh lý trí và ý chí.|Cùng bối cảnh, thay tình tiết phòng ngừa. Cần kiểm tra thái độ đối với hậu quả.",
"Ôn tập|Từ câu hỏi mở đến trắc nghiệm và đúng/sai.|Đưa ngoại lệ về hình thức giao dịch vào câu nhận định. Cần đọc đủ Điều 129."),
para("Cách tôi đánh giá","Với mỗi câu trả lời, tôi sẽ đánh dấu điều kiện được giữ, lược hoặc bổ sung ngoài văn bản. So sánh như vậy giúp phát hiện chỗ cần đọc lại thay vì chỉ chọn câu trả lời dài hơn."),
src("Nguồn · 3.docx, mục II–III, báo cáo thử với ChatGPT và Gemini. Không có bản ghi đầy đủ để xác định mô hình cho từng lượt. Đối chiếu Điều 601 Bộ luật Dân sự và Điều 10–11 Bộ luật Hình sự."));

add(0,head("04   /   Nhóm 19 · QHL4",titles[4],"Phần kết luận cần phản ánh công việc của cả nhóm. Để viết được phần này, tôi phải phân biệt kết quả có bằng chứng với đề xuất cho lần sau."),
meet,
para("Phần việc của tôi","Theo bảng phân công Nhóm 19, bốn phần đầu lần lượt là điều phối, tra cứu, thiết kế prompt và đánh giá lợi ích, rủi ro. Tôi phụ trách phần 5, kết luận và định hướng. Ảnh họp xác nhận bối cảnh cộng tác, không đo được mức đóng góp."),
cols(para("Nhật ký cá nhân","Báo cáo ngày 10/11 mô tả Trello để chia việc, Discord để trao đổi, Docs để góp ý và Drive để giữ bản nộp. Tài liệu chưa xác định tên dự án."),para("Bài học bàn giao","Tôi sẽ chốt mỗi thay đổi bằng ghi chú trên thẻ việc, gắn bản đã duyệt và lưu lịch sử sửa. Việc này giúp người viết kết luận truy lại quyết định.")),
src(video+" · Ảnh Meet và bảng phân vai thuộc hồ sơ nhóm. Quy trình công cụ lấy riêng từ 4.docx."));

add(0,head("05   /   Sáng tạo nội dung số với AI","Một chiếc túi vải dùng được bao lần?","Bài viết về tiêu dùng xanh đặt người đọc vào một tình huống quen thuộc thay vì bắt đầu bằng nhận xét về cả một thế hệ."),
quote("Nhưng hãy thử mở tủ đồ của chính mình: có bao nhiêu chiếc túi vải bạn chưa từng dùng quá hai lần?"),
src("Trích bản biên tập trung gian trong 5.pdf, trang 4."),
steps(green),
para("Từ hình ảnh đến hành động","Ở bản nháp, AI gợi ý dàn ý và lời mở. Tôi chọn chi tiết túi vải và bình giữ nhiệt để đưa câu hỏi về thói quen mua sắm. Với minh họa, câu lệnh 3B chỉ rõ quán cà phê vỉa hè Hà Nội, tông ô liu và yêu cầu không sinh chữ để có thể dàn chữ Việt riêng."),
note("Giới hạn sản phẩm","Bốn bước trên là đồ họa biên tập theo phần chữ ở trang 6. Không có ảnh Canva trong khung gốc để kiểm tra trực quan. Cần lưu ảnh từng lần thử, bản xuất và tệp thiết kế. Chưa đo thay đổi hành vi của độc giả."),
src("Nguồn · 5.pdf, nhật ký công cụ và bài viết. Ba câu hỏi khi chờ mua gồm khả năng phối đồ, số lần dự định mặc và nhu cầu thực so với động cơ giảm giá."));

add(0,head("06   /   Liêm chính học thuật","Sử dụng AI có trách nhiệm","Trong bài nghiên cứu về tác giả của sản phẩm có hỗ trợ AI, tôi dùng phần trả lời của Gemini để tìm điểm cần kiểm chứng."),
para("Một câu hỏi cần tách đôi","Nhật ký ngày 20/11/2026 gộp hai vấn đề: tư cách tác giả và điều kiện bảo hộ tác phẩm. Tôi tách chủ thể sáng tạo khỏi phần biểu đạt, rồi kiểm tra Điều 12a, Điều 14 và khoản 5 Điều 6 Luật Sở hữu trí tuệ. Không suy quyền tác giả từ số lần chỉnh prompt."),
steps(ethics),
note("Tự kiểm tra trước khi chia sẻ","Với bản thảo có dữ liệu cá nhân, tôi cần kiểm tra quyền sử dụng, loại thông tin có thể nhận diện và chọn ví dụ độc lập khi chưa bảo đảm được tính riêng tư."),
src("Đồ họa biên tập từ sáu nguyên tắc trong 6.pdf. Đối chiếu "+ip+" và "+link("ueh","quy định học thuật của UEH")+" trong đúng phạm vi áp dụng."));

add(0,head("Tổng kết · Tự đánh giá","Điều tôi sẽ làm khác đi","Khi đọc lại hồ sơ, tôi nhận ra phần khó nhất là chứng minh một kết luận vừa đủ với những gì còn lưu được."),
para("Một thay đổi trong cách đọc","Trước đây, dòng tên “khôi phục thành công” có vẻ đủ để kể lại thao tác. Đặt hai ảnh cạnh nhau cho thấy cửa sổ xóa và cửa sổ khôi phục mang hai tên tệp khác nhau. Cách kiểm tra này cũng hữu ích khi đối chiếu câu trích dẫn với điều luật."),
table("Bảng 3 · Tự đánh giá theo nhóm năng lực","Năng lực|Điều có thể kiểm tra|Giới hạn cần xử lý",
"Quản lý và tìm kiếm|Ảnh thao tác, truy vấn và bảng nguồn đã phân loại.|Tệp rỗng và thiếu toàn văn của một số nguồn.",
"Prompt và cộng tác|Chín câu lệnh, đoạn trả lời, bảng phân công và cuộc họp.|Thiếu nhật ký hội thoại và lịch sử chỉnh sửa của nhóm.",
"Sáng tạo và trách nhiệm|Bài viết, quyết định biên tập, sáu quy tắc cá nhân.|Chưa có tệp thiết kế gốc và dữ liệu về tác động."),
para("Kế hoạch phát triển","<b>Học kỳ tới.</b> Lưu bản gốc và nhật ký nguồn trong Zotero, kèm ngày kiểm tra và trang trích dẫn.<br><br><b>Khi làm bài nhóm.</b> Dùng một bản chốt chung và lưu dấu vết góp ý cho từng luận điểm quan trọng.<br><br><b>Khi thực tập.</b> Áp dụng quy trình kiểm tra phiên bản, quyền truy cập và căn cứ pháp lý khi rà soát hợp đồng."),
note("Minh bạch biên tập","Hồ sơ sử dụng tài liệu sinh viên cung cấp. Công cụ AI hỗ trợ rà nguồn, biên tập lại nội dung và lập trình xuất bản. Đồ họa dựng từ phần chữ đã được ghi nhãn. Không tự quy đổi thành điểm học phần."));

add(0,head("Danh mục chọn lọc","Tài liệu tham khảo","Tên văn bản và tổ chức có gạch chân dẫn tới nguồn trực tuyến. Phần nhận xét và minh chứng chính nằm trong bản in."),
para("Học phần và liêm chính","ĐHQGHN. "+link("vnu","Quyết định 6012/QĐ-ĐHQGHN ngày 27/11/2025")+", dạng thức đề thi VNU1001. Tham khảo thêm "+link("hust","Quyết định 12160/QĐ-ĐHBK")+" và "+link("ueh","Quyết định 4002 của UEH")+"."),
refs(law+" · Điều 14 và 21. "+link("nd","Nghị định 145/2020/NĐ-CP")+".",ds+" · Điều 21, 125, 129 và 601.",hs+" · Khoản 2 Điều 10, khoản 1 Điều 11.",ip+" · Điều 6, 12a và 14.",gd+" và "+link("nd356","Nghị định 356/2025/NĐ-CP")+".",link("ai","Luật Trí tuệ nhân tạo 134/2025/QH15")+"."),
para("Nghiên cứu và bình luận","ILO (2021). "+ilo+". International Labour Office, Geneva.<br>"+link("firm","Phuoc & Partners · Chính sách làm việc từ xa")+".<br>"+link("us","U.S. Copyright Office (2025). Copyright and Artificial Intelligence, Part 2")+"."),
para("Tư liệu thực hành","Nguyễn Duy Cường (2026). Bộ ảnh File Explorer, ba báo cáo tìm kiếm, prompt và cộng tác, hai báo cáo sáng tạo và trách nhiệm AI. Hồ sơ Nhóm 19 gồm ảnh họp và "+video+"."),
src("Website · "+link("site",links.site)+"<br>Biên tập ngày 30/12/2026 · Tài liệu phục vụ học tập."));
module.exports={documents,titles,filenames};
