# MỤC LỤC TỔNG — SGK LỊCH SỬ VÀ ĐỊA LÍ 6

- **Bộ sách:** Kết nối tri thức với cuộc sống (Tái bản lần thứ năm, có chỉnh lí, bổ sung)
- **Nhà xuất bản:** Nhà xuất bản Giáo dục Việt Nam
- **File PDF gốc:** [06-sgk-lich-su-va-dia-li-6.pdf](06-sgk-lich-su-va-dia-li-6.pdf) (203 trang)
- **Kho ảnh từng trang:** thư mục [pages/](pages/) (`page-001.jpg` → `page-203.jpg`)
- **Quy luật quy đổi trang:** `Trang PDF = Trang SGK + 2`

---

## Cách tra cứu nhanh (Dành cho Người dùng & AI Agent)
1. **Tra cứu Sản phẩm Đầu ra (HTML/Bản đồ/Chuyên đề) & Bản đồ tọa độ dòng (Code Map):** Xem ngay bảng **DANH MỤC SẢN PHẨM ĐẦU RA & CODE MAP** bên dưới để biết bài nào đã làm và vị trí từng vùng code trong file lớn.
2. **Tra nội dung chữ SGK (Đầu vào):** Mở file `.md` tương ứng theo bảng Mục lục SGK bên dưới (không đọc file PDF gốc).
3. **Tra lại đúng trang gốc & hình ảnh/bản đồ/lược đồ:** Mỗi file `.md` có gắn mốc `<!-- page: PDF XXX | SGK YY | img: ... -->` ở đầu mỗi trang và link trực tiếp tới ảnh `pages/page-XXX.jpg` (`Trang PDF = Trang SGK + 2`).
4. **Tra kho Đề cương ôn tập đa đợt cục bộ (không đẩy Public):** Mở `04-on-tap-de-cuong/README.md` (chặn trong `.gitignore`).

---

## DANH MỤC SẢN PHẨM ĐẦU RA (DELIVERABLES REGISTRY)

> **Quy tắc bắt buộc:** Khi tạo mới bất kỳ file kết quả nào hoặc thêm Tab/tính năng mới vào file tổng hợp, phải cập nhật ngay vào bảng dưới đây.

| STT | File Sản phẩm | Loại sản phẩm | Gắn với Phần / Chương / Bài SGK | Mô tả & Các tính năng chính | Liên kết chéo (Cross-links) |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 0 | [index.html](index.html) | Trang chủ Cổng học tập (`~370 dòng` · Atlas v4.2) | Toàn bộ dự án Lớp 6A03 | Masthead gọn + **nút nổi bật `⚡ Chọn nhanh 51 Bài` (`openLessonPicker`)** + Thanh tiến độ sống (`SubjectProgress`, đếm `X/51 bài` & thẻ `▶️ Học tiếp`) + Bản đồ Mindmap SVG Sử–Địa trong `.khtn-mindmap-stage` + **Lưới đủ 12 Chương** (5 Sử + 7 Địa) + 3 Phòng Thí Nghiệm 3D/SVG & Ôn thi HK1. | Link web: `https://tqakhome5.github.io/01-lich-su-dia-ly-6a03/` |
| — | [assets/theme-warm-lab.css](assets/theme-warm-lab.css) | Hệ giao diện Warm Interactive Lab v4.2 | Mọi trang HTML (19/19) | **Sidebar 1 khối liền mạch `100vh`** kéo giãn `256–390px`, Active Path Beacon đỏ trầm, `.khtn-mindmap-stage`, bảo lưu 100% bảng màu 2 phân môn (**🏺 Terracotta** · **🌍 Deep Ocean** & `.mm-su-*`/`.mm-dia-*`), bổ sung đầy đủ style `ChapterEngine` v4.2 (`.ch-bridge-bar`, `.ch-lesson-studio`, `.toan-ch-tile`) & Quick Lesson Picker (`.khtn-picker-*`). | Nhúng ở `<head>` toàn bộ 19/19 trang HTML |
| — | [assets/common.js](assets/common.js) | Thư viện dùng chung v3.1 | Mọi trang HTML (19/19) | Dark Mode đồng bộ (`dialy6_theme`), TTS Tiếng Việt phân đoạn + `#ttsBar`, `copyShareLink()`, và **`window.SubjectProgress`** lưu sao ⭐, điểm thi, **dấu `✓` từng lá bền vững (`markNodeVisited`) & vị trí Học tiếp (`saveLastVisited`)**. | Nhúng bằng `<script src="assets/common.js"></script>` |
| — | [assets/atlas-data.js](assets/atlas-data.js) | Dữ liệu Cây Tri Thức & 51/51 bài SGK (Atlas v4.2) | Mọi trang HTML (19/19) | Chuẩn **Data-Driven 3 Nhánh Sống**: giữ nguyên `on-tap-hk1.html`, 2 Bản đồ tổng, Ch.1–2 Địa & 3 Phòng Lab 3D/SVG; gắn đủ 10 Chương mới (`su-chuong-01..05`, `dia-chuong-03..07`) và **51/51 mục `lessonsIndex`** trỏ thẳng `?bai=N#ly-thuyet` / `#b1..#b9`. | Nhúng ngay trước `assets/atlas-nav.js` ở cả 19/19 trang HTML |
| — | [assets/atlas-nav.js](assets/atlas-nav.js) | Động cơ Cây Tri Thức Atlas v4.2 + Quick Lesson Picker | Mọi trang HTML (19/19) | Single-Tree `100vh` kéo giãn `256–390px`, Accordion, Breadcrumb 4 tầng, Bottom Pager, Mobile Node Bar, Smart Search `Ctrl K`, **Quick Lesson Picker `⚡ Chọn nhanh 51 Bài`** gom đúng 12 nhóm Chương (5 Sử + 7 Địa), lọc 3 nút `Tất cả · Lịch sử · Địa lí`, nhận `✓` từ cả `hk1Tasks` lẫn `visitedNodes`. | Nhúng bằng `<script src="assets/atlas-nav.js"></script>` |
| — | [assets/chapter-engine.js](assets/chapter-engine.js) | Động cơ Chương Dùng Chung Đa Môn v4.2 | 10 trang Chương mới | 4 chặng bất biến (`#ly-thuyet` Progressive Disclosure Tổng quan ↔ Không gian Ôn nhanh 5 phút 5 Mảnh `?bai=N` + 3 Mini-Check lưu `✓`, `#lab`, `#tu-luan`, `#quiz` 5 sao), Cầu nối liên chương `.ch-bridge-bar` & bảng Che ô tự kiểm tra. | Nhúng trong 10 trang `su-chuong-*` & `dia-chuong-*` |
| — | [assets/geo-svg-library.js](assets/geo-svg-library.js) | Thư viện 27 sơ đồ vector SVG Địa lí 6 | 3 trang Địa lí 6 | Thay thế 100% ảnh Base64 (~1,37 MB) bằng 27 sơ đồ SVG vector sắc nét hỗ trợ Lightbox phóng to vô cực (`0` byte `data:image/`). | Nhúng trong `ban-do-dia-li-lop-6.html`, `on-tap-chuong-1`, `on-tap-chuong-2` |
| 1 | [ban-do-dia-li-lop-6.html](ban-do-dia-li-lop-6.html) | Dashboard tổng hợp Atlas v3.3.2 (`1.872 dòng` · 100% SVG) | Toàn bộ **Phần Địa lí** (7 Chương, 31 Bài) | Điều hướng 100% qua Cây Tri Thức dọc (`#tong-quan` đặt trong `.khtn-mindmap-stage`, `#ch-1..#ch-7` full-width 2 cột, `#do-kho`, `#danh-muc-31-bai`), 0 thanh tab ngang, đã gỡ 2 bản sao Tab 4/5 (redirect mượt sang 2 trang Phòng thí nghiệm độc lập) + TTS & `SubjectProgress`. | Cầu nối Sử ↔ Địa qua `atlas-nav.js` & liên kết 2 chiều với [ban-do-lich-su-lop-6.html](ban-do-lich-su-lop-6.html) |
| 2 | [giai-ma-chi-tuyen-vong-cuc.html](giai-ma-chi-tuyen-vong-cuc.html) | Bài giảng trực quan độc lập (`587 dòng` · `40.9 KB`) | **Địa lí — Chương 2** (Bài 6–8; tr. 116–124) | Nguyên lý gốc 1 câu + mô phỏng quả cầu quay 24h ở 3 mùa + thí nghiệm đèn pin + 5 đới khí hậu + **Kiểm chứng Hiểu lõi đổi hành tinh X (30°)** lưu `SubjectProgress`. | Cầu nối liên hoàn với [giai-ma-bon-mua-gan-xa-mat-troi.html](giai-ma-bon-mua-gan-xa-mat-troi.html) |
| 3 | [giai-ma-bon-mua-gan-xa-mat-troi.html](giai-ma-bon-mua-gan-xa-mat-troi.html) | Bài giảng trực quan độc lập (`777 dòng` · `58.6 KB`) | **Địa lí — Chương 2 — Bài 8** (tr. 122–124) | Nguyên lý gốc 1 câu + mô phỏng quỹ đạo 4 mùa + giải oan Gần/Xa Mặt Trời + Ngày ngắn Đêm dài + **Kiểm chứng Hiểu lõi chuyến bay Hà Nội – Sydney tháng 7** lưu `SubjectProgress`. | Cầu nối liên hoàn với [giai-ma-chi-tuyen-vong-cuc.html](giai-ma-chi-tuyen-vong-cuc.html) |
| 4 | [on-tap-chuong-1-ban-do.html](on-tap-chuong-1-ban-do.html) | Bài ôn tập trực quan Atlas v3.0 (`1.107 dòng` · 100% SVG) | **Địa lí — Chương 1** (Bài 1 → Bài 5, tr. 101–114) | Điều hướng từng bài `#b1..#b5`, `#quiz`, `#all` qua Cây Tri Thức dọc + Bottom Pager (0 sticky nav ngang) + mô phỏng tọa độ, tỉ lệ, lược đồ trí nhớ + Quiz 10 câu nối `SubjectProgress`. | Cầu nối sang [giai-ma-kinh-vi-do-mui-gio-3d.html](giai-ma-kinh-vi-do-mui-gio-3d.html) |
| 5 | [on-tap-chuong-2-trai-dat-vu-tru.html](on-tap-chuong-2-trai-dat-vu-tru.html) | Bài ôn tập trực quan Atlas v3.0 (`804 dòng` · 100% SVG) | **Địa lí — Chương 2** (Bài 6 → Bài 9, tr. 115–127) | Điều hướng từng bài `#b6..#b9`, `#quiz`, `#all` qua Cây Tri Thức dọc + Bottom Pager (0 sticky nav ngang) + 8 hành tinh, giờ GMT, Cô-ri-ô-lít, la bàn 360° + Quiz 10 câu nối `SubjectProgress`. | Cầu nối sang [giai-ma-bon-mua-gan-xa-mat-troi.html](giai-ma-bon-mua-gan-xa-mat-troi.html) |
| 6 | [giai-ma-kinh-vi-do-mui-gio-3d.html](giai-ma-kinh-vi-do-mui-gio-3d.html) | Bài giảng 3D tương tác (`1.833 dòng` · `128.7 KB`) | **Địa lí — Chương 1** (Bài 1–5) &amp; **Chương 2** (Bài 7 — 24 Múi giờ) | Nguyên lý gốc 1 câu + **2 Quả Địa Cầu 3D** (6 chế độ khái niệm + 17 thành phố giờ thật) + Thước 24 Múi giờ GMT + Google Maps + **Quiz 17 câu** nối `SubjectProgress` + Sidebar tự thu gọn nhường sân khấu 3D. | Cầu nối 2 chiều với [on-tap-chuong-1-ban-do.html](on-tap-chuong-1-ban-do.html) |
| 7 | [ban-do-lich-su-lop-6.html](ban-do-lich-su-lop-6.html) | Dashboard tổng hợp Atlas v3.3.2 (`1.249 dòng` · Terracotta) | Toàn bộ **Phần Lịch sử** (5 Chương, 20 Bài, SGK tr. 7–94) | Điều hướng 100% qua Cây Tri Thức dọc (`#tong-quan`, `#ch-1..#ch-5` full-width kèm bài học TTS, `#quy-luat`, `#so-sanh`, `#bay-thi`, `#quiz`, `#tra-cuu-20-bai`), 0 thanh tab ngang + Trục 12 mốc vàng đặt trong `.khtn-mindmap-stage` + Quiz 15 câu nối `SubjectProgress`. | Cầu nối Sử ↔ Địa với [ban-do-dia-li-lop-6.html](ban-do-dia-li-lop-6.html) |
| 8 | [on-tap-hk1.html](on-tap-hk1.html) | Chuyên đề Ôn thi Học kì I Atlas v3.3.2 (`2.545 dòng` · 7 chặng) | **Lịch sử Ch.3** (Bài 7–10) &amp; **Địa lí Ch.2** (Bài 6–8) | Lộ trình 7 chặng Single-Tree + 3 Lớp Gây Hứng Thú tuổi 11 giữ 100% chi tiết barem: **🏅 Thanh Cấp bậc 4 hạng**, **⚡ Đấu Phản xạ 60s Combo Streak (24 câu + âm thanh bật/tắt + bảng câu sai)**, 4 Nguyên lý gốc + Sơ đồ 4 văn minh `.khtn-mindmap-stage` + Transfer Check, Ma trận 4 văn minh **🙈 Che ô**, Mô phỏng SVG Cô-ri-ô-lít/GMT &amp; 22/6–22/12, trọn bộ Trắc nghiệm/Đúng–Sai/Điền khuyết tương tác, 8 câu Tự luận **📋 Danh sách + 🃏 Flashcard có TTS** &amp; Phòng Thi Thử 20 câu chấm thang 10 + làm lại câu sai nối `SubjectProgress`. | Nhánh `core` đầu Cây Tri Thức (`assets/atlas-data.js`) &amp; nổi bật trên [index.html](index.html) |
| 9 | [su-chuong-01-hoc-lich-su.html](su-chuong-01-hoc-lich-su.html) | Trang Chương `ChapterEngine` v4.2 (`263 dòng` + `assets/data/su-ch01-data.js`) | **Lịch sử — Chương 1** (Bài 1–3, tr. 9–15) | 3 bài Ôn nhanh 5 phút (5 Mảnh + SVG + 3 Mini-Check) + **Lab Trục Thời Gian TCN ↔ CN & Thế kỉ SVG** + Bảng che ô + 3 Bẫy & 3 Tự luận mở bước + Quiz 5 sao. | Nối Ch.2 & [ban-do-lich-su-lop-6.html](ban-do-lich-su-lop-6.html) |
| 10 | [su-chuong-02-xa-hoi-nguyen-thuy.html](su-chuong-02-xa-hoi-nguyen-thuy.html) | Trang Chương `ChapterEngine` v4.2 (`251 dòng` + `assets/data/su-ch02-data.js`) | **Lịch sử — Chương 2** (Bài 4–6, tr. 17–27) | 3 bài Ôn nhanh 5 phút (5 Mảnh + SVG + 3 Mini-Check) + **Lab Cỗ máy Tiến hoá Công cụ → Xã hội SVG** + Bảng che ô + 3 Bẫy & 3 Tự luận mở bước + Quiz 5 sao. | Nối Ch.1 ↔ Ch.3 & [ban-do-lich-su-lop-6.html](ban-do-lich-su-lop-6.html) |
| 11 | [su-chuong-03-xa-hoi-co-dai.html](su-chuong-03-xa-hoi-co-dai.html) | Trang Chương `ChapterEngine` v4.2 (`273 dòng` + `assets/data/su-ch03-data.js`) | **Lịch sử — Chương 3** (Bài 7–10, tr. 29–49) | 4 bài Ôn nhanh 5 phút (5 Mảnh + SVG + 3 Mini-Check) + **Lab Bản đồ 5 Trung tâm Văn minh Cổ đại SVG** + Bảng che ô + 3 Bẫy & 3 Tự luận mở bước + Quiz 5 sao. | Nối Ch.2 ↔ Ch.4 & [on-tap-hk1.html](on-tap-hk1.html) |
| 12 | [su-chuong-04-dong-nam-a.html](su-chuong-04-dong-nam-a.html) | Trang Chương `ChapterEngine` v4.2 (`228 dòng` + `assets/data/su-ch04-data.js`) | **Lịch sử — Chương 4** (Bài 11–13, tr. 51–58) | 3 bài Ôn nhanh 5 phút (5 Mảnh + SVG + 3 Mini-Check) + **Lab Bản đồ Hải trình & Giao lưu Văn hoá ĐNA SVG** + Bảng che ô + 3 Bẫy & 3 Tự luận mở bước + Quiz 5 sao. | Nối Ch.3 ↔ Ch.5 & [ban-do-lich-su-lop-6.html](ban-do-lich-su-lop-6.html) |
| 13 | [su-chuong-05-viet-nam-den-938.html](su-chuong-05-viet-nam-den-938.html) | Trang Chương `ChapterEngine` v4.2 (`246 dòng` + `assets/data/su-ch05-data.js`) | **Lịch sử — Chương 5** (Bài 14–20, tr. 60–94) | 7 bài Ôn nhanh 5 phút (5 Mảnh + SVG + 3 Mini-Check) + **Lab Sa bàn Trận Bạch Đằng 938 & 3 Vương quốc cổ SVG** + Bảng che ô + 3 Bẫy & 3 Tự luận mở bước + Quiz 5 sao. | Nối Ch.4 ↔ [ban-do-lich-su-lop-6.html](ban-do-lich-su-lop-6.html#quiz) |
| 14 | [dia-chuong-03-cau-tao-dia-hinh.html](dia-chuong-03-cau-tao-dia-hinh.html) | Trang Chương `ChapterEngine` v4.2 (`242 dòng` + `assets/data/dia-ch03-data.js`) | **Địa lí — Chương 3** (Bài 10–14, tr. 129–140) | 5 bài Ôn nhanh 5 phút (5 Mảnh + SVG + 3 Mini-Check) + **Lab Kiến tạo Mảng, 3 Lớp Trái Đất & Đường đồng mức SVG** + Bảng che ô + 3 Bẫy & 3 Tự luận mở bước + Quiz 5 sao. | Nối [on-tap-chuong-2-trai-dat-vu-tru.html](on-tap-chuong-2-trai-dat-vu-tru.html) ↔ Ch.4 |
| 15 | [dia-chuong-04-khi-hau.html](dia-chuong-04-khi-hau.html) | Trang Chương `ChapterEngine` v4.2 (`279 dòng` + `assets/data/dia-ch04-data.js`) | **Địa lí — Chương 4** (Bài 15–18, tr. 142–154) | 4 bài Ôn nhanh 5 phút (5 Mảnh + SVG + 3 Mini-Check) + **Lab 7 Đai khí áp – 3 Gió & Biểu đồ Nhiệt độ – Lượng mưa SVG** + Bảng che ô + 3 Bẫy & 3 Tự luận mở bước + Quiz 5 sao. | Nối Ch.3 ↔ Ch.5 & [giai-ma-chi-tuyen-vong-cuc.html](giai-ma-chi-tuyen-vong-cuc.html) |
| 16 | [dia-chuong-05-nuoc-trai-dat.html](dia-chuong-05-nuoc-trai-dat.html) | Trang Chương `ChapterEngine` v4.2 (`250 dòng` + `assets/data/dia-ch05-data.js`) | **Địa lí — Chương 5** (Bài 19–21, tr. 156–166) | 3 bài Ôn nhanh 5 phút (5 Mảnh + SVG + 3 Mini-Check) + **Lab Vòng Tuần Hoàn Nước, Hệ thống Sông & Thuỷ triều SVG** + Bảng che ô + 3 Bẫy & 3 Tự luận mở bước + Quiz 5 sao. | Nối Ch.4 ↔ Ch.6 & [ban-do-dia-li-lop-6.html](ban-do-dia-li-lop-6.html#ch-5) |
| 17 | [dia-chuong-06-dat-sinh-vat.html](dia-chuong-06-dat-sinh-vat.html) | Trang Chương `ChapterEngine` v4.2 (`268 dòng` + `assets/data/dia-ch06-data.js`) | **Địa lí — Chương 6** (Bài 22–26, tr. 168–178) | 5 bài Ôn nhanh 5 phút (5 Mảnh + SVG + 3 Mini-Check) + **Lab Phẫu diện 4 Tầng Đất & 3 Đới Thiên Nhiên SVG** + Bảng che ô + 3 Bẫy & 3 Tự luận mở bước + Quiz 5 sao. | Nối Ch.5 ↔ Ch.7 & [ban-do-dia-li-lop-6.html](ban-do-dia-li-lop-6.html#ch-6) |
| 18 | [dia-chuong-07-con-nguoi-thien-nhien.html](dia-chuong-07-con-nguoi-thien-nhien.html) | Trang Chương `ChapterEngine` v4.2 (`258 dòng` + `assets/data/dia-ch07-data.js`) | **Địa lí — Chương 7** (Bài 27–30, tr. 180–189) | 4 bài Ôn nhanh 5 phút (5 Mảnh + SVG + 3 Mini-Check) + **Lab Mật độ Dân số & Đồng hồ Phát triển Bền vững SVG** + Bảng che ô + 3 Bẫy & 3 Tự luận mở bước + Quiz 5 sao. | Nối Ch.6 ↔ [ban-do-dia-li-lop-6.html](ban-do-dia-li-lop-6.html#tong-quan) |

### Bản đồ Tọa độ Vùng (Code Map) — `ban-do-dia-li-lop-6.html` (`1.860 dòng` · Atlas v3.0 · 100% SVG, 0 Base64)
*(Dùng để nhảy thẳng tới đúng dòng bằng `read_file(StartLine, EndLine)` mà không cần đọc toàn bộ file)*

| Vùng cấu trúc / Thành phần | Khoảng dòng | Điểm neo tìm nhanh (`Select-String`) | Ghi chú khi chỉnh sửa |
| :--- | :---: | :--- | :--- |
| **Head, Theme v3.0 & CSS Custom** | `1 – 76` | `<head>`, `theme-warm-lab.css` | Nhúng `assets/theme-warm-lab.css`, cấu hình `.ring-selected` |
| **Top Bar 1 dòng & Masthead Nguyên lý gốc** | `77 – 106` | `id="geoMasthead"` | Chỉ hiện đầy đủ ở `#tong-quan`; 0 hàng nút ngang |
| **Chế độ 1: Sơ đồ 4 Tầng (`#tong-quan`)** | `108 – 296` | `id="overviewPanel"` | Toàn màn hình 7 thẻ chương; bấm thẻ nhảy `#ch-1..#ch-7` |
| **Chế độ 2: Chi tiết 1 Chương (`#ch-1..#ch-7`)** | `298 – 310` | `id="chapterFocusPanel"`, `id="detailPanel"` | Full-width 2 cột thoáng rộng + nút liên kết Nền tảng / Ảnh hưởng |
| **Chế độ 3: Độ khó & Mô phỏng 23°27′ (`#do-kho`)** | `312 – 565` | `id="tabPanel-2"`, `id="angleExplainerBox"` | Biểu đồ độ khó, 3 điểm dễ nhầm, Simulator góc nghiêng trục |
| **Chế độ 4: Danh mục 31 Bài (`#danh-muc-31-bai`)** | `566 – 640` | `id="tabPanel-3"`, `id="lessonsTableBody"` | Ô tìm kiếm, bộ lọc chương, bảng 31 bài có nút 🔊 TTS |
| **Guide Modal, Lightbox SVG & 3 Script** | `641 – 765` | `id="guideModal"`, `id="lightboxModal"` | Nhúng `geo-svg-library.js`, `common.js`, `atlas-nav.js` |
| **Dữ liệu JS (`CHAPTERS`, `LESSONS`, `BOTTLENECKS`)** | `766 – 1080` | `const CHAPTERS = [`, `const LESSONS = [` | 7 chương, 31 bài học, 3 điểm dễ nhầm |
| **Render UI, Atlas v3.0 Router & Progress** | `1081 – 1620` | `window.onAtlasRoute`, `openGeoRoute`, `trackGeoProgress` | Đồng bộ 2 chiều Cây Tri Thức + `SubjectAtlas.setDoneKeys` |
| **JS Simulator góc nghiêng 23°27′ & Init** | `1621 – 1860` | `function updateTiltSimulator` | Logic tương tác SVG và khởi tạo theo `window.location.hash` |

### Bản đồ Tọa độ Vùng (Code Map) — `on-tap-hk1.html` (`2.545 dòng` · Atlas v3.2 · 7 Chặng + 3 Lớp Gây Hứng Thú)
*(Dùng để nhảy thẳng tới đúng vùng bằng `read_file(StartLine, EndLine)` mà không cần đọc cả file)*

| Vùng cấu trúc / Thành phần | Khoảng dòng | Điểm neo tìm nhanh (`Select-String`) | Ghi chú khi chỉnh sửa |
| :--- | :---: | :--- | :--- |
| **Head, Theme v3.1 & CSS Custom HK1** | `1 – 272` | `.hk1-rank-track`, `.hk1-flashcard` | Style Warm Lab, Segmented Control, Che ô, Điền khuyết, Cấp bậc & Flashcard |
| **Chặng 1: Chiến lược, Cấp bậc, Phản xạ 60s & 4 Nguyên lý** | `294 – 478` | `id="sec-tong-quan"`, `id="sprintArenaCard"` | Thanh Cấp bậc 4 hạng, Sân khấu Phản xạ 60s, Sơ đồ 4 văn minh SVG, Transfer Check |
| **Chặng 2 & 3: Lịch sử (Ma trận Che ô & Luyện Đề cương)** | `480 – 629` | `id="sec-su-he-thong"`, `id="sec-su-luyen-tap"` | Ma trận 4 văn minh che ô, Tháp Vác-na SVG, 10 TN + 2 Đ/S + 6 Điền khuyết |
| **Chặng 4 & 5: Địa lí (Mô phỏng SVG & Luyện Đề cương)** | `631 – 842` | `id="sec-dia-he-thong"`, `id="sec-dia-luyen-tap"` | Bảng so sánh, SVG Cô-ri-ô-lít/GMT & 22/6–22/12, 10 TN + 2 Đ/S + 6 Điền khuyết |
| **Chặng 6 & 7: Tự luận (Danh sách + Flashcard) & Thi thử 20 câu** | `844 – 930` | `id="sec-tu-luan"`, `id="sec-thi-thu"` | 8 câu Tự luận 2 chế độ + Phòng Thi thử 1-câu/cả-đề + Checklist phòng thi |
| **JS Dữ liệu Sử & Địa (Nguyên lý, Ma trận, TN, Đ/S, Cloze)** | `966 – 1704` | `var PRINCIPLES`, `var HIS_MCQ`, `var GEO_MCQ` | Ngân hàng câu hỏi & bộ chấm điểm tương tác nối `SubjectProgress` |
| **JS 8 Câu Tự luận (Danh sách + Flashcard) & Thi thử 20 câu** | `1705 – 2210` | `var ESSAYS`, `var MOCK_EXAM` | Logic lật thẻ, TTS, chấm thang 10 & nút Chỉ làm lại câu sai |
| **JS Đấu Phản xạ 60s (24 câu + Web Audio), Rank & Init** | `2211 – 2545` | `var SPRINT_BANK`, `function updateHeaderStats` | Combo Streak, bảng câu sai sau 60s, tính `%` 4 danh hiệu & khởi tạo route |

---

## MỞ ĐẦU

| Mục | Nội dung | Trang SGK | Trang PDF | File Markdown |
| :--- | :--- | :---: | :---: | :--- |
| Mở đầu | Trang tên sách, Lời nói đầu, Hướng dẫn sử dụng sách | 1–6 | 3–8 | [00-loi-noi-dau-huong-dan.md](00-mo-dau/00-loi-noi-dau-huong-dan.md) |

---

## PHẦN LỊCH SỬ (SGK tr. 7–94 | PDF tr. 9–96)

### Chương 1. Vì sao phải học lịch sử?
| Mục | Nội dung | Trang SGK | Trang PDF | File Markdown |
| :--- | :--- | :---: | :---: | :--- |
| Mở chương | Giới thiệu Phần Lịch sử & Chương 1 | 7–8 | 9–10 | [00-mo-dau-chuong-1.md](01-lich-su/chuong-1/00-mo-dau-chuong-1.md) |
| Bài 1 | Lịch sử và cuộc sống | 9–10 | 11–12 | [bai-01-lich-su-va-cuoc-song.md](01-lich-su/chuong-1/bai-01-lich-su-va-cuoc-song.md) |
| Bài 2 | Dựa vào đâu để biết và phục dựng lại lịch sử? | 11–13 | 13–15 | [bai-02-dua-vao-dau-de-biet-va-phuc-dung-lai-lich-su.md](01-lich-su/chuong-1/bai-02-dua-vao-dau-de-biet-va-phuc-dung-lai-lich-su.md) |
| Bài 3 | Thời gian trong lịch sử | 14–15 | 16–17 | [bai-03-thoi-gian-trong-lich-su.md](01-lich-su/chuong-1/bai-03-thoi-gian-trong-lich-su.md) |

### Chương 2. Xã hội nguyên thuỷ
| Mục | Nội dung | Trang SGK | Trang PDF | File Markdown |
| :--- | :--- | :---: | :---: | :--- |
| Mở chương | Giới thiệu Chương 2 | 16 | 18 | [00-mo-dau-chuong-2.md](01-lich-su/chuong-2/00-mo-dau-chuong-2.md) |
| Bài 4 | Nguồn gốc loài người | 17–19 | 19–21 | [bai-04-nguon-goc-loai-nguoi.md](01-lich-su/chuong-2/bai-04-nguon-goc-loai-nguoi.md) |
| Bài 5 | Xã hội nguyên thuỷ | 20–23 | 22–25 | [bai-05-xa-hoi-nguyen-thuy.md](01-lich-su/chuong-2/bai-05-xa-hoi-nguyen-thuy.md) |
| Bài 6 | Sự chuyển biến và phân hoá của xã hội nguyên thuỷ | 24–27 | 26–29 | [bai-06-su-chuyen-bien-va-phan-hoa-cua-xa-hoi-nguyen-thuy.md](01-lich-su/chuong-2/bai-06-su-chuyen-bien-va-phan-hoa-cua-xa-hoi-nguyen-thuy.md) |

### Chương 3. Xã hội cổ đại
| Mục | Nội dung | Trang SGK | Trang PDF | File Markdown |
| :--- | :--- | :---: | :---: | :--- |
| Mở chương | Giới thiệu Chương 3 | 28 | 30 | [00-mo-dau-chuong-3.md](01-lich-su/chuong-3/00-mo-dau-chuong-3.md) |
| Bài 7 | Ai Cập và Lưỡng Hà cổ đại | 29–33 | 31–35 | [bai-07-ai-cap-va-luong-ha-co-dai.md](01-lich-su/chuong-3/bai-07-ai-cap-va-luong-ha-co-dai.md) |
| Bài 8 | Ấn Độ cổ đại | 34–38 | 36–40 | [bai-08-an-do-co-dai.md](01-lich-su/chuong-3/bai-08-an-do-co-dai.md) |
| Bài 9 | Trung Quốc cổ đại | 39–43 | 41–45 | [bai-09-trung-quoc-co-dai.md](01-lich-su/chuong-3/bai-09-trung-quoc-co-dai.md) |
| Bài 10 | Hy Lạp và La Mã cổ đại | 44–49 | 46–51 | [bai-10-hy-lap-va-la-ma-co-dai.md](01-lich-su/chuong-3/bai-10-hy-lap-va-la-ma-co-dai.md) |

### Chương 4. Đông Nam Á từ những thế kỉ tiếp giáp đầu Công nguyên đến thế kỉ X
| Mục | Nội dung | Trang SGK | Trang PDF | File Markdown |
| :--- | :--- | :---: | :---: | :--- |
| Mở chương | Giới thiệu Chương 4 | 50 | 52 | [00-mo-dau-chuong-4.md](01-lich-su/chuong-4/00-mo-dau-chuong-4.md) |
| Bài 11 | Các quốc gia sơ kì ở Đông Nam Á | 51–53 | 53–55 | [bai-11-cac-quoc-gia-so-ki-o-dong-nam-a.md](01-lich-su/chuong-4/bai-11-cac-quoc-gia-so-ki-o-dong-nam-a.md) |
| Bài 12 | Sự hình thành và bước đầu phát triển của các vương quốc phong kiến ở Đông Nam Á (từ thế kỉ VII đến thế kỉ X) | 54–55 | 56–57 | [bai-12-cac-vuong-quoc-phong-kien-o-dong-nam-a.md](01-lich-su/chuong-4/bai-12-cac-vuong-quoc-phong-kien-o-dong-nam-a.md) |
| Bài 13 | Giao lưu văn hoá ở Đông Nam Á từ đầu Công nguyên đến thế kỉ X | 56–58 | 58–60 | [bai-13-giao-luu-van-hoa-o-dong-nam-a.md](01-lich-su/chuong-4/bai-13-giao-luu-van-hoa-o-dong-nam-a.md) |

### Chương 5. Việt Nam từ khoảng thế kỉ VII trước Công nguyên đến đầu thế kỉ X
| Mục | Nội dung | Trang SGK | Trang PDF | File Markdown |
| :--- | :--- | :---: | :---: | :--- |
| Mở chương | Giới thiệu Chương 5 | 59 | 61 | [00-mo-dau-chuong-5.md](01-lich-su/chuong-5/00-mo-dau-chuong-5.md) |
| Bài 14 | Nhà nước Văn Lang, Âu Lạc | 60–64 | 62–66 | [bai-14-nha-nuoc-van-lang-au-lac.md](01-lich-su/chuong-5/bai-14-nha-nuoc-van-lang-au-lac.md) |
| Bài 15 | Chính sách cai trị của các triều đại phong kiến phương Bắc và sự chuyển biến của xã hội Âu Lạc | 65–69 | 67–71 | [bai-15-chinh-sach-cai-tri-cua-phuong-bac.md](01-lich-su/chuong-5/bai-15-chinh-sach-cai-tri-cua-phuong-bac.md) |
| Bài 16 | Các cuộc khởi nghĩa tiêu biểu giành độc lập trước thế kỉ X | 70–77 | 72–79 | [bai-16-cac-cuoc-khoi-nghia-tieu-bieu.md](01-lich-su/chuong-5/bai-16-cac-cuoc-khoi-nghia-tieu-bieu.md) |
| Bài 17 | Cuộc đấu tranh bảo tồn và phát triển văn hoá dân tộc của người Việt | 78–79 | 80–81 | [bai-17-dau-tranh-bao-ton-van-hoa-dan-toc.md](01-lich-su/chuong-5/bai-17-dau-tranh-bao-ton-van-hoa-dan-toc.md) |
| Bài 18 | Bước ngoặt lịch sử đầu thế kỉ X | 80–85 | 82–87 | [bai-18-buoc-ngoat-lich-su-dau-the-ki-x.md](01-lich-su/chuong-5/bai-18-buoc-ngoat-lich-su-dau-the-ki-x.md) |
| Bài 19 | Vương quốc Chăm-pa từ thế kỉ II đến thế kỉ X | 86–90 | 88–92 | [bai-19-vuong-quoc-cham-pa.md](01-lich-su/chuong-5/bai-19-vuong-quoc-cham-pa.md) |
| Bài 20 | Vương quốc Phù Nam | 91–94 | 93–96 | [bai-20-vuong-quoc-phu-nam.md](01-lich-su/chuong-5/bai-20-vuong-quoc-phu-nam.md) |

---

## PHẦN ĐỊA LÍ (SGK tr. 95–189 | PDF tr. 97–191)

### Bài mở đầu
| Mục | Nội dung | Trang SGK | Trang PDF | File Markdown |
| :--- | :--- | :---: | :---: | :--- |
| Bài mở đầu | Giới thiệu Phần Địa lí & Bài mở đầu | 95–100 | 97–102 | [bai-00-mo-dau.md](02-dia-ly/bai-00-mo-dau.md) |

### Chương 1. Bản đồ – Phương tiện thể hiện bề mặt Trái Đất
| Mục | Nội dung | Trang SGK | Trang PDF | File Markdown |
| :--- | :--- | :---: | :---: | :--- |
| Mở chương | Giới thiệu Chương 1 | 101 | 103 | [00-mo-dau-chuong-1.md](02-dia-ly/chuong-1/00-mo-dau-chuong-1.md) |
| Bài 1 | Hệ thống kinh, vĩ tuyến. Toạ độ địa lí | 102–103 | 104–105 | [bai-01-he-thong-kinh-vi-tuyen-toa-do-dia-li.md](02-dia-ly/chuong-1/bai-01-he-thong-kinh-vi-tuyen-toa-do-dia-li.md) |
| Bài 2 | Bản đồ. Một số lưới kinh, vĩ tuyến. Phương hướng trên bản đồ | 104–105 | 106–107 | [bai-02-ban-do-luoi-kinh-vi-tuyen-phuong-huong.md](02-dia-ly/chuong-1/bai-02-ban-do-luoi-kinh-vi-tuyen-phuong-huong.md) |
| Bài 3 | Tỉ lệ bản đồ. Tính khoảng cách thực tế dựa vào tỉ lệ bản đồ | 106–107 | 108–109 | [bai-03-ti-le-ban-do.md](02-dia-ly/chuong-1/bai-03-ti-le-ban-do.md) |
| Bài 4 | Kí hiệu và bảng chú giải bản đồ. Tìm đường đi trên bản đồ | 108–112 | 110–114 | [bai-04-ki-hieu-va-bang-chu-giai-ban-do.md](02-dia-ly/chuong-1/bai-04-ki-hieu-va-bang-chu-giai-ban-do.md) |
| Bài 5 | Lược đồ trí nhớ | 113–114 | 115–116 | [bai-05-luoc-do-tri-nho.md](02-dia-ly/chuong-1/bai-05-luoc-do-tri-nho.md) |

### Chương 2. Trái Đất – Hành tinh của Hệ Mặt Trời
> **Sản phẩm trực quan đã làm cho Chương 2:** [giai-ma-chi-tuyen-vong-cuc.html](giai-ma-chi-tuyen-vong-cuc.html) (Tab 4 Bản đồ chính) • [giai-ma-bon-mua-gan-xa-mat-troi.html](giai-ma-bon-mua-gan-xa-mat-troi.html) (Tab 5 Bản đồ chính)

| Mục | Nội dung | Trang SGK | Trang PDF | File Markdown |
| :--- | :--- | :---: | :---: | :--- |
| Mở chương | Giới thiệu Chương 2 | 115 | 117 | [00-mo-dau-chuong-2.md](02-dia-ly/chuong-2/00-mo-dau-chuong-2.md) |
| Bài 6 | Trái Đất trong hệ Mặt Trời | 116–117 | 118–119 | [bai-06-trai-dat-trong-he-mat-troi.md](02-dia-ly/chuong-2/bai-06-trai-dat-trong-he-mat-troi.md) |
| Bài 7 | Chuyển động tự quay quanh trục của Trái Đất và hệ quả | 118–121 | 120–123 | [bai-07-chuyen-dong-tu-quay-quanh-truc.md](02-dia-ly/chuong-2/bai-07-chuyen-dong-tu-quay-quanh-truc.md) |
| Bài 8 | Chuyển động của Trái Đất quanh Mặt Trời và hệ quả | 122–124 | 124–126 | [bai-08-chuyen-dong-quanh-mat-troi.md](02-dia-ly/chuong-2/bai-08-chuyen-dong-quanh-mat-troi.md) |
| Bài 9 | Xác định phương hướng ngoài thực tế | 125–127 | 127–129 | [bai-09-xac-dinh-phuong-huong-ngoai-thuc-te.md](02-dia-ly/chuong-2/bai-09-xac-dinh-phuong-huong-ngoai-thuc-te.md) |

### Chương 3. Cấu tạo của Trái Đất. Vỏ Trái Đất
| Mục | Nội dung | Trang SGK | Trang PDF | File Markdown |
| :--- | :--- | :---: | :---: | :--- |
| Mở chương | Giới thiệu Chương 3 | 128 | 130 | [00-mo-dau-chuong-3.md](02-dia-ly/chuong-3/00-mo-dau-chuong-3.md) |
| Bài 10 | Cấu tạo của Trái Đất. Các mảng kiến tạo | 129–130 | 131–132 | [bai-10-cau-tao-trai-dat-cac-mang-kien-tao.md](02-dia-ly/chuong-3/bai-10-cau-tao-trai-dat-cac-mang-kien-tao.md) |
| Bài 11 | Quá trình nội sinh và quá trình ngoại sinh. Hiện tượng tạo núi | 131–132 | 133–134 | [bai-11-noi-sinh-ngoai-sinh-tao-nui.md](02-dia-ly/chuong-3/bai-11-noi-sinh-ngoai-sinh-tao-nui.md) |
| Bài 12 | Núi lửa và động đất | 133–134 | 135–136 | [bai-12-nui-lua-va-dong-dat.md](02-dia-ly/chuong-3/bai-12-nui-lua-va-dong-dat.md) |
| Bài 13 | Các dạng địa hình chính trên Trái Đất. Khoáng sản | 135–138 | 137–140 | [bai-13-cac-dang-dia-hinh-chinh-khoang-san.md](02-dia-ly/chuong-3/bai-13-cac-dang-dia-hinh-chinh-khoang-san.md) |
| Bài 14 | Thực hành: Đọc lược đồ địa hình tỉ lệ lớn và lát cắt địa hình đơn giản | 139–140 | 141–142 | [bai-14-thuc-hanh-doc-luoc-do-dia-hinh.md](02-dia-ly/chuong-3/bai-14-thuc-hanh-doc-luoc-do-dia-hinh.md) |

### Chương 4. Khí hậu và biến đổi khí hậu
| Mục | Nội dung | Trang SGK | Trang PDF | File Markdown |
| :--- | :--- | :---: | :---: | :--- |
| Mở chương | Giới thiệu Chương 4 | 141 | 143 | [00-mo-dau-chuong-4.md](02-dia-ly/chuong-4/00-mo-dau-chuong-4.md) |
| Bài 15 | Lớp vỏ khí của Trái Đất. Khí áp và gió | 142–145 | 144–147 | [bai-15-lop-vo-khi-khi-ap-va-gio.md](02-dia-ly/chuong-4/bai-15-lop-vo-khi-khi-ap-va-gio.md) |
| Bài 16 | Nhiệt độ không khí. Mây và mưa | 146–149 | 148–151 | [bai-16-nhiet-do-khong-khi-may-va-mua.md](02-dia-ly/chuong-4/bai-16-nhiet-do-khong-khi-may-va-mua.md) |
| Bài 17 | Thời tiết và khí hậu. Biến đổi khí hậu | 150–152 | 152–154 | [bai-17-thoi-tiet-khi-hau-bien-doi-khi-hau.md](02-dia-ly/chuong-4/bai-17-thoi-tiet-khi-hau-bien-doi-khi-hau.md) |
| Bài 18 | Thực hành: Phân tích biểu đồ nhiệt độ, lượng mưa | 153–154 | 155–156 | [bai-18-thuc-hanh-bieu-do-nhiet-do-luong-mua.md](02-dia-ly/chuong-4/bai-18-thuc-hanh-bieu-do-nhiet-do-luong-mua.md) |

### Chương 5. Nước trên Trái Đất
| Mục | Nội dung | Trang SGK | Trang PDF | File Markdown |
| :--- | :--- | :---: | :---: | :--- |
| Mở chương | Giới thiệu Chương 5 | 155 | 157 | [00-mo-dau-chuong-5.md](02-dia-ly/chuong-5/00-mo-dau-chuong-5.md) |
| Bài 19 | Thuỷ quyển và vòng tuần hoàn lớn của nước | 156–157 | 158–159 | [bai-19-thuy-quyen-vong-tuan-hoan-nuoc.md](02-dia-ly/chuong-5/bai-19-thuy-quyen-vong-tuan-hoan-nuoc.md) |
| Bài 20 | Sông và hồ. Nước ngầm và băng hà | 158–162 | 160–164 | [bai-20-song-ho-nuoc-ngam-bang-ha.md](02-dia-ly/chuong-5/bai-20-song-ho-nuoc-ngam-bang-ha.md) |
| Bài 21 | Biển và đại dương | 163–166 | 165–168 | [bai-21-bien-va-dai-duong.md](02-dia-ly/chuong-5/bai-21-bien-va-dai-duong.md) |

### Chương 6. Đất và sinh vật trên Trái Đất
| Mục | Nội dung | Trang SGK | Trang PDF | File Markdown |
| :--- | :--- | :---: | :---: | :--- |
| Mở chương | Giới thiệu Chương 6 | 167 | 169 | [00-mo-dau-chuong-6.md](02-dia-ly/chuong-6/00-mo-dau-chuong-6.md) |
| Bài 22 | Lớp đất trên Trái Đất | 168–170 | 170–172 | [bai-22-lop-dat-tren-trai-dat.md](02-dia-ly/chuong-6/bai-22-lop-dat-tren-trai-dat.md) |
| Bài 23 | Sự sống trên Trái Đất | 171–172 | 173–174 | [bai-23-su-song-tren-trai-dat.md](02-dia-ly/chuong-6/bai-23-su-song-tren-trai-dat.md) |
| Bài 24 | Rừng nhiệt đới | 173–174 | 175–176 | [bai-24-rung-nhiet-doi.md](02-dia-ly/chuong-6/bai-24-rung-nhiet-doi.md) |
| Bài 25 | Sự phân bố các đới thiên nhiên trên Trái Đất | 175–176 | 177–178 | [bai-25-su-phan-bo-cac-doi-thien-nhien.md](02-dia-ly/chuong-6/bai-25-su-phan-bo-cac-doi-thien-nhien.md) |
| Bài 26 | Thực hành: Tìm hiểu môi trường tự nhiên địa phương | 177–178 | 179–180 | [bai-26-thuc-hanh-moi-truong-tu-nhien-dia-phuong.md](02-dia-ly/chuong-6/bai-26-thuc-hanh-moi-truong-tu-nhien-dia-phuong.md) |

### Chương 7. Con người và thiên nhiên
| Mục | Nội dung | Trang SGK | Trang PDF | File Markdown |
| :--- | :--- | :---: | :---: | :--- |
| Mở chương | Giới thiệu Chương 7 | 179 | 181 | [00-mo-dau-chuong-7.md](02-dia-ly/chuong-7/00-mo-dau-chuong-7.md) |
| Bài 27 | Dân số và sự phân bố dân cư trên thế giới | 180–183 | 182–185 | [bai-27-dan-so-va-phan-bo-dan-cu.md](02-dia-ly/chuong-7/bai-27-dan-so-va-phan-bo-dan-cu.md) |
| Bài 28 | Mối quan hệ giữa con người và thiên nhiên | 184–186 | 186–188 | [bai-28-moi-quan-he-con-nguoi-va-thien-nhien.md](02-dia-ly/chuong-7/bai-28-moi-quan-he-con-nguoi-va-thien-nhien.md) |
| Bài 29 | Bảo vệ tự nhiên và khai thác thông minh các tài nguyên thiên nhiên vì sự phát triển bền vững | 187–188 | 189–190 | [bai-29-bao-ve-tu-nhien-tai-nguyen.md](02-dia-ly/chuong-7/bai-29-bao-ve-tu-nhien-tai-nguyen.md) |
| Bài 30 | Thực hành: Tìm hiểu mối quan hệ giữa con người và thiên nhiên ở địa phương | 189 | 191 | [bai-30-thuc-hanh-con-nguoi-va-thien-nhien-dia-phuong.md](02-dia-ly/chuong-7/bai-30-thuc-hanh-con-nguoi-va-thien-nhien-dia-phuong.md) |

---

## PHỤ LỤC (SGK tr. 190–199 | PDF tr. 192–201)

| Mục | Nội dung | Trang SGK | Trang PDF | File Markdown |
| :--- | :--- | :---: | :---: | :--- |
| Phụ lục 1 | Bảng tra cứu thuật ngữ | 190–193 | 192–195 | [bang-tra-cuu-thuat-ngu.md](03-phu-luc/bang-tra-cuu-thuat-ngu.md) |
| Phụ lục 2 | Bảng phiên âm | 194–199 | 196–201 | [bang-phien-am.md](03-phu-luc/bang-phien-am.md) |
