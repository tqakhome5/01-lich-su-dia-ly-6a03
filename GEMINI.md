# QUY TẮC TỐI ƯU TRA CỨU, SƯ PHẠM 9 LUẬT THÉP & ATLAS v3.3.2 — DỰ ÁN LỊCH SỬ & ĐỊA LÍ 6

Tài liệu này được nạp tự động cho mọi Model. Mọi yêu cầu trong workspace này **BẮT BUỘC** tuân thủ Hiến Pháp Toàn Cục `hoc-lieu-6a03`, Global Skill `sgk-to-web` và quy trình tra cứu nhanh (Fast-Path) dưới đây.

---

## 1. Kiến trúc dữ liệu của Dự án (Nắm ngay lập tức — Không cần quét thư mục)

- **Sổ cái trung tâm (Đầu vào & Đầu ra):** [INDEX.md](INDEX.md)
  - Chứa toàn bộ **Mục lục SGK** (ánh xạ từng Chương/Bài sang file `.md`, số trang SGK, số trang PDF) **VÀ** **Danh mục Sản phẩm Đầu ra + Bản đồ tọa độ code (Code Map)**.
- **Hạ tầng Web chuẩn Atlas v3.3.2 (Monolithic Resizable Sidebar `100vh` + Active Path Beacon + Mindmap Stage + Docusaurus Data-Driven + Khan Academy Mastery):**
  - `assets/theme-warm-lab.css` — Hệ giao diện *Warm Interactive Lab v3.3.2*: **Sidebar 1 khối liền mạch `100vh`** (Light `#EAEFF4` / chân cột đồng mép `#E2E8F0` · Dark `#0A0F16` / `#070B11`; cấm thẻ trắng bo góc rời trong Sidebar), dây dẫn dọc `1px` thuần khiết (không gạch ngang nhỏ `├─`), **Active Path Beacon đỏ trầm (`#C83E2B` Light / `#F87171` Dark)**, `.khtn-mindmap-stage` nền lưới chấm kỹ thuật chuẩn Light/Dark AA, Typography `16px` / sàn `≥ 14px` & 2 màu phân môn chuẩn WCAG AA (**🏺 Terracotta** · **🌍 Deep Ocean**).
  - `assets/common.js` — Dark Mode (`dialy6_theme`), TTS Tiếng Việt phân đoạn, `copyShareLink()`, và **`window.SubjectProgress`** v3.1 (sao ⭐, điểm thi, **dấu `✓` bền vững qua F5 (`markNodeVisited`) & nút Học tiếp (`saveLastVisited`)**).
  - `assets/atlas-data.js` — Dữ liệu Cây Tri Thức 4 tầng (nhánh `section: 'core'` Ôn thi HK1 mở sẵn trên `index.html`, 2 phân môn Sử–Địa thu gọn để gọn 1 khung hình) & chỉ mục 51 bài SGK (chuẩn `sidebars.js` Docusaurus).
  - `assets/atlas-nav.js` — Động cơ **Atlas v3.3.2 dùng chung 5 môn 6A03** (*Monolithic Single-Tree `100vh`, tay kéo giãn `#atlasResizeHandle` Quiet Chrome giới hạn `256–390px` mặc định `280px`, tối đa `34%` màn hình, nhớ `localStorage`, nhấp đúp trả về `280px`, ẩn trên Mobile `< 1024px`, Cây 1 dòng thẳng hàng `truncate` + `title`, Accordion `autoCollapseCategories`, Breadcrumb 4 tầng sống, Bottom Pager, Mobile Node Bar, Trí nhớ `✓` bền vững, Smart Search `Ctrl K` & Ngăn 5 Môn lớp 6A03 đồng mép*).
- **Dữ liệu Đầu vào (SGK đã chuẩn hóa 100% sang Markdown — tuyệt đối KHÔNG đẩy lên Public):**
  - `00-mo-dau/00-loi-noi-dau-huong-dan.md` (Trang SGK 1–6 | PDF 3–8)
  - `01-lich-su/chuong-1..5/` (20 bài học + 5 trang mở chương | Trang SGK 7–94 | PDF 9–96)
  - `02-dia-ly/bai-00-mo-dau.md` & `02-dia-ly/chuong-1..7/` (30 bài học + 7 trang mở chương | Trang SGK 95–189 | PDF 97–191)
  - `03-phu-luc/bang-tra-cuu-thuat-ngu.md` & `bang-phien-am.md` (Trang SGK 190–199 | PDF 192–201)
- **Kho Đề cương & Tài liệu ôn tập đa đợt (cục bộ — tuyệt đối KHÔNG đẩy lên Public):** `04-on-tap-de-cuong/README.md` (`<nam-hoc>/<ky-thi>/{raw/, text/, TONG-HOP-*.md}`, đặt tên 1–1 `dot-XX-<phan-mon>-<loai>.<ext>`, đã nhập Đợt 1 HK1 2026–2027 cho cả Lịch sử & Địa lí và xuất bản web tại `on-tap-hk1.html`).
- **Kho ảnh trang gốc SGK:** `pages/page-001.jpg` → `pages/page-203.jpg` (`Trang PDF = Trang SGK + 2`).
- **File PDF gốc:** `06-sgk-lich-su-va-dia-li-6.pdf` *(Chỉ lưu trữ, KHÔNG dùng để đọc khi xử lý tác vụ)*.

---

## 2. Hiến Chương 9 Luật Thép Nghiệm Thu & Sư Phạm Lớp 6 (Bắt buộc 100%)

- **Đối tượng phục vụ duy nhất:** Học sinh lớp 6 (**Khải · sinh năm 2015 · 11 tuổi · Lớp 6A03 · Trường Ngôi Sao Hoàng Mai**) và bạn bè cùng lớp. Giọng văn đồng hành gần gũi (*"Khải thử..." / "mình / các bạn"*), cấm giọng *"Cẩm nang Phụ huynh"*, *"nhà bác học"* hay xưng *"Anh"*.
- **Luật #0 (Atlas v3.3.2 · Monolithic Resizable Sidebar & `Adaptive Dual-Axis`):** Mọi trang HTML bắt buộc dùng `<body class="khtn-page" data-subject="lich-su|dia-li|tong-quan">`, `<header class="khtn-header">` 1 dòng gọn gàng (`.khtn-header-inner` + `.khtn-header-actions`), và nhúng `assets/theme-warm-lab.css` + `assets/common.js` + `assets/atlas-data.js` + `assets/atlas-nav.js`. Điều hướng vĩ mô luôn **Dọc** trong khối Sidebar liền mạch `100vh` có tay kéo giãn `#atlasResizeHandle` (`256–390px`, mặc định `280px`), dây dẫn dọc `1px` thuần khiết và Active Path Beacon đỏ trầm (cấm sticky tab chương ngang); sân khấu `<main>` trên Desktop chọn trục theo bài (Đọc = Dọc `≤ 65ch`; Mô phỏng/3D = **Ngang Split-Workbench**; So sánh/Mindmap đặt trong `.khtn-mindmap-stage` = **Ngang 2–4 cột**; tự xếp dọc mượt trên Mobile).
- **Luật #1 (Nguyên lý gốc đi đầu):** Mọi bài giảng / chuyên đề phải có hộp **🔑 Nguyên lý gốc 1 câu** ngay đầu trang + ví dụ đời thường dễ suy luận.
- **Luật #2 (Typography Đẳng Cấp Thế Giới tuổi 11):** Nội dung đọc chính (`<p>`, `<li>`, `<td>`, Quiz, mẹo nhớ, bẫy đề) bắt buộc **`16px` (`1rem`, `text-base`, `line-height: 1.65–1.7`)**, nhãn phụ / nút bấm sàn tuyệt đối **`≥ 14px` (`text-sm`)**, nút chạm `≥ 44px`. **CẤM** chữ `< 13.5px` (`text-xs`, `text-[8px..13px]`) ở **CẢ HTML tĩnh trong `<main>` LẪN HTML render động trong `<script>`** (trừ nhãn bên trong `<svg>`).
- **Luật #3–#5 (Visual-First + 1 Màn hình = 1 Nhiệm vụ + Transfer Check + 3 Lớp Gây Hứng Thú):** Tối đa `≤ 45 chữ/thẻ`; mọi mô phỏng phải tương tác thật; có câu **Kiểm chứng Hiểu lõi** đổi bối cảnh ngoài SGK. Với Chuyên đề Ôn thi/Tổng ôn, giữ nguyên **100% chi tiết chuẩn barem** kết hợp 3 lớp gây hứng thú tuổi 11 (*🏅 Thanh Cấp bậc 4 hạng · ⚡ Đấu Phản xạ 60s Combo Streak có âm thanh bật/tắt & bảng câu sai · 🃏 Flashcard Tự luận song song Danh sách chi tiết + Che ô Ma trận*).
- **Luật #6 (Tiến độ sống):** Kết nối kết quả ôn tập / Quiz vào `window.SubjectProgress` và gọi `window.SubjectAtlas.refresh()`.
- **Luật #7 (0 lỗi thô & 0 thẻ chết):** `0` LaTeX thô, `0` Markdown thô (backtick `` `...` `` trong `<main>`, `*(...)*`), `0` `font-mono`, `0` ảnh Base64 (`data:image/`), `0` `transition-all`, `0` code lặp `common.js`, `0` thẻ chết.

---

## 3. Quy Tắc Tra Cứu Nhanh (Fast-Path) & Ba Cổng Nghiệm Thu Cứng

1. **CẤM quét thư mục mù & CẤM đọc PDF gốc:** Không chạy `Get-ChildItem -Recurse` vào `pages/`; không đọc tuần tự file HTML `> 500` dòng (tra Code Map trong [INDEX.md](INDEX.md) hoặc dùng `Select-String`).
2. **Cổng 1 (Kiểm định mã tự động):** Chạy `powershell -ExecutionPolicy Bypass -File "C:\Users\home\.gemini\config\skills\sgk-to-web\scripts\audit_pedagogy.ps1"` đạt **100% PASS (`EXIT=0`)**.
3. **Cổng 2 (Kiểm thử trình duyệt thật):** Xác minh Desktop (`1280×800`) & Mobile (`390×844`) ở cả Light & Dark Mode (`0` lỗi console, `0px` tràn ngang, Sidebar & Top Bar đồng trục `52px`, kéo giãn Sidebar `280px → 355px` nhớ qua F5 & nhấp đúp về `280px`, Active Path Beacon đỏ trầm & 0 gạch ngang nhỏ `├─`, ẩn tay kéo trên Mobile).
4. **Cổng 3 (Bảo vệ bản quyền & Xuất bản GitHub Pages):**
   - **Kho GitHub (Public):** `https://github.com/tqakhome5/01-lich-su-dia-ly-6a03`
   - **Link Web GitHub Pages:** `https://tqakhome5.github.io/01-lich-su-dia-ly-6a03/`
   - Kiểm tra `git status --short` xác nhận tuyệt đối không đẩy `.pdf`, `pages/`, kho `.md` SGK, `04-on-tap-de-cuong/` hay `.agent-state/`.
   - Luôn tạo GitHub Issue → cập nhật `INDEX.md`, `index.html`, `assets/atlas-data.js` → `git commit -m "... (closes #<số>)"` → `git push` → bình luận link nghiệm thu vào Issue.
