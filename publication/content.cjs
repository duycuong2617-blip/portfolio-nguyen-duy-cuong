const fs = require("node:fs");
const path = require("node:path");
const links = require("./links.json");
const titles = ["Portfolio học phần VNU1001", "Quản lý tệp tin và thư mục", "Tìm kiếm và đánh giá thông tin", "Viết prompt hiệu quả cho các tác vụ học tập", "Cộng tác trên môi trường số", "Sáng tạo nội dung số với AI", "Sử dụng AI có trách nhiệm trong học tập và nghiên cứu"];
const filenames=require("./files.json");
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
const meet='<figure><img data-window="0,0,1360,765" data-meeting src="data:image/webp;base64,'+fs.readFileSync(path.resolve(__dirname,"../assets/opt/evidence-bai4-meet-clean.webp")).toString("base64")+'"><figcaption>Hình 1 · Google Meet, 22:12 ngày 12/11/2026. Năm ô người dự họp. Đã che tên các bạn, ảnh cá nhân và mã phòng.</figcaption></figure>';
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

const flow=(...x)=>'<div class="route">'+x.join('<span>→</span>')+'</div>';
const excerpt=(id,caption)=>'<figure><img class="snip" src="excerpts/'+id+'.png"><figcaption>'+caption+'</figcaption></figure>';
add(1,head("Quy trình · 01–04",titles[1],"Mục tiêu là tạo vùng làm việc riêng trên ổ D, sau đó dùng thanh địa chỉ để kiểm tra từng thao tác."),
flow("Win + E","This PC","New Volume (D:)","Thư mục thực hành"),
cols(para("01 · Mở File Explorer","Nhấn Win + E để duyệt tệp. Cửa sổ ở hình 1 xác nhận ứng dụng đang mở. Phím đã bấm không hiện trong ảnh."),para("02 · Chọn vị trí","Mở This PC rồi chọn ổ D. Kiểm tra ký tự ổ trên thanh địa chỉ để không tạo nhầm trong thư mục tải về.")),
shot(1,"Hình 1 · Ổ D sau khi tạo thư mục. Tên các mục riêng đã được che.",95,26,490,125),
para("03 · Tạo thư mục độc lập","Tại ổ D, nhấn Ctrl + Shift + N, nhập <code>ThucHanh_NguyenDuyCuong</code> rồi Enter. Hình 1 cho thấy đúng tên được chọn và loại File folder."),
para("04 · Đi vào thư mục","Nhấp đúp vào tên vừa tạo. Đọc phần sau D: ở hình 2 trước khi tạo tệp. Khi cần quay lại cấp trên, dùng Alt + ↑."),
shot(2,"Hình 2 · Đường dẫn có thêm thư mục vừa tạo. Tệp bên trong đã mang tên dài."),
src("Nguồn · 10 ảnh thực hành ngày 17/10/2026. Số bước theo đề. Ảnh ghi trạng thái, không ghi lại toàn bộ thao tác bàn phím."));
add(1,head("Tên tệp và bản sao · 05–08","Từ ghi chú đến bản sao","Kiểm tra tên và loại tệp ở từng vị trí để phân biệt bản gốc với bản sao."),
para("05 · Tạo văn bản","Chọn New → Text Document, nhập GhiChu.txt nếu đang hiện phần mở rộng. Tạo tệp rỗng để luyện thao tác mà không đụng tới tài liệu học tập."),
shot(3,"Hình 3 · GhiChu xuất hiện dưới dạng Text Document, kích thước 0 KB."),
para("06 · Đổi tên để chỉ rõ nội dung","Chọn tệp, nhấn F2 và đổi thành GhiChuQuanTrong.txt. Đọc lại đuôi trước khi nhấn Enter. Hình 2 và 3 cho thấy hai tên nhưng chưa xác nhận chiều đổi tên."),
para("07 · Tạo nơi lưu bản sao","Trong thư mục thực hành, tạo thư mục con TaiLieu bằng Ctrl + Shift + N. Hình 4 cho thấy TaiLieu ở cuối đường dẫn. Hình 5 cho thấy nó thuộc cấp cha."),
shot(4,"Hình 4 · TaiLieu chứa GhiChuQuanTrong. Đối chiếu với cột Name ở hình 5.",100,26,490,94),
para("08 · Sao chép để giữ bản gốc","Tại cấp cha, chọn GhiChuQuanTrong.txt, nhấn Ctrl + C, mở TaiLieu rồi Ctrl + V. Quay về cấp cha kiểm tra tên vẫn còn. Hai hình phù hợp với kết quả sao chép."),
note("Kiểm tra tên thật","Tên trong ảnh có dấu chấm sau txt. Gợi ý nén ở hình 7 có hai dấu chấm trước rar. Cần bật File name extensions và đọc Properties để tránh thêm đuôi lần nữa."));
add(1,head("Di chuyển · 09","Một tệp đổi vị trí","Đưa DiChuyen.txt vào TaiLieu và kiểm tra khác biệt với thao tác sao chép."),
para("09 · Tạo, cắt và dán","Tạo Text Document ở cấp cha, đặt tên DiChuyen.txt. Chọn đúng hàng, nhấn Ctrl + X, mở TaiLieu rồi Ctrl + V. Chỉ cắt khi không cần giữ thêm một bản ở cấp cha."),
shot(5,"Hình 5 · Cấp cha có TaiLieu và hai tệp văn bản. DiChuyen đang được chọn.",100,26,490,110),
mono("Cây thư mục · ghép trạng thái từ hình 4 và 5","D:\\ThucHanh_NguyenDuyCuong\\\n├── GhiChuQuanTrong.txt\n├── DiChuyen.txt\n└── TaiLieu\\\n    └── GhiChuQuanTrong.txt"),
shot(6,"Hình 6 · Đích TaiLieu có cả hai tệp. Cần kiểm tra thêm thư mục nguồn.",100,26,490,100),
cols(para("Điều quan sát được","DiChuyen đã có mặt ở đích. Hai tệp cùng 0 KB nên dung lượng không giúp phân biệt. Phải đọc đường dẫn và tên."),para("Phép thử phân biệt","Mở lại thư mục nguồn sau khi dán. Nếu cùng tệp vẫn còn ở cả hai nơi, cần kiểm tra xem vừa sao chép hay đã có bản trùng.")),
src("Tên trong cây được chuẩn hóa theo đề. Ảnh chụp hai vị trí ở các thời điểm khác nhau. Chưa có ảnh cấp cha ngay sau lần dán cuối."));
add(1,head("Xóa và khôi phục","Hai thao tác, hai kết quả","Hộp xác nhận xóa vĩnh viễn và cửa sổ khôi phục trong bộ ảnh ghi hai tên tệp khác nhau."),
'<div class="narrow">'+cols(shot(7,"Hình 7 · Menu của GhiChuQuanTrong. Tên gợi ý khi nén có hai dấu chấm trước rar.",260,74,330,387),shot(8,"Hình 8 · Windows hỏi có xóa vĩnh viễn DiChuyen hay không.",294,140,392,227))+"</div>",
'<div class="narrow">'+cols(shot(9,"Hình 9 · Properties của GhiChuQuanTrong trong Recycle Bin, có nút Restore.",481,71,315,361),'<div>'+shot(10,"Hình 10 · Tệp xuất hiện trong TaiLieu ở lần kiểm tra cuối.",94,29,470,145)+'<p style="margin-top:4mm">Tên và vị trí trong hai hình khớp nhau. Nút Restore cho biết thao tác khôi phục có sẵn ở thời điểm chụp.</p></div>')+"</div>",
para("10–11 · Hai cách xóa","Delete đưa GhiChuQuanTrong vào Thùng rác. Với DiChuyen, nhấn Shift + Delete để bỏ qua Thùng rác. Hình 8 chưa xác nhận đã chọn Yes."),
para("12 · Khôi phục","Kiểm tra vị trí gốc, chọn Restore rồi mở TaiLieu để đối chiếu như hình 10."));
add(1,head("Kiểm tra kết quả","Khi nào cần giữ bản thứ hai?","Cùng thấy tệp ở đích nhưng phép thử tại nguồn mới cho biết thao tác nào đã xảy ra."),
table("Bảng 1 · Hành vi thông thường trên ổ cục bộ","Lệnh|Cách thực hiện|Kết quả cần kiểm tra",
"Copy|Ctrl + C rồi Ctrl + V ở đích|Nguồn còn nguyên. Bản sao ở đích có thể sửa độc lập.",
"Cut|Ctrl + X rồi Ctrl + V ở đích|Sau khi di chuyển thành công, mục cũ không còn ở nguồn.",
"Delete|Chọn tệp rồi nhấn Delete|Thường có thể phục hồi từ Recycle Bin nếu cấu hình và kích thước cho phép.",
"Shift + Delete|Kiểm tra tên rồi xác nhận|Bỏ qua Recycle Bin. Không dùng Restore tại đây để lấy lại.",
"Restore|Chọn mục trong Recycle Bin|Kiểm tra đúng thư mục gốc, xử lý nếu trùng tên rồi mở tệp."),
para("Quy tắc đặt tên có thể kiểm tra","Mẫu đề xuất <code>20261017_VNU1001_GhiChu_v01.txt</code> đặt ngày theo thứ tự năm, tháng, ngày. Tăng phiên bản khi sửa và giữ riêng bản đã nộp. Sao chép trong cùng ổ không bảo vệ được trước hỏng ổ."),
note("Giới hạn khi kiểm tra","Hai tệp rỗng chỉ cho phép đối chiếu tên và vị trí. Lần sau cần tạo nội dung dễ nhận biết, chụp nguồn và đích sau khi dán, kiểm tra sau khi xóa rồi mở lại nội dung đã khôi phục."),
src("Hướng dẫn thao tác · "+link("ms","Microsoft Support, File Explorer in Windows")+"."));
add(2,head("Luật Kinh doanh · nghiên cứu tài liệu",titles[2],"Quyền lợi và nghĩa vụ pháp lý của người lao động khi làm việc từ xa theo pháp luật lao động Việt Nam hiện hành."),
para("Vấn đề cần tra cứu","Doanh nghiệp cho nhân viên về nhà làm việc nhưng vẫn gửi yêu cầu vào buổi tối. Thỏa thuận về địa điểm có đồng nghĩa với việc phải trực ngoài giờ? Câu trả lời ảnh hưởng đến cách soạn hợp đồng, ghi nhận thời gian và xử lý dữ liệu của nhân viên."),
para("Ranh giới nghiên cứu","Khảo sát Việt Nam giai đoạn 2019–2026. Phân biệt làm tại nhà toàn thời gian với chế độ kết hợp. Dùng nghiên cứu quốc tế để nhận diện rủi ro, không áp dụng quy định nước ngoài cho hợp đồng trong nước."),
mono("01   Văn bản trên miền cơ quan nhà nước",'"làm việc từ xa" "Bộ luật Lao động 2019" site:gov.vn'),
mono("02   Tìm tài liệu có cụm từ trong tiêu đề",'intitle:"làm việc từ xa" "pháp luật lao động" filetype:pdf'),
mono("03   Mở rộng thuật ngữ tiếng Anh",'("remote work" OR "telework" OR "hybrid work") "Vietnam labor law"'),
mono("04   Giới hạn thời gian và loại tin tuyển dụng",'"làm việc từ xa" "quyền lợi người lao động" after:2021-01-01 -"tuyển dụng"'),
note("Chọn lọc","Dấu ngoặc kép giữ cụm từ, OR mở rộng cách gọi. Lọc tiêu đề, miền và ngày trước khi đọc tóm tắt. Dò tên, tác giả và DOI, gộp bản trùng, đọc phương pháp và ghi giới hạn. Loại tin tuyển dụng, tài liệu không định danh và bản chỉ trùng từ khóa."),
src("Bốn truy vấn mẫu của portfolio. Báo cáo gốc 2.docx dùng Google Scholar. Loại Microsoft Academic đã dừng hoạt động. Rà soát bổ sung ngày 30/12/2026."));
add(2,head("Phương pháp · 30.12.2026","Từ danh sách đến tập nguồn","Tôi cần hai loại căn cứ riêng cho câu hỏi về điều khoản hợp đồng và câu hỏi về hành vi làm việc."),
flow("Định danh","Sàng lọc","Đọc phương pháp","Đối chiếu"),
table("Bảng 1 · Bốn đường tiếp cận","Kênh|Việc thực hiện|Quyết định",
"CSDL học thuật|Đọc bản ghi PubMed Central của Wang và cộng sự, đối chiếu DOI qua Crossref.|Kiểm tra tác giả, năm của số tạp chí và phạm vi mẫu. DOI xác nhận bản ghi, không bảo đảm kết luận.",
"Tạp chí|Đọc tóm tắt nghiên cứu trên Nature và Nature Human Behaviour.|Tách thử nghiệm kết hợp và dữ liệu chuyển sang làm từ xa. Không gộp thành cùng một can thiệp.",
"Chuyên khảo|Đọc nghiên cứu tổng hợp về lao động tại nhà của Berg, Humblet và Soares (2021).|Giữ phần về ranh giới thời gian. Loại suy luận từ lao động gia công sang nhân viên văn phòng.",
"Nguồn mở|Tra Cổng Chính phủ và hướng dẫn ILO (2020).|Ưu tiên điều khoản cho nghĩa vụ. Dùng hướng dẫn để xây dựng câu hỏi quản trị."),
para("Tái kiểm tra 12 dòng trong 2.docx","Các mục 01–08 và 11 thiếu đối chiếu đủ về ấn bản, trang hoặc tác giả. Tách luật và nghị định ở dòng 09. Giữ chuyên khảo ở dòng 10. Mục 12 chuyển thành bình luận tham khảo, không dùng để kết luận nghĩa vụ."),
note("Phần bổ sung mới","Sáu bài báo, hướng dẫn ILO và bản hợp nhất được tra cứu thêm cho lần biên tập này. Không tính bản hợp nhất như nghiên cứu độc lập. Năm công bố theo số in có thể khác năm đăng trực tuyến."),
src("Đọc bản ghi, tóm tắt và phần nội dung truy cập được. Chưa có toàn văn cho mọi nguồn."));
add(2,head("Phân tích · quyền và nghĩa vụ","Làm tại nhà có nghĩa là luôn trực?","Tình huống giả định để thử lập luận. Nhân viên nhận tin lúc 21 giờ sau một ngày làm việc tại nhà."),
table("Bảng 2 · Từ điều khoản đến chứng cứ","Căn cứ|Câu hỏi pháp lý|Dữ liệu cần xem",
"Điều 14.1|Hai bên có giao kết qua thông điệp dữ liệu?|Đối chiếu chủ thể và nội dung. Hình thức điện tử tự nó chưa xác định địa điểm.",
"Điều 21.1.c|Phạm vi địa điểm đã thỏa thuận là gì?|Đọc hợp đồng, phụ lục và thỏa thuận về ngày làm tại nhà. Tách nơi làm việc khỏi phương thức ký.",
"Điều 105, 107|Có yêu cầu làm ngoài thời giờ bình thường?|Xem lịch, chỉ đạo, công việc thực hiện, sự đồng ý và giới hạn. Kiểm tra trường hợp đặc biệt ở Điều 108.",
"Điều 21.2|Công việc có liên quan trực tiếp đến bí mật kinh doanh, công nghệ?|Đọc thỏa thuận bảo vệ và quyền truy cập. Điều khoản bảo mật chưa đủ để suy ra quyền giám sát mọi hoạt động."),
para("Hai cách đọc cùng một tin nhắn","Nếu tin chỉ thông báo lịch sáng hôm sau, dấu thời gian không chứng minh đã làm thêm. Nếu có yêu cầu xử lý ngay, cần xem phản hồi, lịch sử tệp và thời gian thực hiện. Khi xác định là làm thêm, đối chiếu cả tiền lương theo Điều 98."),
note("Kết luận có điều kiện","Người lao động cần thực hiện công việc và bảo vệ thông tin trong phạm vi thỏa thuận. Khi tư vấn cho doanh nghiệp, tôi sẽ ghi riêng khung liên lạc, người phê duyệt làm thêm và cách xác nhận thời gian."),
src("Quốc hội (2019), Điều 14, 21, 98, 105, 107–108. Đối chiếu Văn phòng Quốc hội (2026), Chính phủ (2020) và Quốc hội (2025) về dữ liệu cá nhân. Tra tình trạng hiệu lực tại thời điểm áp dụng."));
add(2,head("Tổng hợp và phản biện","Kết quả nào có thể chuyển sang Việt Nam?","Một phát hiện về năng suất không trả lời câu hỏi ai phải theo dõi tin nhắn lúc hết giờ."),
para("Phân biệt tác động và khả năng triển khai","Bloom, Han và Liang (2024) thử lịch làm kết hợp trong một doanh nghiệp. Kết quả giữ chân nhân viên không đủ để dự đoán tác động của làm từ xa hoàn toàn. Dingel và Neiman (2020) phân loại công việc khả thi tại nhà, không đo hiệu quả thực hiện."),
para("Hai rủi ro đi cùng tính linh hoạt","Yang và cộng sự (2022) cho thấy các nhóm cộng tác có thể trở nên tách biệt. Wang và cộng sự (2021) mô tả xung đột giữa công việc và gia đình. Thêm cuộc họp tối có thể nối hai nhóm nhưng lại làm nặng vấn đề thứ hai."),
para("Đọc xu hướng theo thời gian","Barrero, Bloom và Davis (2023) tổng hợp dữ liệu Mỹ. Thử nghiệm trước dịch của Bloom và cộng sự (2015) hữu ích để phân biệt tác động lịch làm và tự chọn. Khác biệt về thị trường, ngành và thời điểm khiến tôi không chuyển trực tiếp một tỷ lệ sang Việt Nam."),
table("Bảng 3 · Gợi ý soạn quy chế, không phải nghĩa vụ mặc định","Rủi ro|Thực hành đề xuất|Phép kiểm tra",
"Luôn trực|Quy định giờ phản hồi, ngoại lệ và người phê duyệt.|Đối chiếu một tin nhắn tối với ca làm và nhiệm vụ thực tế.",
"Quá tải họp|Bàn giao bằng bản ghi ngắn, có người nhận.|Kiểm tra người nhận có tìm được quyết định và căn cứ.",
"Dữ liệu riêng|Giới hạn quyền theo hồ sơ.|Thử bằng tài khoản người xem, rà lại khi kết thúc phân công."),
src("Phạm vi · ILO (2020) và Berg, Humblet và Soares (2021) gợi ý quản trị. Chưa có khảo sát riêng tại Việt Nam. Cần kiểm tra thêm an toàn lao động và bảo vệ dữ liệu trước khi áp dụng. Bảng nguồn và thư mục đi kèm ở trang 5–6."));
add(2,head("Bảng tổng hợp kèm báo cáo","Đánh giá từng nguồn","Thứ tự ưu tiên cho câu hỏi pháp lý. A là nguồn luật, B là nghiên cứu có phương pháp, C là khuyến nghị. Ưu tiên đúng thẩm quyền trước độ mới và độ gần của mẫu."),
'<div class="compact">'+table("Bảng 4 · Mã khớp thứ tự thư mục","Nguồn|Phương pháp và liên hệ|Tính cập nhật và giới hạn",
"01 · B|Khảo sát, tổng hợp xu hướng làm tại nhà.|Mỹ 2023, sau dịch. Không xác lập nghĩa vụ ở Việt Nam.",
"02 · B|Chuyên khảo tổng hợp thống kê và thể chế lao động tại nhà.|2021, bao gồm cả gia công. Cần tách nhóm nghề khi đối chiếu.",
"03 · B|Thử nghiệm tại tổng đài, đối chiếu hiệu suất.|2015, mốc nền ngoài kỳ khảo sát. Chỉ một đơn vị ở Trung Quốc.",
"04 · B|Thử nghiệm ngẫu nhiên lịch kết hợp và giữ người.|2024, gần bối cảnh hiện tại hơn. Không đại diện làm từ xa cả tuần.",
"05 · A|Nghị định hướng dẫn điều kiện lao động.|2020, tra sửa đổi theo điều. Không phải quy chế làm từ xa riêng.",
"06 · B|Phân loại nghề qua yêu cầu công việc.|Dữ liệu Mỹ đầu dịch, 2020. Khả thi khác với thực hiện.",
"07 · C|Hướng dẫn tổ chức thời gian, giao tiếp.|2020, bối cảnh khẩn cấp. Không có hiệu lực bắt buộc ở Việt Nam.",
"08 · A|Luật gốc về hợp đồng và thời giờ.|2019, có sửa đổi. Kiểm tra văn bản áp dụng vào ngày phát sinh việc.",
"09 · A|Luật về dữ liệu cá nhân khi quản lý từ xa.|2025, đọc với văn bản hướng dẫn. Không tự quyết định giờ làm.",
"10 · A|Bản hợp nhất để truy tìm điều và chú thích sửa đổi.|2026, cần kiểm tra thay đổi sau ngày hợp nhất. Không tính hai lần.",
"11 · B|Phỏng vấn và khảo sát về thiết kế công việc.|2021, tự báo cáo trong dịch. Không suy ra quan hệ nhân quả.",
"12 · B|Phân tích mạng giao tiếp và thay đổi khi làm từ xa.|2022, dữ liệu một hãng công nghệ thời dịch. Thiếu tương tác ngoài hệ thống.")+'</div>',
src("Khi nguồn khác nhau, xét thẩm quyền, thời điểm và đối tượng trước khi ghép kết quả. Nguồn 03 chỉ làm đối chứng lịch sử."));
const doi=id=>' <a href="'+(['10.1093','10.1257','10.1111'].includes(id.split('/')[0])?'https://api.crossref.org/works/':'https://doi.org/')+id+'">doi:'+id+'</a>.';
add(2,head("Thư mục đi kèm · Harvard","Tài liệu tham khảo","Thứ tự tác giả. Tiêu đề gạch chân liên kết đến nguồn mở. Ngày tra cứu 30/12/2026."),
'<div class="bib">'+refs(
"01　Barrero, J.M., Bloom, N. and Davis, S.J. (2023) ‘The evolution of work from home’, <i>Journal of Economic Perspectives</i>, 37(4), pp. 23–49."+doi("10.1257/jep.37.4.23"),
"02　Berg, J., Humblet, M. and Soares, S. (2021) "+link("book",ilo)+". Geneva: ILO.",
"03　Bloom, N., Liang, J., Roberts, J. and Ying, Z.J. (2015) ‘Does working from home work? Evidence from a Chinese experiment’, <i>The Quarterly Journal of Economics</i>, 130(1), pp. 165–218."+doi("10.1093/qje/qju032"),
"04　Bloom, N., Han, R. and Liang, J. (2024) ‘Hybrid working from home improves retention without damaging performance’, <i>Nature</i>, 630, pp. 920–925."+doi("10.1038/s41586-024-07500-2"),
"05　Chính phủ (2020) "+link("nd","<i>Nghị định 145/2020/NĐ-CP</i>")+". Hà Nội.",
"06　Dingel, J.I. and Neiman, B. (2020) ‘How many jobs can be done at home?’, <i>Journal of Public Economics</i>, 189, 104235."+doi("10.1016/j.jpubeco.2020.104235"),
"07　International Labour Organization (2020) "+link("guide","<i>Teleworking during the COVID-19 pandemic and beyond: A practical guide</i>")+". Geneva: ILO.",
"08　Quốc hội (2019) "+law+". Hà Nội.",
"09　Quốc hội (2025) "+gd+". Hà Nội.",
"10　Văn phòng Quốc hội (2026) "+link("merged","<i>Bộ luật Lao động, 18/VBHN-VPQH</i>")+". Hà Nội.",
"11　Wang, B., Liu, Y., Qian, J. and Parker, S.K. (2021) ‘Achieving effective remote working during the COVID-19 pandemic: A work design perspective’, <i>Applied Psychology</i>, 70(1), pp. 16–59."+doi("10.1111/apps.12290"),
"12　Yang, L. et al. (2022) ‘The effects of remote work on collaboration among information workers’, <i>Nature Human Behaviour</i>, 6, pp. 43–54."+doi("10.1038/s41562-021-01196-4"))+"</div>",
src("Lượt trích dẫn theo Crossref ngày 30/12/2026 (is-referenced-by-count) · 01 có 412, 03 có 1.566, 04 có 367, 06 có 1.340, 11 có 1.521 và 12 có 690. Chỉ số phụ thuộc tuổi bài và độ phủ, không dùng thay kiểm tra phương pháp. Ba DOI dẫn tới bản ghi Crossref để tra cứu."));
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

add(3,head("Bảng so sánh kèm báo cáo","Chín đầu ra qua ba phép thử","Trích mục III của 3.docx. Chưa có ảnh hội thoại gốc."),
excerpt(30,"Hình 1 · Trang 6. Tác vụ 1.1 thiếu điều kiện thực hiện trách nhiệm."),
excerpt(31,"Hình 2 · Trang 7. Hai biến thể của tình huống 2.3."),
excerpt(32,"Hình 3 · Trang 8. Câu nhận định trong kết quả 3.3."),
table("Bảng 2 · So sánh theo sáu tiêu chí","Tiêu chí|Cơ bản → cải tiến|Nâng cao và giới hạn",
"Chính xác và đầy đủ|1.1 dùng từ “đền”. 1.2 có ba nhóm ý nhưng gộp điều kiện chuyển giao.|1.3 tách quy định và ứng dụng. Cần kiểm lại ngoại lệ vì giới hạn 30 từ có thể làm mất điều kiện.",
"Liên quan và cấu trúc|2.1 dùng hai ví dụ xa nhau. 2.2 buộc xét lý trí và ý chí.|2.3 giữ tình huống chung, thuận so sánh nhưng không thể chỉ dựa vào biển báo.",
"Áp dụng và sai lệch|3.1 thiên về nhớ. 3.2 đúng cơ cấu nhưng vẫn hỏi thời hiệu.|3.3 thử ngoại lệ qua câu nhận định. Mẫu sai có thể khiến mô hình lặp lỗi."),
src("Nguyên tắc rút ra · Chọn một biến cần thử, cho mẫu đã kiểm tra, giữ chỗ cho ngoại lệ, buộc đối chiếu nguồn và lưu cả câu trả lời trước khi sửa."));
const frame=(t,text)=>'<figure><img src="excerpts/v'+t+'.jpg"><figcaption>'+text+'</figcaption></figure>';
add(4,head("Báo cáo cá nhân · Nhóm 19 · QHL4",titles[4],"Sản phẩm nhóm là video Ứng dụng AI trong lĩnh vực pháp luật. Tôi trình bày phần 5, kết luận và định hướng tương lai."),
frame(350,"Hình 1 · 05:50. Tôi giới thiệu tên khi chuyển sang phần kết luận."),
cols(frame(390,"Hình 2 · 06:30. Vai trò của luật sư."),frame(450,"Hình 3 · 07:30. Năng lực cần rèn luyện.")),
para("Phần việc có thể đối chiếu","Sau phần lợi ích và rủi ro, tôi nối hai vấn đề với quyết định nghề nghiệp. Nếu công cụ hỗ trợ rà soát hợp đồng, người đọc vẫn phải đối chiếu nguồn luật và giữ bí mật dữ liệu. Đoạn cuối chuyển từ nhận định sang kỹ năng cần rèn."),
src(video+" · Các mốc tính từ đầu tệp. Khung hình xác nhận phần thuyết trình. Chưa có căn cứ phân vai quay, dựng hoặc xác định ai viết từng câu trong kịch bản."));
add(4,head("Không gian làm việc · nhật ký cá nhân","Mỗi công cụ giữ một loại thông tin","Báo cáo 4.docx ngày 10/11/2026 không ghi tên dự án. Các thao tác sau được trình bày theo nhật ký, tách khỏi buổi Meet ngày 12/11."),
flow("Discord","Trello","Google Docs","Google Drive"),
table("Bảng 1 · Thiết lập và hiệu quả theo báo cáo cá nhân","Công cụ|Thiết lập tôi mô tả|Giá trị và điều kiện",
"Trello|Năm thẻ có người nhận, hạn, checklist và nhãn Khẩn cấp, Nội dung, Rà soát.|Liên kết Drive gắn qua Power-Up giúp mở đúng tài liệu. Trạng thái thẻ cần khớp bản thực tế.",
"Docs|Soạn phần được giao, phản biện bằng nhận xét và đề xuất.|Người viết quyết định nhận hay từ chối. Đóng nhận xét chưa chứng minh đã sửa đúng.",
"Drive|Tách nguồn, nháp, bản nộp và kho cũ.|Một đường dẫn dùng chung giảm bản sao nhưng vẫn phải thử quyền của người nhận.",
"Discord|Tách kênh tiến độ, thảo luận và tài liệu.|Dễ hỏi nhanh. Nếu chỉ chốt trong chat, người vào sau khó tìm quyết định."),
para("Cách kiểm tra một vòng bàn giao","Từ thẻ Rà soát, mở tài liệu đính kèm, tìm ý kiến chưa xử lý rồi so bản trước và sau. Nếu thẻ đã đóng mà Docs vẫn còn đề xuất ảnh hưởng kết luận, tôi sẽ chuyển thẻ về trạng thái chờ duyệt."),
note("Dấu vết còn thiếu","Một ảnh thẻ chứa nhãn, hạn, tên tài khoản và liên kết cần đi cùng lịch sử sửa trên Docs. Chỉ chụp giao diện chính sẽ không cho biết ai làm việc gì."));
add(4,head("Báo cáo cá nhân · 10.11.2026","Một tuần quản lý công việc","Điểm khó nhất khi theo dõi tiến độ là xác định lúc nào công việc đã sẵn sàng để bàn giao cho người tiếp theo."),
table("Bảng 2 · Nhật ký tự thuật trong báo cáo","Mốc|Việc được ghi lại|Dấu vết nên lưu",
"Ngày 1|Lập thẻ Trello và cấu trúc Drive.|Ảnh bảng việc có người nhận và hạn.",
"Ngày 2|Thu thập và tóm tắt nguồn.|Bảng nguồn kèm đường dẫn gốc.",
"Ngày 3–4|Soạn phần nội dung trên Docs.|Phiên bản trước khi phản biện.",
"Ngày 5–6|Đề xuất sửa và xử lý góp ý.|Bình luận cùng lý do chấp nhận.",
"Ngày 7|Chốt tệp và rà quyền xem.|Bản bàn giao và kết quả mở thử."),
para("Đọc bốn lần cập nhật","Theo 4.docx, các mốc báo tiến độ là ngày 1, 3, 5 và 7. Tôi phân biệt ngày lập thẻ với ngày duyệt và ngày bàn giao. Đánh dấu xong checklist cá nhân ở ngày 4 vẫn có thể để thẻ chờ phản hồi."),
para("Tương tác nào là hỗ trợ?","Báo cáo ghi 4 lượt tiến độ, 5 thảo luận, 3 chia sẻ tài liệu và 2 hỗ trợ định dạng hoặc phân quyền. Tổng là 14 lượt tự khai. Không thể coi cả 14 lượt là giải đáp cho bạn khác. Một tin có thể vừa báo tiến độ vừa gửi tài liệu."),
note("Cách đối soát đề xuất","Xuất lịch sử theo tuần, lọc người gửi, đếm một lần cho mỗi mã tin và nối câu hỏi với phản hồi có kết quả. Đối chiếu 4 mốc Trello với dấu thời gian. Thiếu nhật ký nên chưa xác nhận ngưỡng của rubric."));
add(4,head("Quản trị tài nguyên","Ai được sửa bản nào?","Đặt quyền theo vòng đời tài liệu để giữ nguồn nguyên vẹn và vẫn nhận được góp ý trước khi chốt."),
mono("Các nhánh được nêu trong 4.docx · trích theo chức năng","02.1_NguonThamKhao\n03.1_PhanViec\n04_SanPham_HoanThien\n05_LuuTru_BanCu_Archive"),
table("Bảng 3 · Quyền theo nhật ký","Loại|Người phụ trách / nhóm|Giảng viên và người khác",
"Nguồn|Sửa / Xem|Hạn chế, tránh phát tán bản gốc.",
"Nháp|Sửa / Nhận xét|Hạn chế trong lúc soạn.",
"Bản nộp|Sửa / Xem|Xem qua liên kết được chia sẻ.",
"Lưu trữ|Sửa / Xem|Hạn chế, phục vụ truy hồi."),
mono("Trật tự trường tên tệp theo báo cáo","Mã nhóm_Mã mục_Tên tài liệu không dấu_Tên cá nhân_YYYYMMDD_vX.Y"),
para("Phép kiểm tra còn thiếu","Nhật ký mô tả ba cấp nhưng chưa có ảnh toàn cây. Để kiểm tra quy chuẩn, cần xuất danh sách có đường dẫn, kiểm từng trường tên và chia số tệp hợp lệ cho toàn bộ tệp thuộc phạm vi. Chưa có mẫu số nên không xác nhận tỷ lệ tuân thủ."),
note("Rủi ro quyền kế thừa","Dù tệp ghi chỉ xem, quyền ở thư mục cha có thể rộng hơn dự kiến. Tôi sẽ mở thử bằng tài khoản người nhận, kiểm tra có xem được đúng bản và không tiếp cận được nháp riêng."));
add(4,head("Phản tư · phân biệt hoạt động và sản phẩm","Ba điểm dễ mất dấu đóng góp","Một cuộc họp cho biết nhóm đã kết nối. Để truy nguyên quyết định cần thêm thẻ, phiên bản và phản hồi."),
meet.replace("Hình 1","Hình 4"),
para("01 · Tin nhắn trôi","Khi hạn mới nằm trong chuỗi trao đổi, người vắng dễ theo hạn cũ. Ghi lại hạn và người chịu trách nhiệm trên thẻ, rồi đối chiếu với thông báo đã ghim."),
para("02 · Sửa chồng nội dung","Sửa trực tiếp phần của nhau có thể làm mất căn cứ kết luận. Dùng đề xuất và giao người viết chính duyệt. So lịch sử để kiểm lại đoạn thay đổi."),
para("03 · Ghi đè bản cuối","Tệp đính kèm qua chat tạo nhiều bản cùng tên. Chỉ bàn giao một liên kết đã duyệt, khóa quyền nhóm ở chế độ xem và lưu phiên bản trước. Thử lại đường dẫn sau khi chuyển thư mục."),
src("Nguồn · 4.docx, phần thách thức và giải pháp. Các phép thử nêu trên là đề xuất. Ảnh Meet và video không thay thế lịch sử chỉnh sửa."));
const artPrompt="Editorial flat vector illustration in warm olive green, terracotta, and cream tones. A young Vietnamese university student sitting at a minimalist Hanoi sidewalk cafe table, holding a stainless steel tumbler next to a canvas tote bag and a laptop. Soft morning sunlight filtering through green tree leaves. Clean composition, no text, no watermark, magazine feature art style, aspect ratio 16:9.";
add(5,head("Sáng tạo nội dung số với AI · Chuyên đề","Tiêu dùng xanh ở giới trẻ đô thị","Từ trào lưu trên mạng đến thói quen bền vững. Bản biên tập rút gọn từ bài viết trong 5.pdf, trang 4–6."),
quote("Mua một chiếc bình giữ nhiệt mới vì màu pastel hợp xu hướng, gom năm chiếc túi vải tote chỉ để cất trong góc tủ, nhưng tối đến vẫn đều đặn đặt đồ ăn giao tận cửa kèm bộ thìa đũa nhựa dùng một lần."),
para("Chiếc túi để quên","Một chiếc túi được tặng ở hội thảo. Một chiếc khác đến cùng đơn hàng đủ mức miễn phí vận chuyển. Lúc xuống cửa hàng tiện lợi, cả hai lại nằm trên giá sách. Câu hỏi đáng đặt ra là làm sao để một trong hai chiếc có mặt ở quầy tính tiền lần tới."),
para("Khi nhãn “xanh” chưa giải thích được gì","Bao bì giấy hay dòng chữ “Eco” dễ nhận thấy hơn thông tin về nguyên liệu, độ bền và khả năng sửa chữa. Trước khi trả thêm tiền, hãy tìm xem nhà sản xuất đang nói về phần bao bì, bản thân sản phẩm hay cả quá trình sản xuất. Nếu câu trả lời mơ hồ, ta vẫn có thể hoãn mua."),
para("Bắt đầu ngay tại phòng trọ","Một thay đổi nhỏ là gấp chiếc túi thường dùng vào ngăn ngoài ba lô. Với bữa tối giao tận cửa, kiểm tra tùy chọn dụng cụ ăn uống trước khi bấm đặt món. Cả hai quyết định đều có thể thực hiện bằng đồ đang có."),
note("Câu hỏi của bài viết","Trước khi tìm một món đồ được quảng cáo là bền vững, mình có thể dùng món nào lâu hơn? Trang 6 trình bày bốn lựa chọn. Bài gốc ở trang 7–9."),
src("Độc giả · Sinh viên đô thị. Những tình huống trên là ví dụ biên tập. Không dùng chúng để ước tính thói quen của toàn bộ sinh viên hoặc lượng phát thải tránh được."));
add(5,head("Nhật ký sáng tạo","Từ dàn ý đến bản đọc","Mục tiêu biên tập là giữ góc nhìn của sinh viên, tránh giọng khuyên bảo và biến mỗi đề xuất thành một thao tác cụ thể."),
table("Bảng 1 · Vai trò công cụ theo nhật ký","Bước|Đề xuất từ công cụ|Quyết định của người viết",
"1 · Dàn ý|ChatGPT gợi ý nghịch lý mua đồ xanh. Gemini gợi tình huống ở trường.|Gộp ý lặp, giữ ví dụ phù hợp với người sống ở phòng trọ.",
"2 · Bản nháp|Đoạn mở đi từ “Trong bối cảnh biến đổi khí hậu…” tới một nhận xét chung về Gen Z.|Thử câu hỏi về túi vải trong tủ rồi mở bài bằng cảnh mua bình và đặt đồ ăn.",
"3 · Minh họa|Prompt 3A tả sinh viên ở Hà Nội. Báo cáo ghi nhận chữ trên biển hiệu bị sai.|Ở 3B, xác định chất liệu, ánh sáng, tỷ lệ khung và loại chữ khỏi ảnh.",
"4 · Bố cục|Canva Magic Design đề xuất mẫu. Nhật ký có nhắc Magic Grab.|Sắp lại chữ, kiểm tra dấu tiếng Việt và giảm mật độ chi tiết."),
mono("Prompt 3B · Trích trang 3, 5.pdf",artPrompt),
para("Kiểm tra khả năng tái lập","Báo cáo ngày 20/11/2026 ghi GPT-4o và DALL·E 3. Không có nhật ký dịch vụ để xác nhận phiên bản. OpenAI đã thông báo rút GPT-4o khỏi ChatGPT trong năm 2026. Vì vậy tên mô hình chỉ được ghi nhận theo hồ sơ gốc."),
src("Nguồn · 5.pdf, mục 1.2, 2.1 và 3.2. "+link("gpt","OpenAI, Retiring GPT-4o and other ChatGPT models")+". Lần sau cần lưu ảnh đầu ra, tệp thiết kế và từng bản sửa để đối chiếu trực tiếp."));
add(5,head("Nhật ký · từ ý tưởng đến bố cục","Tách phần viết khỏi phần vẽ","Dùng cùng một đề cho hai công cụ văn bản giúp so sánh cách chọn góc tiếp cận trước khi yêu cầu viết nháp."),
excerpt(50,"Hình 1 · 5.pdf, tr. 2. Đề chung cho ChatGPT và Gemini."),
para("Từ kết quả đến quyết định","ChatGPT đưa ra mâu thuẫn giữa nhãn xanh và hành vi mua thêm. Gemini đưa ra ví dụ đặt đồ ăn và thu gom pin ở trường. Tôi giữ câu hỏi về nhu cầu, chọn tình huống gần phòng trọ và bỏ các giải pháp quá tốn kém."),
mono("Prompt 2 · trích phần yêu cầu","hãy viết bản nháp phần Mở bài và Mục 1 phân tích tâm lý 'FOMO xanh' của Gen Z. Giọng văn gần gũi, châm biếm nhẹ nhàng, tránh sáo rỗng hay giáo điều, độ dài khoảng 300 từ."),
excerpt(51,"Hình 2 · 5.pdf, tr. 3. Lệnh 3A và lỗi chữ trên biển hiệu theo nhật ký."),
para("Chuyển sang thiết kế","Sau khi sửa lệnh vẽ, mô tả cho Magic Design là “Infographic dọc tóm tắt 4 bước tiêu dùng xanh thực chất cho sinh viên, phong cách tối giản, tông màu xanh rêu và be”. Tách chữ khỏi tranh để kiểm tra dấu và sửa từng dòng."),
src("Hình 1–5 là vùng trích từ báo cáo gốc. Không có ảnh giao diện công cụ, tệp thiết kế hay tranh xuất độc lập để xác nhận từng lần tạo."));
add(5,head("Đối chiếu phiên bản","Từ lời khẳng định sang câu hỏi","Theo dõi cùng một đoạn mở đầu qua ba lần viết để xác định cụ thể phần thay đổi."),
excerpt(52,"Hình 3 · Trước biên tập, tr. 3. Bản nháp coi Gen Z là lực lượng tiên phong."),
excerpt(53,"Hình 4 · Bản giữa, tr. 4. Câu hỏi về túi vải xuất hiện sau bối cảnh mạng xã hội."),
excerpt(54,"Hình 5 · Sau biên tập, tr. 4. Bài hoàn chỉnh mở bằng ba hành vi đối lập."),
table("Bảng 2 · Trước và sau","Thành phần|Trước|Sau và lý do",
"Chủ thể|Khái quát một thế hệ.|Một người mua bình, tích túi và vẫn nhận đồ nhựa. Độc giả có thể tự đối chiếu.",
"Trật tự|Nêu vấn đề môi trường rồi giới thiệu xu hướng.|Đặt nghịch lý trước để người đọc tự đặt câu hỏi về thói quen.",
"Chứng cứ|Câu mở có vẻ như kết quả xã hội học.|Đọc như một tình huống minh họa. Bỏ tỷ lệ tăng giá thiếu nguồn khỏi bản rút gọn."),
src("Các tỷ lệ trên hình là ước lượng ghi trong bản gốc, chưa có số liệu kiểm chứng. So sánh ở đây chỉ xét thay đổi về cách kể."));
add(5,head("Phân tích vai trò AI","Ai quyết định điều độc giả sẽ nhớ?","Một bài viết về giảm tiêu dùng có thể vô tình trở thành danh sách gợi ý mua đồ mới. Đây là điểm tôi dùng để kiểm tra mọi phương án."),
para("So sánh trên cùng một đầu vào","ChatGPT hữu ích khi cần chia một vấn đề rộng thành các luận điểm. Tuy nhiên, nếu giữ nguyên đoạn giới thiệu, tôi phải chứng minh nhận định về cả một thế hệ. Gemini giúp tôi nhìn thấy tình huống nhỏ hơn, như cách sinh viên chọn dụng cụ ăn uống. Một ví dụ quen thuộc chỉ giúp người đọc nhận ra vấn đề. Nó không cho biết hành vi ấy phổ biến đến mức nào. Tôi chọn giữ ví dụ và thu hẹp kết luận."),
para("Chi phí chuyển sang khâu kiểm tra","Khi câu lệnh vẽ còn rộng, yêu cầu một khung cảnh Hà Nội khiến tôi phải kiểm tra cả chữ trên biển. Lần sau, việc tách lớp chữ ra khỏi tranh cho phép sửa tiếng Việt mà không phải tạo lại toàn cảnh. Đổi lại, tôi cần xem xét tính nhất quán của hình, quyền sử dụng và khả năng truyền đạt khi không có chú thích. Thiếu ảnh xuất khiến tôi không thể kiểm tra độc lập kết quả mà nhật ký mô tả."),
para("Thiết kế và trách nhiệm","Canva giúp thử nhanh nhiều thứ tự đọc. Bố cục đẹp vẫn có thể làm con số 72 giờ giống một tiêu chuẩn môi trường. Tôi đặt ba câu hỏi bên cạnh mốc thời gian để người xem hiểu đó là mẹo cân nhắc. Trước khi chia sẻ, cần kiểm tra giấy phép của từng tài nguyên, ghi nguồn và công bố phần hỗ trợ của máy. Một tranh minh họa không được chú thích như ảnh ghi nhận hành vi thật."),
note("Cách đánh giá đóng góp","Tôi đối chiếu đề bài, đoạn nháp, bản sửa và quyết định dàn trang. Bảng gốc ước lượng 65% cá nhân, 35% AI nhưng thiếu tiêu chí trọng số và lịch sử phiên bản. Chưa thể xác nhận ngưỡng trên 50% cá nhân."),
src("Nguồn · 5.pdf, tr. 2–9. Bản viết rút gọn ở trang 1 và đồ họa kèm theo được biên tập lại cho hồ sơ. Không quy đổi nhận xét về tốc độ thành thời gian đo được."));
add(5,head("Sản phẩm kèm theo · Đồ họa 01","Bốn lựa chọn trước khi mua","Một hướng dẫn ngắn để dùng tại cửa hàng, trên ứng dụng đặt món hoặc khi mua sắm trực tuyến."),
steps(green),note("Ba câu hỏi sau 72 giờ","01 &nbsp; Mình có ít nhất ba cách phối với quần áo đang có không?<br>02 &nbsp; Mình có định mặc món này hơn 30 lần không?<br>03 &nbsp; Mình mua vì cần hay vì đang được giảm giá?"),
para("Vì sao đặt câu hỏi thay cho số liệu?","Mốc 72 giờ tạo khoảng dừng để xem lại nhu cầu. Số lần mặc là dự định của người mua. Cả hai đều là gợi ý tự kiểm tra, không phải ngưỡng môi trường đã được đo hay kết quả khảo sát."),
src("Đồ họa chữ được dàn lại từ nội dung trang 6 của 5.pdf. Ô ảnh trong tệp gốc trống, vì vậy đây là bản dựng biên tập, không phải hình xuất từ Canva."));
const article=require("./article.json");
const passage=i=>'<p>'+article[i]+'</p>';
add(5,head("Sản phẩm gốc · 1 / 3 · chép từ 5.pdf, tr. 4–5","Tiêu dùng xanh ở giới trẻ đô thị Việt Nam",'Từ “trào lưu sống ảo” đến thói quen bền vững'),
note("Phạm vi đọc","Ba trang sau lưu bài viết gốc để so sánh. Các nhận định về hành vi, giá cả và tác động môi trường là lời trong bài viết, chưa phải số liệu đã kiểm chứng."),
passage(1),para(article[2],article[3]),passage(4),passage(5),
src("Chú thích biên tập · Bản gốc không nêu nghiên cứu vòng đời, loại túi và chỉ số tác động cụ thể. Không dùng số lần tái sử dụng trong đoạn cuối làm ngưỡng chung."));
add(5,head("Sản phẩm gốc · 2 / 3 · 5.pdf, tr. 5","Nhãn xanh và quyết định mua","Bản lưu bài viết · tiếp theo"),
para(article[6],article[7]),passage(8),para(article[9],article[10]),passage(11),
src("Chú thích biên tập · Thiếu mẫu so sánh giá và dữ liệu phân loại rác theo nhóm tuổi. Khoảng tăng giá và nhận định về nguồn rác lớn nhất không được dùng làm kết quả nghiên cứu."));
add(5,head("Sản phẩm gốc · 3 / 3 · 5.pdf, tr. 6",article[12],article[13]),
...[14,15,16,17].map((i,k)=>'<div class="step"><b>0'+(k+1)+'</b>'+passage(i)+'</div>'),
para(article[18],article[19]),src("Chú thích biên tập · Các số lượng, thời gian và tần suất trong đoạn trên là ví dụ của tác giả, chưa có phép đo lượng rác hay hiệu quả can thiệp."));

add(6,head("Liêm chính học thuật · VNU1001",titles[6],"Một công cụ có thể được phép dùng để tìm ý nhưng bị giới hạn khi làm bài độc lập. Cần kiểm tra đúng văn bản và đúng nhiệm vụ."),
table("Bảng 1 · Ba nguồn có phạm vi khác nhau","Cơ sở|Căn cứ công khai|Cách đọc trong bài này",
"ĐHQGHN|"+link("vn","Giới thiệu học phần công nghệ số và AI")+" và "+link("vnu","Quyết định 6012/QĐ-ĐHQGHN")+".|Cho biết định hướng đào tạo và dạng thức thi VNU1001. Không suy ra tỷ lệ AI cho mọi bài tập.",
"ĐH Bách khoa Hà Nội|"+link("hust","Quyết định 12160/QĐ-ĐHBK, 27/12/2023")+".|Quy định về liêm chính học thuật. Không quy đổi thành một ngưỡng riêng cho AI.",
"ĐH Kinh tế TP.HCM|"+link("ueh","Quyết định 4002/QĐ-ĐHKT-NCPTGKTC, 18/12/2025")+".|Nêu trách nhiệm của người dùng AI và yêu cầu minh bạch. Phạm vi áp dụng thuộc UEH."),
para("Điều tôi học từ UEH","Người dùng phải nêu công cụ, mục đích và phần được hỗ trợ, đồng thời chịu trách nhiệm về độ chính xác và liêm chính. Tôi sẽ ghi những thông tin này ngay lúc sử dụng vì khó truy lại sau khi nhiều bản nháp đã bị trộn."),
para("Tình huống cần quyết định","Khi được giao tự phân tích một điều luật, tôi có thể ghi ra các cách hiểu của mình trước. Nếu đề bài cho phép dùng AI, tôi có thể yêu cầu công cụ nêu phản ví dụ. Tôi vẫn phải đọc điều khoản, chọn nguồn và giải thích vì sao chấp nhận hoặc bác bỏ ví dụ đó."),
note("Nguy cơ của việc dùng sai căn cứ","Một tỷ lệ do công cụ phát hiện văn bản sinh tự động không cho biết người viết đã đọc tài liệu hay chưa. Cần xem quy định của bài, bản nháp, lịch sử chỉnh sửa và khả năng giải thích lập luận."),
src("Nguồn gốc · 6.pdf, phần 1. Tài liệu ghi “Bài tập 4” theo thứ tự riêng. Portfolio xếp nội dung này ở dự án 6. Bảng trên không thay thế hướng dẫn của giảng viên QHL4."));

add(6,head("Nhật ký · Google Gemini · 20.11.2026","Ghi nhận hai lượt hỏi","Nhiệm vụ là xây dựng lập luận so sánh quyền tác giả đối với tác phẩm có sự tham gia của AI tạo sinh và rút ra gợi ý cho Việt Nam."),
mono("Lượt 1 · 6.pdf, tr. 3","Tôi đang viết một bài luận học thuật về quyền tác giả đối với tác phẩm có sự tham gia của AI tạo sinh. Hãy tóm tắt có hệ thống 2 xu hướng tiếp cận pháp lý phổ biến hiện nay trên thế giới (ví dụ: Hoa Kỳ và Vương quốc Anh hoặc Trung Quốc) xoay quanh điều kiện 'tác giả là con người' (human authorship). Trình bày dưới dạng gạch đầu dòng ngắn gọn, nêu rõ tiêu chí phân biệt, không bịa đặt tên án lệ."),
para("Đầu ra tóm lược 01","Gemini nêu yêu cầu sáng tạo của con người ở Hoa Kỳ và cách Anh xác định người thực hiện các sắp xếp cần thiết. Tôi loại nhận định về một số vụ ở Trung Quốc khỏi lập luận vì bản ghi thiếu số hiệu để kiểm tra."),
mono("Câu hỏi thứ hai · Trích trang 3","Dựa trên Luật Sở hữu trí tuệ Việt Nam hiện hành, hãy phân tích ngắn gọn xem sản phẩm hoàn toàn do AI tạo ra có thỏa mãn khái niệm 'tác giả' và 'tác phẩm' hay không, và chỉ ra khoảng trống pháp lý cần hoàn thiện."),
para("Đầu ra tóm lược 02","Gemini cho rằng đầu ra hoàn toàn tự động không đáp ứng điều kiện bảo hộ và khó xác định mức đóng góp trong tác phẩm lai. Câu trả lời thiếu điều khoản và gộp tư cách tác giả với điều kiện bảo hộ."),
note("Công bố sử dụng AI","Google (2026), Gemini, trao đổi ngày 20/11, được ghi lại trong 6.pdf, mục 2.2. Dùng để tìm thuật ngữ và hướng so sánh. Phần kiểm tra, loại bỏ nhận định và lập luận sau biên tập ở trang 3. Nguồn lưu tóm tắt, không có toàn bộ hội thoại."));
add(6,head("Nghiên cứu tình huống · 20.11.2026","Ai sáng tạo phần biểu đạt?","Tôi thay kết luận bao quát bằng ba câu hỏi về chủ thể, phần biểu đạt và bằng chứng của việc biên tập."),
para("Từ bản nháp đến lập luận","Bản gốc ghi việc bổ sung Điều 12a và Điều 14. Bản rà soát này đọc thêm Điều 6 khoản 5, tránh coi câu trả lời của máy là quy tắc chung cho mọi đầu ra."),para("Áp dụng vào một bài bình luận án","Nếu AI đề nghị dàn ý, hãy lưu dàn ý đó riêng. Đặt phần bình luận đã tự viết cạnh bản nháp và chỉ rõ lựa chọn tình tiết, cách phản biện cùng từng sửa đổi. Đây là cách lưu bằng chứng, chưa đủ để kết luận quyền đối với toàn bài."),
table("Bảng 2 · Kiểm tra trước khi dùng kết luận","Nguồn|Kết quả đối chiếu",
link("us","Hoa Kỳ · USCO, 2025")+"|Cần xem phần biểu đạt sáng tạo do con người quyết định. Chỉ cung cấp prompt chưa đủ để mặc nhiên nhận quyền đối với mọi đầu ra.",
"Anh · CDPA 1988, s. 9(3)|Có quy tắc riêng về người thực hiện các sắp xếp cần thiết cho một số tác phẩm do máy tính tạo. Cần xét phạm vi trước khi so sánh.",
"Việt Nam|Khoản 1 Điều 12a và khoản 3 Điều 14 đặt trọng tâm vào người trực tiếp sáng tạo. Khoản 5 Điều 6 còn đề cập đối tượng được tạo với hệ thống AI."),
note("Kết luận đã biên tập","Đối với một ấn phẩm có hỗ trợ AI, cần tách bản nháp của máy, lựa chọn bố cục, nội dung tự viết và sửa đổi có thể chứng minh. Số lượt nhập prompt không đo được mức sáng tạo của người làm."),
src("Đọc thêm · "+ip+". Câu trả lời của Gemini được dùng làm đối tượng phân tích, không làm căn cứ pháp luật."));
add(6,head("Đạo đức nghề luật","Ba quyết định trước khi nộp","Cùng một câu trả lời có thể đúng về điều luật nhưng vẫn vi phạm yêu cầu làm bài hoặc làm lộ dữ liệu."),
para("01 · Khi nào trợ giúp trở thành làm thay?","Nếu đề yêu cầu tự phân tích lỗi, nhờ AI viết kết luận rồi thay vài từ sẽ che mất năng lực cần đánh giá. Khi được phép, tôi viết giả thuyết trước rồi chỉ yêu cầu một phản ví dụ. Giữ hai bản để giảng viên thấy chỗ tôi đổi ý. Khai báo không hợp thức hóa cách dùng đã bị cấm."),
para("02 · Tách quyền dùng khỏi nghĩa vụ dẫn nguồn","Một đoạn bình luận án có thể chứa lập luận của học giả mà mô hình không ghi tên. Tôi tìm lại ấn bản, ghi trang, phân biệt lời trích và phần diễn giải. Không tìm được bản gốc thì bỏ nhận định. Ghi tên Gemini chỉ giải thích cách tạo nháp, chưa giải quyết quyền sử dụng văn bản đầu vào."),
para("03 · Kiểm tra khả năng lập luận độc lập","Câu trả lời mạch lạc dễ tạo cảm giác đã hiểu. Tôi đóng công cụ, thử thay giả định từ máy tạo toàn bộ sang người viết lại phần bình luận. Nếu không giải thích được vì sao cần tách hai trường hợp, tôi đọc lại văn bản và viết lại lập luận."),
note("Một hồ sơ, ba rủi ro","Khi gặp hợp đồng thực tập, thao tác đầu tiên là kiểm tra quyền chia sẻ. Nếu bối cảnh vẫn nhận diện được khách hàng sau khi bỏ tên, tôi dùng ví dụ độc lập. Sau đó tự phân tích, ghi nguồn và chỉ hỏi trong phạm vi cho phép."),
src("Tham chiếu · "+gd+", "+link("nd356","Nghị định 356/2025/NĐ-CP")+" và "+link("ai","Luật Trí tuệ nhân tạo 134/2025/QH15")+". Các thao tác là cam kết cá nhân, không phải quy định riêng của QHL4."));
const icons=[
'M7 23L26 4l5 5-19 19-7 2z M22 8l5 5M7 23l5 5',
'M16 8Q8 4 2 7v20q7-3 14 1 7-4 14-1V7q-7-3-14 1v20M6 13h6M6 18h6M20 13h6M20 18h6',
'M7 3h14l6 6v20H7z M20 3v7h7M11 16h12M11 21h9',
'M4 4h24v19H16l-7 6v-6H4z M9 10h14M9 15h9',
'M6 14h20v15H6zM10 14V9a6 6 0 0112 0v5M16 20v4',
'M29 16A13 13 0 1116 3M10 15l6 6L29 6'];
const line=[114,176,108,178,108,166];
const pathIcons=icons.map((d,i)=>{
 const y=54+98*i,x=line[i];
 return '<circle cx="'+x+'" cy="'+y+'" r="31" fill="white" stroke="#92764E" stroke-width="1.6"/><path transform="translate('+(x-16)+' '+(y-16)+')" d="'+d+'" fill="none" stroke="#20242C" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>';
}).join("");
const graphic='<div class="map"><svg viewBox="0 0 232 600"><path d="M114 54 C114 104 176 102 176 152 S108 200 108 250 S178 298 178 348 S108 396 108 446 S166 494 166 544" stroke="#92764E" stroke-width="3" fill="none"/>'+pathIcons+'</svg>'+ethics.map(([t,s],i)=>'<section><h2><b>0'+(i+1)+'</b> '+t+'</h2>'+s+'</section>').join("")+'</div>';
add(6,head("Hình 1 · nguyên tắc cá nhân","Sử dụng AI có trách nhiệm","Sáu bước từ lúc đọc đề đến khi tự bảo vệ một lập luận học thuật."),
graphic,note("Điểm dừng","Nếu đề cấm AI, chưa được phép chia sẻ dữ liệu hoặc chưa tìm thấy nguồn, dừng và hỏi giảng viên trước khi tiếp tục."),
src("Đồ họa mới dựa trên phần 4 của 6.pdf. Bước 1 và 6 bảo vệ việc tự học, 2 và 3 kiểm soát căn cứ, 4 và 5 giúp minh bạch mà vẫn giữ bí mật."));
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
src("Số thứ tự theo sáu dự án của portfolio. Để bấm PDF ở chân trang, giữ các báo cáo cùng thư mục. Nút Web mở dự án. Bản PDF có thể đọc độc lập. "+link("site","Mở phiên bản web và bộ báo cáo chi tiết")+"."));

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
para("Kết quả rà soát bổ sung","Ngày 30/12/2026, tôi đối chiếu sáu DOI qua Crossref. Bảng mới tách phương pháp nghiên cứu khỏi căn cứ pháp lý. Lần sau cần lưu cả mục lục và trang bản quyền."),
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
frame(350,"Hình 3 · 05:50. Nguyễn Duy Cường trình bày phần kết luận của Nhóm 19."),
para("Phần việc của tôi","Theo bảng phân công Nhóm 19, bốn phần đầu lần lượt là điều phối, tra cứu, thiết kế prompt và đánh giá lợi ích, rủi ro. Tôi phụ trách phần 5, kết luận và định hướng. Video xác nhận phần trình bày. Chưa có nhật ký phân vai dựng phim."),
cols(para("Nhật ký cá nhân","Báo cáo ngày 10/11 mô tả Trello để chia việc, Discord để trao đổi, Docs để góp ý và Drive để giữ bản nộp. Tài liệu chưa xác định tên dự án."),para("Bài học bàn giao","Tôi sẽ chốt mỗi thay đổi bằng ghi chú trên thẻ việc, gắn bản đã duyệt và lưu lịch sử sửa. Việc này giúp người viết kết luận truy lại quyết định.")),
src(video+" · Khung hình trích từ sản phẩm nhóm. Quy trình công cụ lấy riêng từ 4.docx."));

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
