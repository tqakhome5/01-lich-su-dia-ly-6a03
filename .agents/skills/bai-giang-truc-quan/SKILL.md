---
name: bai-giang-truc-quan
description: >-
  Quy chuẩn thiết kế chuẩn 9 Luật Thép & Atlas v3.2 Data-Driven (assets/theme-warm-lab.css, assets/common.js, assets/atlas-data.js, assets/atlas-nav.js),
  kiến trúc Trục Kép Thích Ứng (Adaptive Dual-Axis), 3 Lớp Gây Hứng Thú Tuổi 11 giữ 100% chi tiết barem và khung code mẫu cho các trang bài giảng / chuyên đề ôn thi Lịch sử & Địa lí 6.
---

# Skill: Tạo Bài Giảng & Chuyên Đề Trực Quan Chuẩn 9 Luật Thép & Atlas v3.2 (Lịch sử & Địa lí 6 · 6A03)

Sử dụng tài liệu này để tạo mới hoặc nâng cấp các trang HTML học tập cho **Khải & lớp 6A03** đạt **100% PASS** ở `audit_pedagogy.ps1` và **Atlas v3.2 Data-Driven + Adaptive Dual-Axis (`100vh`)**.

---

## 1. Quy Chuẩn Bắt Buộc (9 Luật Thép & Warm Interactive Lab v3.2)

1. **Bộ 4 tệp hạ tầng bắt buộc (Data-Driven — KHÔNG sửa Engine `atlas-nav.js` cho dữ liệu riêng):**
   - `<link rel="stylesheet" href="assets/theme-warm-lab.css" />` *(Warm Interactive Lab v3.1 · Typography `16px` / sàn `≥ 14px`)*
   - `<script src="assets/common.js"></script>` *(Dark Mode `dialy6_theme`, chunked TTS + `#ttsBar`, `copyShareLink()`, `window.SubjectProgress` v3.1)*
   - `<script src="assets/atlas-data.js"></script>` *(Cấu hình Cây Tri Thức 4 tầng, `lessonsIndex`, `crossLinks`, `legacyHashMap`)*
   - `<script src="assets/atlas-nav.js"></script>` *(Động cơ Atlas v3.1 dùng chung 100% 5+ môn 6A03)*
2. **Kiến Trúc Trục Kép Thích Ứng (`Adaptive Dual-Axis`):**
   - **Điều hướng vĩ mô luôn DỌC:** 1 Cây Tri Thức bên trái + Bottom Pager (`← Trước / Tiếp theo →`); **CẤM** `<nav class="sticky ...">` tab chương ngang trùng lặp.
   - **Sân khấu nội dung trên Desktop (`≥ 1024px`) chọn trục theo bản chất bài:** Đọc hiểu/Tự luận → **Dọc hẹp `≤ 65ch`**; Mô phỏng SVG/3D/Thí nghiệm → **Ngang 2 cột Split-Workbench** (`60–65% Hình` ↔ `35–40% Điều khiển` để chạm là thấy ngay, tự thu gọn Sidebar khi cần); So sánh/Ma trận/Mindmap → **Ngang 2–4 cột**; Đổi chế độ cục bộ (`2–4` mục) → **Segmented Control ngang gọn**. Tự xếp dọc mượt trên Mobile (`< 1024px`).
3. **Màu phân môn điềm đạm & Typography chuẩn tuổi 11:**
   - Đặt `data-subject="lich-su"` (Terracotta `#9A3412` / `#FB923C`), `data-subject="dia-li"` (Deep Ocean `#0369A1` / `#38BDF8`), hoặc `data-subject="tong-quan"` trên `<body class="khtn-page">`.
   - Thân bài đọc chính (`<p>`, `<li>`, `<td>`, Quiz, dàn ý) bắt buộc **`text-base` (`16px`, `line-height: 1.65`)**; nhãn phụ/nút bấm **`≥ 14px` (`text-sm`)**, nút chạm `≥ 44px`, số liệu dùng `khtn-nums` (`tabular-nums`). **CẤM** `text-xs`, `text-[0-12px]` ở cả HTML tĩnh lẫn JS động.
   - **CẤM** ảnh Base64 (`data:image/`), **CẤM** `transition-all`, **CẤM** `font-mono`, **CẤM** backtick Markdown thô trong `<main>`, **CẤM** viết lặp TTS/Dark Mode.
4. **Sư phạm Lớp 6 & 3 Lớp Gây Hứng Thú (Giữ 100% Chi Tiết Barem):**
   - Mở đầu bằng hộp **🔑 Nguyên lý gốc 1 câu** + mô phỏng tương tác thật + câu **Kiểm chứng Hiểu lõi đổi bối cảnh ngoài SGK**.
   - Với **Chuyên đề Ôn thi / Tổng ôn**: tích hợp đủ **🏅 Thanh Cấp bậc 4 hạng**, **⚡ Đấu Phản xạ 60 giây (Combo Streak 🔥 + âm thanh bật/tắt + bảng câu sai)**, và **🃏 Active Recall song song 100% chi tiết** (Che ô Ma trận + Flashcard lật thẻ song song Danh sách Tự luận có 🔊 TTS), kết nối `SubjectProgress` + `SubjectAtlas.refresh()`.

---

## 2. Khung Code Mẫu Chuẩn Atlas v3.2

```html
<!DOCTYPE html>
<html lang="vi" class="scroll-smooth">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="subject-theme-key" content="dialy6_theme" />
  <title>[Tên Chủ Đề] — Lịch sử &amp; Địa lí 6</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      darkMode: 'class',
      theme: { extend: { fontFamily: { sans: ['"Be Vietnam Pro"', 'system-ui', 'sans-serif'] } } }
    };
  </script>
  <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="assets/theme-warm-lab.css" />
</head>
<body class="khtn-page antialiased" data-subject="dia-li">

  <header class="khtn-header">
    <div class="khtn-header-inner">
      <a href="index.html" class="khtn-back-link">🏠 Bản đồ tổng</a>
      <div class="khtn-header-actions">
        <button onclick="speakFullPage()" data-tts-id="full" type="button" class="tts-btn khtn-icon-btn khtn-icon-btn-accent">🔊 <span class="khtn-btn-text">Nghe bài</span></button>
        <button id="themeToggle" type="button" class="khtn-icon-btn"><span id="themeIcon">🌙</span><span id="themeLabel" class="khtn-btn-text">Tối</span></button>
      </div>
    </div>
  </header>

  <main class="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 flex-1 w-full">
    <section class="khtn-masthead space-y-3">
      <h1 class="text-2xl sm:text-3xl font-extrabold tracking-tight">[Tiêu đề bài giảng]</h1>
      <p class="text-base khtn-muted leading-[1.65]">[Câu hỏi tò mò gần gũi với Khải và lớp 6A03]</p>
      <div class="p-4 rounded-xl border border-[var(--border)] bg-[var(--page-accent-soft)]">
        <p class="text-base font-bold leading-[1.65]">🔑 Nguyên lý gốc: [1 câu cốt tủy để tự suy luận mọi chi tiết].</p>
      </div>
    </section>
    <!-- SÂN KHẤU ADAPTIVE DUAL-AXIS (Split-Workbench NGANG trên Desktop cho Mô phỏng SVG/3D) + KIỂM CHỨNG HIỂU LÕI -->
  </main>

  <script src="assets/common.js"></script>
  <script src="assets/atlas-data.js"></script>
  <script src="assets/atlas-nav.js"></script>
  <script>
    // window.onAtlasRoute = function (hash) { ... };
    // Gọi SubjectProgress.saveLessonStars(...) / saveExamScore(...) & SubjectAtlas.refresh()
  </script>
</body>
</html>
```

---

## 3. Quy Trình Nghiệm Thu 3 Cổng Trước Khi Xuất Bản
1. Cập nhật đồng bộ `assets/atlas-data.js` (cây & `lessonsIndex`), `index.html` và `INDEX.md` (Deliverables + Code Map nếu `> 500` dòng).
2. **Cổng 1:** Chạy `powershell -ExecutionPolicy Bypass -File "C:\Users\home\.gemini\config\skills\sgk-to-web\scripts\audit_pedagogy.ps1"` đạt **100% PASS (`EXIT=0`)**.
3. **Cổng 2:** Kiểm thử trình duyệt thật Desktop (`1280×800`) & Mobile (`390×844`) ở cả Light & Dark Mode (`0` lỗi console, `0px` tràn ngang).
4. **Cổng 3:** Kiểm tra `git status --short` sạch dữ liệu bản quyền & riêng tư (tuyệt đối không đẩy `.pdf`, `pages/`, SGK `.md`, `04-on-tap-de-cuong/`, `.agent-state/`), tạo GitHub Issue, commit kèm `(closes #<số>)`, push GitHub Pages và bình luận link nghiệm thu.
