# BÁO CÁO BACKUP VÀ ĐIỂM PHỤC HỒI (GIAI ĐOẠN 0)

- **Thời điểm thực hiện:** `2026-12-29 22:53:56 +07:00`
- **Phương thức sao lưu:** `rsync -aHAX --numeric-ids` (bảo toàn toàn bộ `.git`, tệp ẩn, quyền truy cập, symlink, thay đổi chưa commit, tệp untracked & ignored)
- **Repository gốc:** `/home/hai/portfolio-nguyen-duy-cuong`
- **Thư mục backup (bên ngoài repo):** `/home/hai/portfolio-nguyen-duy-cuong-backup-20261229-225356`
- **Ổ đĩa khả dụng trước backup:** `355G` trống (phân vùng `/home`, đã dùng 14%)

## Trạng thái Git trước nâng cấp

- **Nhánh ban đầu:** `main` (đồng bộ với `origin/main`)
- **Commit HEAD ban đầu:** `c44a7378f1ad15bfc3ed9605058d023e557e1e2a`
- **Remote:** `origin → https://github.com/duycuong2617-blip/portfolio-nguyen-duy-cuong`
- **Thay đổi chưa staged / staged:** Không có
- **Tệp untracked hiện có trước nâng cấp:** `1/` (10 ảnh PNG), `2.docx`, `3.docx`, `4.docx`, `5.pdf`, `6.pdf`, `AUDIT.md`, `UPGRADE-PLAN.md`
- **Tệp ignored:** Không có
- **Git tag cục bộ đã tạo:** `backup-pre-upgrade-20261229-225356` → `c44a7378f1ad15bfc3ed9605058d023e557e1e2a`
- **Nhánh nâng cấp đã tạo:** `upgrade/academic-portfolio` (giữ nguyên `main`)

## Kết quả xác minh backup

- **Số lượng tệp:** Nguồn `55` tệp = Đích `55` tệp ✅
- **Dung lượng:** Nguồn `5.7M` = Đích `5.7M` ✅
- **So sánh nội dung (`diff -rq`):** Không có khác biệt ✅
- **Kiểm tra `.git` trong backup:** `HEAD = c44a7378f1ad15bfc3ed9605058d023e557e1e2a`, remote đúng, `git status` khớp nguyên trạng ✅
- **Checksum SHA-256 (khớp 100% giữa nguồn và bản sao):**

| Tệp | SHA-256 |
|---|---|
| `2.docx` | `e05fb684099aa2ad3bbfdbf15966b89091c76d734824e7cce07500781ffc14c2` |
| `3.docx` | `5072c13116a2e9a8d34ec8f9c7030ccd96564fdb228af84cb47182bcca6ac9fd` |
| `4.docx` | `1660e7a08c091a75e5131eea2f1e8d7c32ebc28cb6ba18a1acc771e6dd880947` |
| `5.pdf` | `f08d9739fa59738e04a1c6fa151ef315972af53cf6081cbba1ae50d6946f5ebc` |
| `6.pdf` | `9ef6be087fed81901c30c70bb7cd2e15388c59a90f141cd3c38fd060d2fc0d4b` |
| `AUDIT.md` | `d41989e7a5f6a3bb4282e18fd186567ba0f584e09aabdc838014dedca7f31150` |
| `UPGRADE-PLAN.md` | `b0b8a4238a3504195d1573225330ca8d864bf2a637b6ecffd598debc5424e5d7` |
| `index.html` | `64b1c3bdaee11bba3b0d8c7e1c1053fede6ea207e81e893f706f47cdb8615c4d` |
| `styles.css` | `7ebfaa85f57797082490417b6939a0d66aa57021a82f8d7e1928198f7c27473c` |
| `app.js` | `d0e544e30cac2dff60b4817d0daf2519b453327eec6c41fdce8fa158e77ef141` |
| `README.md` | `980511372b32992240543ccaa3a03ba44a7dbae54e9af6acd640c3cc3d81c504` |
| `assets/contract-review-art.jpg` | `cc605155d9ec8265e51a15eea7e1337437d1af0797828db5aede8b38ac3dd850` |
| `assets/evidence-bai1-explorer.png` | `cb22c7e99624bf430c714161222f274441f09acb8a15960c5751d72ec8db5dea` |
| `assets/evidence-bai2-report.png` | `ab12ba00a80aab805934d3860837bf5934682944710dc10078f9371c505e2d51` |
| `assets/evidence-bai4-meet.jpg` | `96471509a77c0d526c2c1411cdb5fc2ddf1d29b42ff1bb22a6adf4e789fbe041` |
| `assets/hero-banner.jpg` | `a880bd8b93a1b64a20c8ff9b829fd4ab30293cd26584f143a57cd8e12eb008` |
| `1/957157787_1654307879829942_4566410005429259328_n.png` | `08874748fef3c77b74ca3260d6f7c75e6854701782bd673c9dac8d053a026d4f` |
| `1/957927443_1082685481509686_6075602418981986107_n.png` | `bd3b37b51ddb17f0f4768b8880c21c87ab3ca08c8b44634dae1dd70215a01afc` |
| `1/957927865_1672594657117643_3836864546791134874_n.png` | `2d1963194a69af657c09c4d9572b7acfaaacf318ee798060a103b053b69ebdd5` |
| `1/957928216_1835535484398557_2581799127761723402_n.png` | `83c094aea998c482a69c56210d790ca39c85fb10979ab04d43bca8e94eb7b54a` |
| `1/957928303_1743724644004126_1578131284696528488_n.png` | `c08af61ba7d71c85b2c2ae0f1b84ac5ad9b6a1bc2b0217d8716e6ded9ccb60fd` |
| `1/958084686_2408765486633162_614085478994147260_n.png` | `de6520627662abb21163e720293243333b4fed63263d92a153985c47c204edd9` |
| `1/958278392_1018852134203474_6868415349041145434_n.png` | `3d3264c98969417565a0a02208c17b724e2c65b5500b8314107fc314ef64a9f6` |
| `1/958278494_1002135082746880_8513427092658554005_n.png` | `d68df023dfc3add05bcbd65cc7ae9ab8a0601dd02ace684878ecffe5d48ca7f0` |
| `1/958279723_1717796720069768_7760172659374819445_n.png` | `68b551a72c3ec60fd61c1df4e435a5305036afe4c39441124ac94fa855981801` |
| `1/958774750_30156088354015868_1434009808569743074_n.png` | `ef7f6bcfde5f581c039c6d5a8d55de484f79e193d6103aa4d98ed18ca3d44079` |

*(Sẽ được đối chiếu lại ở Giai đoạn 8 để bảo đảm tài liệu gốc không bị chỉnh sửa.)*
