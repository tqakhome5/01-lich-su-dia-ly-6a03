/**
 * assets/chapter-engine.js — Động Cơ Chương Dùng Chung Đa Môn (sgk-to-web v4.2 · Atlas v3.3.2)
 * Áp dụng đồng nhất cho mọi môn lớp 6A03 (Toán, KHTN, Tin học, Lịch sử & Địa lí, Ngữ văn, Tiếng Anh):
 * - 1 Màn hình = 1 Chặng bất biến (#ly-thuyet | #lab | #tu-luan | #nang-cao | #quiz) nối 2 chiều với Cây Tri Thức dọc + Bottom Pager
 * - Nhịp 1 (Ôn nhanh 5 phút trước khi làm phiếu — v4.1):
 *   Progressive Disclosure 2 tầng: Tổng quan Chương ↔ Không gian Tập trung Ôn Nhanh 5 Phút cho từng Bài (?bai=N)
 *   gồm đủ 5 Mảnh chuẩn + nút nhảy thẳng sang 🚀 Nâng cao 9–10đ (#nang-cao)
 * - Nhịp 2 (Chốt cả Chương & Luyện Nâng cao 9–10đ — v4.2):
 *   Phòng Luyện Dạng Bài Nâng Cao (advModules từ assets/data/adv/ch0X-adv.js) gồm Dấu hiệu nhận diện + Chiêu giải gốc +
 *   Ví dụ mở từng bước + Thực chiến đổi số chấm tức thì lưu dấu ✓ + Bộ lọc gọn (Tất cả · Chuẩn SGK · Nâng cao 9–10đ)
 * - 0 thanh tab ngang trùng lặp, Typography 16px / sàn >= 14px, SubjectProgress lưu bền vững xuyên trang
 */
(function () {
  'use strict';

  var PANELS = ['ly-thuyet', 'lab', 'tu-luan', 'quiz'];
  var state = {
    cfg: null,
    essaySteps: {},
    weSteps: {},
    qcAnswers: {},
    advSteps: {},
    advPractice: {},
    essayFilter: 'all',
    maskOn: false,
    quizAnswers: {},
    quizGraded: false,
    activeQuizIdxList: [],
    activeLessonIdx: -1,
    focusedLessonIdx: -1
  };

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function stripHtml(s) {
    return String(s || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function isRichLesson(ls) {
    return !!(ls && ((ls.points && ls.points.length) || (ls.workedExamples && ls.workedExamples.length) || (ls.quickCheck && ls.quickCheck.length)));
  }

  function getLessonTaskKey(idx) {
    return 'lesson-' + (state.cfg ? state.cfg.id : 'ch') + '-' + idx;
  }

  function isLessonDone(idx) {
    if (!window.SubjectProgress || !window.SubjectProgress.getAll) return false;
    var all = window.SubjectProgress.getAll();
    return !!(all.hk1Tasks && all.hk1Tasks[getLessonTaskKey(idx)]);
  }

  function resolvePanel(rawHash) {
    var clean = String(rawHash || '').replace(/^#/, '').trim();
    if (clean.indexOf('bai-') === 0) return 'ly-thuyet';
    if (clean === 'nang-cao') return 'tu-luan';
    return PANELS.indexOf(clean) !== -1 ? clean : 'ly-thuyet';
  }

  function showPanel(panelKey) {
    var clean = String(panelKey || '').replace(/^#/, '').trim();
    var target = resolvePanel(panelKey);
    var advParam = false;
    if (window.URLSearchParams) {
      advParam = new URLSearchParams(window.location.search).get('level') === 'adv';
    }
    if (clean === 'nang-cao' || (target === 'tu-luan' && advParam)) {
      if (state.essayFilter !== 'adv') {
        state.essayFilter = 'adv';
        renderTrapsAndEssays();
      }
    } else if (clean === 'tu-luan' && !advParam && state.essayFilter === 'adv') {
      state.essayFilter = 'all';
      renderTrapsAndEssays();
    }
    PANELS.forEach(function (key) {
      var el = document.getElementById('panel-' + key);
      if (el) el.classList.toggle('hidden', key !== target);
    });
    if (target === 'lab' && state.cfg && typeof state.cfg.onLabShow === 'function') {
      state.cfg.onLabShow();
    }
  }

  function openLessonStudio(idx, shouldScroll) {
    var cfg = state.cfg;
    if (!cfg || !cfg.lessons || idx < 0 || idx >= cfg.lessons.length) return;
    var ls = cfg.lessons[idx];
    if (isRichLesson(ls)) {
      state.activeLessonIdx = idx;
      state.focusedLessonIdx = idx;
      renderTheory();
      if (shouldScroll) {
        var topAnchor = document.getElementById('chLessonStudioTop') || document.getElementById('panel-ly-thuyet');
        if (topAnchor) topAnchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }
    state.activeLessonIdx = -1;
    focusLessonCardOverview(idx, shouldScroll);
  }

  function openOverview(shouldScroll) {
    state.activeLessonIdx = -1;
    state.focusedLessonIdx = -1;
    renderTheory();
    if (shouldScroll) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function focusLessonCardOverview(idx, shouldScroll) {
    var box = document.getElementById('chTheoryMount');
    if (!box) return;
    state.focusedLessonIdx = idx;

    box.querySelectorAll('.ch-jump-pill').forEach(function (btn) {
      var raw = btn.getAttribute('data-jump-lesson');
      var active = raw !== 'overview' && parseInt(raw, 10) === idx;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    box.querySelectorAll('.ch-lesson-card').forEach(function (card) {
      var ci = parseInt(card.getAttribute('data-lesson-idx'), 10);
      card.classList.toggle('is-jump-focus', ci === idx);
    });

    var targetCard = document.getElementById('ch-bai-' + idx);
    if (targetCard && shouldScroll) {
      targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  function renderHeaderStats() {
    var cfg = state.cfg;
    var api = window.SubjectProgress;
    var starEl = document.getElementById('chStarStatus');
    var prinBtn = document.getElementById('chPrincipleBtn');
    if (api && starEl) {
      var rec = api.getLessonStars(cfg.id);
      var totalQ = (cfg.quiz && cfg.quiz.length) ? cfg.quiz.length : 5;
      starEl.textContent = rec && rec.stars > 0 ? ('⭐ ' + rec.stars + ' / ' + totalQ + ' sao') : ('Chưa làm Quiz (0/' + totalQ + ' ⭐)');
    }
    if (api && prinBtn) {
      var all = api.getAll();
      var done = !!(all.hk1Principles && all.hk1Principles[cfg.id + '-prin']);
      prinBtn.className = (done ? 'khtn-cta' : 'khtn-cta-subtle') + ' min-h-[44px]';
      prinBtn.textContent = done ? '✅ Đã thông Nguyên lý gốc' : '○ Đánh dấu đã thông';
    }
  }

  function renderBridgeHtml(cfg) {
    var br = cfg.bridge;
    if (!br) return '';
    var prevHtml = br.prev
      ? '<a href="' + esc(br.prev.href) + '" class="ch-bridge-link"><span class="ch-bridge-meta">← Nền tảng trước</span><span class="ch-bridge-label">' + esc(br.prev.label) + '</span></a>'
      : '<div class="ch-bridge-edge"><span class="ch-bridge-meta">🚩 Điểm xuất phát</span><span class="ch-bridge-label">Chương mở đầu năm học</span></div>';
    var nextHtml = br.next
      ? '<a href="' + esc(br.next.href) + '" class="ch-bridge-link ch-bridge-link-right"><span class="ch-bridge-meta">Mở đường sang →</span><span class="ch-bridge-label">' + esc(br.next.label) + '</span></a>'
      : '<div class="ch-bridge-edge ch-bridge-link-right"><span class="ch-bridge-meta">🏆 Chặng về đích</span><span class="ch-bridge-label">Tổng ôn &amp; Luyện thi 10đ</span></div>';
    var midHtml =
      '<div class="ch-bridge-center">' +
        '<span class="ch-bridge-meta">🧭 Vị trí trên Cây Tri Thức · ' + esc(cfg.code) + '</span>' +
        '<p class="text-base font-semibold leading-snug">' + esc(br.why) + '</p>' +
      '</div>';

    return '<section aria-label="Cầu nối liên chương" class="ch-bridge-bar">' + prevHtml + midHtml + nextHtml + '</section>';
  }

  function renderLessonJumpBar(lessons) {
    if (!lessons || !lessons.length) return '';
    var hasAnyRich = lessons.some(isRichLesson);
    var doneCount = 0;
    lessons.forEach(function (_, idx) { if (isLessonDone(idx)) doneCount++; });

    var overviewBtn = hasAnyRich
      ? '<button type="button" class="ch-jump-pill' + (state.activeLessonIdx === -1 ? ' is-active' : '') + '" data-jump-lesson="overview" aria-pressed="' + (state.activeLessonIdx === -1 ? 'true' : 'false') + '">📋 Tổng quan</button>'
      : '';

    var pillsHtml = lessons.map(function (ls, idx) {
      var active = state.activeLessonIdx === idx || (state.activeLessonIdx === -1 && state.focusedLessonIdx === idx);
      var done = isLessonDone(idx);
      var cls = 'ch-jump-pill' + (active ? ' is-active' : '') + (done ? ' is-done' : '');
      return '<button type="button" class="' + cls + '" data-jump-lesson="' + idx + '" aria-pressed="' + (active ? 'true' : 'false') + '" title="' + esc(ls.num + ': ' + ls.name) + '">' + esc(ls.num) + (done ? ' ✓' : '') + '</button>';
    }).join('');

    return (
      '<div class="ch-lesson-jump" role="region" aria-label="Chọn bài học tối nay để ôn nhanh 5 phút">' +
        '<div class="ch-lesson-jump-head">' +
          '<span class="text-sm font-extrabold" style="color: var(--page-accent);">⚡ Ôn nhanh 5 phút trước khi làm phiếu:</span>' +
          '<span class="text-sm khtn-muted">' +
            (hasAnyRich
              ? ('Bấm đúng bài học tối nay để mở không gian ôn kỹ 5 mảnh' + (doneCount > 0 ? (' · <strong class="khtn-nums">Đã ôn ' + doneCount + '/' + lessons.length + ' bài</strong>') : ''))
              : 'Bấm đúng bài học hôm nay để nhảy thẳng tới khung kiến thức') +
          '</span>' +
        '</div>' +
        '<div class="ch-lesson-jump-list">' + overviewBtn + pillsHtml + '</div>' +
      '</div>'
    );
  }

  function renderLessonStudioHtml(cfg, idx) {
    var lessons = cfg.lessons || [];
    var ls = lessons[idx];
    var done = isLessonDone(idx);
    var letters = ['A', 'B', 'C', 'D'];

    /* Mảnh 1: Bản chất 1 câu + Trực quan hóa SVG */
    var hookText = ls.hook || ls.core;
    var piece1 = ls.visualSvg
      ? (
        '<div class="grid lg:grid-cols-12 gap-4 items-center">' +
          '<div class="lg:col-span-7 space-y-2.5">' +
            '<div class="text-sm font-extrabold" style="color: var(--page-accent);">1️⃣ Bản chất cần nhớ nhất trong 1 câu</div>' +
            '<p class="text-base leading-relaxed">' + hookText + '</p>' +
            (ls.whenUsed ? '<div class="khtn-surface-soft p-3 text-base"><strong>🎯 Khi làm phiếu gặp dạng nào?</strong> ' + ls.whenUsed + '</div>' : '') +
          '</div>' +
          '<div class="lg:col-span-5">' +
            '<div class="khtn-svg-canvas ch-lesson-visual">' + ls.visualSvg + '</div>' +
          '</div>' +
        '</div>'
      )
      : (
        '<div class="space-y-2.5">' +
          '<div class="text-sm font-extrabold" style="color: var(--page-accent);">1️⃣ Bản chất cần nhớ nhất trong 1 câu</div>' +
          '<p class="text-base leading-relaxed">' + hookText + '</p>' +
          (ls.whenUsed ? '<div class="khtn-surface-soft p-3 text-base"><strong>🎯 Khi làm phiếu gặp dạng nào?</strong> ' + ls.whenUsed + '</div>' : '') +
        '</div>'
      );

    /* Mảnh 2: Trọn bộ Kiến thức & Quy ước SGK */
    var pointsHtml = (ls.points || []).map(function (pt, pi) {
      return (
        '<div class="ch-lesson-point">' +
          '<div class="text-base font-extrabold" style="color: var(--page-accent);">' + (pi + 1) + '. ' + esc(pt.label) + '</div>' +
          '<p class="text-base mt-1 leading-relaxed">' + pt.body + '</p>' +
        '</div>'
      );
    }).join('');

    /* Mảnh 3: Các Dạng Bài Phiếu Tối (Worked Examples mở từng bước) */
    var weHtml = (ls.workedExamples || []).map(function (we, wi) {
      var weKey = cfg.id + '-l' + idx + '-we' + wi;
      var shown = state.weSteps[weKey] || 0;
      var total = we.steps.length;
      var stepsBody = shown === 0
        ? '<div class="khtn-surface-soft p-3.5 text-base khtn-muted">💡 <strong>Gợi ý tư duy 5 giây:</strong> ' + we.hint + '</div>'
        : '<div class="space-y-2">' + we.steps.slice(0, shown).map(function (st) {
            return '<div class="khtn-lab-readout">' + st + '</div>';
          }).join('') + '</div>';

      return (
        '<article class="ch-we-card">' +
          '<div class="text-sm font-extrabold" style="color: var(--page-accent);">' + esc(we.type) + '</div>' +
          '<div class="text-base font-bold leading-snug">' + we.problem + '</div>' +
          stepsBody +
          '<div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t khtn-divider">' +
            '<div class="flex flex-wrap gap-2">' +
              (shown < total
                ? '<button type="button" data-we-next="' + esc(weKey) + '" data-we-total="' + total + '" class="khtn-cta min-h-[44px]">👉 Mở Bước ' + (shown + 1) + '/' + total + '</button>'
                : '<span class="text-sm font-extrabold" style="color: var(--ok);">✅ Đã mở trọn lời giải mẫu</span>') +
              (shown < total ? '<button type="button" data-we-all="' + esc(weKey) + '" data-we-total="' + total + '" class="khtn-cta-subtle min-h-[44px]">🔓 Mở hết</button>' : '') +
              (shown > 0 ? '<button type="button" data-we-reset="' + esc(weKey) + '" class="khtn-cta-subtle min-h-[44px]">↺ Ẩn tự làm</button>' : '') +
            '</div>' +
            '<span class="text-sm font-semibold khtn-muted khtn-nums">' + shown + '/' + total + ' bước</span>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    /* Mảnh 4: Bẫy hay sai riêng Bài này */
    var pitfallsHtml = (ls.pitfalls || []).map(function (pf) {
      return (
        '<article class="khtn-surface p-4 space-y-2.5">' +
          '<h4 class="text-base font-extrabold">' + esc(pf.title) + '</h4>' +
          '<div class="rounded-xl border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 p-3 text-base text-rose-900 dark:text-rose-100"><strong>❌ Hay nhầm:</strong> ' + pf.wrong + '</div>' +
          '<div class="rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 p-3 text-base text-emerald-900 dark:text-emerald-100"><strong>✅ Nhớ chuẩn:</strong> ' + pf.right + '</div>' +
        '</article>'
      );
    }).join('');

    /* Mảnh 5: Mini-Check 3 câu riêng Bài này (chấm tức thì + lưu dấu ✓) */
    var qcList = ls.quickCheck || [];
    var qcCorrect = 0;
    var qcAnswered = 0;
    var qcHtml = qcList.map(function (q, qi) {
      var qKey = cfg.id + '-l' + idx + '-qc' + qi;
      var chosen = state.qcAnswers[qKey];
      var hasChosen = chosen !== undefined;
      var isRight = hasChosen && chosen === q.ans;
      if (hasChosen) qcAnswered++;
      if (isRight) qcCorrect++;

      return (
        '<div class="ch-qc-item">' +
          '<div class="flex items-center justify-between gap-2 text-sm font-extrabold">' +
            '<span style="color: var(--page-accent);">Câu ' + (qi + 1) + ' / ' + qcList.length + '</span>' +
            (hasChosen ? '<span style="color: ' + (isRight ? 'var(--ok)' : 'var(--active-beacon)') + ';">' + (isRight ? '✅ Chuẩn xác!' : '❌ Thử xem lại nhé') + '</span>' : '') +
          '</div>' +
          '<div class="text-base font-bold leading-snug">' + q.q + '</div>' +
          '<div class="grid sm:grid-cols-2 gap-2">' +
            q.opts.map(function (opt, oi) {
              var cls = 'ch-qc-opt';
              if (hasChosen) {
                if (oi === q.ans) cls += ' is-ok';
                else if (chosen === oi) cls += ' is-err';
              }
              return '<button type="button" data-qc-key="' + esc(qKey) + '" data-qc-opt="' + oi + '" class="' + cls + '"><span class="font-extrabold">' + letters[oi] + '.</span><span>' + opt + '</span></button>';
            }).join('') +
          '</div>' +
          (hasChosen ? '<div class="khtn-lab-readout"><strong>💡 Chốt nhanh:</strong> ' + q.exp + '</div>' : '') +
        '</div>'
      );
    }).join('');

    var qcAllRight = qcList.length > 0 && qcCorrect === qcList.length;
    var qcBanner = qcAllRight
      ? '<div class="ch-qc-banner is-ok">🎉 <strong>Xuất sắc!</strong> Khải đúng trọn ' + qcCorrect + '/' + qcList.length + ' câu — đã đánh dấu <strong>✅ Hoàn thành ' + esc(ls.num) + '</strong>. Tự tin làm phiếu bài tập ngay thôi!</div>'
      : (qcAnswered === qcList.length && qcList.length > 0
        ? '<div class="ch-qc-banner">Khải đúng <strong>' + qcCorrect + '/' + qcList.length + '</strong> câu. Xem chốt nhanh rồi bấm chọn lại câu chưa đúng để đạt ' + qcList.length + '/' + qcList.length + ' nhé!</div>'
        : '');

    var prevBtn = idx > 0
      ? '<button type="button" data-studio-nav="' + (idx - 1) + '" class="khtn-cta-subtle min-h-[44px]">← ' + esc(lessons[idx - 1].num) + '</button>'
      : '';
    var nextBtn = idx < lessons.length - 1
      ? '<button type="button" data-studio-nav="' + (idx + 1) + '" class="khtn-cta min-h-[44px]">' + esc(lessons[idx + 1].num) + ' →</button>'
      : '';

    return (
      '<div id="chLessonStudioTop" class="space-y-4">' +
        renderLessonJumpBar(lessons) +
        '<section class="ch-lesson-studio space-y-5" aria-label="Không gian Ôn nhanh 5 phút ' + esc(ls.num) + '">' +
          '<div class="flex flex-wrap items-start justify-between gap-3 pb-4 border-b khtn-divider">' +
            '<div class="space-y-1">' +
              '<div class="text-sm font-extrabold" style="color: var(--page-accent);">⚡ Ôn nhanh 5 phút · ' + esc(cfg.code) + (ls.pages ? (' · SGK ' + esc(ls.pages)) : '') + (done ? ' · ✅ Đã ôn xong' : '') + '</div>' +
              '<h2 class="text-xl sm:text-2xl font-extrabold leading-snug">' + esc(ls.num) + '. ' + esc(ls.name) + '</h2>' +
            '</div>' +
            '<div class="flex flex-wrap gap-2 shrink-0">' +
              '<button type="button" id="chLessonTtsBtn" class="khtn-cta-subtle min-h-[44px]">🔊 Nghe tóm tắt bài</button>' +
              '<button type="button" id="chBackOverviewTop" class="khtn-cta-subtle min-h-[44px]">📋 Về Tổng quan</button>' +
            '</div>' +
          '</div>' +

          /* Mảnh 1 */
          '<div class="khtn-surface-soft p-4 sm:p-5 rounded-2xl">' + piece1 + '</div>' +

          /* Mảnh 2 */
          (pointsHtml ? (
            '<div class="space-y-3">' +
              '<h3 class="text-lg sm:text-xl font-extrabold">2️⃣ Trọn bộ Kiến thức &amp; Quy ước SGK (100% không sót ý)</h3>' +
              '<div class="grid md:grid-cols-2 gap-3">' + pointsHtml + '</div>' +
            '</div>'
          ) : '') +

          /* Mảnh 3 */
          (weHtml ? (
            '<div class="space-y-3">' +
              '<div>' +
                '<h3 class="text-lg sm:text-xl font-extrabold">3️⃣ Các Dạng Bài Phiếu Tối &amp; Cách Trình Bày Mẫu</h3>' +
                '<p class="text-base khtn-muted">Tự nghĩ hướng làm trong 5 giây rồi bấm mở từng bước chuẩn cách trình bày vở.</p>' +
              '</div>' +
              '<div class="space-y-3">' + weHtml + '</div>' +
            '</div>'
          ) : '') +

          /* Mảnh 4 */
          (pitfallsHtml ? (
            '<div class="space-y-3">' +
              '<h3 class="text-lg sm:text-xl font-extrabold">4️⃣ Bẫy hay mất điểm riêng của ' + esc(ls.num) + '</h3>' +
              '<div class="grid md:grid-cols-2 gap-3">' + pitfallsHtml + '</div>' +
            '</div>'
          ) : '') +

          /* Mảnh 5 */
          (qcHtml ? (
            '<div class="space-y-3 pt-1">' +
              '<div class="flex flex-wrap items-center justify-between gap-2">' +
                '<div>' +
                  '<h3 class="text-lg sm:text-xl font-extrabold">5️⃣ Tự kiểm tra nhanh 1 phút (' + qcList.length + ' câu chốt bài)</h3>' +
                  '<p class="text-base khtn-muted">Chạm đáp án để kiểm tra ngay — đúng đủ ' + qcList.length + '/' + qcList.length + ' câu tự lưu dấu ✅ Hoàn thành bài!</p>' +
                '</div>' +
                (qcAnswered > 0 ? '<button type="button" id="chQcResetBtn" class="khtn-cta-subtle min-h-[44px]">↺ Làm lại 3 câu</button>' : '') +
              '</div>' +
              qcBanner +
              '<div class="space-y-3">' + qcHtml + '</div>' +
            '</div>'
          ) : '') +

          /* Thanh chuyển bài cuối khung */
          '<div class="flex flex-wrap items-center justify-between gap-2 pt-4 border-t khtn-divider">' +
            '<div class="flex flex-wrap gap-2">' +
              prevBtn +
              '<button type="button" id="chBackOverviewBot" class="khtn-cta-subtle min-h-[44px]">📋 Tổng quan ' + esc(cfg.code) + '</button>' +
              '<a href="#lab" class="khtn-cta-subtle min-h-[44px] inline-flex items-center">🧪 Vào Lab SVG</a>' +
              ((cfg.advModules && cfg.advModules.length) ? '<a href="#nang-cao" class="khtn-cta-subtle min-h-[44px] inline-flex items-center" style="border-color: var(--sub-nangcao); color: var(--sub-nangcao);">🚀 Luyện Nâng cao 9–10đ</a>' : '') +
            '</div>' +
            '<div>' + nextBtn + '</div>' +
          '</div>' +
        '</section>' +
      '</div>'
    );
  }

  function bindLessonStudioEvents(box, cfg, idx) {
    var ls = cfg.lessons[idx];

    box.querySelectorAll('.ch-jump-pill').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var raw = btn.getAttribute('data-jump-lesson');
        if (raw === 'overview') openOverview(true);
        else openLessonStudio(parseInt(raw, 10), true);
      });
    });

    var bTop = document.getElementById('chBackOverviewTop');
    var bBot = document.getElementById('chBackOverviewBot');
    if (bTop) bTop.addEventListener('click', function () { openOverview(true); });
    if (bBot) bBot.addEventListener('click', function () { openOverview(true); });

    box.querySelectorAll('[data-studio-nav]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openLessonStudio(parseInt(btn.getAttribute('data-studio-nav'), 10), true);
      });
    });

    var ttsBtn = document.getElementById('chLessonTtsBtn');
    if (ttsBtn) {
      ttsBtn.addEventListener('click', function () {
        var spoken = ls.tts || (ls.num + ': ' + ls.name + '. ' + stripHtml(ls.hook || ls.core) + ' ' + (ls.points || []).map(function (p) { return p.label + ': ' + stripHtml(p.body); }).join('. '));
        if (window.startTTS) window.startTTS('ch-ls-tts-' + cfg.id + '-' + idx, ls.num + ' · ' + ls.name, spoken);
      });
    }

    box.querySelectorAll('[data-we-next]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-we-next');
        var tot = parseInt(btn.getAttribute('data-we-total'), 10);
        state.weSteps[key] = Math.min(tot, (state.weSteps[key] || 0) + 1);
        renderTheory();
      });
    });
    box.querySelectorAll('[data-we-all]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-we-all');
        state.weSteps[key] = parseInt(btn.getAttribute('data-we-total'), 10);
        renderTheory();
      });
    });
    box.querySelectorAll('[data-we-reset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.weSteps[btn.getAttribute('data-we-reset')] = 0;
        renderTheory();
      });
    });

    box.querySelectorAll('[data-qc-key]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var qKey = btn.getAttribute('data-qc-key');
        var opt = parseInt(btn.getAttribute('data-qc-opt'), 10);
        state.qcAnswers[qKey] = opt;

        var qcList = ls.quickCheck || [];
        var allCorrect = qcList.length > 0 && qcList.every(function (q, qi) {
          return state.qcAnswers[cfg.id + '-l' + idx + '-qc' + qi] === q.ans;
        });
        if (allCorrect && window.SubjectProgress && window.SubjectProgress.markTaskDone) {
          window.SubjectProgress.markTaskDone(getLessonTaskKey(idx), true);
          if (window.SubjectAtlas && window.SubjectAtlas.refresh) window.SubjectAtlas.refresh();
        }
        renderTheory();
      });
    });

    var qcReset = document.getElementById('chQcResetBtn');
    if (qcReset) {
      qcReset.addEventListener('click', function () {
        (ls.quickCheck || []).forEach(function (_, qi) {
          delete state.qcAnswers[cfg.id + '-l' + idx + '-qc' + qi];
        });
        renderTheory();
      });
    }
  }

  function renderTheory() {
    var cfg = state.cfg;
    var box = document.getElementById('chTheoryMount');
    if (!box) return;

    var lessons = cfg.lessons || [];
    if (state.activeLessonIdx >= 0 && state.activeLessonIdx < lessons.length && isRichLesson(lessons[state.activeLessonIdx])) {
      box.innerHTML = renderLessonStudioHtml(cfg, state.activeLessonIdx);
      bindLessonStudioEvents(box, cfg, state.activeLessonIdx);
      renderHeaderStats();
      return;
    }

    var ttsFull = cfg.ttsSummary || (cfg.title + '. Nguyên lý gốc: ' + cfg.principle);
    var jumpHtml = renderLessonJumpBar(lessons);

    var lessonsHtml = lessons.map(function (ls, idx) {
      var rich = isRichLesson(ls);
      var done = isLessonDone(idx);
      var richBtn = rich
        ? '<div class="pt-1 flex flex-wrap items-center justify-between gap-2">' +
            '<span class="text-sm font-semibold khtn-muted">' + (done ? '✅ Đã ôn xong 5 mảnh' : '5 mảnh · Ví dụ mẫu · 3 câu kiểm tra') + '</span>' +
            '<button type="button" data-open-lesson="' + idx + '" class="' + (done ? 'khtn-cta-subtle' : 'khtn-cta') + ' min-h-[44px]">📖 Ôn kỹ 5 phút →</button>' +
          '</div>'
        : '';

      return (
        '<article id="ch-bai-' + idx + '" data-lesson-idx="' + idx + '" class="khtn-surface ch-lesson-card p-4 sm:p-5 space-y-2.5" style="border-top: 2.5px solid var(--page-accent);">' +
          '<div class="flex flex-wrap items-baseline justify-between gap-2">' +
            '<h3 class="text-lg font-extrabold leading-snug"><span style="color: var(--page-accent);">' + esc(ls.num) + '.</span> ' + esc(ls.name) + (done ? ' ✅' : '') + '</h3>' +
            '<span class="text-sm font-semibold khtn-muted">' + esc(ls.pages ? ('SGK ' + ls.pages) : '') + '</span>' +
          '</div>' +
          '<p class="text-base">' + ls.core + '</p>' +
          '<div class="khtn-surface-soft p-3 text-base"><strong>Ví dụ mẫu:</strong> ' + ls.example + '</div>' +
          richBtn +
        '</article>'
      );
    }).join('');

    var maskRows = (cfg.formulaTable || []).map(function (row) {
      return (
        '<tr>' +
          '<td class="font-bold">' + row[0] + '</td>' +
          '<td class="khtn-mask-cell" data-ch-mask-cell="1">' + row[1] + '</td>' +
          '<td class="khtn-mask-cell" data-ch-mask-cell="1">' + row[2] + '</td>' +
        '</tr>'
      );
    }).join('');

    var formulaHeading = cfg.formulaHeading || '🙈 Bảng Công thức nhanh — Chế độ Che ô tự kiểm tra';
    var formulaCols = cfg.formulaCols || ['Nội dung', 'Công thức / Quy tắc chuẩn', 'Ghi nhớ nhanh'];

    box.innerHTML =
      '<div class="khtn-masthead space-y-3">' +
        '<div class="flex flex-wrap items-start justify-between gap-3">' +
          '<div class="space-y-1.5 khtn-prose">' +
            '<div class="text-sm font-extrabold" style="color: var(--page-accent);">🔑 Nguyên lý gốc 1 câu · ' + esc(cfg.code) + '</div>' +
            '<h2 class="text-xl sm:text-2xl font-extrabold">' + esc(cfg.principleTitle) + '</h2>' +
            '<p class="text-base">' + cfg.principle + '</p>' +
          '</div>' +
          '<div class="flex flex-wrap gap-2 shrink-0">' +
            '<button id="chPrincipleBtn" type="button" class="khtn-cta-subtle min-h-[44px]">○ Đánh dấu đã thông</button>' +
            '<button type="button" id="chTtsBtn" class="khtn-cta-subtle min-h-[44px]">🔊 Nghe tóm tắt</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      renderBridgeHtml(cfg) +
      '<div class="space-y-3">' +
        '<h2 class="text-xl font-extrabold">📖 Hệ thống kiến thức cốt lõi (' + lessons.length + ' bài SGK)</h2>' +
        jumpHtml +
        '<div class="grid md:grid-cols-2 gap-4">' + lessonsHtml + '</div>' +
      '</div>' +
      (maskRows ? (
        '<div class="khtn-surface p-5 space-y-3">' +
          '<div class="khtn-mask-bar">' +
            '<div>' +
              '<h2 class="text-xl font-extrabold">' + formulaHeading + '</h2>' +
              '<p class="text-base khtn-muted">Bật che ô, tự nhẩm rồi chạm từng ô để mở đáp án.</p>' +
            '</div>' +
            '<div class="flex flex-wrap gap-2">' +
              '<button id="chMaskToggle" type="button" class="khtn-cta min-h-[44px]">🙈 Bật Che ô</button>' +
              '<button id="chMaskRevealAll" type="button" class="hidden khtn-cta-subtle min-h-[44px]">👁️ Mở hết</button>' +
            '</div>' +
          '</div>' +
          '<div class="overflow-x-auto">' +
            '<table id="chMaskTable" class="toan-table">' +
              '<thead><tr><th>' + esc(formulaCols[0]) + '</th><th>' + esc(formulaCols[1]) + '</th><th>' + esc(formulaCols[2]) + '</th></tr></thead>' +
              '<tbody>' + maskRows + '</tbody>' +
            '</table>' +
          '</div>' +
        '</div>'
      ) : '');

    box.querySelectorAll('.ch-jump-pill').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var raw = btn.getAttribute('data-jump-lesson');
        if (raw === 'overview') openOverview(false);
        else openLessonStudio(parseInt(raw, 10), true);
      });
    });

    box.querySelectorAll('[data-open-lesson]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openLessonStudio(parseInt(btn.getAttribute('data-open-lesson'), 10), true);
      });
    });

    var pBtn = document.getElementById('chPrincipleBtn');
    if (pBtn) {
      pBtn.addEventListener('click', function () {
        if (window.SubjectProgress && window.SubjectProgress.togglePrinciple) {
          window.SubjectProgress.togglePrinciple(cfg.id + '-prin');
        }
        renderHeaderStats();
        if (window.SubjectAtlas && window.SubjectAtlas.refresh) window.SubjectAtlas.refresh();
      });
    }

    var tBtn = document.getElementById('chTtsBtn');
    if (tBtn) {
      tBtn.addEventListener('click', function () {
        if (window.startTTS) window.startTTS('ch-tts-' + cfg.id, cfg.code + ' · ' + cfg.title, ttsFull);
      });
    }

    var mToggle = document.getElementById('chMaskToggle');
    var mReveal = document.getElementById('chMaskRevealAll');
    var mTable = document.getElementById('chMaskTable');
    if (mToggle && mTable) {
      mToggle.addEventListener('click', function () {
        state.maskOn = !state.maskOn;
        mTable.classList.toggle('khtn-mask-active', state.maskOn);
        mTable.querySelectorAll('[data-ch-mask-cell]').forEach(function (c) { c.classList.remove('is-revealed'); });
        mToggle.textContent = state.maskOn ? '🔓 Tắt Che ô' : '🙈 Bật Che ô';
        if (mReveal) mReveal.classList.toggle('hidden', !state.maskOn);
      });
      if (mReveal) {
        mReveal.addEventListener('click', function () {
          mTable.querySelectorAll('[data-ch-mask-cell]').forEach(function (c) { c.classList.add('is-revealed'); });
        });
      }
      mTable.querySelectorAll('[data-ch-mask-cell]').forEach(function (c) {
        c.addEventListener('click', function () {
          if (state.maskOn) c.classList.toggle('is-revealed');
        });
      });
    }

    renderHeaderStats();
  }

  function renderTrapsAndEssays() {
    var cfg = state.cfg;
    var box = document.getElementById('chEssayMount');
    if (!box) return;

    var advMods = cfg.advModules || [];
    var hasAdv = advMods.length > 0;
    var filter = hasAdv ? (state.essayFilter || 'all') : 'all';
    var letters = ['A', 'B', 'C', 'D'];

    var allProg = window.SubjectProgress ? window.SubjectProgress.getAll() : { hk1Tasks: {} };
    var tasks = allProg.hk1Tasks || {};

    var advDoneCount = 0;
    advMods.forEach(function (m) { if (tasks['adv-' + m.id]) advDoneCount++; });

    var filterBarHtml = hasAdv ? (
      '<div class="ch-adv-filter-bar" role="region" aria-label="Chọn chế độ luyện tập cơ bản hoặc nâng cao">' +
        '<div class="flex flex-wrap gap-2">' +
          '<button type="button" data-es-filter="all" class="ch-jump-pill' + (filter === 'all' ? ' is-active' : '') + '">📋 Tất cả</button>' +
          '<button type="button" data-es-filter="basic" class="ch-jump-pill' + (filter === 'basic' ? ' is-active' : '') + '">📘 Bẫy &amp; Chuẩn SGK</button>' +
          '<button type="button" data-es-filter="adv" class="ch-jump-pill ch-jump-pill-adv' + (filter === 'adv' ? ' is-active' : '') + '">🚀 Nâng cao 9–10đ (' + advMods.length + ' chiêu)</button>' +
        '</div>' +
        '<span class="text-sm font-bold khtn-muted khtn-nums">🏅 Đã vững <strong style="color: var(--sub-nangcao);">' + advDoneCount + ' / ' + advMods.length + '</strong> chiêu nâng cao</span>' +
      '</div>'
    ) : '';

    var trapsHeading = cfg.trapsHeading || ('⚠️ Bẫy hay mất điểm ở ' + esc(cfg.code));
    var essaysHeading = cfg.essaysHeading || '✍️ Tự luận chuẩn Barem (SGK &amp; Nâng cao 9–10đ)';

    var trapsHtml = (cfg.traps || []).map(function (t) {
      return (
        '<article class="khtn-surface p-5 space-y-3">' +
          '<h3 class="text-lg font-extrabold">' + esc(t.title) + '</h3>' +
          '<div class="rounded-xl border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 p-3 text-base text-rose-900 dark:text-rose-100">' +
            '<strong>❌ Hay nhầm:</strong> ' + t.wrong +
          '</div>' +
          '<div class="rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 p-3 text-base text-emerald-900 dark:text-emerald-100">' +
            '<strong>✅ Nhớ chuẩn:</strong> ' + t.right +
          '</div>' +
        '</article>'
      );
    }).join('');

    var filteredEssays = (cfg.essays || []).map(function (e, idx) { return { e: e, idx: idx }; }).filter(function (entry) {
      if (filter === 'basic') return entry.e.level !== 'adv';
      if (filter === 'adv') return entry.e.level === 'adv';
      return true;
    });

    var essaysHtml = filteredEssays.map(function (entry) {
      var e = entry.e;
      var idx = entry.idx;
      var shown = state.essaySteps[e.id] || 0;
      var total = e.steps.length;
      var isAdv = e.level === 'adv';
      var mastered = !!tasks['ch-es-' + e.id];

      var bodyHtml = shown === 0
        ? '<div class="khtn-surface-soft p-4 text-base khtn-muted">💡 <strong>Gợi ý nháp trước khi mở:</strong> ' + e.hint + '</div>'
        : '<div class="space-y-2.5">' + e.steps.slice(0, shown).map(function (st) {
            return '<div class="khtn-lab-readout">' + st + '</div>';
          }).join('') + '</div>';

      return (
        '<article class="khtn-surface p-5 space-y-4" style="border-top: 3px solid ' + (isAdv ? 'var(--sub-nangcao, var(--active-beacon))' : 'var(--page-accent)') + ';">' +
          '<div class="flex flex-wrap items-center justify-between gap-2">' +
            '<span class="text-sm font-extrabold" style="color: ' + (isAdv ? 'var(--sub-nangcao, var(--active-beacon))' : 'var(--page-accent)') + ';">Bài ' + (idx + 1) + ' · ' + esc(e.badge) + (mastered ? ' · ✅ Đã vững' : '') + '</span>' +
            '<button type="button" data-es-tts="' + idx + '" class="khtn-cta-subtle min-h-[44px]">🔊 Nghe gợi ý</button>' +
          '</div>' +
          '<h3 class="text-lg font-extrabold leading-snug">' + e.title + '</h3>' +
          bodyHtml +
          '<div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t khtn-divider">' +
            '<div class="flex flex-wrap gap-2">' +
              (shown < total
                ? '<button type="button" data-es-next="' + esc(e.id) + '" data-es-total="' + total + '" class="khtn-cta min-h-[44px]">👉 Mở Bước ' + (shown + 1) + '/' + total + '</button>'
                : '<button type="button" data-es-done="' + esc(e.id) + '" class="' + (mastered ? 'khtn-cta-subtle' : 'khtn-cta') + ' min-h-[44px]">' + (mastered ? '✅ Đã vững dạng này' : '😎 Đánh dấu đã vững') + '</button>') +
              (shown < total ? '<button type="button" data-es-all="' + esc(e.id) + '" data-es-total="' + total + '" class="khtn-cta-subtle min-h-[44px]">🔓 Mở hết</button>' : '') +
              (shown > 0 ? '<button type="button" data-es-reset="' + esc(e.id) + '" class="khtn-cta-subtle min-h-[44px]">↺ Ẩn làm lại</button>' : '') +
            '</div>' +
            '<span class="text-sm font-semibold khtn-muted khtn-nums">' + shown + '/' + total + ' bước</span>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    var advCardsHtml = advMods.map(function (m, mi) {
      var shown = state.advSteps[m.id] || 0;
      var steps = (m.example && m.example.steps) ? m.example.steps : [];
      var total = steps.length;
      var mastered = !!tasks['adv-' + m.id];
      var chosen = state.advPractice[m.id];
      var hasChosen = chosen !== undefined;
      var prac = m.practice;
      var isRight = hasChosen && prac && chosen === prac.ans;

      var exBody = shown === 0
        ? '<div class="khtn-surface-soft p-3.5 text-base khtn-muted">💡 <strong>Gợi ý tư duy 10 giây:</strong> ' + (m.example ? m.example.hint : '') + '</div>'
        : '<div class="space-y-2">' + steps.slice(0, shown).map(function (st) {
            return '<div class="khtn-lab-readout">' + st + '</div>';
          }).join('') + '</div>';

      var pracHtml = prac ? (
        '<div class="ch-qc-item">' +
          '<div class="flex flex-wrap items-center justify-between gap-2 text-sm font-extrabold">' +
            '<span style="color: var(--sub-nangcao);">⚡ Thực chiến đổi số (Chấm tức thì)</span>' +
            (hasChosen ? '<span style="color: ' + (isRight ? 'var(--ok)' : 'var(--active-beacon)') + ';">' + (isRight ? '✅ Chuẩn 9–10đ! Đã lưu ✓' : '❌ Chưa trúng — thử lại nhé!') + '</span>' : '') +
          '</div>' +
          '<div class="text-base font-bold leading-snug">' + prac.q + '</div>' +
          '<div class="grid sm:grid-cols-2 gap-2">' +
            prac.opts.map(function (opt, oi) {
              var cls = 'ch-qc-opt';
              if (hasChosen) {
                if (oi === prac.ans) cls += ' is-ok';
                else if (chosen === oi) cls += ' is-err';
              }
              return '<button type="button" data-adv-prac="' + esc(m.id) + '" data-adv-opt="' + oi + '" class="' + cls + '"><span class="font-extrabold">' + letters[oi] + '.</span><span>' + opt + '</span></button>';
            }).join('') +
          '</div>' +
          (hasChosen ? '<div class="khtn-lab-readout"><strong>💡 Chốt chiêu:</strong> ' + prac.exp + '</div>' : '') +
        '</div>'
      ) : '';

      return (
        '<article class="ch-adv-card' + (mastered ? ' is-done' : '') + '">' +
          '<div class="flex flex-wrap items-start justify-between gap-2">' +
            '<div class="space-y-1">' +
              '<div class="text-sm font-extrabold" style="color: var(--sub-nangcao);">🚀 ' + esc(m.badge) + (mastered ? ' · ✅ Đã làm chủ' : '') + '</div>' +
              '<h3 class="text-lg sm:text-xl font-extrabold leading-snug">' + esc(m.title) + '</h3>' +
            '</div>' +
            '<button type="button" data-adv-tts="' + mi + '" class="khtn-cta-subtle min-h-[44px] shrink-0">🔊 Nghe chiêu giải</button>' +
          '</div>' +
          '<div class="grid md:grid-cols-2 gap-3">' +
            '<div class="ch-adv-box"><strong>🎯 Dấu hiệu nhận diện:</strong><p class="text-base mt-1 leading-relaxed">' + m.signal + '</p></div>' +
            '<div class="ch-adv-box ch-adv-box-key"><strong>🔑 Chiêu giải gốc:</strong><p class="text-base mt-1 leading-relaxed">' + m.method + '</p></div>' +
          '</div>' +
          (m.trap ? '<div class="rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/35 p-3 text-base text-amber-950 dark:text-amber-100"><strong>⚠️ Bẫy 9–10đ cần tránh:</strong> ' + m.trap + '</div>' : '') +
          (m.example ? (
            '<div class="space-y-2.5 pt-1">' +
              '<div class="text-base font-bold leading-snug"><span style="color: var(--sub-nangcao);">✍️ Bài mẫu:</span> ' + m.example.problem + '</div>' +
              exBody +
              '<div class="flex flex-wrap items-center justify-between gap-2 pt-1">' +
                '<div class="flex flex-wrap gap-2">' +
                  (shown < total
                    ? '<button type="button" data-adv-next="' + esc(m.id) + '" data-adv-total="' + total + '" class="khtn-cta min-h-[44px]">👉 Mở Bước ' + (shown + 1) + '/' + total + '</button>'
                    : '<span class="text-sm font-extrabold" style="color: var(--ok);">✅ Đã mở trọn lời giải</span>') +
                  (shown < total ? '<button type="button" data-adv-all="' + esc(m.id) + '" data-adv-total="' + total + '" class="khtn-cta-subtle min-h-[44px]">🔓 Mở hết</button>' : '') +
                  (shown > 0 ? '<button type="button" data-adv-reset="' + esc(m.id) + '" class="khtn-cta-subtle min-h-[44px]">↺ Ẩn tự làm</button>' : '') +
                '</div>' +
                '<span class="text-sm font-semibold khtn-muted khtn-nums">' + shown + '/' + total + ' bước</span>' +
              '</div>' +
            '</div>'
          ) : '') +
          pracHtml +
        '</article>'
      );
    }).join('');

    var advSectionHtml = hasAdv ? (
      '<section class="space-y-4" aria-label="Kho Chuyên đề Nâng cao 9–10 điểm">' +
        '<div class="khtn-masthead space-y-2" style="border-top-color: var(--sub-nangcao);">' +
          '<div class="text-sm font-extrabold" style="color: var(--sub-nangcao);">🚀 PHÒNG LUYỆN NÂNG CAO 9–10 ĐIỂM (CHƯNG CẤT NSHM) · ' + esc(cfg.code) + '</div>' +
          '<h2 class="text-xl sm:text-2xl font-extrabold">' + advMods.length + ' Chiêu Nâng cao Cốt lõi — ' + esc(cfg.title) + '</h2>' +
          '<p class="text-base khtn-muted">Tổng hợp phương pháp cốt lõi từ hệ thống bài tập nâng cao lớp 6 (Ngôi Sao Hoàng Mai). Đọc dấu hiệu, tự nháp 10 giây mở từng bước, rồi bấm <strong>Thực chiến đổi số</strong> để lưu dấu ✅!</p>' +
        '</div>' +
        '<div class="space-y-4">' + advCardsHtml + '</div>' +
      '</section>'
    ) : '';

    var trapsSectionHtml = (
      '<div class="space-y-4">' +
        '<div>' +
          '<h2 class="text-xl sm:text-2xl font-extrabold">' + trapsHeading + '</h2>' +
          '<p class="text-base khtn-muted">Nhìn kỹ điểm dễ nhầm để tránh mất điểm oan khi làm bài kiểm tra.</p>' +
        '</div>' +
        '<div class="grid md:grid-cols-2 gap-4">' + trapsHtml + '</div>' +
      '</div>'
    );

    var essaysSectionHtml = filteredEssays.length ? (
      '<div class="space-y-4 pt-2">' +
        '<div>' +
          '<h2 class="text-xl sm:text-2xl font-extrabold">' + (filter === 'adv' ? '✍️ Bài Tự luận 9–10đ Điển hình Mở Từng Bước' : essaysHeading) + '</h2>' +
          '<p class="text-base khtn-muted">Khải tự nháp ra giấy trước rồi bấm mở từng bước một để kiểm tra cách trình bày nhé!</p>' +
        '</div>' +
        '<div class="space-y-4">' + essaysHtml + '</div>' +
      '</div>'
    ) : '';

    if (filter === 'adv' && hasAdv) {
      box.innerHTML = filterBarHtml + advSectionHtml + essaysSectionHtml;
    } else if (filter === 'basic') {
      box.innerHTML = filterBarHtml + trapsSectionHtml + essaysSectionHtml;
    } else {
      box.innerHTML = filterBarHtml + trapsSectionHtml + essaysSectionHtml + advSectionHtml;
    }

    box.querySelectorAll('[data-es-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.essayFilter = btn.getAttribute('data-es-filter');
        renderTrapsAndEssays();
      });
    });

    box.querySelectorAll('[data-adv-next]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-adv-next');
        var tot = parseInt(btn.getAttribute('data-adv-total'), 10);
        state.advSteps[id] = Math.min(tot, (state.advSteps[id] || 0) + 1);
        renderTrapsAndEssays();
      });
    });
    box.querySelectorAll('[data-adv-all]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-adv-all');
        state.advSteps[id] = parseInt(btn.getAttribute('data-adv-total'), 10);
        renderTrapsAndEssays();
      });
    });
    box.querySelectorAll('[data-adv-reset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.advSteps[btn.getAttribute('data-adv-reset')] = 0;
        renderTrapsAndEssays();
      });
    });
    box.querySelectorAll('[data-adv-prac]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-adv-prac');
        var opt = parseInt(btn.getAttribute('data-adv-opt'), 10);
        state.advPractice[id] = opt;
        var mod = null;
        advMods.forEach(function (m) { if (m.id === id) mod = m; });
        if (mod && mod.practice && opt === mod.practice.ans && window.SubjectProgress && window.SubjectProgress.markTaskDone) {
          window.SubjectProgress.markTaskDone('adv-' + id, true);
          if (window.SubjectAtlas && window.SubjectAtlas.refresh) window.SubjectAtlas.refresh();
        }
        renderTrapsAndEssays();
      });
    });
    box.querySelectorAll('[data-adv-tts]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var mi = parseInt(btn.getAttribute('data-adv-tts'), 10);
        var m = advMods[mi];
        if (m && window.startTTS) {
          window.startTTS('ch-adv-tts-' + m.id, m.title, m.title + '. Dấu hiệu: ' + stripHtml(m.signal) + '. Chiêu giải gốc: ' + stripHtml(m.method));
        }
      });
    });

    box.querySelectorAll('[data-es-next]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-es-next');
        var tot = parseInt(btn.getAttribute('data-es-total'), 10);
        state.essaySteps[id] = Math.min(tot, (state.essaySteps[id] || 0) + 1);
        renderTrapsAndEssays();
      });
    });
    box.querySelectorAll('[data-es-all]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-es-all');
        state.essaySteps[id] = parseInt(btn.getAttribute('data-es-total'), 10);
        renderTrapsAndEssays();
      });
    });
    box.querySelectorAll('[data-es-reset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.essaySteps[btn.getAttribute('data-es-reset')] = 0;
        renderTrapsAndEssays();
      });
    });
    box.querySelectorAll('[data-es-done]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-es-done');
        var cur = !!(tasks['ch-es-' + id]);
        if (window.SubjectProgress && window.SubjectProgress.markTaskDone) {
          window.SubjectProgress.markTaskDone('ch-es-' + id, !cur);
        }
        renderTrapsAndEssays();
      });
    });
    box.querySelectorAll('[data-es-tts]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = parseInt(btn.getAttribute('data-es-tts'), 10);
        var e = cfg.essays[idx];
        if (e && window.startTTS) {
          window.startTTS('ch-es-tts-' + e.id, 'Gợi ý Bài ' + (idx + 1), stripHtml(e.title) + '. Gợi ý: ' + stripHtml(e.hint));
        }
      });
    });
  }

  function renderQuiz() {
    var cfg = state.cfg;
    var box = document.getElementById('chQuizMount');
    if (!box) return;
    var letters = ['A', 'B', 'C', 'D'];
    var list = state.activeQuizIdxList.map(function (i) { return { idx: i, item: cfg.quiz[i] }; });
    var answered = list.filter(function (x) { return state.quizAnswers[x.idx] !== undefined; }).length;
    var totalQ = cfg.quiz.length;

    var bannerHtml = '';
    if (state.quizGraded) {
      var correct = 0;
      var wrongIdx = [];
      list.forEach(function (x) {
        if (state.quizAnswers[x.idx] === x.item.ans) correct++;
        else wrongIdx.push(x.idx);
      });
      var starStr = correct > 0 ? '⭐'.repeat(correct) : '';
      bannerHtml =
        '<div class="khtn-surface p-5 space-y-3" style="border: 2px solid ' + (correct === list.length ? 'var(--sub-tap2, #059669)' : 'var(--sub-nangcao, #D97706)') + ';">' +
          '<div class="flex flex-wrap items-center justify-between gap-3">' +
            '<div>' +
              '<div class="text-sm font-bold khtn-muted">Kết quả Thử thách ' + esc(cfg.code) + '</div>' +
              '<div class="text-2xl font-extrabold khtn-nums">' + (starStr ? starStr + ' ' : '') + correct + ' / ' + list.length + ' câu đúng</div>' +
              '<p class="text-base khtn-muted mt-1">' + (correct === list.length ? 'Xuất sắc! Khải đã chinh phục trọn vẹn ' + totalQ + ' sao chương này!' : 'Xem giải thích nhanh bên dưới rồi bấm Làm lại câu sai để gom đủ ' + totalQ + ' sao nhé!') + '</p>' +
            '</div>' +
            '<div class="flex flex-wrap gap-2">' +
              (wrongIdx.length > 0 ? '<button id="chQuizRetryWrong" type="button" class="khtn-cta min-h-[44px]">🔁 Làm lại ' + wrongIdx.length + ' câu sai</button>' : '') +
              '<button id="chQuizReset" type="button" class="khtn-cta-subtle min-h-[44px]">🔄 Làm lại đủ ' + totalQ + ' câu</button>' +
            '</div>' +
          '</div>' +
        '</div>';
    }

    var cardsHtml = list.map(function (entry, pos) {
      var q = entry.item;
      var chosen = state.quizAnswers[entry.idx];
      var isOk = state.quizGraded && chosen === q.ans;
      var isErr = state.quizGraded && chosen !== q.ans;
      return (
        '<article class="khtn-surface p-5 space-y-3.5" style="border-left: 3.5px solid ' + (isOk ? 'var(--sub-tap2, #059669)' : isErr ? 'var(--active-beacon)' : 'var(--page-accent)') + ';">' +
          '<div class="flex items-center justify-between gap-2 text-sm font-extrabold">' +
            '<span style="color: var(--page-accent);">Câu ' + (pos + 1) + ' / ' + list.length + (q.tag ? ' · ' + esc(q.tag) : '') + '</span>' +
            (state.quizGraded ? '<span style="color: ' + (isOk ? 'var(--sub-tap2, #059669)' : 'var(--active-beacon)') + ';">' + (isOk ? '✅ +1 ⭐' : '❌ Chưa đúng') + '</span>' : '') +
          '</div>' +
          '<div class="text-base sm:text-lg font-bold leading-snug">' + q.q + '</div>' +
          '<div class="grid sm:grid-cols-2 gap-2.5">' +
            q.opts.map(function (opt, oi) {
              var cls = 'toan-exam-opt';
              if (!state.quizGraded && chosen === oi) cls += ' is-chosen';
              else if (state.quizGraded) {
                if (oi === q.ans) cls += ' is-ok';
                else if (chosen === oi) cls += ' is-err';
              }
              return '<button type="button" ' + (state.quizGraded ? 'disabled ' : '') + 'data-q-idx="' + entry.idx + '" data-q-opt="' + oi + '" class="' + cls + '"><span class="font-extrabold">' + letters[oi] + '.</span><span>' + opt + '</span></button>';
            }).join('') +
          '</div>' +
          (state.quizGraded ? '<div class="khtn-lab-readout"><strong>💡 Chốt nhanh:</strong> ' + q.exp + '</div>' : '') +
        '</article>'
      );
    }).join('');

    box.innerHTML =
      '<div class="khtn-surface p-5 flex flex-wrap items-center justify-between gap-3">' +
        '<div>' +
          '<h2 class="text-xl sm:text-2xl font-extrabold">⭐ Thử thách ' + totalQ + ' câu kiếm ' + totalQ + ' sao — ' + esc(cfg.code) + '</h2>' +
          '<p class="text-base khtn-muted">Kiểm tra hiểu bản chất (có đổi bối cảnh thực tế). Điểm sao tự lưu bền vững lên Cây Tri Thức!</p>' +
        '</div>' +
        '<div class="flex items-center gap-3">' +
          '<span class="text-base font-extrabold khtn-nums" style="color: var(--page-accent);">' + answered + ' / ' + list.length + ' câu</span>' +
          '<button id="chQuizSubmitTop" type="button" class="khtn-cta min-h-[44px]">✅ Chấm ' + totalQ + ' sao ngay</button>' +
        '</div>' +
      '</div>' +
      bannerHtml +
      '<div class="space-y-4">' + cardsHtml + '</div>' +
      '<div class="flex flex-wrap justify-center gap-3 pt-2">' +
        '<button id="chQuizSubmitBot" type="button" class="khtn-cta min-h-[44px] text-base">⭐ Nộp bài &amp; Nhận sao</button>' +
      '</div>';

    box.querySelectorAll('[data-q-idx]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (state.quizGraded) return;
        var qi = parseInt(btn.getAttribute('data-q-idx'), 10);
        var oi = parseInt(btn.getAttribute('data-q-opt'), 10);
        state.quizAnswers[qi] = oi;
        renderQuiz();
      });
    });

    function grade() {
      state.quizGraded = true;
      var totalCorrectAll = 0;
      cfg.quiz.forEach(function (q, idx) {
        if (state.quizAnswers[idx] === q.ans) totalCorrectAll++;
      });
      if (window.SubjectProgress && window.SubjectProgress.saveLessonStars) {
        window.SubjectProgress.saveLessonStars(cfg.id, totalCorrectAll, cfg.quiz.length);
      }
      if (window.SubjectAtlas && window.SubjectAtlas.refresh) {
        window.SubjectAtlas.refresh();
      }
      renderHeaderStats();
      renderQuiz();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    var sTop = document.getElementById('chQuizSubmitTop');
    var sBot = document.getElementById('chQuizSubmitBot');
    if (sTop) sTop.addEventListener('click', grade);
    if (sBot) sBot.addEventListener('click', grade);

    var rWrong = document.getElementById('chQuizRetryWrong');
    if (rWrong) {
      rWrong.addEventListener('click', function () {
        var wrongs = state.activeQuizIdxList.filter(function (i) { return state.quizAnswers[i] !== cfg.quiz[i].ans; });
        if (!wrongs.length) return;
        state.activeQuizIdxList = wrongs;
        wrongs.forEach(function (i) { delete state.quizAnswers[i]; });
        state.quizGraded = false;
        renderQuiz();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    var rAll = document.getElementById('chQuizReset');
    if (rAll) {
      rAll.addEventListener('click', function () {
        state.activeQuizIdxList = cfg.quiz.map(function (_, i) { return i; });
        state.quizAnswers = {};
        state.quizGraded = false;
        renderQuiz();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  function handleQueryOrHashLesson() {
    var cfg = state.cfg;
    if (!cfg || !cfg.lessons || !cfg.lessons.length) return;
    var targetNum = null;
    var hash = String(window.location.hash || '').replace(/^#/, '').trim();
    var hm = hash.match(/^bai-(\d+)$/);
    if (hm) targetNum = parseInt(hm[1], 10);
    if (targetNum === null && window.URLSearchParams) {
      var qp = new URLSearchParams(window.location.search).get('bai');
      if (qp && /^\d+$/.test(qp)) targetNum = parseInt(qp, 10);
    }
    if (targetNum !== null) {
      var matchIdx = -1;
      cfg.lessons.forEach(function (ls, i) {
        var lm = String(ls.num || '').match(/(\d+)/);
        if (lm && parseInt(lm[1], 10) === targetNum) matchIdx = i;
      });
      if (matchIdx !== -1) {
        showPanel('ly-thuyet');
        setTimeout(function () { openLessonStudio(matchIdx, true); }, 100);
      }
    }
  }

  function initChapter(cfg) {
    if (!cfg.advModules) {
      var globalAdv = window.TOAN6_CHAPTER_ADV || window.CHAPTER_ADV_DATA || {};
      cfg.advModules = globalAdv[cfg.id] || [];
    }
    state.cfg = cfg;
    state.activeQuizIdxList = (cfg.quiz || []).map(function (_, i) { return i; });

    var initHash = String(window.location.hash || '').replace(/^#/, '').trim();
    var initAdvParam = window.URLSearchParams && new URLSearchParams(window.location.search).get('level') === 'adv';
    if (initHash === 'nang-cao' || initAdvParam) {
      state.essayFilter = 'adv';
    }

    renderTheory();
    renderTrapsAndEssays();
    renderQuiz();

    window.onAtlasRoute = function (hash) {
      showPanel(hash);
      handleQueryOrHashLesson();
    };

    showPanel(window.location.hash || '#ly-thuyet');
    handleQueryOrHashLesson();
    if (typeof cfg.onLabInit === 'function') cfg.onLabInit();
  }

  window.ChapterEngine = {
    init: initChapter,
    showPanel: showPanel,
    openLesson: openLessonStudio,
    openOverview: openOverview
  };
})();
