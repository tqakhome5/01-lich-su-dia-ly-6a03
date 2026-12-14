/**
 * assets/atlas-nav.js — Động Cơ Bản Đồ Cây Tri Thức v2.2 (Full-Height App Shell — Lịch sử & Địa lí 6)
 * Khởi tạo theo chuẩn Global Skill sgk-to-web v2.2 (Luật #0: Full-Height 100vh · Single Toggle SVG · 5 Môn 6A03).
 */
(function () {
  'use strict';

  var SUBJECT_TITLE = 'Lịch sử & Địa lí 6';
  var SUBJECT_CLASS = 'Lớp 6A03';
  var CURRENT_SUBJECT_SLUG = 'lich-su-dia-ly-6';
  var COLLAPSE_KEY = 'lsdl6_atlas_collapsed';
  var PROJECTS_KEY = 'lsdl6_projects_collapsed';

  var SVG_PANEL = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><line x1="9" y1="3" x2="9" y2="21"/></svg>';
  var SVG_SEARCH = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>';
  var SVG_CHEVRON = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>';
  var SVG_CLOSE = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';

  /* Bậc 0: Hệ sinh thái 5 Môn lớp 6A03 (mở cùng tab) */
  var ECOSYSTEM_6A03 = window.SUBJECT_ECOSYSTEM || [
    { slug: 'lich-su-dia-ly-6', icon: '🌍', title: 'Lịch sử & Địa lí 6', href: 'https://tqakhome5.github.io/01-lich-su-dia-ly-6a03/' },
    { slug: 'khtn-6', icon: '🔬', title: 'Khoa học tự nhiên 6', href: 'https://tqakhome5.github.io/02-khoa-hoc-tu-nhien-6a03/' },
    { slug: 'tin-hoc-6', icon: '💻', title: 'Tin học 6', href: 'https://tqakhome5.github.io/03-tin-hoc/' },
    { slug: 'toan-hoc-6', icon: '📐', title: 'Toán học 6', href: 'https://tqakhome5.github.io/04-toan-hoc-6a03/' },
    { slug: 'ngu-van-6', icon: '📖', title: 'Ngữ văn 6', href: 'https://tqakhome5.github.io/05-van-hoc-6a03/' }
  ];

  /* Bậc 1–3: Cây Tri Thức 4 bậc Lịch sử & Địa lí 6 */
  var SUBJECT_ATLAS = window.SUBJECT_ATLAS || [
    {
      key: 'lich-su',
      section: 'subjects',
      title: 'Phần Lịch sử (5 Chương)',
      icon: '🏺',
      accent: 'var(--sub-lich-su)',
      items: [
        { title: 'Bản đồ 5 Chương & 12 Mốc vàng', href: 'ban-do-lich-su-lop-6.html#tab-1', keywords: 'lich su 5 chuong 20 bai truc thoi gian 12 moc vang may tinh nam tcn cn the ki la ma' },
        { title: '6 Quy luật & Nguyên lý nhân–quả', href: 'ban-do-lich-su-lop-6.html#tab-2', keywords: 'quy luat nguyen ly nhan qua su that thu vi song lon van minh', lessonId: 'lichsu-nguyenly' },
        { title: '4 Ma trận so sánh Cổ đại & VN', href: 'ban-do-lich-su-lop-6.html#tab-3', keywords: 'ma tran so sanh ai cap luong ha an do trung quoc hy lap la ma van lang au lac bac thuoc cham pa phu nam' },
        { title: 'Top 10 bẫy thi & Quiz 15 câu', href: 'ban-do-lich-su-lop-6.html#tab-5', keywords: 'bay thi 10 diem quiz 15 cau dau truong phan xa', progType: 'exam-lichsu' },
        { title: 'Tra cứu 20 bài Lịch sử (TTS)', href: 'ban-do-lich-su-lop-6.html#tab-6', keywords: 'tra cuu 20 bai lich su loc chuong doc tts' }
      ]
    },
    {
      key: 'dia-li',
      section: 'subjects',
      title: 'Phần Địa lí (7 Chương)',
      icon: '🌍',
      accent: 'var(--sub-dia-li)',
      items: [
        { title: 'Bản đồ tổng 7 Chương (31 bài)', href: 'ban-do-dia-li-lop-6.html', keywords: 'dia li 7 chuong 31 bai ban do tong hop goc nghieng truc do kho nut that', lessonId: 'diali-tong' },
        { title: 'Ôn tập Chương 1: Bản đồ', href: 'on-tap-chuong-1-ban-do.html', keywords: 'chuong 1 ban do kinh tuyen vi tuyen toa do phuong huong ti le ki hieu luoc do tri nho', lessonId: 'diali-c1' },
        { title: 'Ôn tập Chương 2: Trái Đất', href: 'on-tap-chuong-2-trai-dat-vu-tru.html', keywords: 'chuong 2 trai dat he mat troi tu quay quanh truc quay quanh mat troi phuong huong', lessonId: 'diali-c2' },
        { title: 'Giải mã Chí tuyến & Vòng cực', href: 'giai-ma-chi-tuyen-vong-cuc.html', keywords: 'chi tuyen 23 27 vong cuc 66 33 den pin 5 doi khi hau ngay dem 24 gio', lessonId: 'diali-chituyen' },
        { title: 'Giải mã 4 Mùa & Gần–Xa Mặt Trời', href: 'giai-ma-bon-mua-gan-xa-mat-troi.html', keywords: 'bon mua xuan ha thu dong gan xa mat troi ngay ngan dem dai quy dao elip viet nam uc', lessonId: 'diali-bonmua' },
        { title: 'Quả cầu 3D: Kinh–Vĩ độ & Múi giờ', href: 'giai-ma-kinh-vi-do-mui-gio-3d.html', keywords: '3d qua cau dia cau kinh do vi do 24 mui gio gmt ha noi greenwich quiz 17 cau', progType: 'exam-diacau3d' }
      ]
    }
  ];

  /* Cầu nối liên môn Sử ↔ Địa & Chuyên đề liền mạch */
  var CROSS_LINKS = window.SUBJECT_CROSS_LINKS || {
    'ban-do-lich-su-lop-6.html': { href: 'ban-do-dia-li-lop-6.html', label: '🌍 Cầu nối Địa lí: Sông lớn & 4 Văn minh cổ đại' },
    'ban-do-dia-li-lop-6.html': { href: 'ban-do-lich-su-lop-6.html', label: '🏺 Cầu nối Lịch sử: Địa lí tạo nên 4 Văn minh cổ đại' },
    'on-tap-chuong-1-ban-do.html': { href: 'giai-ma-kinh-vi-do-mui-gio-3d.html', label: '🌐 Thực hành 3D: Kinh–Vĩ độ & 24 Múi giờ' },
    'giai-ma-kinh-vi-do-mui-gio-3d.html': { href: 'on-tap-chuong-1-ban-do.html', label: '🗺️ Ôn tập Chương 1: Bản đồ & Tọa độ' },
    'on-tap-chuong-2-trai-dat-vu-tru.html': { href: 'giai-ma-bon-mua-gan-xa-mat-troi.html', label: '☀️ Giải mã sâu: 4 Mùa & Gần–Xa Mặt Trời' },
    'giai-ma-chi-tuyen-vong-cuc.html': { href: 'giai-ma-bon-mua-gan-xa-mat-troi.html', label: '☀️ Tiếp nối: Giải mã 4 Mùa & Ngày ngắn đêm dài' },
    'giai-ma-bon-mua-gan-xa-mat-troi.html': { href: 'giai-ma-chi-tuyen-vong-cuc.html', label: '🧭 Xem lại gốc: Chí tuyến 23°27′ & Vòng cực 66°33′' }
  };

  /* Tự thu gọn Sidebar trên trang Quả cầu 3D để nhường sân khấu rộng cho 2 Quả Địa Cầu */
  var AUTO_COLLAPSE_PAGES = window.SUBJECT_AUTO_COLLAPSE_PAGES || [
    'giai-ma-kinh-vi-do-mui-gio-3d.html'
  ];

  function normalizeVi(str) {
    return (str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function getProgressAPI() {
    return window.SubjectProgress || window.KHTNProgress || null;
  }

  function getCurrentFile() {
    var path = (window.location.pathname || '').split('/').pop();
    return path || 'index.html';
  }

  function getProgressBadge(item) {
    var api = getProgressAPI();
    if (!api) return '';
    if (item.progType && item.progType.indexOf('exam-') === 0 && api.getBestScore) {
      var ex = api.getBestScore(item.progType.replace('exam-', ''));
      if (ex) return '<span class="khtn-tree-badge">' + ex.best + 'đ</span>';
    }
    if (item.lessonId && api.getLessonStars) {
      var rec = api.getLessonStars(item.lessonId);
      if (rec && rec.stars > 0) return '<span class="khtn-tree-badge">⭐' + rec.stars + '</span>';
    }
    return '';
  }

  function getBranchSummaryMeta(branch) {
    var api = getProgressAPI();
    if (!api) return '';
    var starSum = 0;
    var bestExam = null;
    branch.items.forEach(function (item) {
      if (item.lessonId && api.getLessonStars) {
        var rec = api.getLessonStars(item.lessonId);
        if (rec && rec.stars > 0) starSum += rec.stars;
      }
      if (item.progType && item.progType.indexOf('exam-') === 0 && api.getBestScore) {
        var ex = api.getBestScore(item.progType.replace('exam-', ''));
        if (ex && (bestExam === null || ex.best > bestExam)) bestExam = ex.best;
      }
    });
    if (starSum > 0 && bestExam !== null) return '<span class="khtn-branch-meta">⭐' + starSum + ' · ' + bestExam + 'đ</span>';
    if (starSum > 0) return '<span class="khtn-branch-meta">⭐' + starSum + '</span>';
    if (bestExam !== null) return '<span class="khtn-branch-meta">' + bestExam + 'đ</span>';
    return '';
  }

  function findCurrentLocation() {
    var file = getCurrentFile();
    var hash = window.location.hash || '';
    if (file === 'index.html') {
      return { branch: null, item: { title: 'Bản đồ tổng ' + SUBJECT_TITLE, href: 'index.html' } };
    }
    var exactMatch = null;
    var fileMatch = null;
    SUBJECT_ATLAS.forEach(function (branch) {
      branch.items.forEach(function (item) {
        var parts = item.href.split('#');
        var iFile = parts[0];
        var iHash = parts[1] ? ('#' + parts[1]) : '';
        if (iFile === file) {
          if (!fileMatch) fileMatch = { branch: branch, item: item };
          if (iHash && iHash === hash) exactMatch = { branch: branch, item: item };
        }
      });
    });
    return exactMatch || fileMatch || { branch: null, item: { title: document.title || SUBJECT_TITLE, href: file } };
  }

  function isItemActive(item, branch, file, hash) {
    var parts = item.href.split('#');
    var iFile = parts[0];
    var iHash = parts[1] ? ('#' + parts[1]) : '';
    return (iFile === file) && (!iHash || iHash === hash || (!hash && item === branch.items[0]));
  }

  function isCurrentEcoSubject(sub) {
    if (sub.slug === CURRENT_SUBJECT_SLUG) return true;
    return normalizeVi(CURRENT_SUBJECT_SLUG).replace(/\s+/g, '-') === normalizeVi(sub.slug).replace(/\s+/g, '-');
  }

  function renderBranchHTML(branch, openKeys, file, hash) {
    var isOpen = !!openKeys[branch.key];
    var hasActive = branch.items.some(function (it) { return isItemActive(it, branch, file, hash); });

    var html =
      '<div class="khtn-tree-group ' + (isOpen ? 'is-open ' : '') + (hasActive ? 'has-active' : '') + '" data-branch="' + branch.key + '" style="--branch-accent:' + (branch.accent || 'var(--accent)') + ';">' +
        '<button type="button" class="khtn-tree-branch" data-toggle-branch="' + branch.key + '" aria-expanded="' + (isOpen ? 'true' : 'false') + '">' +
          '<span class="flex items-center gap-1.5 min-w-0">' +
            '<span class="khtn-branch-chevron" aria-hidden="true">' + SVG_CHEVRON + '</span>' +
            '<span class="truncate">' + branch.icon + ' ' + branch.title + '</span>' +
          '</span>' +
          getBranchSummaryMeta(branch) +
        '</button>' +
        '<div class="khtn-tree-children ' + (isOpen ? '' : 'hidden') + '">';

    branch.items.forEach(function (item) {
      var active = isItemActive(item, branch, file, hash);
      html +=
        '<a href="' + item.href + '" data-atlas-link="' + item.href + '" class="khtn-tree-leaf ' + (active ? 'is-active' : '') + '"' + (active ? ' aria-current="page"' : '') + '>' +
          '<span class="truncate">' + item.title + '</span>' +
          getProgressBadge(item) +
        '</a>';
    });

    html += '</div></div>';
    return html;
  }

  function renderSidebarHTML(openKeys, projectsOpen) {
    var file = getCurrentFile();
    var hash = window.location.hash || '';
    var isHome = (file === 'index.html');
    var api = getProgressAPI();
    var summary = api && api.getSummary ? api.getSummary() : null;

    var coreBranches = SUBJECT_ATLAS.filter(function (b) { return b.section === 'core'; });
    var subjectBranches = SUBJECT_ATLAS.filter(function (b) { return b.section !== 'core'; });

    var html =
      '<div class="khtn-sidebar-head">' +
        '<a href="index.html" class="khtn-sidebar-brand">' +
          '<span aria-hidden="true">🧭</span><span class="truncate">' + SUBJECT_TITLE + ' · ' + SUBJECT_CLASS + '</span>' +
        '</a>' +
        '<button type="button" id="atlasCollapseBtn" class="khtn-sidebar-icon-btn khtn-sidebar-collapse-desktop" aria-label="Thu gọn bản đồ" title="Thu gọn Cây Tri Thức">' + SVG_PANEL + '</button>' +
        '<button type="button" id="atlasMobileClose" class="khtn-sidebar-icon-btn khtn-sidebar-close-mobile" aria-label="Đóng bản đồ">' + SVG_CLOSE + '</button>' +
      '</div>' +
      '<div class="khtn-sidebar-search-wrap">' +
        '<button type="button" id="atlasSidebarSearchBtn" class="khtn-sidebar-search" aria-label="Tìm nhanh bài học (Ctrl+K)">' +
          '<span class="flex items-center gap-2 truncate">' + SVG_SEARCH + '<span>Tìm nhanh bài...</span></span>' +
          '<span class="khtn-sidebar-kbd">Ctrl K</span>' +
        '</button>' +
      '</div>' +
      '<nav class="khtn-sidebar-nav" aria-label="Cây tri thức ' + SUBJECT_TITLE + '">' +
        '<div class="khtn-tree-section-label">Tổng quan môn học</div>' +
        '<a href="index.html" class="khtn-tree-home ' + (isHome ? 'is-active' : '') + '"' + (isHome ? ' aria-current="page"' : '') + '>' +
          '<span class="truncate">🏠 Bản đồ tổng Sử – Địa 6</span>' +
          (summary && summary.totalStars > 0 ? '<span class="khtn-tree-badge">⭐' + summary.totalStars + '</span>' : '') +
        '</a>';

    coreBranches.forEach(function (branch) { html += renderBranchHTML(branch, openKeys, file, hash); });

    if (subjectBranches.length) {
      html += '<div class="khtn-tree-section-label">2 Phân môn (12 Chương)</div>';
      subjectBranches.forEach(function (branch) { html += renderBranchHTML(branch, openKeys, file, hash); });
    }

    html += '</nav>';

    html +=
      '<div class="khtn-projects-box" aria-label="Chuyển nhanh giữa 5 môn học lớp 6A03">' +
        '<button type="button" id="atlasProjectsToggle" class="khtn-projects-head" aria-expanded="' + (projectsOpen ? 'true' : 'false') + '">' +
          '<span>Môn học lớp 6A03</span>' +
          '<span class="khtn-branch-chevron" aria-hidden="true">' + SVG_CHEVRON + '</span>' +
        '</button>' +
        '<div id="atlasProjectsList" class="khtn-projects-list ' + (projectsOpen ? '' : 'hidden') + '">';

    ECOSYSTEM_6A03.forEach(function (sub) {
      var isCurrent = isCurrentEcoSubject(sub);
      var href = isCurrent ? 'index.html' : sub.href;
      html +=
        '<a href="' + href + '" class="khtn-project-item ' + (isCurrent ? 'is-current' : '') + '"' + (isCurrent ? ' aria-current="true"' : '') + '>' +
          '<span class="flex items-center gap-2 min-w-0">' +
            '<span aria-hidden="true">' + sub.icon + '</span>' +
            '<span class="truncate">' + sub.title + '</span>' +
          '</span>' +
          (isCurrent ? '<span class="khtn-project-tag">đang học</span>' : '') +
        '</a>';
    });

    html += '</div></div>';
    return html;
  }

  function renderTopBreadcrumbHTML() {
    var loc = findCurrentLocation();
    var file = getCurrentFile();
    var parts = ['<a href="index.html" class="khtn-bc-link">' + SUBJECT_TITLE + '</a>'];
    if (loc.branch) {
      parts.push('<span class="khtn-bc-sep khtn-bc-sep-mid" aria-hidden="true">/</span>');
      parts.push('<span class="khtn-bc-branch">' + loc.branch.title + '</span>');
    }
    if (loc.item && file !== 'index.html') {
      parts.push('<span class="khtn-bc-sep" aria-hidden="true">/</span>');
      parts.push('<span class="khtn-bc-current">' + loc.item.title + '</span>');
    } else if (file === 'index.html') {
      parts.push('<span class="khtn-bc-sep" aria-hidden="true">/</span>');
      parts.push('<span class="khtn-bc-current">Bản đồ tổng</span>');
    }
    return parts.join('');
  }

  function buildSearchItems() {
    var all = [{ title: '🏠 Cổng & Bản đồ tổng ' + SUBJECT_TITLE, branch: 'Cổng môn học', href: 'index.html', search: 'cong ban do tong mindmap trang chu lich su dia li' }];
    SUBJECT_ATLAS.forEach(function (b) {
      b.items.forEach(function (it) {
        all.push({
          title: b.icon + ' ' + it.title,
          branch: b.title,
          href: it.href,
          search: normalizeVi(b.title + ' ' + it.title + ' ' + (it.keywords || ''))
        });
      });
    });
    ECOSYSTEM_6A03.forEach(function (sub) {
      if (!isCurrentEcoSubject(sub)) {
        all.push({
          title: sub.icon + ' Chuyển sang môn ' + sub.title,
          branch: 'Môn học lớp 6A03',
          href: sub.href,
          search: normalizeVi('mon hoc 6a03 ' + sub.title + ' ' + sub.slug)
        });
      }
    });
    return all;
  }

  function openSearchModal() {
    var modal = document.getElementById('khtnSearchModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'khtnSearchModal';
      modal.className = 'khtn-search-modal';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-label', 'Tìm nhanh bài học ' + SUBJECT_TITLE);
      modal.innerHTML =
        '<div class="khtn-search-backdrop" data-close-search="1"></div>' +
        '<div class="khtn-search-dialog">' +
          '<div class="khtn-search-head">' +
            SVG_SEARCH +
            '<input id="khtnSearchInput" type="search" placeholder="Gõ tên bài, từ khoá không dấu hoặc môn khác..." autocomplete="off" />' +
            '<button type="button" data-close-search="1" class="khtn-sidebar-icon-btn" aria-label="Đóng tìm kiếm">' + SVG_CLOSE + '</button>' +
          '</div>' +
          '<div id="khtnSearchResults" class="khtn-search-results"></div>' +
        '</div>';
      document.body.appendChild(modal);

      modal.addEventListener('click', function (e) {
        if (e.target && e.target.closest('[data-close-search]')) closeSearchModal();
      });
      var inp = document.getElementById('khtnSearchInput');
      var allItems = buildSearchItems();
      function renderResults(q) {
        var norm = normalizeVi(q);
        var list = !norm ? allItems.slice(0, 9) : allItems.filter(function (it) { return it.search.indexOf(norm) !== -1; });
        var box = document.getElementById('khtnSearchResults');
        if (!list.length) {
          box.innerHTML = '<div class="p-4 text-center khtn-muted text-[15px]">Không thấy bài khớp — thử gõ ngắn hơn nhé!</div>';
          return;
        }
        box.innerHTML = list.slice(0, 12).map(function (it) {
          return '<a href="' + it.href + '" class="khtn-search-item" data-search-go="1">' +
            '<span class="font-bold text-[15px]">' + it.title + '</span>' +
            '<span class="text-sm khtn-muted">' + it.branch + '</span>' +
          '</a>';
        }).join('');
        box.querySelectorAll('[data-search-go]').forEach(function (a) {
          a.addEventListener('click', function () { closeSearchModal(); });
        });
      }
      inp.addEventListener('input', function () { renderResults(inp.value); });
      modal._render = renderResults;
    }
    modal.classList.add('is-open');
    var input = document.getElementById('khtnSearchInput');
    if (input) {
      input.value = '';
      if (modal._render) modal._render('');
      setTimeout(function () { input.focus(); }, 30);
    }
  }

  function closeSearchModal() {
    var modal = document.getElementById('khtnSearchModal');
    if (modal) modal.classList.remove('is-open');
  }

  function mountAtlas() {
    if (document.getElementById('khtnAtlasSidebar')) return;
    var mainEl = document.querySelector('main');
    if (!mainEl) return;

    var file = getCurrentFile();
    var loc = findCurrentLocation();
    var openKeys = {};
    if (loc.branch) {
      openKeys[loc.branch.key] = true;
    } else {
      SUBJECT_ATLAS.forEach(function (b) { openKeys[b.key] = true; });
    }

    var projectsOpen = true;
    try {
      if (localStorage.getItem(PROJECTS_KEY) === '1') projectsOpen = false;
    } catch (e) {}

    var shell = document.createElement('div');
    shell.id = 'khtnAtlasShell';
    shell.className = 'khtn-atlas-shell';

    var backdrop = document.createElement('div');
    backdrop.id = 'khtnAtlasBackdrop';
    backdrop.className = 'khtn-drawer-backdrop';

    var sidebar = document.createElement('aside');
    sidebar.id = 'khtnAtlasSidebar';
    sidebar.className = 'khtn-sidebar';
    sidebar.setAttribute('aria-label', 'Bản đồ Cây Tri Thức ' + SUBJECT_TITLE);
    sidebar.innerHTML = renderSidebarHTML(openKeys, projectsOpen);

    var contentWrap = document.createElement('div');
    contentWrap.className = 'khtn-atlas-content';

    var headerEl = document.querySelector('header.khtn-header');
    var footerEl = document.querySelector('footer');
    var insertAnchor = headerEl || mainEl;
    var parent = insertAnchor.parentNode;

    parent.insertBefore(shell, insertAnchor);
    shell.appendChild(backdrop);
    shell.appendChild(sidebar);
    shell.appendChild(contentWrap);
    if (headerEl) contentWrap.appendChild(headerEl);
    contentWrap.appendChild(mainEl);
    if (footerEl) contentWrap.appendChild(footerEl);

    var cross = CROSS_LINKS[file];
    if (cross) {
      var crossWrap = document.createElement('div');
      crossWrap.className = 'khtn-cross-strip';
      crossWrap.innerHTML = '<a href="' + cross.href + '" class="khtn-bc-cross">' + cross.label + ' →</a>';
      mainEl.insertBefore(crossWrap, mainEl.firstChild);
    }

    var topBreadcrumbEl = null;
    var headerInner = headerEl ? headerEl.querySelector('.khtn-header-inner') : null;
    if (headerInner) {
      var legacyLeft = headerInner.firstElementChild;
      if (legacyLeft && !legacyLeft.classList.contains('khtn-header-actions')) {
        legacyLeft.classList.add('khtn-legacy-header-left');
      }

      var topLeft = document.createElement('div');
      topLeft.className = 'khtn-topbar-left';

      var menuBtn = document.createElement('button');
      menuBtn.type = 'button';
      menuBtn.id = 'atlasMenuBtn';
      menuBtn.className = 'khtn-sidebar-icon-btn';
      menuBtn.setAttribute('aria-label', 'Mở Bản đồ Cây Tri Thức');
      menuBtn.setAttribute('title', 'Mở Cây Tri Thức');
      menuBtn.innerHTML = SVG_PANEL;

      topBreadcrumbEl = document.createElement('nav');
      topBreadcrumbEl.id = 'khtnTopBreadcrumb';
      topBreadcrumbEl.className = 'khtn-top-breadcrumb';
      topBreadcrumbEl.setAttribute('aria-label', 'Vị trí hiện tại');
      topBreadcrumbEl.innerHTML = renderTopBreadcrumbHTML();

      topLeft.appendChild(menuBtn);
      topLeft.appendChild(topBreadcrumbEl);
      headerInner.insertBefore(topLeft, headerInner.firstChild);

      var actions = headerInner.querySelector('.khtn-header-actions');
      if (actions) {
        var searchBtn = document.createElement('button');
        searchBtn.type = 'button';
        searchBtn.id = 'atlasSearchBtn';
        searchBtn.className = 'khtn-icon-btn';
        searchBtn.setAttribute('aria-label', 'Tìm nhanh bài học (Ctrl+K)');
        searchBtn.innerHTML = SVG_SEARCH + '<span class="khtn-btn-text">Tìm bài</span>';
        actions.insertBefore(searchBtn, actions.firstChild);
        searchBtn.addEventListener('click', openSearchModal);
      }

      menuBtn.addEventListener('click', function () {
        if (window.innerWidth >= 1024) setCollapsed(false, true);
        else toggleMobileDrawer();
      });
    }

    var isAutoCollapse = AUTO_COLLAPSE_PAGES.indexOf(file) !== -1;
    var savedCollapsed = null;
    try { savedCollapsed = localStorage.getItem(COLLAPSE_KEY); } catch (e) {}
    var startCollapsed = isAutoCollapse ? true : (savedCollapsed === '1');

    function setCollapsed(collapsed, savePref) {
      shell.classList.toggle('is-collapsed', collapsed);
      document.body.classList.toggle('atlas-is-collapsed', collapsed);
      if (savePref && !isAutoCollapse) {
        try { localStorage.setItem(COLLAPSE_KEY, collapsed ? '1' : '0'); } catch (e) {}
      }
      setTimeout(function () { window.dispatchEvent(new Event('resize')); }, 220);
    }

    function toggleMobileDrawer(forceState) {
      var open = typeof forceState === 'boolean' ? forceState : !shell.classList.contains('is-drawer-open');
      shell.classList.toggle('is-drawer-open', open);
    }

    setCollapsed(startCollapsed, false);

    function bindSidebarEvents() {
      var colBtn = document.getElementById('atlasCollapseBtn');
      if (colBtn) colBtn.addEventListener('click', function () { setCollapsed(true, true); });
      var mobClose = document.getElementById('atlasMobileClose');
      if (mobClose) mobClose.addEventListener('click', function () { toggleMobileDrawer(false); });
      var sbSearch = document.getElementById('atlasSidebarSearchBtn');
      if (sbSearch) sbSearch.addEventListener('click', function () { toggleMobileDrawer(false); openSearchModal(); });

      var projBtn = document.getElementById('atlasProjectsToggle');
      var projList = document.getElementById('atlasProjectsList');
      if (projBtn && projList) {
        projBtn.addEventListener('click', function () {
          projectsOpen = !projectsOpen;
          projList.classList.toggle('hidden', !projectsOpen);
          projBtn.setAttribute('aria-expanded', projectsOpen ? 'true' : 'false');
          try { localStorage.setItem(PROJECTS_KEY, projectsOpen ? '0' : '1'); } catch (e) {}
        });
      }

      sidebar.querySelectorAll('[data-toggle-branch]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var key = btn.getAttribute('data-toggle-branch');
          openKeys[key] = !openKeys[key];
          var grp = btn.closest('.khtn-tree-group');
          var kids = grp.querySelector('.khtn-tree-children');
          grp.classList.toggle('is-open', openKeys[key]);
          kids.classList.toggle('hidden', !openKeys[key]);
          btn.setAttribute('aria-expanded', openKeys[key] ? 'true' : 'false');
        });
      });

      sidebar.querySelectorAll('[data-atlas-link]').forEach(function (a) {
        a.addEventListener('click', function (e) {
          var href = a.getAttribute('data-atlas-link') || '';
          var parts = href.split('#');
          if (parts[0] === getCurrentFile() && parts[1]) {
            e.preventDefault();
            var targetHash = parts[1];
            if (/^tab-(\d+)$/.test(targetHash) && typeof window.switchTab === 'function') {
              var num = Number(targetHash.replace('tab-', ''));
              window.switchTab(num);
              if (history.replaceState) history.replaceState(null, '', '#' + targetHash);
            } else if (typeof window.switchStage === 'function') {
              window.switchStage(targetHash);
            } else {
              window.location.hash = targetHash;
            }
            toggleMobileDrawer(false);
            refreshAtlasActive();
          } else {
            toggleMobileDrawer(false);
          }
        });
      });
    }

    function refreshAtlasActive() {
      sidebar.innerHTML = renderSidebarHTML(openKeys, projectsOpen);
      bindSidebarEvents();
      setCollapsed(shell.classList.contains('is-collapsed'), false);
      if (topBreadcrumbEl) topBreadcrumbEl.innerHTML = renderTopBreadcrumbHTML();
    }

    backdrop.addEventListener('click', function () { toggleMobileDrawer(false); });
    bindSidebarEvents();

    window.addEventListener('hashchange', refreshAtlasActive);
    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearchModal(); }
      else if (e.key === 'Escape') { closeSearchModal(); toggleMobileDrawer(false); }
    });

    window.SubjectAtlas = window.KHTNAtlas = {
      refresh: refreshAtlasActive,
      openSearch: openSearchModal,
      toggleSidebar: function () { setCollapsed(!shell.classList.contains('is-collapsed'), true); }
    };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountAtlas);
  else mountAtlas();
})();
