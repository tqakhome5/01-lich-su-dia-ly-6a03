/**
 * assets/atlas-nav.js — Động Cơ Bản Đồ Cây Tri Thức Atlas v3.0 (Lịch sử & Địa lí 6)
 * Chuẩn Global Skill sgk-to-web v3.0 (Luật #0: Single-Tree Vertical Navigation · Cây đệ quy 4 tầng ·
 * Breadcrumb 4 tầng sống · Bottom Pager chống Pogo-Sticking · Smart Search Ctrl+K 51 bài SGK).
 */
(function () {
  'use strict';

  var SUBJECT_TITLE = 'Lịch sử & Địa lí 6';
  var SUBJECT_SHORT = 'Sử – Địa 6';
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

  /* Bậc 1–3: Cây Tri Thức Hợp Nhất 4 Tầng (Single Source of Navigation) */
  var SUBJECT_ATLAS = window.SUBJECT_ATLAS || [
    {
      key: 'lich-su',
      section: 'subjects',
      title: 'Phần Lịch sử (5 Chương)',
      icon: '🏺',
      accent: 'var(--sub-lich-su)',
      items: [
        {
          key: 'lich-su-5-chuong',
          title: 'Bản đồ 5 Chương & 12 Mốc',
          href: 'ban-do-lich-su-lop-6.html#tong-quan',
          keywords: 'lich su 5 chuong 20 bai truc thoi gian 12 moc vang may tinh nam tcn cn the ki la ma',
          children: [
            { title: '🗺️ Sơ đồ 5 Chương & 12 Mốc vàng', href: 'ban-do-lich-su-lop-6.html#tong-quan', keywords: 'tong quan so do 5 chuong truc thoi gian 12 moc vang may tinh nam tcn cn the ki' },
            { title: 'Ch.1 · Vì sao học lịch sử?', href: 'ban-do-lich-su-lop-6.html#ch-1', trackKey: 'his-ch-1', keywords: 'chuong 1 lich su cuoc song tu lieu hien vat chu viet truyen mieng goc thoi gian am lich duong lich cong nguyen tcn cn the ki' },
            { title: 'Ch.2 · Xã hội nguyên thuỷ', href: 'ban-do-lich-su-lop-6.html#ch-2', trackKey: 'his-ch-2', keywords: 'chuong 2 nguyen thuy nguon goc loai nguoi vuon nguoi toi co tinh khon do da cu moi kim loai dong sat phan hoa giau ngheo' },
            { title: 'Ch.3 · 4 Nền văn minh cổ đại', href: 'ban-do-lich-su-lop-6.html#ch-3', trackKey: 'his-ch-3', keywords: 'chuong 3 co dai ai cap luong ha song nin tigro ophrat an do song an hang trung quoc hoang ha truong giang hy lap la ma dia trung hai kim tu thap pharaon' },
            { title: 'Ch.4 · Đông Nam Á cổ đại', href: 'ban-do-lich-su-lop-6.html#ch-4', trackKey: 'his-ch-4', keywords: 'chuong 4 dong nam a quoc gia so ki vuong quoc phong kien giao luu van hoa an do trung quoc phat giao hindu giao' },
            { title: 'Ch.5 · Việt Nam đến năm 938', href: 'ban-do-lich-su-lop-6.html#ch-5', trackKey: 'his-ch-5', keywords: 'chuong 5 viet nam van lang au lac hung vuong an duong vuong co loa bac thuoc hai ba trung ba trieu ly bi mai thuc loan phung hung khuc thua du ngo quyen bach dang 938 cham pa phu nam' }
          ]
        },
        { title: '⚙️ 6 Quy luật & Sự thật', href: 'ban-do-lich-su-lop-6.html#quy-luat', keywords: 'quy luat nguyen ly nhan qua su that thu vi song lon van minh sat dong', lessonId: 'lichsu-nguyenly' },
        { title: '📊 4 Ma trận So sánh', href: 'ban-do-lich-su-lop-6.html#so-sanh', keywords: 'ma tran so sanh ai cap luong ha an do trung quoc hy lap la ma van lang au lac bac thuoc cham pa phu nam' },
        { title: '🪤 Top 10 Bẫy đề thi', href: 'ban-do-lich-su-lop-6.html#bay-thi', keywords: 'bay de thi hay nham 10 diem tcn cn khuc thua du ngo quyen van lang au lac' },
        { title: '🏆 Bí kíp 10đ & Quiz 15 câu', href: 'ban-do-lich-su-lop-6.html#quiz', keywords: 'bi kip 10 diem quiz 15 cau trac nghiem dau truong phan xa lich su', progType: 'exam-lichsu', kind: 'quiz' },
        { title: '📚 Tra cứu 20 Bài (TTS)', href: 'ban-do-lich-su-lop-6.html#tra-cuu-20-bai', keywords: 'tra cuu 20 bai lich su loc chuong doc tts' }
      ]
    },
    {
      key: 'dia-li',
      section: 'subjects',
      title: 'Phần Địa lí (7 Chương)',
      icon: '🌍',
      accent: 'var(--sub-dia-li)',
      items: [
        {
          key: 'dia-li-7-chuong',
          title: 'Bản đồ 7 Chương (31 bài)',
          href: 'ban-do-dia-li-lop-6.html#tong-quan',
          keywords: 'dia li 7 chuong 31 bai ban do tong hop goc nghieng truc 23 27',
          lessonId: 'diali-tong',
          children: [
            { title: '🗺️ Sơ đồ 4 tầng & Trục 23°27′', href: 'ban-do-dia-li-lop-6.html#tong-quan', keywords: 'tong quan so do 4 tang lien ket 7 chuong mo phong goc nghieng truc 23 27' },
            { title: 'Ch.1 · Bản đồ & Tọa độ', href: 'ban-do-dia-li-lop-6.html#ch-1', trackKey: 'geo-ch-1', keywords: 'chuong 1 ban do kinh tuyen vi tuyen toa do phuong huong ti le ki hieu luoc do tri nho' },
            { title: 'Ch.2 · Trái Đất trong Vũ trụ', href: 'ban-do-dia-li-lop-6.html#ch-2', trackKey: 'geo-ch-2', keywords: 'chuong 2 trai dat he mat troi tu quay quanh truc quay quanh mat troi 24 mui gio co ri o lit 4 mua la ban' },
            { title: 'Ch.3 · Cấu tạo & Địa hình', href: 'ban-do-dia-li-lop-6.html#ch-3', trackKey: 'geo-ch-3', keywords: 'chuong 3 cau tao vo trai dat mang kien tao noi sinh ngoai sinh tao nui nui lua dong dat dia hinh khoang san lat cat' },
            { title: 'Ch.4 · Khí hậu & Biến đổi KH', href: 'ban-do-dia-li-lop-6.html#ch-4', trackKey: 'geo-ch-4', keywords: 'chuong 4 khi hau vo khi khi ap gio tin phong tay on doi nhiet do khong khi may mua thoi tiet bien doi khi hau bieu do nhiet do luong mua' },
            { title: 'Ch.5 · Nước trên Trái Đất', href: 'ban-do-dia-li-lop-6.html#ch-5', trackKey: 'geo-ch-5', keywords: 'chuong 5 nuoc thuy quyen vong tuan hoan nuoc song ho nuoc ngam bang ha bien dai duong song thuy trieu dong bien' },
            { title: 'Ch.6 · Đất & Sinh vật', href: 'ban-do-dia-li-lop-6.html#ch-6', trackKey: 'geo-ch-6', keywords: 'chuong 6 lop dat mun do phi sinh vat rung nhiet doi cac doi thien nhien moi truong tu nhien' },
            { title: 'Ch.7 · Con người & Thiên nhiên', href: 'ban-do-dia-li-lop-6.html#ch-7', trackKey: 'geo-ch-7', keywords: 'chuong 7 con nguoi thien nhien dan so phan bo dan cu tai nguyen phat trien ben vung' },
            { title: '📊 Độ khó & 3 Điểm dễ nhầm', href: 'ban-do-dia-li-lop-6.html#do-kho', keywords: 'do kho nut that 3 diem de nham co ri o lit mui gio 4 mua khi ap' },
            { title: '📚 Tra cứu 31 Bài (TTS)', href: 'ban-do-dia-li-lop-6.html#danh-muc-31-bai', keywords: 'danh muc tra cuu 31 bai dia li loc chuong doc tts' }
          ]
        },
        {
          key: 'dia-li-ot-c1',
          title: 'Ôn tập Ch.1: Bản đồ',
          href: 'on-tap-chuong-1-ban-do.html#b1',
          keywords: 'on tap chuong 1 ban do 5 bai trac nghiem 10 cau',
          lessonId: 'diali-c1',
          children: [
            { title: 'Bài 1 · Kinh–Vĩ tuyến & Tọa độ', href: 'on-tap-chuong-1-ban-do.html#b1', keywords: 'bai 1 kinh tuyen vi tuyen goc greenwich xich dao toa do dia li' },
            { title: 'Bài 2 · Lưới & 8 Phương hướng', href: 'on-tap-chuong-1-ban-do.html#b2', keywords: 'bai 2 ban do luoi kinh vi tuyen 8 phuong huong dong tay nam bac' },
            { title: 'Bài 3 · Tỉ lệ bản đồ', href: 'on-tap-chuong-1-ban-do.html#b3', keywords: 'bai 3 ti le ban do ti le so ti le thuoc tinh khoang cach thuc te gach 5 so 0' },
            { title: 'Bài 4 · Kí hiệu & Đường đi', href: 'on-tap-chuong-1-ban-do.html#b4', keywords: 'bai 4 ki hieu diem duong vung bang chu giai tim duong di' },
            { title: 'Bài 5 · Lược đồ trí nhớ', href: 'on-tap-chuong-1-ban-do.html#b5', keywords: 'bai 5 luoc do tri nho moc khong gian tu nha den truong' },
            { title: '🏆 Trắc nghiệm Ch.1 (10 câu)', href: 'on-tap-chuong-1-ban-do.html#quiz', keywords: 'trac nghiem quiz 10 cau chuong 1 ban do', kind: 'quiz' },
            { title: '📚 Xem tất cả (In / Chép vở)', href: 'on-tap-chuong-1-ban-do.html#all', keywords: 'xem tat ca in chep vo chuong 1 ban do', excludePager: true }
          ]
        },
        {
          key: 'dia-li-ot-c2',
          title: 'Ôn tập Ch.2: Trái Đất',
          href: 'on-tap-chuong-2-trai-dat-vu-tru.html#b6',
          keywords: 'on tap chuong 2 trai dat vu tru 4 bai trac nghiem 10 cau',
          lessonId: 'diali-c2',
          children: [
            { title: 'Bài 6 · Hệ Mặt Trời', href: 'on-tap-chuong-2-trai-dat-vu-tru.html#b6', keywords: 'bai 6 trai dat trong he mat troi 8 hanh tinh thuy kim trai hoa moc tho thien hai' },
            { title: 'Bài 7 · Tự quay & Múi giờ', href: 'on-tap-chuong-2-trai-dat-vu-tru.html#b7', keywords: 'bai 7 tu quay quanh truc ngay dem 24 mui gio gmt luc co ri o lit lech huong' },
            { title: 'Bài 8 · Quay quanh Mặt Trời', href: 'on-tap-chuong-2-trai-dat-vu-tru.html#b8', keywords: 'bai 8 quay quanh mat troi 4 mua xuan ha thu dong ngay dem dai ngan chi tuyen vong cuc' },
            { title: 'Bài 9 · La bàn & Phương hướng', href: 'on-tap-chuong-2-trai-dat-vu-tru.html#b9', keywords: 'bai 9 xac dinh phuong huong ngoai thuc te la ban 360 do mat troi sao bac cuc' },
            { title: '🏆 Trắc nghiệm Ch.2 (10 câu)', href: 'on-tap-chuong-2-trai-dat-vu-tru.html#quiz', keywords: 'trac nghiem quiz 10 cau chuong 2 trai dat', kind: 'quiz' },
            { title: '📚 Xem tất cả (In / Chép vở)', href: 'on-tap-chuong-2-trai-dat-vu-tru.html#all', keywords: 'xem tat ca in chep vo chuong 2 trai dat', excludePager: true }
          ]
        },
        {
          key: 'dia-li-lab',
          title: '🔬 Phòng Thí Nghiệm Trực Quan',
          href: 'giai-ma-chi-tuyen-vong-cuc.html',
          keywords: 'phong thi nghiem mo phong truc quan 3d svg den pin 4 mua mui gio',
          children: [
            { title: '🌟 Chí tuyến & Vòng cực', href: 'giai-ma-chi-tuyen-vong-cuc.html', keywords: 'chi tuyen 23 27 vong cuc 66 33 den pin 5 doi khi hau ngay dem 24 gio ha chi dong chi', lessonId: 'diali-chituyen', kind: 'lab' },
            { title: '🍂 4 Mùa & Gần–Xa Mặt Trời', href: 'giai-ma-bon-mua-gan-xa-mat-troi.html', keywords: 'bon mua xuan ha thu dong gan xa mat troi ngay ngan dem dai quy dao elip viet nam uc ha noi sydney', lessonId: 'diali-bonmua', kind: 'lab' },
            { title: '🌐 Quả cầu 3D: Kinh–Vĩ độ & Giờ', href: 'giai-ma-kinh-vi-do-mui-gio-3d.html', keywords: '3d qua cau dia cau kinh do vi do 24 mui gio gmt ha noi greenwich google maps quiz 17 cau', progType: 'exam-diacau3d', kind: 'lab' }
          ]
        }
      ]
    }
  ];

  /* Tầng chỉ mục sâu: Đủ 51 Bài học SGK Lịch sử (20 bài) & Địa lí (31 bài) trỏ thẳng tới đúng lá Chương/Bài */
  var SEARCH_LESSONS_INDEX = [
    /* 20 Bài Lịch sử */
    { title: 'Bài 1: Lịch sử và cuộc sống (tr. 9–10)', path: '🏺 Lịch sử › Ch.1 · Vì sao học lịch sử?', href: 'ban-do-lich-su-lop-6.html#ch-1', cat: 'lich-su', kind: 'lesson', kw: 'bai 1 lich su cuoc song qua khu hien tai tuong lai' },
    { title: 'Bài 2: Dựa vào đâu để biết và phục dựng lịch sử? (tr. 11–13)', path: '🏺 Lịch sử › Ch.1 · Vì sao học lịch sử?', href: 'ban-do-lich-su-lop-6.html#ch-1', cat: 'lich-su', kind: 'lesson', kw: 'bai 2 tu lieu truyen mieng hien vat chu viet goc phuc dung' },
    { title: 'Bài 3: Thời gian trong lịch sử (tr. 14–15)', path: '🏺 Lịch sử › Ch.1 · Vì sao học lịch sử?', href: 'ban-do-lich-su-lop-6.html#ch-1', cat: 'lich-su', kind: 'lesson', kw: 'bai 3 thoi gian am lich duong lich cong lich tcn cn the ki thien nien ki' },
    { title: 'Bài 4: Nguồn gốc loài người (tr. 17–19)', path: '🏺 Lịch sử › Ch.2 · Xã hội nguyên thuỷ', href: 'ban-do-lich-su-lop-6.html#ch-2', cat: 'lich-su', kind: 'lesson', kw: 'bai 4 nguon goc loai nguoi vuon nguoi toi co tinh khon dong nam a viet nam' },
    { title: 'Bài 5: Xã hội nguyên thuỷ (tr. 20–23)', path: '🏺 Lịch sử › Ch.2 · Xã hội nguyên thuỷ', href: 'ban-do-lich-su-lop-6.html#ch-2', cat: 'lich-su', kind: 'lesson', kw: 'bai 5 xa hoi nguyen thuy bay nguoi cong xa thi toc san bat hai luom trong trot chan nuoi' },
    { title: 'Bài 6: Chuyển biến & phân hoá xã hội nguyên thuỷ (tr. 24–27)', path: '🏺 Lịch sử › Ch.2 · Xã hội nguyên thuỷ', href: 'ban-do-lich-su-lop-6.html#ch-2', cat: 'lich-su', kind: 'lesson', kw: 'bai 6 kim loai dong sat tu huu phan hoa giau ngheo phung nguyen dong dau go mun sa huynh' },
    { title: 'Bài 7: Ai Cập và Lưỡng Hà cổ đại (tr. 29–33)', path: '🏺 Lịch sử › Ch.3 · 4 Nền văn minh cổ đại', href: 'ban-do-lich-su-lop-6.html#ch-3', cat: 'lich-su', kind: 'lesson', kw: 'bai 7 ai cap luong ha song nin tigro ophrat kim tu thap pharaon chu tuong hinh hinh nem' },
    { title: 'Bài 8: Ấn Độ cổ đại (tr. 34–38)', path: '🏺 Lịch sử › Ch.3 · 4 Nền văn minh cổ đại', href: 'ban-do-lich-su-lop-6.html#ch-3', cat: 'lich-su', kind: 'lesson', kw: 'bai 8 an do co dai song an song hang dang cap varna phat giao an do giao chu so 0' },
    { title: 'Bài 9: Trung Quốc cổ đại (tr. 39–43)', path: '🏺 Lịch sử › Ch.3 · 4 Nền văn minh cổ đại', href: 'ban-do-lich-su-lop-6.html#ch-3', cat: 'lich-su', kind: 'lesson', kw: 'bai 9 trung quoc co dai hoang ha truong giang tan thuy hoang van ly truong thanh giap cot giay la ban' },
    { title: 'Bài 10: Hy Lạp và La Mã cổ đại (tr. 44–49)', path: '🏺 Lịch sử › Ch.3 · 4 Nền văn minh cổ đại', href: 'ban-do-lich-su-lop-6.html#ch-3', cat: 'lich-su', kind: 'lesson', kw: 'bai 10 hy lap la ma dia trung hai cang bien thanh bang dan chu de che chu cai la tinh dau truong colosseum' },
    { title: 'Bài 11: Các quốc gia sơ kì ở Đông Nam Á (tr. 51–53)', path: '🏺 Lịch sử › Ch.4 · Đông Nam Á cổ đại', href: 'ban-do-lich-su-lop-6.html#ch-4', cat: 'lich-su', kind: 'lesson', kw: 'bai 11 quoc gia so ki dong nam a cham pa phu nam van lang' },
    { title: 'Bài 12: Các vương quốc phong kiến Đông Nam Á TK VII–X (tr. 54–55)', path: '🏺 Lịch sử › Ch.4 · Đông Nam Á cổ đại', href: 'ban-do-lich-su-lop-6.html#ch-4', cat: 'lich-su', kind: 'lesson', kw: 'bai 12 vuong quoc phong kien dong nam a angkor pagan srivijaya dai viet' },
    { title: 'Bài 13: Giao lưu văn hoá Đông Nam Á đến TK X (tr. 56–58)', path: '🏺 Lịch sử › Ch.4 · Đông Nam Á cổ đại', href: 'ban-do-lich-su-lop-6.html#ch-4', cat: 'lich-su', kind: 'lesson', kw: 'bai 13 giao luu van hoa dong nam a tin nguong ban dia phat giao hindu chu phan kien truc den thap' },
    { title: 'Bài 14: Nhà nước Văn Lang, Âu Lạc (tr. 60–64)', path: '🏺 Lịch sử › Ch.5 · Việt Nam đến năm 938', href: 'ban-do-lich-su-lop-6.html#ch-5', cat: 'lich-su', kind: 'lesson', kw: 'bai 14 van lang au lac hung vuong phong chau an duong vuong co loa trong dong dong son no lien chau' },
    { title: 'Bài 15: Chính sách cai trị phương Bắc & chuyển biến Âu Lạc (tr. 65–69)', path: '🏺 Lịch sử › Ch.5 · Việt Nam đến năm 938', href: 'ban-do-lich-su-lop-6.html#ch-5', cat: 'lich-su', kind: 'lesson', kw: 'bai 15 bac thuoc chinh sach cai tri dong hoa chia quan huyen thue ma lao dich' },
    { title: 'Bài 16: Các cuộc khởi nghĩa tiêu biểu trước TK X (tr. 70–77)', path: '🏺 Lịch sử › Ch.5 · Việt Nam đến năm 938', href: 'ban-do-lich-su-lop-6.html#ch-5', cat: 'lich-su', kind: 'lesson', kw: 'bai 16 khoi nghia hai ba trung 40 ba trieu 248 ly bi van xuan 542 mai thuc loan phung hung' },
    { title: 'Bài 17: Đấu tranh bảo tồn và phát triển văn hoá dân tộc (tr. 78–79)', path: '🏺 Lịch sử › Ch.5 · Việt Nam đến năm 938', href: 'ban-do-lich-su-lop-6.html#ch-5', cat: 'lich-su', kind: 'lesson', kw: 'bai 17 bao ton van hoa dan toc tieng viet an trau nhuoim rang tho cung to tien' },
    { title: 'Bài 18: Bước ngoặt lịch sử đầu thế kỉ X (tr. 80–85)', path: '🏺 Lịch sử › Ch.5 · Việt Nam đến năm 938', href: 'ban-do-lich-su-lop-6.html#ch-5', cat: 'lich-su', kind: 'lesson', kw: 'bai 18 buoc ngoat dau the ki x khuc thua du 905 duong dinh nghe ngo quyen bach dang 938 coc go thuy trieu' },
    { title: 'Bài 19: Vương quốc Chăm-pa TK II–X (tr. 86–90)', path: '🏺 Lịch sử › Ch.5 · Việt Nam đến năm 938', href: 'ban-do-lich-su-lop-6.html#ch-5', cat: 'lich-su', kind: 'lesson', kw: 'bai 19 cham pa khu lien lam ap thanh dia my son thap cham mien trung' },
    { title: 'Bài 20: Vương quốc Phù Nam (tr. 91–94)', path: '🏺 Lịch sử › Ch.5 · Việt Nam đến năm 938', href: 'ban-do-lich-su-lop-6.html#ch-5', cat: 'lich-su', kind: 'lesson', kw: 'bai 20 phu nam nam bo van hoa oc eo cang thi giao thuong duong bien' },

    /* 31 Bài Địa lí (Bài mở đầu + Bài 1..30) */
    { title: 'Bài mở đầu Địa lí: Vì sao cần học Địa lí? (tr. 95–100)', path: '🌍 Địa lí › Bản đồ 7 Chương', href: 'ban-do-dia-li-lop-6.html#tong-quan', cat: 'dia-li', kind: 'lesson', kw: 'bai mo dau dia li vi sao hoc dia li thien nhien cuoc song' },
    { title: 'Bài 1: Hệ thống kinh, vĩ tuyến. Toạ độ địa lí (tr. 102–103)', path: '🌍 Địa lí › Ôn tập Ch.1: Bản đồ › Bài 1', href: 'on-tap-chuong-1-ban-do.html#b1', cat: 'dia-li', kind: 'lesson', kw: 'bai 1 kinh tuyen vi tuyen greenwich xich dao toa do dia li' },
    { title: 'Bài 2: Bản đồ. Lưới kinh, vĩ tuyến & Phương hướng (tr. 104–105)', path: '🌍 Địa lí › Ôn tập Ch.1: Bản đồ › Bài 2', href: 'on-tap-chuong-1-ban-do.html#b2', cat: 'dia-li', kind: 'lesson', kw: 'bai 2 ban do luoi kinh vi tuyen 8 phuong huong dong tay nam bac' },
    { title: 'Bài 3: Tỉ lệ bản đồ & Tính khoảng cách thực tế (tr. 106–107)', path: '🌍 Địa lí › Ôn tập Ch.1: Bản đồ › Bài 3', href: 'on-tap-chuong-1-ban-do.html#b3', cat: 'dia-li', kind: 'lesson', kw: 'bai 3 ti le ban do ti le so ti le thuoc khoang cach thuc te gach 5 so 0' },
    { title: 'Bài 4: Kí hiệu, bảng chú giải & Tìm đường đi (tr. 108–112)', path: '🌍 Địa lí › Ôn tập Ch.1: Bản đồ › Bài 4', href: 'on-tap-chuong-1-ban-do.html#b4', cat: 'dia-li', kind: 'lesson', kw: 'bai 4 ki hieu diem duong vung bang chu giai tim duong di' },
    { title: 'Bài 5: Lược đồ trí nhớ (tr. 113–114)', path: '🌍 Địa lí › Ôn tập Ch.1: Bản đồ › Bài 5', href: 'on-tap-chuong-1-ban-do.html#b5', cat: 'dia-li', kind: 'lesson', kw: 'bai 5 luoc do tri nho ban do tu duy moc khong gian' },
    { title: 'Bài 6: Trái Đất trong hệ Mặt Trời (tr. 116–117)', path: '🌍 Địa lí › Ôn tập Ch.2: Trái Đất › Bài 6', href: 'on-tap-chuong-2-trai-dat-vu-tru.html#b6', cat: 'dia-li', kind: 'lesson', kw: 'bai 6 trai dat trong he mat troi 8 hanh tinh vi tri thu 3 hinh cau' },
    { title: 'Bài 7: Chuyển động tự quay quanh trục & hệ quả (tr. 118–121)', path: '🌍 Địa lí › Ôn tập Ch.2: Trái Đất › Bài 7', href: 'on-tap-chuong-2-trai-dat-vu-tru.html#b7', cat: 'dia-li', kind: 'lesson', kw: 'bai 7 tu quay quanh truc ngay dem 24 mui gio gmt luc co ri o lit lech phai trai' },
    { title: 'Bài 8: Chuyển động quanh Mặt Trời & hệ quả (tr. 122–124)', path: '🌍 Địa lí › Ôn tập Ch.2: Trái Đất › Bài 8', href: 'on-tap-chuong-2-trai-dat-vu-tru.html#b8', cat: 'dia-li', kind: 'lesson', kw: 'bai 8 quay quanh mat troi 4 mua xuan ha thu dong ngay dem dai ngan chi tuyen vong cuc' },
    { title: 'Bài 9: Xác định phương hướng ngoài thực tế (tr. 125–127)', path: '🌍 Địa lí › Ôn tập Ch.2: Trái Đất › Bài 9', href: 'on-tap-chuong-2-trai-dat-vu-tru.html#b9', cat: 'dia-li', kind: 'lesson', kw: 'bai 9 phuong huong ngoai thuc te la ban kim nam cham mat troi moc lan sao bac cuc' },
    { title: 'Bài 10: Cấu tạo của Trái Đất. Các mảng kiến tạo (tr. 129–130)', path: '🌍 Địa lí › Bản đồ 7 Chương › Ch.3 · Địa hình', href: 'ban-do-dia-li-lop-6.html#ch-3', cat: 'dia-li', kind: 'lesson', kw: 'bai 10 cau tao trai dat vo man ti nhan 7 mang kien tao xo vao tach xa' },
    { title: 'Bài 11: Quá trình nội sinh, ngoại sinh & Tạo núi (tr. 131–132)', path: '🌍 Địa lí › Bản đồ 7 Chương › Ch.3 · Địa hình', href: 'ban-do-dia-li-lop-6.html#ch-3', cat: 'dia-li', kind: 'lesson', kw: 'bai 11 noi sinh ngoai sinh tao nui nui gia nui tre uon nep dut gay phong hoa' },
    { title: 'Bài 12: Núi lửa và động đất (tr. 133–134)', path: '🌍 Địa lí › Bản đồ 7 Chương › Ch.3 · Địa hình', href: 'ban-do-dia-li-lop-6.html#ch-3', cat: 'dia-li', kind: 'lesson', kw: 'bai 12 nui lua dung nham mac ma dong dat song than vanh dai lua thai binh duong' },
    { title: 'Bài 13: Các dạng địa hình chính & Khoáng sản (tr. 135–138)', path: '🌍 Địa lí › Bản đồ 7 Chương › Ch.3 · Địa hình', href: 'ban-do-dia-li-lop-6.html#ch-3', cat: 'dia-li', kind: 'lesson', kw: 'bai 13 dia hinh nui doi cao nguyen dong bang khoang san nang luong kim loai phi kim' },
    { title: 'Bài 14: Thực hành đọc lược đồ & lát cắt địa hình (tr. 139–140)', path: '🌍 Địa lí › Bản đồ 7 Chương › Ch.3 · Địa hình', href: 'ban-do-dia-li-lop-6.html#ch-3', cat: 'dia-li', kind: 'lesson', kw: 'bai 14 thuc hanh luoc do dia hinh lat cat duong dong muc thang mau' },
    { title: 'Bài 15: Lớp vỏ khí của Trái Đất. Khí áp và gió (tr. 142–145)', path: '🌍 Địa lí › Bản đồ 7 Chương › Ch.4 · Khí hậu', href: 'ban-do-dia-li-lop-6.html#ch-4', cat: 'dia-li', kind: 'lesson', kw: 'bai 15 lop vo khi khi quyen doi luu binh luu ozon khi ap cao thap gio tin phong tay on doi dong cuc' },
    { title: 'Bài 16: Nhiệt độ không khí. Mây và mưa (tr. 146–149)', path: '🌍 Địa lí › Bản đồ 7 Chương › Ch.4 · Khí hậu', href: 'ban-do-dia-li-lop-6.html#ch-4', cat: 'dia-li', kind: 'lesson', kw: 'bai 16 nhiet do khong khi nhiet ke do cao vi do may mua luong mua vu ke' },
    { title: 'Bài 17: Thời tiết, khí hậu & Biến đổi khí hậu (tr. 150–152)', path: '🌍 Địa lí › Bản đồ 7 Chương › Ch.4 · Khí hậu', href: 'ban-do-dia-li-lop-6.html#ch-4', cat: 'dia-li', kind: 'lesson', kw: 'bai 17 thoi tiet khi hau 5 doi nong on lanh bien doi khi hau nong len toan cau' },
    { title: 'Bài 18: Thực hành phân tích biểu đồ nhiệt độ, lượng mưa (tr. 153–154)', path: '🌍 Địa lí › Bản đồ 7 Chương › Ch.4 · Khí hậu', href: 'ban-do-dia-li-lop-6.html#ch-4', cat: 'dia-li', kind: 'lesson', kw: 'bai 18 thuc hanh bieu do nhiet do luong mua duong do cot xanh' },
    { title: 'Bài 19: Thuỷ quyển và vòng tuần hoàn lớn của nước (tr. 156–157)', path: '🌍 Địa lí › Bản đồ 7 Chương › Ch.5 · Nước', href: 'ban-do-dia-li-lop-6.html#ch-5', cat: 'dia-li', kind: 'lesson', kw: 'bai 19 thuy quyen vong tuan hoan nuoc boc hoi ngung tu mua dong chay' },
    { title: 'Bài 20: Sông và hồ. Nước ngầm và băng hà (tr. 158–162)', path: '🌍 Địa lí › Bản đồ 7 Chương › Ch.5 · Nước', href: 'ban-do-dia-li-lop-6.html#ch-5', cat: 'dia-li', kind: 'lesson', kw: 'bai 20 song ho luu vuc he thong song luu luong nuoc ngam bang ha' },
    { title: 'Bài 21: Biển và đại dương (tr. 163–166)', path: '🌍 Địa lí › Bản đồ 7 Chương › Ch.5 · Nước', href: 'ban-do-dia-li-lop-6.html#ch-5', cat: 'dia-li', kind: 'lesson', kw: 'bai 21 bien dai duong do muoi song bien thuy trieu dong bien nong lanh' },
    { title: 'Bài 22: Lớp đất trên Trái Đất (tr. 168–170)', path: '🌍 Địa lí › Bản đồ 7 Chương › Ch.6 · Đất & Sinh vật', href: 'ban-do-dia-li-lop-6.html#ch-6', cat: 'dia-li', kind: 'lesson', kw: 'bai 22 lop dat tho nhuong thanh phan khoang huu co mun do phi da me' },
    { title: 'Bài 23: Sự sống trên Trái Đất (tr. 171–172)', path: '🌍 Địa lí › Bản đồ 7 Chương › Ch.6 · Đất & Sinh vật', href: 'ban-do-dia-li-lop-6.html#ch-6', cat: 'dia-li', kind: 'lesson', kw: 'bai 23 su song sinh vat da dang sinh hoc thuc vat dong vat' },
    { title: 'Bài 24: Rừng nhiệt đới (tr. 173–174)', path: '🌍 Địa lí › Bản đồ 7 Chương › Ch.6 · Đất & Sinh vật', href: 'ban-do-dia-li-lop-6.html#ch-6', cat: 'dia-li', kind: 'lesson', kw: 'bai 24 rung nhiet doi rung mua nhiet doi rung gio mua nhieu tang cay' },
    { title: 'Bài 25: Sự phân bố các đới thiên nhiên trên Trái Đất (tr. 175–176)', path: '🌍 Địa lí › Bản đồ 7 Chương › Ch.6 · Đất & Sinh vật', href: 'ban-do-dia-li-lop-6.html#ch-6', cat: 'dia-li', kind: 'lesson', kw: 'bai 25 doi thien nhien doi nong doi on hoa doi lanh hoang mac dai nguyen' },
    { title: 'Bài 26: Thực hành tìm hiểu môi trường tự nhiên địa phương (tr. 177–178)', path: '🌍 Địa lí › Bản đồ 7 Chương › Ch.6 · Đất & Sinh vật', href: 'ban-do-dia-li-lop-6.html#ch-6', cat: 'dia-li', kind: 'lesson', kw: 'bai 26 thuc hanh moi truong tu nhien dia phuong' },
    { title: 'Bài 27: Dân số và sự phân bố dân cư trên thế giới (tr. 180–183)', path: '🌍 Địa lí › Bản đồ 7 Chương › Ch.7 · Con người', href: 'ban-do-dia-li-lop-6.html#ch-7', cat: 'dia-li', kind: 'lesson', kw: 'bai 27 dan so mat do dan so phan bo dan cu do thi sieu do thi' },
    { title: 'Bài 28: Mối quan hệ giữa con người và thiên nhiên (tr. 184–186)', path: '🌍 Địa lí › Bản đồ 7 Chương › Ch.7 · Con người', href: 'ban-do-dia-li-lop-6.html#ch-7', cat: 'dia-li', kind: 'lesson', kw: 'bai 28 con nguoi thien nhien tac dong tich cuc tieu cuc o nhiem moi truong' },
    { title: 'Bài 29: Bảo vệ tự nhiên & phát triển bền vững (tr. 187–188)', path: '🌍 Địa lí › Bản đồ 7 Chương › Ch.7 · Con người', href: 'ban-do-dia-li-lop-6.html#ch-7', cat: 'dia-li', kind: 'lesson', kw: 'bai 29 bao ve tu nhien tai nguyen tai tao phat trien ben vung' },
    { title: 'Bài 30: Thực hành con người & thiên nhiên ở địa phương (tr. 189)', path: '🌍 Địa lí › Bản đồ 7 Chương › Ch.7 · Con người', href: 'ban-do-dia-li-lop-6.html#ch-7', cat: 'dia-li', kind: 'lesson', kw: 'bai 30 thuc hanh con nguoi thien nhien dia phuong' }
  ];

  /* Cầu nối liên môn Sử ↔ Địa & Chuyên đề liền mạch */
  var CROSS_LINKS = window.SUBJECT_CROSS_LINKS || {
    'ban-do-lich-su-lop-6.html': { href: 'ban-do-dia-li-lop-6.html#tong-quan', label: '🌍 Cầu nối Địa lí: Sông lớn & 4 Văn minh cổ đại' },
    'ban-do-dia-li-lop-6.html': { href: 'ban-do-lich-su-lop-6.html#tong-quan', label: '🏺 Cầu nối Lịch sử: Địa lí tạo nên 4 Văn minh cổ đại' },
    'on-tap-chuong-1-ban-do.html': { href: 'giai-ma-kinh-vi-do-mui-gio-3d.html', label: '🌐 Thực hành 3D: Kinh–Vĩ độ & 24 Múi giờ' },
    'giai-ma-kinh-vi-do-mui-gio-3d.html': { href: 'on-tap-chuong-1-ban-do.html#b1', label: '🗺️ Ôn tập Chương 1: Bản đồ & Tọa độ' },
    'on-tap-chuong-2-trai-dat-vu-tru.html': { href: 'giai-ma-bon-mua-gan-xa-mat-troi.html', label: '☀️ Giải mã sâu: 4 Mùa & Gần–Xa Mặt Trời' },
    'giai-ma-chi-tuyen-vong-cuc.html': { href: 'giai-ma-bon-mua-gan-xa-mat-troi.html', label: '☀️ Tiếp nối: Giải mã 4 Mùa & Ngày ngắn đêm dài' },
    'giai-ma-bon-mua-gan-xa-mat-troi.html': { href: 'giai-ma-chi-tuyen-vong-cuc.html', label: '🧭 Xem lại gốc: Chí tuyến 23°27′ & Vòng cực 66°33′' }
  };

  /* Tự thu gọn Sidebar trên trang Quả cầu 3D để nhường sân khấu rộng cho 2 Quả Địa Cầu */
  var AUTO_COLLAPSE_PAGES = window.SUBJECT_AUTO_COLLAPSE_PAGES || [
    'giai-ma-kinh-vi-do-mui-gio-3d.html'
  ];

  /* Ánh xạ hash cũ -> hash mới để tương thích ngược 100% */
  var LEGACY_HASH_MAP = {
    'ban-do-dia-li-lop-6.html': {
      '': '#tong-quan',
      '#tab-1': '#tong-quan',
      '#tab-2': '#do-kho',
      '#tab-3': '#danh-muc-31-bai'
    },
    'ban-do-lich-su-lop-6.html': {
      '': '#tong-quan',
      '#tab-1': '#tong-quan',
      '#tab-2': '#quy-luat',
      '#tab-3': '#so-sanh',
      '#tab-4': '#bay-thi',
      '#tab-5': '#quiz',
      '#tab-6': '#tra-cuu-20-bai'
    },
    'on-tap-chuong-1-ban-do.html': {
      '': '#b1'
    },
    'on-tap-chuong-2-trai-dat-vu-tru.html': {
      '': '#b6'
    }
  };

  var doneKeysMap = {};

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

  function escapeHtml(s) {
    return (s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function highlightMatch(text, tokens) {
    if (!tokens || !tokens.length) return escapeHtml(text);
    var orig = String(text || '');
    var chars = Array.from(orig);
    var normChars = chars.map(function (ch) {
      return ch.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
    });
    var normJoined = normChars.join('');
    var marks = new Array(chars.length);
    tokens.forEach(function (tk) {
      if (!tk || tk.length < 2) return;
      var pos = 0;
      while ((pos = normJoined.indexOf(tk, pos)) !== -1) {
        for (var i = pos; i < pos + tk.length && i < marks.length; i++) marks[i] = true;
        pos += tk.length;
      }
    });
    var out = '';
    var inMark = false;
    for (var j = 0; j < chars.length; j++) {
      if (marks[j] && !inMark) { out += '<mark class="khtn-search-hl">'; inMark = true; }
      else if (!marks[j] && inMark) { out += '</mark>'; inMark = false; }
      out += escapeHtml(chars[j]);
    }
    if (inMark) out += '</mark>';
    return out;
  }

  function getProgressAPI() {
    return window.SubjectProgress || window.KHTNProgress || null;
  }

  function getCurrentFile() {
    var path = (window.location.pathname || '').split('/').pop();
    return path || 'index.html';
  }

  function getCanonicalHash(file, rawHash) {
    var h = rawHash || '';
    var map = LEGACY_HASH_MAP[file];
    if (map && Object.prototype.hasOwnProperty.call(map, h)) return map[h];
    return h;
  }

  function splitHref(href) {
    var parts = (href || '').split('#');
    return { file: parts[0], hash: parts[1] ? ('#' + parts[1]) : '' };
  }

  function getProgressBadge(item) {
    var api = getProgressAPI();
    if (item.trackKey && doneKeysMap[item.trackKey]) {
      return '<span class="khtn-tree-done" title="Đã khám phá">✓</span>';
    }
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

  function collectItems(items, out) {
    (items || []).forEach(function (it) {
      out.push(it);
      if (it.children && it.children.length) collectItems(it.children, out);
    });
  }

  function getBranchSummaryMeta(branch) {
    var api = getProgressAPI();
    if (!api) return '';
    var starSum = 0;
    var bestExam = null;
    var seenLesson = {};
    var flat = [];
    collectItems(branch.items, flat);
    flat.forEach(function (item) {
      if (item.lessonId && !seenLesson[item.lessonId] && api.getLessonStars) {
        seenLesson[item.lessonId] = true;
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

  function isNodeActive(node, file, hash) {
    var p = splitHref(node.href);
    if (p.file !== file) return false;
    if (!p.hash) return true;
    return p.hash === hash;
  }

  function findCurrentLocation() {
    var file = getCurrentFile();
    var hash = getCanonicalHash(file, window.location.hash || '');
    if (file === 'index.html') {
      return { branch: null, group: null, item: { title: 'Bản đồ tổng ' + SUBJECT_TITLE, href: 'index.html' } };
    }
    var exact = null;
    var fallback = null;
    SUBJECT_ATLAS.forEach(function (branch) {
      branch.items.forEach(function (item) {
        if (item.children && item.children.length) {
          item.children.forEach(function (child) {
            var cp = splitHref(child.href);
            if (cp.file === file) {
              if (!fallback) fallback = { branch: branch, group: item, item: child };
              if ((cp.hash && cp.hash === hash) || (!cp.hash && !hash)) {
                exact = { branch: branch, group: item, item: child };
              }
            }
          });
        } else {
          var ip = splitHref(item.href);
          if (ip.file === file) {
            if (!fallback) fallback = { branch: branch, group: null, item: item };
            if ((ip.hash && ip.hash === hash) || (!ip.hash && !hash)) {
              exact = { branch: branch, group: null, item: item };
            }
          }
        }
      });
    });
    return exact || fallback || { branch: null, group: null, item: { title: document.title || SUBJECT_TITLE, href: file } };
  }

  /* Xây chuỗi tuần tự cho Bottom Pager (← Trước / Tiếp theo →) */
  function getPagerContext() {
    var file = getCurrentFile();
    if (file === 'index.html') return null;
    var hash = getCanonicalHash(file, window.location.hash || '');
    var loc = findCurrentLocation();
    if (!loc.branch) return null;

    var seq = [];
    if (file === 'ban-do-lich-su-lop-6.html') {
      loc.branch.items.forEach(function (it) {
        if (it.children && it.children.length) {
          it.children.forEach(function (c) { if (!c.excludePager) seq.push(c); });
        } else if (!it.excludePager) {
          seq.push(it);
        }
      });
    } else if (loc.group && loc.group.children && loc.group.children.length) {
      loc.group.children.forEach(function (c) {
        if (!c.excludePager) seq.push(c);
      });
    } else {
      return null;
    }

    var idx = -1;
    for (var i = 0; i < seq.length; i++) {
      if (isNodeActive(seq[i], file, hash)) { idx = i; break; }
    }
    if (idx === -1) {
      if (hash === '#all' && seq.length) {
        return { prev: seq[seq.length - 1], next: seq[0] };
      }
      return null;
    }
    return {
      prev: idx > 0 ? seq[idx - 1] : null,
      next: idx < seq.length - 1 ? seq[idx + 1] : null
    };
  }

  function isCurrentEcoSubject(sub) {
    if (sub.slug === CURRENT_SUBJECT_SLUG) return true;
    return normalizeVi(CURRENT_SUBJECT_SLUG).replace(/\s+/g, '-') === normalizeVi(sub.slug).replace(/\s+/g, '-');
  }

  function renderSubgroupHTML(item, openSubKeys, file, hash) {
    var isOpen = !!openSubKeys[item.key];
    var hasActive = item.children.some(function (c) { return isNodeActive(c, file, hash); });

    var html =
      '<div class="khtn-tree-subgroup ' + (isOpen ? 'is-open ' : '') + (hasActive ? 'has-active' : '') + '" data-subgroup="' + item.key + '">' +
        '<div class="khtn-tree-subrow">' +
          '<button type="button" class="khtn-tree-subtoggle" data-toggle-subgroup="' + item.key + '" aria-expanded="' + (isOpen ? 'true' : 'false') + '" aria-label="Mở hoặc thu gọn ' + escapeHtml(item.title) + '">' +
            '<span class="khtn-branch-chevron" aria-hidden="true">' + SVG_CHEVRON + '</span>' +
          '</button>' +
          '<a href="' + item.href + '" data-atlas-link="' + item.href + '" class="khtn-tree-sublink ' + (hasActive && !isOpen ? 'is-active' : '') + '">' +
            '<span class="truncate">' + item.title + '</span>' +
            getProgressBadge(item) +
          '</a>' +
        '</div>' +
        '<div class="khtn-tree-subchildren ' + (isOpen ? '' : 'hidden') + '">';

    item.children.forEach(function (child) {
      var active = isNodeActive(child, file, hash);
      html +=
        '<a href="' + child.href + '" data-atlas-link="' + child.href + '" class="khtn-tree-subleaf ' + (active ? 'is-active' : '') + '"' + (active ? ' aria-current="page"' : '') + '>' +
          '<span class="truncate">' + child.title + '</span>' +
          getProgressBadge(child) +
        '</a>';
    });

    html += '</div></div>';
    return html;
  }

  function renderBranchHTML(branch, openKeys, openSubKeys, file, hash) {
    var isOpen = !!openKeys[branch.key];
    var hasActive = branch.items.some(function (it) {
      if (it.children && it.children.length) {
        return it.children.some(function (c) { return isNodeActive(c, file, hash); });
      }
      return isNodeActive(it, file, hash);
    });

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
      if (item.children && item.children.length) {
        html += renderSubgroupHTML(item, openSubKeys, file, hash);
      } else {
        var active = isNodeActive(item, file, hash);
        html +=
          '<a href="' + item.href + '" data-atlas-link="' + item.href + '" class="khtn-tree-leaf ' + (active ? 'is-active' : '') + '"' + (active ? ' aria-current="page"' : '') + '>' +
            '<span class="truncate">' + item.title + '</span>' +
            getProgressBadge(item) +
          '</a>';
      }
    });

    html += '</div></div>';
    return html;
  }

  function renderSidebarHTML(openKeys, openSubKeys, projectsOpen) {
    var file = getCurrentFile();
    var hash = getCanonicalHash(file, window.location.hash || '');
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
        '<button type="button" id="atlasSidebarSearchBtn" class="khtn-sidebar-search" aria-label="Tìm nhanh chương, bài học (Ctrl+K)">' +
          '<span class="flex items-center gap-2 truncate">' + SVG_SEARCH + '<span>Tìm chương, 51 bài...</span></span>' +
          '<span class="khtn-sidebar-kbd">Ctrl K</span>' +
        '</button>' +
      '</div>' +
      '<nav class="khtn-sidebar-nav" aria-label="Cây tri thức ' + SUBJECT_TITLE + '">' +
        '<div class="khtn-tree-section-label">Tổng quan môn học</div>' +
        '<a href="index.html" class="khtn-tree-home ' + (isHome ? 'is-active' : '') + '"' + (isHome ? ' aria-current="page"' : '') + '>' +
          '<span class="truncate">🏠 Bản đồ tổng Sử – Địa 6</span>' +
          (summary && summary.totalStars > 0 ? '<span class="khtn-tree-badge">⭐' + summary.totalStars + '</span>' : '') +
        '</a>';

    coreBranches.forEach(function (branch) { html += renderBranchHTML(branch, openKeys, openSubKeys, file, hash); });

    if (subjectBranches.length) {
      html += '<div class="khtn-tree-section-label">2 Phân môn · 12 Chương</div>';
      subjectBranches.forEach(function (branch) { html += renderBranchHTML(branch, openKeys, openSubKeys, file, hash); });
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

  /* Breadcrumb 4 tầng sống động (gọn sắc nét: Sử – Địa 6 / 🌍 Địa lí / Bản đồ 7 Chương / Ch.4 · Khí hậu) */
  function shortBranchLabel(branch) {
    if (!branch) return '';
    if (branch.key === 'lich-su') return '🏺 Lịch sử';
    if (branch.key === 'dia-li') return '🌍 Địa lí';
    return branch.icon + ' ' + branch.title.replace(/\s*\([^)]*\)/g, '');
  }

  function shortGroupLabel(group) {
    if (!group) return '';
    return group.title.replace(/\s*\([^)]*\)/g, '').trim();
  }

  function renderTopBreadcrumbHTML() {
    var loc = findCurrentLocation();
    var file = getCurrentFile();
    var parts = ['<a href="index.html" class="khtn-bc-link khtn-bc-root">' + SUBJECT_SHORT + '</a>'];
    if (loc.branch) {
      parts.push('<span class="khtn-bc-sep khtn-bc-sep-mid" aria-hidden="true">/</span>');
      parts.push('<span class="khtn-bc-branch">' + shortBranchLabel(loc.branch) + '</span>');
    }
    if (loc.group && loc.item && loc.group.title !== loc.item.title) {
      parts.push('<span class="khtn-bc-sep khtn-bc-sep-mid" aria-hidden="true">/</span>');
      parts.push('<a href="' + loc.group.href + '" data-atlas-link="' + loc.group.href + '" class="khtn-bc-link khtn-bc-branch">' + shortGroupLabel(loc.group) + '</a>');
    }
    if (loc.item && file !== 'index.html') {
      parts.push('<span class="khtn-bc-sep khtn-bc-sep-last" aria-hidden="true">/</span>');
      parts.push('<span class="khtn-bc-current">' + loc.item.title + '</span>');
    } else if (file === 'index.html') {
      parts.push('<span class="khtn-bc-sep khtn-bc-sep-last" aria-hidden="true">/</span>');
      parts.push('<span class="khtn-bc-current">Bản đồ tổng</span>');
    }
    return parts.join('');
  }

  /* Xây chỉ mục tìm kiếm 3 tầng: Cây Tri Thức (~40 nút) + 51 Bài học SGK + 5 Môn 6A03 */
  function buildSearchItems() {
    var all = [
      {
        title: '🏠 Bản đồ tổng ' + SUBJECT_TITLE,
        path: 'Cổng môn học · Mindmap Sử – Địa 6',
        href: 'index.html',
        cat: 'all',
        kind: 'tree',
        kindLabel: '🏠 Cổng môn',
        priority: 30,
        searchTitle: normalizeVi('Ban do tong ' + SUBJECT_TITLE),
        searchAll: normalizeVi('cong ban do tong mindmap trang chu lich su dia li 6')
      }
    ];

    SUBJECT_ATLAS.forEach(function (b) {
      b.items.forEach(function (it) {
        if (it.children && it.children.length) {
          it.children.forEach(function (c) {
            var k = c.kind || (c.progType ? 'quiz' : 'tree');
            all.push({
              title: c.title,
              path: b.icon + ' ' + b.title + ' › ' + it.title,
              href: c.href,
              cat: b.key,
              kind: k,
              kindLabel: k === 'quiz' ? '🏆 Quiz' : (k === 'lab' ? '🔬 Mô phỏng' : '🌳 Cây tri thức'),
              priority: 40,
              searchTitle: normalizeVi(c.title),
              searchAll: normalizeVi(b.title + ' ' + it.title + ' ' + c.title + ' ' + (c.keywords || '') + ' ' + (it.keywords || ''))
            });
          });
        } else {
          var k2 = it.kind || (it.progType ? 'quiz' : 'tree');
          all.push({
            title: it.title,
            path: b.icon + ' ' + b.title,
            href: it.href,
            cat: b.key,
            kind: k2,
            kindLabel: k2 === 'quiz' ? '🏆 Quiz' : '🌳 Cây tri thức',
            priority: 38,
            searchTitle: normalizeVi(it.title),
            searchAll: normalizeVi(b.title + ' ' + it.title + ' ' + (it.keywords || ''))
          });
        }
      });
    });

    SEARCH_LESSONS_INDEX.forEach(function (ls) {
      all.push({
        title: ls.title,
        path: ls.path,
        href: ls.href,
        cat: ls.cat,
        kind: 'lesson',
        kindLabel: '📖 Bài SGK',
        priority: 22,
        searchTitle: normalizeVi(ls.title),
        searchAll: normalizeVi(ls.title + ' ' + ls.path + ' ' + (ls.kw || ''))
      });
    });

    ECOSYSTEM_6A03.forEach(function (sub) {
      if (!isCurrentEcoSubject(sub)) {
        all.push({
          title: sub.icon + ' Chuyển sang môn ' + sub.title,
          path: 'Hệ sinh thái 5 Môn lớp 6A03',
          href: sub.href,
          cat: 'eco',
          kind: 'eco',
          kindLabel: '🧭 Môn 6A03',
          priority: 10,
          searchTitle: normalizeVi(sub.title),
          searchAll: normalizeVi('mon hoc 6a03 ' + sub.title + ' ' + sub.slug)
        });
      }
    });

    return all;
  }

  function scoreSearchItem(it, tokens, fullNorm) {
    if (!tokens.length) return it.priority;
    for (var i = 0; i < tokens.length; i++) {
      if (it.searchAll.indexOf(tokens[i]) === -1) return -1;
    }
    var score = it.priority;
    if (it.searchTitle === fullNorm) score += 150;
    else if (it.searchTitle.indexOf(fullNorm) === 0) score += 110;
    else if (it.searchTitle.indexOf(fullNorm) !== -1) score += 75;
    tokens.forEach(function (tk) {
      if (it.searchTitle.indexOf(tk) === 0) score += 35;
      else if (it.searchTitle.indexOf(' ' + tk) !== -1) score += 28;
      else if (it.searchTitle.indexOf(tk) !== -1) score += 16;
      else score += 6;
    });
    return score;
  }

  function mountAtlas() {
    if (document.getElementById('khtnAtlasSidebar')) return;
    var mainEl = document.querySelector('main');
    if (!mainEl) return;

    var file = getCurrentFile();
    var loc = findCurrentLocation();
    var openKeys = {};
    var openSubKeys = {};

    function ensureActiveBranchesOpen() {
      var curLoc = findCurrentLocation();
      if (curLoc.branch) {
        openKeys[curLoc.branch.key] = true;
      } else {
        SUBJECT_ATLAS.forEach(function (b) { openKeys[b.key] = true; });
      }
      if (curLoc.group && curLoc.group.key) {
        openSubKeys[curLoc.group.key] = true;
      }
    }
    ensureActiveBranchesOpen();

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
    sidebar.innerHTML = renderSidebarHTML(openKeys, openSubKeys, projectsOpen);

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

    /* Thanh định vị gọn riêng cho Mobile (< 1024px) */
    var mobileNodeBar = null;
    if (file !== 'index.html') {
      mobileNodeBar = document.createElement('div');
      mobileNodeBar.id = 'khtnMobileNodeBar';
      mobileNodeBar.className = 'khtn-mobile-node-bar';
      mainEl.insertBefore(mobileNodeBar, mainEl.firstChild);
    }

    var cross = CROSS_LINKS[file];
    if (cross) {
      var crossWrap = document.createElement('div');
      crossWrap.className = 'khtn-cross-strip';
      crossWrap.innerHTML = '<a href="' + cross.href + '" class="khtn-bc-cross">' + cross.label + ' →</a>';
      if (mobileNodeBar && mobileNodeBar.nextSibling) {
        mainEl.insertBefore(crossWrap, mobileNodeBar.nextSibling);
      } else {
        mainEl.insertBefore(crossWrap, mainEl.firstChild);
      }
    }

    /* Thanh chuyển Tiếp/Trước ở đáy bài (Anti-Pogo-Sticking) */
    var pagerEl = null;
    if (file !== 'index.html') {
      pagerEl = document.createElement('nav');
      pagerEl.id = 'khtnAtlasPager';
      pagerEl.className = 'khtn-atlas-pager hidden';
      pagerEl.setAttribute('aria-label', 'Chuyển nhanh sang mục trước hoặc tiếp theo');
      mainEl.appendChild(pagerEl);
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
        searchBtn.setAttribute('aria-label', 'Tìm nhanh chương, bài học (Ctrl+K)');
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
      if (open) scrollActiveLeafIntoView();
    }

    function scrollActiveLeafIntoView() {
      setTimeout(function () {
        var act = sidebar.querySelector('.khtn-tree-subleaf.is-active, .khtn-tree-leaf.is-active');
        if (act && act.scrollIntoView) {
          try { act.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { act.scrollIntoView(false); }
        }
      }, 40);
    }

    /* Điều hướng thống nhất Atlas v3.0 (dùng chung cho Sidebar, Breadcrumb, Pager & Smart Search) */
    function navigateToHref(href, opts) {
      var p = splitHref(href);
      var curFile = getCurrentFile();
      if (p.file === curFile && p.hash) {
        var targetHash = getCanonicalHash(curFile, p.hash);
        if (history.replaceState) {
          try { history.replaceState(null, '', targetHash); } catch (e) { window.location.hash = targetHash; }
        } else {
          window.location.hash = targetHash;
        }
        if (typeof window.onAtlasRoute === 'function') {
          window.onAtlasRoute(targetHash, opts || {});
        } else if (/^#tab-(\d+)$/.test(p.hash) && typeof window.switchTab === 'function') {
          window.switchTab(Number(p.hash.replace('#tab-', '')));
        }
        toggleMobileDrawer(false);
        ensureActiveBranchesOpen();
        refreshAtlasActive();
        scrollActiveLeafIntoView();
        if (!opts || opts.scrollTop !== false) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return true;
      }
      toggleMobileDrawer(false);
      window.location.href = href;
      return false;
    }

    function renderMobileNodeBar() {
      if (!mobileNodeBar) return;
      var curLoc = findCurrentLocation();
      var subText = curLoc.group ? curLoc.group.title : (curLoc.branch ? curLoc.branch.title : SUBJECT_TITLE);
      var curTitle = curLoc.item ? curLoc.item.title : SUBJECT_TITLE;
      mobileNodeBar.innerHTML =
        '<div class="khtn-mobile-node-info">' +
          '<span class="khtn-mobile-node-sub">' + escapeHtml(subText) + '</span>' +
          '<span class="khtn-mobile-node-title">' + escapeHtml(curTitle) + '</span>' +
        '</div>' +
        '<button type="button" id="khtnMobileTreeOpen" class="khtn-mobile-node-btn" aria-label="Mở Cây Tri Thức để đổi mục">🌳 Đổi mục</button>';
      var btn = document.getElementById('khtnMobileTreeOpen');
      if (btn) btn.addEventListener('click', function () { toggleMobileDrawer(true); });
    }

    function renderBottomPager() {
      if (!pagerEl) return;
      var ctx = getPagerContext();
      if (!ctx || (!ctx.prev && !ctx.next)) {
        pagerEl.classList.add('hidden');
        pagerEl.innerHTML = '';
        return;
      }
      pagerEl.classList.remove('hidden');
      var prevHtml = ctx.prev
        ? '<a href="' + ctx.prev.href + '" data-atlas-link="' + ctx.prev.href + '" class="khtn-pager-btn is-prev">' +
            '<span class="khtn-pager-label">← Mục trước</span>' +
            '<span class="khtn-pager-title">' + escapeHtml(ctx.prev.title) + '</span>' +
          '</a>'
        : '<span class="khtn-pager-spacer"></span>';
      var nextHtml = ctx.next
        ? '<a href="' + ctx.next.href + '" data-atlas-link="' + ctx.next.href + '" class="khtn-pager-btn is-next">' +
            '<span class="khtn-pager-label">Tiếp theo →</span>' +
            '<span class="khtn-pager-title">' + escapeHtml(ctx.next.title) + '</span>' +
          '</a>'
        : '<span class="khtn-pager-spacer"></span>';
      pagerEl.innerHTML = prevHtml + nextHtml;
      bindAtlasLinks(pagerEl);
    }

    function bindAtlasLinks(root) {
      if (!root) return;
      root.querySelectorAll('[data-atlas-link]').forEach(function (a) {
        a.addEventListener('click', function (e) {
          var href = a.getAttribute('data-atlas-link') || '';
          var p = splitHref(href);
          if (p.file === getCurrentFile() && p.hash) {
            e.preventDefault();
            navigateToHref(href);
          } else {
            toggleMobileDrawer(false);
          }
        });
      });
    }

    /* Smart Search Modal v3.0 (Multi-Token + Ranking + Filters + Keyboard ↑↓Enter) */
    function openSearchModal() {
      var modal = document.getElementById('khtnSearchModal');
      if (!modal) {
        modal = document.createElement('div');
        modal.id = 'khtnSearchModal';
        modal.className = 'khtn-search-modal';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-label', 'Tìm nhanh chương, bài học ' + SUBJECT_TITLE);
        modal.innerHTML =
          '<div class="khtn-search-backdrop" data-close-search="1"></div>' +
          '<div class="khtn-search-dialog">' +
            '<div class="khtn-search-head">' +
              SVG_SEARCH +
              '<input id="khtnSearchInput" type="search" placeholder="Gõ tên chương, số bài (VD: bai 7 mui gio, khi hau, hai ba trung)..." autocomplete="off" />' +
              '<button type="button" data-close-search="1" class="khtn-sidebar-icon-btn" aria-label="Đóng tìm kiếm">' + SVG_CLOSE + '</button>' +
            '</div>' +
            '<div class="khtn-search-filters" role="group" aria-label="Lọc nhanh kết quả">' +
              '<button type="button" class="khtn-search-chip is-active" data-sfilter="all">Tất cả</button>' +
              '<button type="button" class="khtn-search-chip" data-sfilter="lich-su">🏺 Lịch sử</button>' +
              '<button type="button" class="khtn-search-chip" data-sfilter="dia-li">🌍 Địa lí</button>' +
              '<button type="button" class="khtn-search-chip" data-sfilter="interactive">🔬 Mô phỏng &amp; Quiz</button>' +
            '</div>' +
            '<div id="khtnSearchResults" class="khtn-search-results"></div>' +
            '<div class="khtn-search-foot">' +
              '<span id="khtnSearchMeta">Tìm trong toàn bộ Cây Tri Thức &amp; 51 bài SGK</span>' +
              '<span class="hidden sm:inline">↑↓ Chọn · Enter Mở · Esc Đóng</span>' +
            '</div>' +
          '</div>';
        document.body.appendChild(modal);

        var allItems = buildSearchItems();
        var activeFilter = 'all';
        var selectedIdx = 0;
        var currentList = [];

        modal.addEventListener('click', function (e) {
          if (e.target && e.target.closest('[data-close-search]')) closeSearchModal();
        });

        modal.querySelectorAll('[data-sfilter]').forEach(function (chip) {
          chip.addEventListener('click', function () {
            activeFilter = chip.getAttribute('data-sfilter') || 'all';
            modal.querySelectorAll('[data-sfilter]').forEach(function (c) {
              c.classList.toggle('is-active', c === chip);
            });
            selectedIdx = 0;
            renderResults(inp.value);
            inp.focus();
          });
        });

        var inp = document.getElementById('khtnSearchInput');

        function updateSelectionUI() {
          var box = document.getElementById('khtnSearchResults');
          if (!box) return;
          var nodes = box.querySelectorAll('.khtn-search-item');
          nodes.forEach(function (el, idx) {
            var isSel = (idx === selectedIdx);
            el.classList.toggle('is-selected', isSel);
            if (isSel && el.scrollIntoView) {
              try { el.scrollIntoView({ block: 'nearest' }); } catch (e) {}
            }
          });
        }

        function triggerItem(it) {
          closeSearchModal();
          navigateToHref(it.href);
        }

        function renderResults(q) {
          var norm = normalizeVi(q);
          var tokens = norm ? norm.split(' ').filter(Boolean) : [];
          var scored = [];
          allItems.forEach(function (it) {
            if (activeFilter === 'lich-su' && it.cat !== 'lich-su') return;
            if (activeFilter === 'dia-li' && it.cat !== 'dia-li') return;
            if (activeFilter === 'interactive' && it.kind !== 'lab' && it.kind !== 'quiz') return;
            var sc = scoreSearchItem(it, tokens, norm);
            if (sc >= 0) scored.push({ item: it, score: sc });
          });
          scored.sort(function (a, b) { return b.score - a.score; });

          var cap = tokens.length ? 16 : 10;
          currentList = scored.slice(0, cap).map(function (x) { return x.item; });
          if (selectedIdx >= currentList.length) selectedIdx = 0;

          var meta = document.getElementById('khtnSearchMeta');
          if (meta) {
            meta.textContent = tokens.length
              ? ('Tìm thấy ' + scored.length + ' kết quả khớp')
              : ('Đang lập chỉ mục ' + allItems.length + ' mục (Cây Tri Thức + 51 bài SGK)');
          }

          var box = document.getElementById('khtnSearchResults');
          if (!currentList.length) {
            box.innerHTML = '<div class="p-6 text-center khtn-muted text-base">Không thấy bài khớp — thử gõ ngắn hơn (VD: <strong>khi hau</strong>, <strong>bai 7</strong>, <strong>hai ba trung</strong>) nhé!</div>';
            return;
          }

          box.innerHTML = currentList.map(function (it, idx) {
            return '<a href="' + it.href + '" class="khtn-search-item ' + (idx === selectedIdx ? 'is-selected' : '') + '" data-sidx="' + idx + '">' +
              '<div class="khtn-search-item-main">' +
                '<span class="khtn-search-item-title">' + highlightMatch(it.title, tokens) + '</span>' +
                '<span class="khtn-search-path">' + highlightMatch(it.path, tokens) + '</span>' +
              '</div>' +
              '<span class="khtn-search-kind">' + it.kindLabel + '</span>' +
            '</a>';
          }).join('');

          box.querySelectorAll('[data-sidx]').forEach(function (a) {
            a.addEventListener('mouseenter', function () {
              selectedIdx = Number(a.getAttribute('data-sidx')) || 0;
              updateSelectionUI();
            });
            a.addEventListener('click', function (e) {
              e.preventDefault();
              var idx = Number(a.getAttribute('data-sidx')) || 0;
              if (currentList[idx]) triggerItem(currentList[idx]);
            });
          });
        }

        inp.addEventListener('input', function () {
          selectedIdx = 0;
          renderResults(inp.value);
        });

        inp.addEventListener('keydown', function (e) {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (currentList.length) {
              selectedIdx = (selectedIdx + 1) % currentList.length;
              updateSelectionUI();
            }
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (currentList.length) {
              selectedIdx = (selectedIdx - 1 + currentList.length) % currentList.length;
              updateSelectionUI();
            }
          } else if (e.key === 'Enter') {
            if (currentList[selectedIdx]) {
              e.preventDefault();
              triggerItem(currentList[selectedIdx]);
            }
          }
        });

        modal._render = renderResults;
        modal._resetFilter = function () {
          activeFilter = 'all';
          selectedIdx = 0;
          modal.querySelectorAll('[data-sfilter]').forEach(function (c) {
            c.classList.toggle('is-active', c.getAttribute('data-sfilter') === 'all');
          });
        };
      }
      modal.classList.add('is-open');
      var input = document.getElementById('khtnSearchInput');
      if (input) {
        input.value = '';
        if (modal._resetFilter) modal._resetFilter();
        if (modal._render) modal._render('');
        setTimeout(function () { input.focus(); }, 30);
      }
    }

    function closeSearchModal() {
      var modal = document.getElementById('khtnSearchModal');
      if (modal) modal.classList.remove('is-open');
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

      sidebar.querySelectorAll('[data-toggle-subgroup]').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
          e.preventDefault();
          e.stopPropagation();
          var key = btn.getAttribute('data-toggle-subgroup');
          openSubKeys[key] = !openSubKeys[key];
          var grp = btn.closest('.khtn-tree-subgroup');
          var kids = grp.querySelector('.khtn-tree-subchildren');
          grp.classList.toggle('is-open', openSubKeys[key]);
          kids.classList.toggle('hidden', !openSubKeys[key]);
          btn.setAttribute('aria-expanded', openSubKeys[key] ? 'true' : 'false');
        });
      });

      bindAtlasLinks(sidebar);
    }

    function refreshAtlasActive() {
      sidebar.innerHTML = renderSidebarHTML(openKeys, openSubKeys, projectsOpen);
      bindSidebarEvents();
      setCollapsed(shell.classList.contains('is-collapsed'), false);
      if (topBreadcrumbEl) {
        topBreadcrumbEl.innerHTML = renderTopBreadcrumbHTML();
        bindAtlasLinks(topBreadcrumbEl);
      }
      renderMobileNodeBar();
      renderBottomPager();
    }

    backdrop.addEventListener('click', function () { toggleMobileDrawer(false); });
    bindSidebarEvents();
    if (topBreadcrumbEl) bindAtlasLinks(topBreadcrumbEl);
    renderMobileNodeBar();
    renderBottomPager();
    scrollActiveLeafIntoView();

    window.addEventListener('hashchange', function () {
      var curFile = getCurrentFile();
      var targetHash = getCanonicalHash(curFile, window.location.hash || '');
      if (typeof window.onAtlasRoute === 'function') {
        window.onAtlasRoute(targetHash, { fromHashChange: true });
      }
      ensureActiveBranchesOpen();
      refreshAtlasActive();
      scrollActiveLeafIntoView();
    });

    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearchModal(); }
      else if (e.key === 'Escape') { closeSearchModal(); toggleMobileDrawer(false); }
    });

    window.SubjectAtlas = window.KHTNAtlas = {
      refresh: refreshAtlasActive,
      openSearch: openSearchModal,
      toggleSidebar: function () { setCollapsed(!shell.classList.contains('is-collapsed'), true); },
      setRoute: function (hash, opts) {
        var curFile = getCurrentFile();
        var clean = hash && hash.charAt(0) === '#' ? hash : ('#' + (hash || ''));
        var targetHash = getCanonicalHash(curFile, clean);
        if (history.replaceState) {
          try { history.replaceState(null, '', targetHash); } catch (e) { window.location.hash = targetHash; }
        } else {
          window.location.hash = targetHash;
        }
        ensureActiveBranchesOpen();
        refreshAtlasActive();
        scrollActiveLeafIntoView();
        if (opts && opts.scrollTop) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      },
      setDoneKeys: function (keys) {
        doneKeysMap = {};
        (keys || []).forEach(function (k) { doneKeysMap[k] = true; });
        refreshAtlasActive();
      },
      navigate: navigateToHref
    };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountAtlas);
  else mountAtlas();
})();
