/**
 * assets/data/dia-ch07-data.js — Dữ liệu Ôn nhanh 5 phút (5 Mảnh chuẩn v4.2)
 * Địa lí 6 · Chương 7: Con người và thiên nhiên (Bài 27–30 · SGK Kết nối tri thức)
 */
(function () {
  'use strict';

  window.LSDL6_CHAPTER_LESSONS = window.LSDL6_CHAPTER_LESSONS || {};

  window.LSDL6_CHAPTER_LESSONS['dia-ch07'] = [
    {
      num: 'Bài 27',
      name: 'Dân số và sự phân bố dân cư trên thế giới',
      pages: 'tr. 180–183',
      core: 'Dân số thế giới luôn tăng nhanh (năm 2018 đạt <strong>7,6 tỉ người</strong>) nhưng <strong>phân bố rất không đều</strong>, đo bằng <strong>Mật độ dân số = Số dân / Diện tích</strong> (người/km²). Dân tập trung đông ở nơi tự nhiên thuận lợi, kinh tế phát triển và các <strong>siêu đô thị</strong> (từ 10 triệu dân trở lên).',
      example: 'Năm 2018, mật độ trung bình thế giới là <strong>56 người/km²</strong>; châu Á đạt 142 người/km² (gấp hơn 28 lần châu Đại Dương); <strong>Tô-ky-ô</strong> (Nhật Bản, 37,5 triệu dân) là thành phố đông dân nhất thế giới.',
      hook: 'Số dân Trái Đất <strong>tăng ngày càng nhanh</strong> và <strong>rải rất không đều</strong>: đông kín ở đồng bằng, ven biển, đô thị lớn; thưa thớt ở hoang mạc, vùng cực và núi cao hiểm trở.',
      whenUsed: 'Phiếu bài tập yêu cầu đọc biểu đồ dân số thế giới, tính mật độ dân số (người/km²), giải thích nơi đông – nơi thưa, hoặc kể tên top siêu đô thị thế giới.',
      tts: 'Bài 27: Dân số và sự phân bố dân cư trên thế giới. Năm 2018, dân số thế giới đạt 7,6 tỉ người và có xu hướng tăng nhanh, thời gian tăng thêm 1 tỉ dân ngày càng rút ngắn. Mật độ dân số bằng số dân chia cho diện tích, đơn vị là người trên kilômét vuông. Dân cư phân bố không đều: đông ở nơi kinh tế phát triển, đồng bằng, ven biển, khí hậu ôn hoà; thưa ở hoang mạc, vùng cực băng giá, núi cao. Đô thị từ 10 triệu dân trở lên gọi là siêu đô thị, nhiều nhất ở châu Á, đứng đầu năm 2018 là Tô-ky-ô 37,5 triệu dân.',
      visualSvg: '<svg viewBox="0 0 360 170" class="w-full h-auto" role="img" aria-label="Sơ đồ công thức mật độ dân số và phân bố dân cư không đều">' +
        '<rect x="6" y="6" width="348" height="158" rx="12" fill="var(--surface-soft)" stroke="var(--border)"/>' +
        '<text x="180" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--sub-dia-li)">MẬT ĐỘ DÂN SỐ &amp; PHÂN BỐ KHÔNG ĐỀU</text>' +
        '<rect x="18" y="34" width="154" height="90" rx="10" fill="var(--sub-dia-li-soft)" stroke="var(--sub-dia-li)"/>' +
        '<text x="95" y="51" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--sub-dia-li)">ĐÔNG DÂN (&gt; 250 ng/km²)</text>' +
        '<circle cx="46" cy="70" r="4.5" fill="var(--sub-dia-li)"/><circle cx="64" cy="68" r="4.5" fill="var(--sub-dia-li)"/><circle cx="84" cy="72" r="4.5" fill="var(--sub-dia-li)"/><circle cx="104" cy="68" r="4.5" fill="var(--sub-dia-li)"/><circle cx="124" cy="72" r="4.5" fill="var(--sub-dia-li)"/><circle cx="144" cy="68" r="4.5" fill="var(--sub-dia-li)"/>' +
        '<circle cx="54" cy="86" r="4.5" fill="var(--sub-dia-li)"/><circle cx="74" cy="88" r="4.5" fill="var(--sub-dia-li)"/><circle cx="94" cy="85" r="4.5" fill="var(--sub-dia-li)"/><circle cx="114" cy="88" r="4.5" fill="var(--sub-dia-li)"/><circle cx="134" cy="85" r="4.5" fill="var(--sub-dia-li)"/>' +
        '<text x="95" y="106" text-anchor="middle" font-size="9.5" fill="var(--ink)">Đồng bằng · Ven biển</text>' +
        '<text x="95" y="118" text-anchor="middle" font-size="9.5" fill="var(--muted)">Khí hậu ôn hoà · Kinh tế mạnh</text>' +
        '<rect x="188" y="34" width="154" height="90" rx="10" fill="var(--surface)" stroke="var(--border)"/>' +
        '<text x="265" y="51" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--muted)">THƯA DÂN (&lt; 5 ng/km²)</text>' +
        '<circle cx="230" cy="78" r="4.5" fill="var(--muted)"/><circle cx="298" cy="82" r="4.5" fill="var(--muted)"/>' +
        '<text x="265" y="106" text-anchor="middle" font-size="9.5" fill="var(--ink)">Hoang mạc · Vùng cực</text>' +
        '<text x="265" y="118" text-anchor="middle" font-size="9.5" fill="var(--muted)">Núi cao · Giao thông khó</text>' +
        '<rect x="18" y="132" width="324" height="24" rx="8" fill="var(--surface)" stroke="var(--sub-dia-li)"/>' +
        '<text x="180" y="148" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--sub-dia-li)">Mật độ dân số = Số dân ÷ Diện tích (người/km²)</text>' +
        '</svg>',
      points: [
        {
          label: 'Dân số thế giới tăng nhanh qua các năm',
          body: 'Năm <strong>2018</strong>, thế giới có <strong>7,6 tỉ dân</strong> (hơn 200 quốc gia và vùng lãnh thổ). Các mốc tăng trưởng: 1 tỉ (1804) → 2 tỉ (1927) → 3 tỉ (1960) → 4 tỉ (1974) → 5 tỉ (1987) → 6 tỉ (1999) → 7 tỉ (2011) → 7,6 tỉ (2018). Thời gian tăng thêm 1 tỉ dân rút ngắn mạnh từ <strong>123 năm xuống còn 12 năm</strong>. Riêng Trung Quốc &amp; Ấn Độ chiếm 36% dân số toàn cầu (hơn 2,8 tỉ).'
        },
        {
          label: 'Công thức Mật độ dân số & số liệu đối chiếu',
          body: '<strong>Mật độ dân số = Số dân ÷ Diện tích</strong>, đơn vị tính là <strong>người/km²</strong>. Năm 2018, mật độ trung bình thế giới là <strong>56 người/km²</strong>; châu Á đạt 142 người/km² (gấp hơn 28 lần châu Đại Dương: 5 người/km²); Xin-ga-po gấp hơn 4 000 lần Mông Cổ.'
        },
        {
          label: 'Phân bố dân cư không đều & 2 nhóm nhân tố',
          body: 'Phụ thuộc vào <strong>điều kiện kinh tế – xã hội</strong> và <strong>hoàn cảnh tự nhiên</strong>. <strong>Đông đúc (&gt; 250 người/km²):</strong> đồng bằng màu mỡ, ven biển, khí hậu ôn hoà, kinh tế phát triển (Đông Á, Nam Á, Đông Nam Á, Tây Âu, Đông Bắc Hoa Kỳ). <strong>Thưa thớt (&lt; 5 người/km²):</strong> hoang mạc khô hạn (Sa-ha-ra), vùng cực băng giá, núi cao, giao thông khó khăn; châu Nam Cực không có dân cư thường trú.'
        },
        {
          label: 'Siêu đô thị & Top thành phố đông dân nhất (2018)',
          body: 'Đô thị có từ <strong>10 triệu người trở lên</strong> gọi là <strong>siêu đô thị</strong> (tập trung nhiều nhất ở <strong>châu Á</strong>). Top 5 năm 2018: <strong>1. Tô-ky-ô</strong> (Nhật Bản – 37,5 triệu), <strong>2. Niu Đê-li</strong> (Ấn Độ – 28,5 triệu), <strong>3. Thượng Hải</strong> (Trung Quốc – 25,6 triệu), <strong>4. Xao Pao-lô</strong> (Bra-xin – 21,7 triệu), <strong>5. Mê-hi-cô Xi-ti</strong> (Mê-hi-cô – 21,6 triệu). Đô thị hoá tạo động lực kinh tế nhưng cũng gây áp lực lên nhà ở, giao thông và môi trường.'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Tính Mật độ dân số & đổi đơn vị chính xác',
          problem: 'Một tỉnh có diện tích 2 000 km² và số dân là 1,5 triệu người. Hãy tính mật độ dân số của tỉnh đó và so sánh với mức trung bình thế giới năm 2018 (56 người/km²).',
          hint: 'Khải nhớ đổi "1,5 triệu người" ra đơn vị "người" trước khi chia cho diện tích (km²) nhé!',
          steps: [
            '<strong>Bước 1 — Đổi đơn vị số dân:</strong> 1,5 triệu người = 1 500 000 người.',
            '<strong>Bước 2 — Áp dụng công thức:</strong> Mật độ dân số = 1 500 000 ÷ 2 000 = <strong>750 người/km²</strong>.',
            '<strong>Bước 3 — Nhận xét:</strong> Mật độ dân số tỉnh này cao gấp hơn 13 lần mức trung bình thế giới (56 người/km²), thuộc khu vực dân cư tập trung rất đông đúc.'
          ]
        },
        {
          type: 'Dạng 2 · Đọc biểu đồ & tính thời gian tăng thêm 1 tỉ dân',
          problem: 'Dựa vào các mốc SGK: 1 tỉ (1804), 2 tỉ (1927), 3 tỉ (1960), 6 tỉ (1999), 7 tỉ (2011). Hãy tính thời gian tăng từ 1 → 2 tỉ và từ 6 → 7 tỉ rồi rút ra nhận xét.',
          hint: 'Lấy năm mốc sau trừ năm mốc trước để so sánh tốc độ tăng dân số thế giới.',
          steps: [
            '<strong>Bước 1 — Từ 1 tỉ lên 2 tỉ:</strong> 1927 − 1804 = <strong>123 năm</strong>.',
            '<strong>Bước 2 — Từ 6 tỉ lên 7 tỉ:</strong> 2011 − 1999 = <strong>12 năm</strong>.',
            '<strong>Bước 3 — Nhận xét:</strong> Thời gian dân số thế giới tăng thêm 1 tỉ người ngày càng rút ngắn mạnh → chứng tỏ dân số thế giới tăng rất nhanh trong thế kỉ XX và đầu thế kỉ XXI.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Quên đổi "triệu người" ra "người" khi tính mật độ',
          wrong: 'Lấy thẳng 1,5 ÷ 2 000 = 0,00075 người/km² (lệch tới 1 triệu lần!).',
          right: 'Luôn kiểm tra đơn vị tử số là <strong>người</strong> và mẫu số là <strong>km²</strong> trước khi chia (1 triệu = 1 000 000).'
        },
        {
          title: 'Nhầm khái niệm "Đô thị lớn" với "Siêu đô thị"',
          wrong: 'Cho rằng thành phố trên 1 triệu hoặc 5 triệu dân đã là siêu đô thị.',
          right: 'Theo SGK Địa lí 6, chỉ đô thị có số dân <strong>từ 10 triệu người trở lên</strong> mới được gọi là <strong>siêu đô thị</strong>.'
        }
      ],
      quickCheck: [
        {
          q: 'Đơn vị chuẩn của mật độ dân số là gì?',
          opts: ['km²/người', 'người/km²', 'triệu người/năm', 'người/m'],
          ans: 1,
          exp: 'Mật độ dân số = Số dân ÷ Diện tích, nên đơn vị chuẩn là người/km².'
        },
        {
          q: 'Châu lục nào tập trung nhiều siêu đô thị (từ 10 triệu dân trở lên) nhất thế giới?',
          opts: ['Châu Âu', 'Châu Phi', 'Châu Á', 'Châu Đại Dương'],
          ans: 2,
          exp: 'Châu Á có nhiều siêu đô thị nhất (Tô-ky-ô, Niu Đê-li, Thượng Hải, Mum-bai, Bắc Kinh, Đắc-ca, Ô-xa-ca...).'
        },
        {
          q: 'Khu vực nào sau đây có mật độ dân số rất thấp (dưới 5 người/km²)?',
          opts: ['Đồng bằng châu thổ sông Hồng', 'Hoang mạc Sa-ha-ra và vùng cực băng giá', 'Ven biển Tây Âu', 'Đông Bắc Hoa Kỳ'],
          ans: 1,
          exp: 'Nơi khí hậu khô hạn khắc nghiệt hoặc băng giá quanh năm như Sa-ha-ra và vùng cực có dân cư rất thưa thớt.'
        }
      ]
    },
    {
      num: 'Bài 28',
      name: 'Mối quan hệ giữa con người và thiên nhiên',
      pages: 'tr. 184–186',
      core: 'Con người và thiên nhiên gắn bó <strong>tác động 2 chiều</strong>: thiên nhiên cung cấp điều kiện sống và chi phối sản xuất (rõ nhất là <strong>nông nghiệp</strong>); ngược lại con người có thể làm <strong>suy thoái, ô nhiễm</strong> thiên nhiên hoặc <strong>bảo vệ, cải tạo</strong> thiên nhiên xanh tốt hơn.',
      example: 'Sông nước tạo nên <strong>chợ nổi ĐB sông Cửu Long</strong>, băng tuyết tạo lối di chuyển xe trượt tuyết ở <strong>A-la-xca</strong>; còn Thuỵ Điển quy định chặt 1 cây trồng lại 1–3 cây giúp giữ môi trường trong lành.',
      hook: 'Thiên nhiên và con người là <strong>tấm gương 2 chiều</strong>: thiên nhiên nuôi sống và định hình nghề nghiệp của ta, còn cách ta đối xử với thiên nhiên sẽ quay trở lại trực tiếp với cuộc sống con người.',
      whenUsed: 'Phiếu bài tập hỏi nêu ví dụ tác động của thiên nhiên đến đời sống – sản xuất, phân tích 4 dạng rác thải gây ô nhiễm, hoặc phân biệt tác động tích cực vs tiêu cực của con người.',
      tts: 'Bài 28: Mối quan hệ giữa con người và thiên nhiên. Thiên nhiên tác động tới đời sống qua không khí, ánh sáng, nhiệt lượng, nước, tạo nên lối sống đặc trưng như chợ nổi sông Cửu Long hay xe trượt tuyết ở A-la-xca. Với sản xuất, nông nghiệp chịu ảnh hưởng rõ rệt nhất; công nghiệp cần khoáng sản như than Quảng Ninh; giao thông và du lịch dựa vào địa hình, sông ngòi, cảnh đẹp như Tràng An Ninh Bình. Ngược lại, con người khai thác quá mức và xả rác thải dạng bụi, khí, lỏng, rắn gây cạn kiệt tài nguyên và ô nhiễm; nhưng cũng có thể tác động tích cực bằng cách trồng rừng, phủ xanh đồi núi và cải tạo đất.',
      visualSvg: '<svg viewBox="0 0 360 170" class="w-full h-auto" role="img" aria-label="Sơ đồ tác động hai chiều giữa thiên nhiên và con người">' +
        '<rect x="6" y="6" width="348" height="158" rx="12" fill="var(--surface-soft)" stroke="var(--border)"/>' +
        '<text x="180" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--sub-dia-li)">TÁC ĐỘNG 2 CHIỀU CON NGƯỜI ↔ THIÊN NHIÊN</text>' +
        '<rect x="16" y="42" width="114" height="82" rx="12" fill="var(--sub-dia-li-soft)" stroke="var(--sub-dia-li)" stroke-width="1.5"/>' +
        '<text x="73" y="64" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--sub-dia-li)">THIÊN NHIÊN</text>' +
        '<text x="73" y="82" text-anchor="middle" font-size="9.5" fill="var(--ink)">Khí hậu · Nước</text>' +
        '<text x="73" y="96" text-anchor="middle" font-size="9.5" fill="var(--ink)">Địa hình · Đất</text>' +
        '<text x="73" y="110" text-anchor="middle" font-size="9.5" fill="var(--ink)">Khoáng sản · Rừng</text>' +
        '<rect x="230" y="42" width="114" height="82" rx="12" fill="var(--surface)" stroke="var(--ok)" stroke-width="1.5"/>' +
        '<text x="287" y="64" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ok)">CON NGƯỜI</text>' +
        '<text x="287" y="82" text-anchor="middle" font-size="9.5" fill="var(--ink)">Đời sống hằng ngày</text>' +
        '<text x="287" y="96" text-anchor="middle" font-size="9.5" fill="var(--ink)">Nông · Công nghiệp</text>' +
        '<text x="287" y="110" text-anchor="middle" font-size="9.5" fill="var(--ink)">Giao thông · Du lịch</text>' +
        '<path d="M134 62 L222 62" stroke="var(--sub-dia-li)" stroke-width="2.5"/><polygon points="219,57 227,62 219,67" fill="var(--sub-dia-li)"/>' +
        '<text x="180" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--sub-dia-li)">Nuôi sống &amp; Chi phối</text>' +
        '<path d="M226 104 L138 104" stroke="var(--active-beacon)" stroke-width="2.5"/><polygon points="141,99 133,104 141,109" fill="var(--active-beacon)"/>' +
        '<text x="180" y="97" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--active-beacon)">Ô nhiễm vs Bảo vệ</text>' +
        '<rect x="16" y="133" width="328" height="23" rx="7" fill="var(--surface)" stroke="var(--border)"/>' +
        '<text x="180" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="var(--ink)">Tích cực: Trồng rừng, cải tạo đất | Tiêu cực: Khai thác quá mức, rác thải</text>' +
        '</svg>',
      points: [
        {
          label: 'Thiên nhiên tác động đến đời sống hằng ngày',
          body: 'Thiên nhiên cung cấp điều kiện thiết yếu để tồn tại (<strong>không khí, ánh sáng, nhiệt lượng, nước</strong>). Địa hình, khí hậu, đất trồng, nguồn nước ảnh hưởng trực tiếp tới phân bố dân cư, lối sống và sinh hoạt (VD: <strong>chợ nổi trên sông</strong> ở ĐB sông Cửu Long; di chuyển bằng <strong>xe trượt tuyết chó kéo</strong> ở A-la-xca, Hoa Kỳ).'
        },
        {
          label: 'Thiên nhiên tác động đến 3 nhóm ngành sản xuất',
          body: '<strong>Nông nghiệp</strong> chịu ảnh hưởng <strong>rõ rệt nhất</strong> vì cây trồng, vật nuôi phụ thuộc trực tiếp vào nhiệt độ, nước, ánh sáng (hạn hán gây nứt đất, mất mùa). <strong>Công nghiệp</strong> dựa vào khoáng sản cung cấp nhiên liệu, nguyên liệu (VD: mỏ than Quảng Ninh). <strong>Giao thông &amp; Du lịch:</strong> đồng bằng thuận đường bộ, sông hồ thuận đường thuỷ, cảnh đẹp phát triển du lịch (VD: Tràng An, Ninh Bình).'
        },
        {
          label: 'Tác động tiêu cực của con người tới thiên nhiên',
          body: 'Khai thác quá mức nguồn tài nguyên có hạn làm <strong>suy thoái</strong> đất, sinh vật và <strong>cạn kiệt</strong> khoáng sản. Quá trình sản xuất, sinh hoạt xả nhiều rác thải ở cả 4 dạng (<strong>bụi, khí, lỏng, rắn</strong>): bay vào khí quyển gây ô nhiễm không khí; hoà vào nước gây ô nhiễm sông, hồ, biển; thấm xuống đất gây ô nhiễm đất và nước ngầm.'
        },
        {
          label: 'Tác động tích cực & gương xanh Thuỵ Điển',
          body: 'Con người ngày càng nâng cao trách nhiệm qua các hành động tích cực: <strong>trồng rừng, phủ xanh đồi núi, cải tạo đất</strong> khô cằn bạc màu thành đồng ruộng phì nhiêu. Ở <strong>Thuỵ Điển</strong>, Chính phủ quy định chặt 1 cây phải trồng lại 1 cây (nhiều công ty trồng lại tới 3 cây), giúp môi trường trong lành và giảm khí nhà kính.'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Phân tích tác động của thiên nhiên tới sản xuất',
          problem: 'Hãy lấy ví dụ cụ thể chứng minh thiên nhiên tác động tới nông nghiệp, công nghiệp, giao thông vận tải và du lịch ở Việt Nam.',
          hint: 'Mỗi ngành chọn đúng 1 ví dụ gắn sát hình ảnh SGK Bài 28 để đạt trọn điểm barem.',
          steps: [
            '<strong>Bước 1 — Nông nghiệp (rõ rệt nhất):</strong> Hạn hán kéo dài làm ruộng đồng khô cằn nứt nẻ, cây trồng thiếu nước giảm năng suất; ngược lại đất phù sa màu mỡ, mưa thuận gió hoà giúp lúa phát triển tốt.',
            '<strong>Bước 2 — Công nghiệp:</strong> Nguồn than phong phú giúp Quảng Ninh phát triển mạnh công nghiệp khai thác than và nhiệt điện.',
            '<strong>Bước 3 — Giao thông &amp; Du lịch:</strong> Mạng lưới sông ngòi dày ở ĐB sông Cửu Long phát triển giao thông đường thuỷ; cảnh quan núi đá vôi sông nước ở Tràng An (Ninh Bình) phát triển mạnh du lịch sinh thái.'
          ]
        },
        {
          type: 'Dạng 2 · Nhận diện 2 mặt tác động của con người',
          problem: 'Phân loại các hoạt động sau vào nhóm tác động tích cực hoặc tiêu cực tới thiên nhiên: xả khói nhà máy chưa xử lí, phủ xanh đồi trọc, vứt túi ni-lông ra bãi đất trống, cải tạo đất phèn mặn.',
          hint: 'Hành động nào làm cạn kiệt/ô nhiễm là tiêu cực; hành động nào phục hồi/nuôi dưỡng hệ sinh thái là tích cực.',
          steps: [
            '<strong>Bước 1 — Tác động tiêu cực:</strong> Xả khói nhà máy chưa xử lí (gây ô nhiễm không khí) và vứt túi ni-lông ra bãi đất trống (gây ô nhiễm đất, nước ngầm).',
            '<strong>Bước 2 — Tác động tích cực:</strong> Phủ xanh đồi trọc (giữ đất, chống xói mòn, lọc không khí) và cải tạo đất phèn mặn thành đồng ruộng màu mỡ.',
            '<strong>Bước 3 — Rút ra bài học:</strong> Mọi cá nhân đều cần hạn chế rác thải nhựa, ưu tiên hành động bảo vệ và phục hồi tự nhiên.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Nhầm ngành sản xuất chịu tác động rõ rệt nhất của thiên nhiên',
          wrong: 'Cho rằng công nghiệp hoặc du lịch chịu ảnh hưởng trực tiếp nhất của tự nhiên.',
          right: '<strong>Nông nghiệp</strong> chịu tác động <strong>rõ rệt nhất</strong> vì đối tượng là sinh vật sống (cây trồng, vật nuôi) cần đủ nước, nhiệt độ, ánh sáng hằng ngày.'
        },
        {
          title: 'Nghĩ con người chỉ toàn gây hại cho thiên nhiên',
          wrong: 'Chỉ kể ô nhiễm, chặt rừng mà quên mảng tác động tích cực của con người.',
          right: 'Tác động của con người có <strong>2 mặt</strong>: vừa có mặt tiêu cực (suy thoái, ô nhiễm) vừa có mặt <strong>tích cực</strong> (trồng rừng, cải tạo đất bạc màu, bảo tồn sinh vật).'
        }
      ],
      quickCheck: [
        {
          q: 'Ngành sản xuất nào chịu tác động rõ rệt nhất của hoàn cảnh tự nhiên?',
          opts: ['Công nghiệp chế tạo máy', 'Sản xuất nông nghiệp', 'Thương mại điện tử', 'Tài chính ngân hàng'],
          ans: 1,
          exp: 'Nông nghiệp nuôi trồng sinh vật sống phụ thuộc trực tiếp vào khí hậu, nước, đất, ánh sáng nên chịu tác động rõ rệt nhất.'
        },
        {
          q: 'Chợ nổi trên sông ở ĐB sông Cửu Long là ví dụ tiêu biểu về tác động của thiên nhiên đến lĩnh vực nào?',
          opts: ['Lối sống và sinh hoạt hằng ngày của con người', 'Công nghiệp khai thác khoáng sản', 'Công nghiệp nặng luyện kim', 'Du lịch trượt tuyết mùa đông'],
          ans: 0,
          exp: 'Mạng lưới sông rạch dày đặc ở ĐB sông Cửu Long định hình lối sống mua bán trên ghe thuyền rất đặc trưng.'
        },
        {
          q: 'Khi rác thải nhựa và chất lỏng độc hại thấm xuống đất sẽ gây hậu quả trực tiếp nào sau đây?',
          opts: ['Làm đất màu mỡ hơn', 'Gây ô nhiễm môi trường đất và nước ngầm', 'Tăng thêm trữ lượng khoáng sản', 'Làm giảm hiệu ứng nhà kính'],
          ans: 1,
          exp: 'Rác thải dạng rắn và lỏng thấm xuống đất sẽ gây ô nhiễm trực tiếp cả môi trường đất lẫn mạch nước ngầm.'
        }
      ]
    },
    {
      num: 'Bài 29',
      name: 'Bảo vệ tự nhiên và khai thác thông minh các tài nguyên thiên nhiên vì sự phát triển bền vững',
      pages: 'tr. 187–188',
      core: '<strong>Phát triển bền vững</strong> là đáp ứng nhu cầu của <strong>thế hệ hiện tại</strong> mà <strong>không làm tổn hại đến nhu cầu của các thế hệ tương lai</strong>. Muốn đạt được phải song hành 2 trụ cột: <strong>Bảo vệ tự nhiên</strong> và <strong>Khai thác thông minh tài nguyên</strong>.',
      example: 'Cánh đồng pin năng lượng mặt trời ở <strong>Ốp-phin-gen (CHLB Đức)</strong> tận dụng năng lượng sạch; nguyên tắc <strong>3R</strong> (Giảm thiểu – Tái sử dụng – Tái chế) giúp giảm rác thải nhựa ngay trong lớp học 6A03.',
      hook: 'Phát triển bền vững giống như <strong>giữ gìn ngôi nhà chung Trái Đất</strong>: thế hệ mình sống đủ đầy hôm nay nhưng vẫn để lại rừng xanh, nước sạch và tài nguyên cho các thế hệ mai sau.',
      whenUsed: 'Phiếu bài tập hỏi định nghĩa phát triển bền vững, phân biệt cách khai thác thông minh cho 3 nhóm tài nguyên (khoáng sản, đất–sinh vật, năng lượng–nước–không khí), hoặc đề xuất việc làm hằng ngày.',
      tts: 'Bài 29: Bảo vệ tự nhiên và khai thác thông minh các tài nguyên thiên nhiên vì sự phát triển bền vững. Phát triển bền vững là sự phát triển đáp ứng nhu cầu của thế hệ hiện tại mà không làm tổn hại đến nhu cầu của các thế hệ tương lai. Bảo vệ tự nhiên là giữ gìn đa dạng sinh học, ngăn chặn ô nhiễm và suy thoái môi trường. Khai thác thông minh tài nguyên gồm 3 cách: với khoáng sản cần dùng tiết kiệm và tạo vật liệu thay thế; với đất trồng và động thực vật cần vừa sử dụng vừa khôi phục tái tạo; với năng lượng mặt trời, không khí và nước cần tránh làm ô nhiễm, giảm chất lượng.',
      visualSvg: '<svg viewBox="0 0 360 170" class="w-full h-auto" role="img" aria-label="Sơ đồ 3 cách khai thác thông minh tài nguyên vì phát triển bền vững">' +
        '<rect x="6" y="6" width="348" height="158" rx="12" fill="var(--surface-soft)" stroke="var(--border)"/>' +
        '<rect x="52" y="14" width="256" height="28" rx="9" fill="var(--ok)" opacity="0.16" stroke="var(--ok)"/>' +
        '<text x="180" y="32" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ok)">PHÁT TRIỂN BỀN VỮNG (HIỆN TẠI + TƯƠNG LAI)</text>' +
        '<line x1="180" y1="42" x2="66" y2="58" stroke="var(--border)" stroke-width="2"/>' +
        '<line x1="180" y1="42" x2="180" y2="58" stroke="var(--border)" stroke-width="2"/>' +
        '<line x1="180" y1="42" x2="294" y2="58" stroke="var(--border)" stroke-width="2"/>' +
        '<rect x="14" y="58" width="104" height="72" rx="10" fill="var(--surface)" stroke="var(--sub-nangcao)"/>' +
        '<text x="66" y="76" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--sub-nangcao)">1. Khoáng sản</text>' +
        '<text x="66" y="93" text-anchor="middle" font-size="9.5" fill="var(--ink)">Không tái tạo</text>' +
        '<text x="66" y="108" text-anchor="middle" font-size="9.5" fill="var(--muted)">Tiết kiệm &amp; tạo</text>' +
        '<text x="66" y="121" text-anchor="middle" font-size="9.5" fill="var(--muted)">vật liệu thay thế</text>' +
        '<rect x="128" y="58" width="104" height="72" rx="10" fill="var(--surface)" stroke="var(--ok)"/>' +
        '<text x="180" y="76" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--ok)">2. Đất &amp; Sinh vật</text>' +
        '<text x="180" y="93" text-anchor="middle" font-size="9.5" fill="var(--ink)">Có thể tái tạo</text>' +
        '<text x="180" y="108" text-anchor="middle" font-size="9.5" fill="var(--muted)">Vừa sử dụng vừa</text>' +
        '<text x="180" y="121" text-anchor="middle" font-size="9.5" fill="var(--muted)">khôi phục, tái tạo</text>' +
        '<rect x="242" y="58" width="104" height="72" rx="10" fill="var(--sub-dia-li-soft)" stroke="var(--sub-dia-li)"/>' +
        '<text x="294" y="76" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--sub-dia-li)">3. Mặt trời, Nước</text>' +
        '<text x="294" y="93" text-anchor="middle" font-size="9.5" fill="var(--ink)">Năng lượng sạch</text>' +
        '<text x="294" y="108" text-anchor="middle" font-size="9.5" fill="var(--muted)">Tránh ô nhiễm,</text>' +
        '<text x="294" y="121" text-anchor="middle" font-size="9.5" fill="var(--muted)">giảm chất lượng</text>' +
        '<rect x="14" y="137" width="332" height="20" rx="6" fill="var(--surface)" stroke="var(--border)"/>' +
        '<text x="180" y="151" text-anchor="middle" font-size="10" font-weight="700" fill="var(--ink)">Hành động 6A03: Nguyên tắc 3R · Tiết kiệm điện nước · Trồng cây xanh</text>' +
        '</svg>',
      points: [
        {
          label: 'Thế nào là Phát triển bền vững?',
          body: 'Là sự phát triển nhằm <strong>đáp ứng các nhu cầu của thế hệ hiện tại mà không làm tổn hại đến nhu cầu của các thế hệ tương lai</strong>. Không đánh đổi môi trường sống chỉ để lấy lợi ích kinh tế ngắn hạn.'
        },
        {
          label: 'Bảo vệ tự nhiên & Ý nghĩa sống còn',
          body: 'Bao gồm <strong>giữ gìn sự đa dạng sinh học</strong>, <strong>ngăn chặn ô nhiễm và suy thoái môi trường tự nhiên</strong>. Ý nghĩa: bảo vệ không gian sống của con người, đảm bảo tồn tại trong môi trường trong lành và phát triển kinh tế – xã hội ổn định lâu dài.'
        },
        {
          label: 'Khai thác thông minh 3 nhóm tài nguyên (Sơ đồ SGK)',
          body: 'Sử dụng hợp lí, tiết kiệm để hạn chế suy giảm cả số lượng và chất lượng: <strong>(1) Khoáng sản (không tái tạo):</strong> dùng tiết kiệm, sản xuất vật liệu thay thế; <strong>(2) Đất trồng, động – thực vật (tái tạo):</strong> vừa sử dụng vừa khôi phục, tái tạo; <strong>(3) Năng lượng mặt trời, không khí, nước:</strong> tránh làm ô nhiễm, giảm chất lượng (VD: cánh đồng pin mặt trời Ốp-phin-gen, Đức).'
        },
        {
          label: 'Việc làm cụ thể của học sinh 6A03 (3R & Năng lượng sạch)',
          body: 'Thực hành <strong>3R</strong> (Reduce – Giảm thiểu, Reuse – Tái sử dụng, Recycle – Tái chế): mang bình nước cá nhân thay chai nhựa 1 lần, dùng túi vải giảm túi ni-lông, tắt đèn quạt khi ra khỏi lớp, phân loại rác tại nguồn và chăm sóc cây xanh ở trường, khu phố.'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Chọn cách khai thác thông minh đúng nhóm tài nguyên',
          problem: 'Hãy ghép đúng biện pháp khai thác thông minh cho 3 tài nguyên: (a) Than đá – dầu mỏ; (b) Rừng gỗ – đất canh tác; (c) Nguồn nước sông – không khí.',
          hint: 'Phân loại theo khả năng tái tạo giống sơ đồ SGK trang 188: Không tái tạo · Tái tạo · Vô tận nhưng dễ ô nhiễm.',
          steps: [
            '<strong>Bước 1 — Than đá, dầu mỏ (Khoáng sản không tái tạo):</strong> Khai thác tiết kiệm, tránh lãng phí và phát triển năng lượng/vật liệu thay thế (điện mặt trời, điện gió).',
            '<strong>Bước 2 — Rừng gỗ, đất canh tác (Tài nguyên tái tạo):</strong> Vừa khai thác hợp lí vừa trồng rừng mới, bón phân hữu cơ, luân canh để phục hồi độ phì.',
            '<strong>Bước 3 — Nước sông, không khí:</strong> Xử lí nước thải và khí thải trước khi xả ra môi trường để tránh ô nhiễm, suy giảm chất lượng.'
          ]
        },
        {
          type: 'Dạng 2 · Đề xuất kế hoạch 3R cho một ngày ở trường lớp',
          problem: 'Khải hãy nêu 3 việc làm cụ thể ngay tại trường Ngôi Sao Hoàng Mai góp phần thực hiện phát triển bền vững.',
          hint: 'Gắn với 3 mảng gần gũi nhất của học sinh: Điện–nước, Rác nhựa và Cây xanh.',
          steps: [
            '<strong>Bước 1 — Tiết kiệm năng lượng &amp; nước:</strong> Tắt đèn, quạt, máy chiếu khi ra chơi hoặc tan học; khoá chặt vòi nước sau khi rửa tay.',
            '<strong>Bước 2 — Giảm rác nhựa (3R):</strong> Dùng bình nước cá nhân, hộp cơm dùng nhiều lần, phân loại giấy vụn và vỏ chai vào thùng tái chế.',
            '<strong>Bước 3 — Phủ xanh &amp; lan toả:</strong> Không giẫm lên bồn hoa, tham gia ngày hội trồng cây và nhắc bạn cùng giữ sạch hành lang lớp học.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Hiểu nhầm "Bảo vệ tự nhiên" là cấm tuyệt đối khai thác tài nguyên',
          wrong: 'Nghĩ rằng muốn phát triển bền vững thì con người không được dùng tài nguyên thiên nhiên nữa.',
          right: 'Con người <strong>vẫn khai thác</strong> để đáp ứng nhu cầu hiện tại, nhưng phải <strong>khai thác thông minh, tiết kiệm và tái tạo</strong> để không tổn hại thế hệ tương lai.'
        },
        {
          title: 'Cho rằng nước và không khí là vô tận nên không cần bảo vệ',
          wrong: 'Nghĩ nước và không khí luôn có sẵn quanh ta nên không bị suy giảm.',
          right: 'Tuy không cạn hẳn như khoáng sản nhưng nước và không khí rất dễ bị <strong>ô nhiễm, giảm chất lượng</strong> — mất sạch không khí và nước sạch thì sự sống bị đe doạ ngay.'
        }
      ],
      quickCheck: [
        {
          q: 'Phát triển bền vững là sự phát triển đáp ứng nhu cầu thế hệ hiện tại mà không làm tổn hại đến nhu cầu của ai?',
          opts: ['Chỉ một quốc gia lớn', 'Các thế hệ tương lai', 'Chỉ ngành công nghiệp', 'Chỉ các siêu đô thị'],
          ans: 1,
          exp: 'Định nghĩa chuẩn SGK: đáp ứng nhu cầu thế hệ hiện tại mà không làm tổn hại đến nhu cầu của các thế hệ tương lai.'
        },
        {
          q: 'Theo sơ đồ SGK, biện pháp khai thác thông minh đối với nhóm tài nguyên khoáng sản là gì?',
          opts: ['Khai thác càng nhanh càng tốt', 'Chỉ cần trồng thêm cây bên cạnh', 'Sử dụng tiết kiệm và sản xuất các vật liệu thay thế', 'Đổ thêm nước vào mỏ khoáng sản'],
          ans: 2,
          exp: 'Khoáng sản là tài nguyên không tái tạo nên cần dùng tiết kiệm đồng thời nghiên cứu vật liệu, năng lượng thay thế.'
        },
        {
          q: 'Việc lắp đặt cánh đồng pin năng lượng mặt trời ở Ốp-phin-gen (CHLB Đức) minh hoạ điều gì?',
          opts: ['Khai thác tài nguyên năng lượng sạch, thân thiện môi trường', 'Gây cạn kiệt nguồn dầu mỏ nhanh hơn', 'Làm suy giảm đa dạng sinh học vùng cực', 'Chỉ dùng để trang trí đồng cỏ'],
          ans: 0,
          exp: 'Điện mặt trời là năng lượng tái tạo sạch, giúp thay thế dần nhiên liệu hoá thạch và giảm ô nhiễm không khí.'
        }
      ]
    },
    {
      num: 'Bài 30',
      name: 'Thực hành: Tìm hiểu mối quan hệ giữa con người và thiên nhiên ở địa phương',
      pages: 'tr. 189',
      core: 'Bài thực hành rèn kĩ năng tìm hiểu thực tế tại địa phương theo <strong>4 chủ đề chọn 1</strong> (Nguồn lợi tự nhiên · Ô nhiễm môi trường · Thiên tai &amp; phòng chống · Bảo vệ thiên nhiên), triển khai qua <strong>5 bước nhóm</strong> và viết báo cáo ngắn gọn đủ 3 phần.',
      example: 'Nhóm học sinh ở Hà Nội chọn chủ đề <strong>Ô nhiễm môi trường</strong>: khảo sát dòng sông Tô Lịch hoặc hồ gần trường, phỏng vấn người dân, tổng hợp ảnh và đề xuất giải pháp phân loại rác, xử lí nước thải.',
      hook: 'Kiến thức Địa lí sống động nhất khi Khải <strong>tự bước ra quan sát địa phương mình</strong>: chọn đúng 1 chủ đề, thu thập chứng cứ từ 3 nguồn và trình bày báo cáo có hiện trạng – nguyên nhân – giải pháp.',
      whenUsed: 'Phiếu bài tập hoặc dự án nhóm yêu cầu lập kế hoạch khảo sát thực địa, chọn chủ đề nghiên cứu địa phương, hoặc viết dàn ý báo cáo ngắn gọn về môi trường nơi em sinh sống.',
      tts: 'Bài 30: Thực hành tìm hiểu mối quan hệ giữa con người và thiên nhiên ở địa phương. Có 4 nội dung gợi ý để chọn một: Nguồn lợi tự nhiên ở địa phương; Ô nhiễm môi trường; Thiên tai và phòng chống thiên tai; Bảo vệ thiên nhiên. Cách tiến hành gồm 5 bước: lập nhóm và chọn nội dung; phân công nhiệm vụ; xác định thời gian địa điểm tham quan; thu thập và xử lí tài liệu qua sách báo internet, tham quan thực tế và hỏi người dân địa phương; cuối cùng viết báo cáo gồm ý nghĩa, hiện trạng nguyên nhân, giải pháp rồi trình bày kèm tranh ảnh, bảng số liệu, biểu đồ.',
      visualSvg: '<svg viewBox="0 0 360 170" class="w-full h-auto" role="img" aria-label="Sơ đồ 4 nội dung và quy trình 5 bước thực hành địa phương">' +
        '<rect x="6" y="6" width="348" height="158" rx="12" fill="var(--surface-soft)" stroke="var(--border)"/>' +
        '<text x="180" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--sub-dia-li)">4 CHỦ ĐỀ &amp; QUY TRÌNH 5 BƯỚC THỰC HÀNH</text>' +
        '<rect x="16" y="34" width="78" height="44" rx="8" fill="var(--surface)" stroke="var(--ok)"/><text x="55" y="53" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--ok)">1. Nguồn lợi</text><text x="55" y="67" text-anchor="middle" font-size="9" fill="var(--muted)">Đất, nước, SV</text>' +
        '<rect x="100" y="34" width="78" height="44" rx="8" fill="var(--surface)" stroke="var(--active-beacon)"/><text x="139" y="53" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--active-beacon)">2. Ô nhiễm</text><text x="139" y="67" text-anchor="middle" font-size="9" fill="var(--muted)">Khí, nước, đất</text>' +
        '<rect x="184" y="34" width="78" height="44" rx="8" fill="var(--surface)" stroke="var(--sub-nangcao)"/><text x="223" y="53" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--sub-nangcao)">3. Thiên tai</text><text x="223" y="67" text-anchor="middle" font-size="9" fill="var(--muted)">Bão, lũ, hạn</text>' +
        '<rect x="268" y="34" width="76" height="44" rx="8" fill="var(--sub-dia-li-soft)" stroke="var(--sub-dia-li)"/><text x="306" y="53" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--sub-dia-li)">4. Bảo vệ</text><text x="306" y="67" text-anchor="middle" font-size="9" fill="var(--muted)">Cải tạo TN</text>' +
        '<line x1="28" y1="106" x2="332" y2="106" stroke="var(--sub-dia-li)" stroke-width="2.5"/>' +
        '<circle cx="44" cy="106" r="10" fill="var(--sub-dia-li)"/><text x="44" y="110" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">1</text><text x="44" y="128" text-anchor="middle" font-size="9" fill="var(--ink)">Lập nhóm</text>' +
        '<circle cx="112" cy="106" r="10" fill="var(--sub-dia-li)"/><text x="112" y="110" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">2</text><text x="112" y="128" text-anchor="middle" font-size="9" fill="var(--ink)">Phân công</text>' +
        '<circle cx="180" cy="106" r="10" fill="var(--sub-dia-li)"/><text x="180" y="110" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">3</text><text x="180" y="128" text-anchor="middle" font-size="9" fill="var(--ink)">Chọn điểm</text>' +
        '<circle cx="248" cy="106" r="10" fill="var(--sub-dia-li)"/><text x="248" y="110" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">4</text><text x="248" y="128" text-anchor="middle" font-size="9" fill="var(--ink)">Thu tài liệu</text>' +
        '<circle cx="316" cy="106" r="10" fill="var(--ok)"/><text x="316" y="110" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">5</text><text x="316" y="128" text-anchor="middle" font-size="9" font-weight="700" fill="var(--ok)">Báo cáo</text>' +
        '<rect x="16" y="138" width="328" height="20" rx="6" fill="var(--surface)" stroke="var(--border)"/>' +
        '<text x="180" y="152" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--ink)">Báo cáo chuẩn 3 phần: Ý nghĩa → Hiện trạng &amp; Nguyên nhân → Giải pháp</text>' +
        '</svg>',
      points: [
        {
          label: '4 nội dung gợi ý tìm hiểu ở địa phương',
          body: 'Mỗi nhóm chọn 1 nội dung phù hợp nơi sinh sống: <strong>(1) Nguồn lợi tự nhiên</strong> (đất, sinh vật, khoáng sản, nước &amp; vai trò); <strong>(2) Ô nhiễm môi trường</strong> (không khí, nước, đất; hậu quả &amp; khắc phục); <strong>(3) Thiên tai &amp; phòng chống</strong> (bão, lũ, hạn hán, trượt lở đất, xâm nhập mặn); <strong>(4) Bảo vệ thiên nhiên</strong> (dùng tài nguyên hợp lí &amp; cải tạo đất, nước, không khí).'
        },
        {
          label: 'Quy trình 5 bước tiến hành chuẩn nhóm',
          body: '<strong>Bước a:</strong> Thành lập nhóm và chọn 1 nội dung; <strong>Bước b:</strong> Phân công nhiệm vụ rõ ràng cho từng bạn; <strong>Bước c:</strong> Xác định thời gian và địa điểm tham quan an toàn; <strong>Bước d:</strong> Thu thập và xử lí tài liệu; <strong>Bước đ:</strong> Viết báo cáo súc tích và trình bày trước lớp.'
        },
        {
          label: '3 kênh thu thập & xử lí tài liệu khoa học',
          body: 'Kết hợp đủ 3 nguồn để thông tin khách quan: <strong>(1) Tài liệu thứ cấp</strong> từ sách vở, internet, cơ quan quản lí địa phương; <strong>(2) Tham quan thực tế</strong> quan sát, chụp ảnh, ghi chép; <strong>(3) Phỏng vấn người dân địa phương</strong> (phương pháp xã hội học). Sau đó phân tích, tổng hợp, so sánh số liệu.'
        },
        {
          label: 'Bố cục báo cáo chuẩn 3 ý & công cụ thuyết trình',
          body: 'Báo cáo viết ngắn gọn, rõ mạch: <strong>(1) Ý nghĩa</strong> của việc tìm hiểu môi trường → <strong>(2) Hiện trạng &amp; Nguyên nhân</strong> → <strong>(3) Giải pháp đề xuất</strong>. Khi trình bày trước lớp cần phân công người thuyết trình và đính kèm <strong>tranh ảnh, bảng số liệu, biểu đồ</strong> trực quan.'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Lập dàn ý báo cáo thực hành (Nội dung 2: Ô nhiễm môi trường)',
          problem: 'Nhóm của Khải ở Hà Nội chọn tìm hiểu vấn đề "Ô nhiễm không khí và rác thải sinh hoạt tại khu phố". Hãy lập khung báo cáo ngắn gọn chuẩn 3 phần theo SGK Bài 30.',
          hint: 'Bám đúng 3 gạch đầu dòng của Bước đ: Ý nghĩa → Hiện trạng &amp; Nguyên nhân → Giải pháp, kèm 1 loại minh hoạ.',
          steps: [
            '<strong>Bước 1 — Ý nghĩa:</strong> Hiểu rõ chất lượng không khí, rác thải nơi mình ở ảnh hưởng trực tiếp tới sức khoẻ cộng đồng, từ đó hình thành ý thức sống xanh.',
            '<strong>Bước 2 — Hiện trạng &amp; Nguyên nhân:</strong> Giờ cao điểm có nhiều bụi mịn, tiếng ồn và một số điểm rác chưa phân loại; nguyên nhân do mật độ xe máy–ô tô cao, công trình xây dựng và thói quen dùng nhiều túi ni-lông.',
            '<strong>Bước 3 — Giải pháp &amp; Minh hoạ:</strong> Tăng đi bộ/xe buýt, phân loại rác 3 ngăn, trồng thêm cây xanh ban công – vỉa hè; trình bày kèm ảnh chụp thực tế và biểu đồ lượng rác nhựa giảm sau 1 tuần thực hiện 3R.'
          ]
        },
        {
          type: 'Dạng 2 · Lập kế hoạch phân công nhóm 4 bạn trước buổi tham quan',
          problem: 'Một nhóm 4 bạn lớp 6A03 chuẩn bị khảo sát hồ công viên gần trường. Hãy phân công nhiệm vụ hợp lí để hoàn thành đủ 3 kênh thu thập tài liệu.',
          hint: 'Mỗi bạn phụ trách 1 khâu rõ ràng: tìm tài liệu mạng/sách, chụp ảnh thực tế, phỏng vấn người dân, và tổng hợp biểu đồ – trình bày.',
          steps: [
            '<strong>Bước 1 — Bạn 1 (Tài liệu):</strong> Tra cứu diện tích, lịch sử cải tạo hồ từ sách báo và cổng thông tin quận/phường.',
            '<strong>Bước 2 — Bạn 2 (Thực tế):</strong> Ghi chép hiện trạng mặt nước, cây xanh, thùng rác và chụp ảnh minh hoạ tại công viên.',
            '<strong>Bước 3 — Bạn 3 &amp; Bạn 4 (Xã hội học &amp; Báo cáo):</strong> Bạn 3 hỏi ngắn 3–5 cô chú tập thể dục về sự thay đổi của hồ; Bạn 4 tổng hợp bảng số liệu, vẽ sơ đồ và đại diện nhóm thuyết trình.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Viết báo cáo lan man, chỉ chép trên mạng mà không gắn địa phương',
          wrong: 'Chép nguyên bài văn chung chung về ô nhiễm toàn cầu, thiếu hiện trạng nơi mình sống và thiếu minh hoạ.',
          right: 'Bài 30 yêu cầu gắn <strong>thực tế địa phương</strong>, viết súc tích đủ 3 phần (Ý nghĩa – Hiện trạng &amp; Nguyên nhân – Giải pháp) kèm ảnh hoặc bảng số liệu.'
        },
        {
          title: 'Bỏ qua bước phỏng vấn người dân địa phương (phương pháp xã hội học)',
          wrong: 'Chỉ đứng nhìn qua loa hoặc chỉ tìm trên internet rồi kết luận ngay.',
          right: 'Hỏi người dân sống lâu năm tại địa phương giúp biết rõ <strong>sự thay đổi theo thời gian</strong> (xưa sạch – nay ra sao, mùa nào hay ngập/hạn).'
        }
      ],
      quickCheck: [
        {
          q: 'Nội dung nào KHÔNG nằm trong 4 chủ đề gợi ý của Bài 30 SGK Địa lí 6?',
          opts: ['Nguồn lợi tự nhiên ở địa phương', 'Ô nhiễm môi trường', 'Thiên tai và phòng chống thiên tai', 'Cấu tạo bên trong lõi Trái Đất'],
          ans: 3,
          exp: '4 chủ đề Bài 30 gồm: Nguồn lợi tự nhiên, Ô nhiễm môi trường, Thiên tai & phòng chống, và Bảo vệ thiên nhiên.'
        },
        {
          q: 'Trong Bài 30, việc trò chuyện, hỏi thông tin từ người dân sinh sống tại địa phương được gọi là gì?',
          opts: ['Phương pháp thiên văn học', 'Phương pháp xã hội học', 'Phương pháp khai khoáng', 'Phương pháp viễn thám'],
          ans: 1,
          exp: 'SGK ghi rõ: tìm hiểu qua người dân địa phương là phương pháp xã hội học.'
        },
        {
          q: 'Báo cáo thực hành Bài 30 cần trình bày ngắn gọn theo 3 phần chính nào?',
          opts: [
            'Mở bài thơ ca → Kể chuyện → Kết bài',
            'Ý nghĩa tìm hiểu → Hiện trạng và nguyên nhân → Một số giải pháp',
            'Chỉ liệt kê tên các thành viên nhóm',
            'Chỉ dán ảnh không cần chữ'
          ],
          ans: 1,
          exp: 'Báo cáo chuẩn SGK gồm đủ 3 ý: Ý nghĩa, Hiện trạng & Nguyên nhân, và Một số giải pháp (kèm tranh ảnh, bảng số liệu, biểu đồ).'
        }
      ]
    }
  ];
})();
