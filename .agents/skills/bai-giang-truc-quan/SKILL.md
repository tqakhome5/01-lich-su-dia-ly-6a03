---
name: bai-giang-truc-quan
description: >-
  Quy chuẩn thiết kế chuẩn 9 Luật Thép & Atlas v2.2 (dùng assets/theme-warm-lab.css, assets/common.js, assets/atlas-nav.js),
  khung code mẫu (HTML/Tailwind/SVG/TTS/Dark Mode/SubjectProgress) và quy trình tích hợp cho các trang bài giảng giải mã trực quan
  hoặc thêm Tab chuyên đề mới vào ban-do-dia-li-lop-6.html / ban-do-lich-su-lop-6.html.
---

# Skill: Tạo Bài Giảng Trực Quan Chuẩn 9 Luật Thép & Atlas v2.2 (Lịch sử & Địa lí 6 · 6A03)

Sử dụng tài liệu này để tạo mới hoặc nâng cấp các trang HTML học tập cho **Khải & lớp 6A03** đạt **100% PASS** ở `audit_pedagogy.ps1` và **Atlas v2.2 Full-Height App Shell (`100vh`)**.

---

## 1. Quy Chuẩn Bắt Buộc (9 Luật Thép & Warm Interactive Lab v2.2)

1. **Bộ 3 tệp hạ tầng bắt buộc:**
   - `<link rel="stylesheet" href="assets/theme-warm-lab.css" />`
   - `<script src="assets/common.js"></script>` *(Dark Mode `dialy6_theme`, chunked TTS + `#ttsBar`, `copyShareLink()`, `window.SubjectProgress`)*
   - `<script src="assets/atlas-nav.js"></script>` *(Full-Height `100vh` Sidebar, Top Bar Breadcrumb `52px`, Single Toggle SVG, Cầu nối Sử–Địa, Ngăn chuyển nhanh 5 Môn 6A03)*
2. **Màu phân môn điềm đạm (KHÔNG dùng banner gradient chói):**
   - Đặt `data-subject="lich-su"` (Terracotta `#9A3412` / `#FB923C`) hoặc `data-subject="dia-li"` (Deep Ocean `#0369A1` / `#38BDF8`) trên `<body class="khtn-page">`.
   - Dùng `.khtn-masthead` làm đầu bài (viền trên mảnh `2px` theo màu phân môn) thay cho hero gradient tối.
3. **Cỡ chữ & Sạch mã nguồn:**
   - Nội dung chính `15.5–16px`, nhãn phụ `≥ 14px`, nút chạm `≥ 44px`. **CẤM** `text-xs`, `text-[10px]`, `text-[11px]` trong `<main>` (trừ nhãn bên trong `<svg>`).
   - **CẤM** ảnh Base64 (`data:image/`), **CẤM** `transition-all`, **CẤM** `font-mono`, **CẤM** backtick Markdown thô trong `<main>`, **CẤM** viết lặp TTS/Dark Mode.
4. **Sư phạm Lớp 6 (Nguyên lý gốc + Transfer Check + Tiến độ sống):**
   - Mở đầu bằng hộp **🔑 Nguyên lý gốc 1 câu** gần gũi, dễ suy luận.
   - Mọi mô phỏng phải tương tác thật bằng SVG/Canvas/3D.
   - Có câu **Kiểm chứng Hiểu lõi (đổi bối cảnh ngoài SGK)** và kết nối kết quả vào `SubjectProgress` + `SubjectAtlas.refresh()`.

---

## 2. Khung Code Mẫu Chuẩn v2.2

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
      <a href="index.html" class="khtn-back-link">🏠 Trang chủ</a>
      <div class="khtn-header-actions">
        <button onclick="speakFullPage()" data-tts-id="full" type="button" class="tts-btn khtn-icon-btn khtn-icon-btn-accent">🔊 <span class="khtn-btn-text">Nghe bài</span></button>
        <button id="themeToggle" type="button" class="khtn-icon-btn"><span id="themeIcon">🌙</span><span id="themeLabel" class="khtn-btn-text">Tối</span></button>
      </div>
    </div>
  </header>

  <main class="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
    <section class="khtn-masthead">
      <h1 class="text-2xl sm:text-3xl font-extrabold tracking-tight">[Tiêu đề bài giảng]</h1>
      <p class="mt-2 text-[15.5px] khtn-muted">[Câu hỏi tò mò gần gũi với học sinh lớp 6]</p>
      <div class="mt-4 p-4 rounded-xl border border-[var(--border)] bg-[var(--page-accent-soft)]">
        <p class="text-[15.5px] font-bold">🔑 Nguyên lý gốc: [1 câu cốt tủy để tự suy luận mọi chi tiết].</p>
      </div>
    </section>
    <!-- MÔ PHỎNG SVG TƯƠNG TÁC + KIỂM CHỨNG HIỂU LÕI ĐỔI BỐI CẢNH -->
  </main>

  <script src="assets/common.js"></script>
  <script src="assets/atlas-nav.js"></script>
  <script>
    // Logic mô phỏng + gọi SubjectProgress.saveLessonStars(...) & SubjectAtlas.refresh()
  </script>
</body>
</html>
```

---

## 3. Quy Trình Nghiệm Thu Trước Khi Xuất Bản
1. Cập nhật `INDEX.md`, `index.html` và `assets/atlas-nav.js`.
2. Chạy `powershell -ExecutionPolicy Bypass -File "C:\Users\home\.gemini\config\skills\sgk-to-web\scripts\audit_pedagogy.ps1"` đạt **100% PASS (`EXIT=0`)**.
3. Kiểm thử trình duyệt thật Desktop (`1280×800`) & Mobile (`390×844`) ở Light/Dark Mode.
4. Kiểm tra `git status --short` sạch dữ liệu bản quyền SGK, commit kèm `(closes #<số>)` và push GitHub Pages.
