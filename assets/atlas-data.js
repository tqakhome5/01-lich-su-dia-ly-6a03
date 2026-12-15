/**
 * assets/atlas-data.js — Cấu Hình Cây Tri Thức & Chỉ Mục 51 Bài SGK (Lịch sử & Địa lí 6)
 * Chuẩn Atlas v3.1 Data-Driven (tương tự sidebars.js của Meta Docusaurus):
 * Tách sạch dữ liệu riêng của môn học khỏi động cơ dùng chung assets/atlas-nav.js.
 */
window.SUBJECT_ATLAS_CONFIG = {
  subjectTitle: 'Lịch sử & Địa lí 6',
  subjectShort: 'Sử – Địa 6',
  subjectClass: 'Lớp 6A03',
  currentSlug: 'lich-su-dia-ly-6',
  storagePrefix: 'lsdl6',
  homeLabel: '🏠 Bản đồ tổng Sử – Địa 6',
  sectionLabel: '2 Phân môn · 12 Chương',
  searchPlaceholder: 'Tìm chương, 51 bài...',
  searchModalPlaceholder: 'Gõ tên chương, số bài (VD: bai 7 mui gio, khi hau, hai ba trung)...',
  searchFootHint: 'Cây Tri Thức + 51 bài SGK',
  searchFilters: [
    { key: 'all', label: 'Tất cả' },
    { key: 'lich-su', label: '🏺 Lịch sử' },
    { key: 'dia-li', label: '🌍 Địa lí' },
    { key: 'interactive', label: '🔬 Mô phỏng & Quiz' }
  ],
  branchShortTitles: {
    'hk1-on-tap': '🎯 Ôn thi HK1',
    'lich-su': '🏺 Lịch sử',
    'dia-li': '🌍 Địa lí'
  },
  flattenPagerFiles: ['ban-do-lich-su-lop-6.html', 'on-tap-hk1.html'],

  /* Cây Tri Thức Hợp Nhất 4 Tầng */
  atlas: [
    {
      key: 'hk1-on-tap',
      section: 'core',
      title: 'Ôn thi Học kì I (Đề cương 6A03)',
      icon: '🎯',
      accent: 'var(--accent)',
      items: [
        { title: '🎯 Chiến lược & 4 Nguyên lý gốc', href: 'on-tap-hk1.html#tong-quan', trackKey: 'hk1-tq', keywords: 'on thi hoc ki 1 hk1 de cuong chien luoc 4 nguyen ly goc kiem chung hieu loi' },
        { title: '🏺 Sử · Ma trận 4 Văn minh', href: 'on-tap-hk1.html#su-he-thong', trackKey: 'hk1-su-ht', keywords: 'lich su hk1 ma tran 4 van minh ai cap luong ha an do trung quoc hy lap la ma vac na ha thuong chu' },
        { title: '📝 Sử · Luyện Đề cương (TN · Đ/S)', href: 'on-tap-hk1.html#su-luyen-tap', trackKey: 'hk1-su-lt', lessonId: 'hk1-his', keywords: 'de cuong lich su hk1 trac nghiem dung sai dien khuyet song nin luong ha nho giao kinh thi', kind: 'quiz' },
        { title: '🌍 Địa · Tự quay & Quanh Mặt Trời', href: 'on-tap-hk1.html#dia-he-thong', trackKey: 'hk1-dia-ht', keywords: 'dia li hk1 tu quay quanh truc quay quanh mat troi 66 33 co ri o lit 24 mui gio 22 6 22 12', kind: 'lab' },
        { title: '🧭 Địa · Luyện Đề cương Ch.2', href: 'on-tap-hk1.html#dia-luyen-tap', trackKey: 'hk1-dia-lt', lessonId: 'hk1-geo', keywords: 'de cuong dia li hk1 trac nghiem dung sai dien khuyet ngay dem luan phien 24 khu vuc gio ben phai ben trai mua ha', kind: 'quiz' },
        { title: '✍️ Tự luận Ăn trọn 40% (8 câu)', href: 'on-tap-hk1.html#tu-luan', trackKey: 'hk1-tl', keywords: 'tu luan hk1 40 phan tram thanh tuu hy lap la ma an do trung quoc bao ton di san chuyen dong trai dat' },
        { title: '🏆 Thi thử Tổng hợp 20 câu (10đ)', href: 'on-tap-hk1.html#thi-thu', trackKey: 'hk1-exam', progType: 'exam-hk1', keywords: 'thi thu tong hop hk1 20 cau thang 10 lam lai cau sai checklist phong thi', kind: 'quiz' }
      ]
    },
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
        { title: '⚙️ 6 Quy luật & Sự thật', href: 'ban-do-lich-su-lop-6.html#quy-luat', trackKey: 'his-quyluat', keywords: 'quy luat nguyen ly nhan qua su that thu vi song lon van minh sat dong', lessonId: 'lichsu-nguyenly' },
        { title: '📊 4 Ma trận So sánh', href: 'ban-do-lich-su-lop-6.html#so-sanh', trackKey: 'his-sosanh', keywords: 'ma tran so sanh ai cap luong ha an do trung quoc hy lap la ma van lang au lac bac thuoc cham pa phu nam' },
        { title: '🪤 Top 10 Bẫy đề thi', href: 'ban-do-lich-su-lop-6.html#bay-thi', trackKey: 'his-baythi', keywords: 'bay de thi hay nham 10 diem tcn cn khuc thua du ngo quyen van lang au lac' },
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
            { title: '📊 Độ khó & 3 Điểm dễ nhầm', href: 'ban-do-dia-li-lop-6.html#do-kho', trackKey: 'geo-dokho', keywords: 'do kho nut that 3 diem de nham co ri o lit mui gio 4 mua khi ap' },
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
            { title: 'Bài 1 · Kinh–Vĩ tuyến & Tọa độ', href: 'on-tap-chuong-1-ban-do.html#b1', trackKey: 'c1-b1', keywords: 'bai 1 kinh tuyen vi tuyen goc greenwich xich dao toa do dia li' },
            { title: 'Bài 2 · Lưới & 8 Phương hướng', href: 'on-tap-chuong-1-ban-do.html#b2', trackKey: 'c1-b2', keywords: 'bai 2 ban do luoi kinh vi tuyen 8 phuong huong dong tay nam bac' },
            { title: 'Bài 3 · Tỉ lệ bản đồ', href: 'on-tap-chuong-1-ban-do.html#b3', trackKey: 'c1-b3', keywords: 'bai 3 ti le ban do ti le so ti le thuoc tinh khoang cach thuc te gach 5 so 0' },
            { title: 'Bài 4 · Kí hiệu & Đường đi', href: 'on-tap-chuong-1-ban-do.html#b4', trackKey: 'c1-b4', keywords: 'bai 4 ki hieu diem duong vung bang chu giai tim duong di' },
            { title: 'Bài 5 · Lược đồ trí nhớ', href: 'on-tap-chuong-1-ban-do.html#b5', trackKey: 'c1-b5', keywords: 'bai 5 luoc do tri nho moc khong gian tu nha den truong' },
            { title: '🏆 Trắc nghiệm Ch.1 (10 câu)', href: 'on-tap-chuong-1-ban-do.html#quiz', trackKey: 'c1-quiz', keywords: 'trac nghiem quiz 10 cau chuong 1 ban do', kind: 'quiz' },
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
            { title: 'Bài 6 · Hệ Mặt Trời', href: 'on-tap-chuong-2-trai-dat-vu-tru.html#b6', trackKey: 'c2-b6', keywords: 'bai 6 trai dat trong he mat troi 8 hanh tinh thuy kim trai hoa moc tho thien hai' },
            { title: 'Bài 7 · Tự quay & Múi giờ', href: 'on-tap-chuong-2-trai-dat-vu-tru.html#b7', trackKey: 'c2-b7', keywords: 'bai 7 tu quay quanh truc ngay dem 24 mui gio gmt luc co ri o lit lech huong' },
            { title: 'Bài 8 · Quay quanh Mặt Trời', href: 'on-tap-chuong-2-trai-dat-vu-tru.html#b8', trackKey: 'c2-b8', keywords: 'bai 8 quay quanh mat troi 4 mua xuan ha thu dong ngay dem dai ngan chi tuyen vong cuc' },
            { title: 'Bài 9 · La bàn & Phương hướng', href: 'on-tap-chuong-2-trai-dat-vu-tru.html#b9', trackKey: 'c2-b9', keywords: 'bai 9 xac dinh phuong huong ngoai thuc te la ban 360 do mat troi sao bac cuc' },
            { title: '🏆 Trắc nghiệm Ch.2 (10 câu)', href: 'on-tap-chuong-2-trai-dat-vu-tru.html#quiz', trackKey: 'c2-quiz', keywords: 'trac nghiem quiz 10 cau chuong 2 trai dat', kind: 'quiz' },
            { title: '📚 Xem tất cả (In / Chép vở)', href: 'on-tap-chuong-2-trai-dat-vu-tru.html#all', keywords: 'xem tat ca in chep vo chuong 2 trai dat', excludePager: true }
          ]
        },
        {
          key: 'dia-li-lab',
          title: '🔬 Phòng Thí Nghiệm Trực Quan',
          href: 'giai-ma-chi-tuyen-vong-cuc.html',
          keywords: 'phong thi nghiem mo phong truc quan 3d svg den pin 4 mua mui gio',
          children: [
            { title: '🌟 Chí tuyến & Vòng cực', href: 'giai-ma-chi-tuyen-vong-cuc.html', trackKey: 'lab-chituyen', keywords: 'chi tuyen 23 27 vong cuc 66 33 den pin 5 doi khi hau ngay dem 24 gio ha chi dong chi', lessonId: 'diali-chituyen', kind: 'lab' },
            { title: '🍂 4 Mùa & Gần–Xa Mặt Trời', href: 'giai-ma-bon-mua-gan-xa-mat-troi.html', trackKey: 'lab-bonmua', keywords: 'bon mua xuan ha thu dong gan xa mat troi ngay ngan dem dai quy dao elip viet nam uc ha noi sydney', lessonId: 'diali-bonmua', kind: 'lab' },
            { title: '🌐 Quả cầu 3D: Kinh–Vĩ độ & Giờ', href: 'giai-ma-kinh-vi-do-mui-gio-3d.html', trackKey: 'lab-3d', keywords: '3d qua cau dia cau kinh do vi do 24 mui gio gmt ha noi greenwich google maps quiz 17 cau', progType: 'exam-diacau3d', kind: 'lab' }
          ]
        }
      ]
    }
  ],

  /* Chỉ mục sâu 51 Bài học SGK Lịch sử (20 bài) & Địa lí (31 bài) */
  lessonsIndex: [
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
  ],

  /* Cầu nối liên môn Sử ↔ Địa & Chuyên đề liền mạch */
  crossLinks: {
    'on-tap-hk1.html': { href: 'giai-ma-kinh-vi-do-mui-gio-3d.html', label: '🌐 Thực hành sâu: Quả Địa Cầu 3D & 24 Múi giờ' },
    'ban-do-lich-su-lop-6.html': { href: 'on-tap-hk1.html#su-luyen-tap', label: '🎯 Chuyên đề Ôn thi Học kì I (Sử – Địa 6)' },
    'ban-do-dia-li-lop-6.html': { href: 'on-tap-hk1.html#dia-he-thong', label: '🎯 Chuyên đề Ôn thi Học kì I (Sử – Địa 6)' },
    'on-tap-chuong-1-ban-do.html': { href: 'giai-ma-kinh-vi-do-mui-gio-3d.html', label: '🌐 Thực hành 3D: Kinh–Vĩ độ & 24 Múi giờ' },
    'giai-ma-kinh-vi-do-mui-gio-3d.html': { href: 'on-tap-chuong-1-ban-do.html#b1', label: '🗺️ Ôn tập Chương 1: Bản đồ & Tọa độ' },
    'on-tap-chuong-2-trai-dat-vu-tru.html': { href: 'giai-ma-bon-mua-gan-xa-mat-troi.html', label: '☀️ Giải mã sâu: 4 Mùa & Gần–Xa Mặt Trời' },
    'giai-ma-chi-tuyen-vong-cuc.html': { href: 'giai-ma-bon-mua-gan-xa-mat-troi.html', label: '☀️ Tiếp nối: Giải mã 4 Mùa & Ngày ngắn đêm dài' },
    'giai-ma-bon-mua-gan-xa-mat-troi.html': { href: 'giai-ma-chi-tuyen-vong-cuc.html', label: '🧭 Xem lại gốc: Chí tuyến 23°27′ & Vòng cực 66°33′' }
  },

  autoCollapsePages: ['giai-ma-kinh-vi-do-mui-gio-3d.html'],

  legacyHashMap: {
    'on-tap-hk1.html': { '': '#tong-quan' },
    'ban-do-dia-li-lop-6.html': { '': '#tong-quan', '#tab-1': '#tong-quan', '#tab-2': '#do-kho', '#tab-3': '#danh-muc-31-bai' },
    'ban-do-lich-su-lop-6.html': { '': '#tong-quan', '#tab-1': '#tong-quan', '#tab-2': '#quy-luat', '#tab-3': '#so-sanh', '#tab-4': '#bay-thi', '#tab-5': '#quiz', '#tab-6': '#tra-cuu-20-bai' },
    'on-tap-chuong-1-ban-do.html': { '': '#b1' },
    'on-tap-chuong-2-trai-dat-vu-tru.html': { '': '#b6' }
  }
};
