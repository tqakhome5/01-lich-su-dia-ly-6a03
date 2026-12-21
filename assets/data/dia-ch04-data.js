/**
 * assets/data/dia-ch04-data.js — Dữ liệu Ôn nhanh 5 phút (5 Mảnh chuẩn v4.2)
 * Địa lí 6 · Chương 4: Khí hậu và biến đổi khí hậu (Bài 15–18 · SGK Kết nối tri thức)
 */
(function () {
  'use strict';

  window.LSDL6_CHAPTER_LESSONS = window.LSDL6_CHAPTER_LESSONS || {};

  window.LSDL6_CHAPTER_LESSONS['dia-ch04'] = [
    {
      num: 'Bài 15',
      name: 'Lớp vỏ khí của Trái Đất. Khí áp và gió',
      pages: 'tr. 142–145',
      core: 'Không khí gần mặt đất gồm <strong>78% Nitơ, 21% Ô-xi, 1% hơi nước &amp; khí khác</strong>; khí quyển chia thành <strong>3 tầng</strong> (Đối lưu – Bình lưu – Các tầng cao). Không khí có 4 khối khí, <strong>7 đai khí áp</strong> và <strong>3 loại gió thường xuyên</strong> luôn thổi từ áp cao về áp thấp.',
      example: 'Ở <strong>tầng đối lưu</strong>, cứ lên cao 100 m nhiệt độ giảm 0,6°C; còn <strong>tầng bình lưu</strong> có lớp ô-dôn chắn tia cực tím bảo vệ sự sống.',
      hook: 'Khí quyển như chiếc áo giáp 3 tầng bao bọc Trái Đất; sự chênh lệch sức ép tạo nên <strong>7 đai khí áp</strong> và đẩy không khí chuyển động từ <strong>áp cao về áp thấp</strong> thành 3 loại gió hành tinh.',
      whenUsed: 'Phiếu bài tập hỏi tỉ lệ 3 thành phần không khí, đặc điểm tầng đối lưu/bình lưu, phân biệt 4 khối khí, đọc khí áp kế, hoàn thành bảng 3 loại gió thường xuyên hoặc giải thích vì sao gió bị lệch hướng.',
      tts: 'Bài 15: Lớp vỏ khí của Trái Đất, khí áp và gió. Không khí gần mặt đất gồm 78 phần trăm nitơ, 21 phần trăm ô-xi, 1 phần trăm hơi nước, khí các-bô-níc và các khí khác. Khí quyển chia thành 3 tầng: tầng đối lưu từ 0 đến 8 đến 16 ki-lô-mét sinh ra mây mưa sấm sét, cứ lên cao 100 mét giảm 0,6 độ C; tầng bình lưu đến 50 ki-lô-mét có lớp ô-dôn hấp thụ tia cực tím; và các tầng cao không khí rất loãng. Đáy tầng đối lưu hình thành 4 khối khí là nóng, lạnh, đại dương và lục địa. Khí áp trung bình mặt biển là 1013 mi-li-ba, đo bằng khí áp kế, phân bố thành 7 đai khí áp xen kẽ từ Xích đạo về cực. Gió thổi từ áp cao về áp thấp gồm 3 loại gió thường xuyên là gió Mậu dịch hay Tín phong, gió Tây ôn đới và gió Đông cực.',
      visualSvg: '<svg viewBox="0 0 360 180" class="w-full h-auto" role="img" aria-label="Sơ đồ 3 tầng khí quyển và thành phần không khí">' +
        '<rect x="6" y="6" width="348" height="168" rx="12" fill="var(--surface-soft)" stroke="var(--border)"/>' +
        '<text x="180" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--sub-dia-li)">3 TẦNG KHÍ QUYỂN &amp; THÀNH PHẦN KHÔNG KHÍ</text>' +
        '<rect x="16" y="34" width="194" height="36" rx="8" fill="var(--surface)" stroke="var(--border)"/>' +
        '<text x="24" y="49" font-size="10.5" font-weight="800" fill="var(--muted)">3. Các tầng cao (&gt; 50 km)</text>' +
        '<text x="24" y="63" font-size="9.5" fill="var(--ink)">Không khí rất loãng · Sao băng, cực quang</text>' +
        '<rect x="16" y="75" width="194" height="40" rx="8" fill="var(--sub-dia-li-soft)" stroke="var(--sub-dia-li)"/>' +
        '<text x="24" y="91" font-size="10.5" font-weight="800" fill="var(--sub-dia-li)">2. Tầng bình lưu (8–16 → 50 km)</text>' +
        '<text x="24" y="106" font-size="9.5" fill="var(--ink)">Lớp ô-dôn cản tia cực tím · Bay ngang</text>' +
        '<rect x="16" y="120" width="194" height="44" rx="8" fill="var(--surface)" stroke="var(--ok)" stroke-width="1.5"/>' +
        '<text x="24" y="136" font-size="10.5" font-weight="800" fill="var(--ok)">1. Tầng đối lưu (0 → 8–16 km)</text>' +
        '<text x="24" y="150" font-size="9.5" fill="var(--ink)">Mây, mưa, sét · Lên 100 m giảm 0,6°C</text>' +
        '<rect x="220" y="34" width="124" height="130" rx="10" fill="var(--surface)" stroke="var(--border)"/>' +
        '<text x="282" y="51" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--ink)">Thành phần khí</text>' +
        '<rect x="232" y="60" width="100" height="22" rx="6" fill="var(--sub-dia-li-soft)" stroke="var(--sub-dia-li)"/>' +
        '<text x="282" y="75" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--sub-dia-li)">78% Nitơ</text>' +
        '<rect x="232" y="88" width="100" height="22" rx="6" fill="var(--surface-soft)" stroke="var(--ok)"/>' +
        '<text x="282" y="103" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--ok)">21% Ô-xi</text>' +
        '<rect x="232" y="116" width="100" height="38" rx="6" fill="var(--sub-lich-su-soft)" stroke="var(--sub-lich-su)"/>' +
        '<text x="282" y="132" text-anchor="middle" font-size="10" font-weight="800" fill="var(--sub-lich-su)">1% Hơi nước,</text>' +
        '<text x="282" y="146" text-anchor="middle" font-size="9.5" fill="var(--ink)">CO₂ &amp; khí khác</text>' +
        '</svg>',
      points: [
        {
          label: 'Thành phần không khí & vai trò sinh tồn',
          body: 'Không khí gần mặt đất gồm: <strong>78% Nitơ</strong>, <strong>21% Ô-xi</strong> (duy trì hô hấp và sự cháy), và <strong>1% hơi nước, khí các-bô-níc và các khí khác</strong>. Tuy chiếm tỉ lệ nhỏ nhưng <strong>hơi nước</strong> là nguồn sinh ra mây, mưa; còn <strong>khí các-bô-níc</strong> cần cho cây xanh quang hợp và giữ nhiệt cho Trái Đất.'
        },
        {
          label: '3 tầng khí quyển (phân theo nhiệt độ & độ loãng)',
          body: '<strong>Tầng đối lưu (0 → 8–16 km):</strong> nhiệt độ giảm theo độ cao (lên 100 m giảm 0,6°C), không khí chuyển động thẳng đứng, sinh ra mọi hiện tượng thời tiết (mây, mưa, sấm sét, cầu vồng). <strong>Tầng bình lưu (8–16 → 50 km):</strong> nhiệt độ tăng theo độ cao, không khí chuyển động ngang, có <strong>lớp ô-dôn</strong> hấp thụ phần lớn bức xạ cực tím. <strong>Các tầng cao (&gt; 50 km: giữa, nhiệt, khuếch tán):</strong> không khí rất loãng, có sao băng và cực quang.'
        },
        {
          label: '4 khối khí & hiện tượng biến tính',
          body: 'Hình thành ở đáy tầng đối lưu do tiếp xúc bề mặt đệm: <strong>Khối khí nóng</strong> (vĩ độ thấp, nhiệt độ cao), <strong>Khối khí lạnh</strong> (vĩ độ cao, nhiệt độ thấp), <strong>Khối khí đại dương</strong> (trên biển/đại dương, ẩm lớn), <strong>Khối khí lục địa</strong> (trên đất liền, tương đối khô). Khi di chuyển qua mặt đệm khác, khối khí biến tính và đổi thời tiết nơi đi qua (vd: khối khí nóng ẩm tràn lên mặt đệm lạnh sinh sương mù).'
        },
        {
          label: 'Khí áp, 7 đai khí áp & 3 loại gió thường xuyên',
          body: '<strong>Khí áp</strong> là sức ép khí quyển lên 1 đơn vị diện tích mặt đất; đo bằng <strong>khí áp kế</strong>, đơn vị <strong>mb</strong> (TB mặt biển = <strong>1 013 mb</strong> ≈ 760 mmHg). <strong>7 đai khí áp</strong> xen kẽ đối xứng qua Xích đạo (bị chia cắt do lục địa – đại dương): Áp thấp Xích đạo (0°), Áp cao cận chí tuyến (30°B/N), Áp thấp ôn đới (60°B/N), Áp cao cực (90°B/N). <strong>Gió</strong> thổi từ áp cao về áp thấp gồm: <strong>Mậu dịch / Tín phong</strong> (30° → 0°, ổn định), <strong>Tây ôn đới</strong> (30° → 60°, ấm ẩm gây mưa) và <strong>Đông cực</strong> (90° → 60°, khô lạnh).'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Hoàn thành bảng 3 loại gió thường xuyên trên Trái Đất',
          problem: 'Hãy xác định nơi xuất phát – đích đến và hướng thổi ở cả hai bán cầu của gió Mậu dịch (Tín phong), gió Tây ôn đới và gió Đông cực.',
          hint: 'Luôn nhớ quy tắc: Gió thổi từ Áp cao (+) → Áp thấp (−), rồi áp lực Cô-ri-ô-lít (BBC lệch phải, NBC lệch trái).',
          steps: [
            '<strong>Bước 1 — Gió Mậu dịch (Tín phong):</strong> Thổi từ <strong>Áp cao cận chí tuyến (30°)</strong> về <strong>Áp thấp Xích đạo (0°)</strong>. Hướng thổi: BBC là <strong>Đông Bắc</strong>, NBC là <strong>Đông Nam</strong> (ổn định).',
            '<strong>Bước 2 — Gió Tây ôn đới:</strong> Thổi từ <strong>Áp cao cận chí tuyến (30°)</strong> về <strong>Áp thấp ôn đới (60°)</strong>. Hướng thổi: BBC là <strong>Tây Nam</strong>, NBC là <strong>Tây Bắc</strong> (ấm, ẩm, gây mưa).',
            '<strong>Bước 3 — Gió Đông cực:</strong> Thổi từ <strong>Áp cao cực (90°)</strong> về <strong>Áp thấp ôn đới (60°)</strong>. Hướng thổi: BBC là <strong>Đông Bắc</strong>, NBC là <strong>Đông Nam</strong> (khô, lạnh).'
          ]
        },
        {
          type: 'Dạng 2 · Tính nhanh nhiệt độ theo độ cao ở tầng đối lưu',
          problem: 'Tại chân một ngọn núi cao 0 m, nhiệt độ không khí đo được là 28°C. Hỏi tại đỉnh núi cao 1 500 m ở cùng thời điểm, nhiệt độ không khí khoảng bao nhiêu độ C?',
          hint: 'Áp dụng quy luật tầng đối lưu SGK tr. 143: cứ lên cao 100 m, nhiệt độ giảm trung bình 0,6°C.',
          steps: [
            '<strong>Bước 1 — Tìm độ chênh lệch độ cao:</strong> Đỉnh núi cao hơn chân núi là 1 500 m (bằng 15 lần mốc 100 m).',
            '<strong>Bước 2 — Tính mức giảm nhiệt độ:</strong> (1 500 : 100) × 0,6°C = 15 × 0,6°C = <strong>9°C</strong>.',
            '<strong>Bước 3 — Kết luận nhiệt độ đỉnh núi:</strong> 28°C − 9°C = <strong>19°C</strong>.'
          ]
        },
        {
          type: 'Dạng 3 · Giải thích vì sao gió không thổi thẳng Bắc – Nam',
          problem: 'Tại sao các loại gió thường xuyên trên Trái Đất không thổi thẳng theo chiều Bắc – Nam từ đai áp cao sang đai áp thấp?',
          hint: 'Liên kết ngay kiến thức Chương 2 Địa lí 6 về hệ quả Trái Đất tự quay quanh trục!',
          steps: [
            '<strong>Bước 1 — Nguyên nhân:</strong> Do Trái Đất tự quay quanh trục sinh ra <strong>lực Cô-ri-ô-lít</strong> làm lệch hướng mọi vật chuyển động trên bề mặt Trái Đất.',
            '<strong>Bước 2 — Hệ quả ở 2 bán cầu:</strong> Nhìn xuôi theo hướng chuyển động, gió bị lệch về <strong>bên phải ở Bán cầu Bắc</strong> và lệch về <strong>bên trái ở Bán cầu Nam</strong> → tạo thành các hướng chéo như Đông Bắc, Đông Nam, Tây Nam, Tây Bắc.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Nhầm nơi có lớp ô-dôn với nơi sinh ra mây, mưa',
          wrong: 'Ghi "tầng đối lưu có lớp ô-dôn" hoặc "mây mưa nằm ở tầng bình lưu".',
          right: '<strong>Tầng đối lưu</strong> (sát mặt đất) = mây, mưa, sấm sét. <strong>Tầng bình lưu</strong> (tầng giữa) = lớp <strong>ô-dôn</strong> chắn tia cực tím.'
        },
        {
          title: 'Nhầm hướng thổi của gió (từ đâu tới đâu)',
          wrong: 'Đoán gió thổi từ áp thấp sang áp cao, hoặc gọi tên hướng gió theo nơi gió thổi tới.',
          right: 'Gió luôn thổi từ <strong>Áp cao (+) → Áp thấp (−)</strong>; tên hướng gió gọi theo <strong>nơi gió xuất phát</strong> (vd: gió từ Đông Bắc thổi tới gọi là gió Đông Bắc).'
        }
      ],
      quickCheck: [
        {
          q: 'Trong khí quyển, lớp ô-dôn có vai trò hấp thụ phần lớn bức xạ cực tím bảo vệ sự sống nằm ở tầng nào?',
          opts: ['Tầng đối lưu', 'Tầng bình lưu', 'Tầng khuếch tán', 'Sát mặt đất'],
          ans: 1,
          exp: 'Tầng bình lưu (từ 8–16 km đến 50 km) chứa lớp ô-dôn giúp hấp thụ phần lớn tia cực tím.'
        },
        {
          q: 'Loại gió thường xuyên nào thổi từ đai áp cao cận chí tuyến (30°) về đai áp thấp ôn đới (60°), mang tính chất ấm ẩm và gây mưa?',
          opts: ['Gió Mậu dịch (Tín phong)', 'Gió Tây ôn đới', 'Gió Đông cực', 'Gió đất – gió biển'],
          ans: 1,
          exp: 'Gió Tây ôn đới thổi từ áp cao cận chí tuyến (30°) về áp thấp ôn đới (60°), có tính chất ấm, ẩm và gây mưa.'
        },
        {
          q: 'Khí áp trung bình chuẩn trên mặt biển đo bằng khí áp kế có giá trị là bao nhiêu?',
          opts: ['760 mb', '1 013 mb', '100 mb', '2 000 mb'],
          ans: 1,
          exp: 'Khí áp trung bình trên mặt biển là 1 013 mb (tương đương khoảng 760 mmHg).'
        }
      ]
    },
    {
      num: 'Bài 16',
      name: 'Nhiệt độ không khí. Mây và mưa',
      pages: 'tr. 146–149',
      core: 'Bề mặt đất hấp thụ nhiệt Mặt Trời rồi toả vào không khí làm không khí nóng lên; <strong>vĩ độ thấp nóng hơn vĩ độ cao</strong>. Khi không khí <strong>bão hoà hơi nước (100%)</strong> mà tiếp tục lạnh đi hoặc thêm ẩm sẽ ngưng tụ thành <strong>mây và mưa</strong>; mưa nhiều nhất ở Xích đạo (&gt; 2 000 mm/năm).',
      example: 'Trạm Láng (Hà Nội) ngày 25/7/2019 đo 4 mốc (27°C, 27°C, 32°C, 30°C) → nhiệt độ trung bình ngày là <strong>(27 + 27 + 32 + 30) : 4 = 29°C</strong>.',
      hook: 'Mặt đất là "bếp sưởi" làm nóng không khí theo <strong>góc chiếu Mặt Trời</strong>, còn hơi nước bốc lên gặp lạnh sẽ <strong>ngưng tụ thành mây rồi rơi thành mưa</strong>.',
      whenUsed: 'Phiếu bài tập yêu cầu tính nhiệt độ trung bình ngày/năm, giải thích vì sao vĩ độ thấp nóng hơn vĩ độ cao, đọc nhiệt kế – ẩm kế, mô tả quá trình tạo mây mưa hoặc nêu quy luật phân bố mưa trên Trái Đất.',
      tts: 'Bài 16: Nhiệt độ không khí, mây và mưa. Mặt Trời chiếu xuống làm mặt đất nóng lên rồi toả nhiệt vào không khí. Nhiệt độ không khí đo bằng nhiệt kế đặt trong lều khí tượng sơn trắng cách mặt đất 1,5 mét, đo ít nhất 4 lần một ngày lúc 1, 7, 13 và 19 giờ. Vĩ độ thấp có góc chiếu tia sáng mặt trời lớn nên nóng hơn vùng vĩ độ cao, ví dụ Ma-ni-la 27,3 độ C, Xơ-un 13,3 độ C, Tích-xi âm 12,8 độ C. Độ ẩm không khí đo bằng ẩm kế theo đơn vị phần trăm, còn lượng mưa đo bằng thùng đo mưa hay vũ kế theo đơn vị mi-li-mét. Khi không khí bão hoà 100 phần trăm hơi nước mà bị lạnh đi hoặc bổ sung thêm hơi nước, hơi nước ngưng tụ thành mây, các hạt nước lớn dần đủ nặng rơi xuống thành mưa. Lượng mưa phân bố không đều: vùng Xích đạo trên 2000 mi-li-mét một năm, chí tuyến và vùng cực dưới 500 mi-li-mét, vùng ôn đới từ 500 đến hơn 1000 mi-li-mét.',
      visualSvg: '<svg viewBox="0 0 360 180" class="w-full h-auto" role="img" aria-label="Sơ đồ quá trình hình thành mây mưa và quy luật nhiệt độ theo vĩ độ">' +
        '<rect x="6" y="6" width="348" height="168" rx="12" fill="var(--surface-soft)" stroke="var(--border)"/>' +
        '<text x="180" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--sub-dia-li)">QUÁ TRÌNH TẠO MÂY MƯA &amp; PHÂN BỐ NHIỆT – MƯA</text>' +
        '<circle cx="48" cy="56" r="15" fill="var(--sub-nangcao-soft)" stroke="var(--sub-nangcao)" stroke-width="2"/>' +
        '<text x="48" y="60" text-anchor="middle" font-size="10" font-weight="800" fill="var(--sub-nangcao)">☀️ Đốt</text>' +
        '<rect x="16" y="132" width="174" height="32" rx="8" fill="var(--sub-dia-li-soft)" stroke="var(--sub-dia-li)"/>' +
        '<text x="103" y="152" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--sub-dia-li)">Biển, sông, hồ, sinh vật</text>' +
        '<path d="M62 128 Q68 104 76 86 M96 128 Q102 104 110 86" stroke="var(--sub-dia-li)" stroke-width="2" fill="none" stroke-dasharray="3 2"/>' +
        '<text x="86" y="114" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--ink)">1. Bốc hơi</text>' +
        '<path d="M98 76 Q92 60 112 58 Q122 44 144 54 Q166 52 172 68 Q178 82 158 84 L106 84 Q94 84 98 76 Z" fill="var(--surface)" stroke="var(--sub-dia-li)" stroke-width="2"/>' +
        '<text x="135" y="72" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--sub-dia-li)">2. Bão hoà → Mây</text>' +
        '<path d="M136 90 L132 106 M152 90 L148 106 M166 90 L162 106" stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round"/>' +
        '<text x="150" y="122" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--ok)">3. Hạt nặng → Mưa</text>' +
        '<rect x="200" y="36" width="144" height="128" rx="10" fill="var(--surface)" stroke="var(--border)"/>' +
        '<text x="272" y="53" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--ink)">Theo vĩ độ (0° → 90°)</text>' +
        '<rect x="210" y="61" width="124" height="28" rx="6" fill="var(--sub-lich-su-soft)" stroke="var(--active-beacon)"/>' +
        '<text x="272" y="79" text-anchor="middle" font-size="10" font-weight="800" fill="var(--active-beacon)">0°: Nóng · Mưa &gt;2000mm</text>' +
        '<rect x="210" y="95" width="124" height="28" rx="6" fill="var(--surface-soft)" stroke="var(--ok)"/>' +
        '<text x="272" y="113" text-anchor="middle" font-size="10" font-weight="700" fill="var(--ok)">Ôn đới: 500–1000+ mm</text>' +
        '<rect x="210" y="129" width="124" height="28" rx="6" fill="var(--sub-dia-li-soft)" stroke="var(--sub-dia-li)"/>' +
        '<text x="272" y="147" text-anchor="middle" font-size="10" font-weight="800" fill="var(--sub-dia-li)">Chí tuyến &amp; Cực: &lt;500mm</text>' +
        '</svg>',
      points: [
        {
          label: 'Nhiệt độ không khí & quy chuẩn đo bằng nhiệt kế',
          body: 'Các tia sáng mặt trời đi qua khí quyển chỉ làm nóng không khí không đáng kể; chủ yếu <strong>mặt đất hấp thụ nhiệt rồi phản hồi lại</strong> mới làm không khí nóng rõ rệt. Đo bằng <strong>nhiệt kế</strong> (thuỷ ngân/rượu hoặc điện tử, đơn vị <strong>°C</strong>) đặt trong <strong>lều khí tượng sơn trắng cách mặt đất 1,5 m</strong>; ở Việt Nam đo ít nhất 4 lần/ngày (<strong>1h, 7h, 13h, 19h</strong>).'
        },
        {
          label: 'Thay đổi nhiệt độ theo vĩ độ (và độ cao)',
          body: '<strong>Vĩ độ thấp nóng hơn vĩ độ cao</strong> vì quanh năm có góc chiếu của tia sáng mặt trời với mặt đất lớn nên nhận nhiều nhiệt; càng lên gần cực góc chiếu càng nhỏ → lạnh dần (SGK: Ma-ni-la <strong>27,3°C</strong> → Xơ-un <strong>13,3°C</strong> → Tích-xi <strong>−12,8°C</strong>). Ngoài ra, theo Bài 15, càng lên cao nhiệt độ cũng giảm (100 m giảm 0,6°C).'
        },
        {
          label: 'Quá trình tạo mây, mưa · Ẩm kế & Vũ kế',
          body: 'Hơi nước bốc lên từ đại dương, sông, hồ, bề mặt đất và thoát hơi từ sinh vật tạo <strong>độ ẩm không khí</strong> (đo bằng <strong>ẩm kế</strong>, đơn vị <strong>%</strong>; lượng mưa đo bằng <strong>thùng đo mưa / vũ kế</strong>, đơn vị <strong>mm</strong>). Khi không khí chứa tối đa hơi nước là <strong>bão hoà (100%)</strong>; nếu tiếp tục thêm hơi nước hoặc bị lạnh đi → <strong>ngưng tụ thành các hạt nước nhỏ nhẹ tập hợp thành mây</strong> → hạt nước lớn dần đủ nặng rơi xuống thành <strong>mưa</strong>.'
        },
        {
          label: 'Phân bố lượng mưa trung bình năm trên Trái Đất',
          body: 'Phân bố <strong>không đều</strong> theo vĩ độ: vùng <strong>Xích đạo</strong> mưa nhiều nhất (<strong>&gt; 2 000 mm/năm</strong>); vùng <strong>chí tuyến và vùng cực</strong> mưa rất ít (<strong>&lt; 500 mm/năm</strong>, nhiều hoang mạc &lt; 200 mm); vùng <strong>ôn đới</strong> dao động từ <strong>500 đến hơn 1 000 mm/năm</strong>.'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Tính nhiệt độ trung bình ngày & trung bình năm (Bài tập SGK)',
          problem: 'Trạm khí tượng A có nhiệt độ 12 tháng (°C) lần lượt là: 25,8; 26,7; 27,9; 28,9; 28,3; 27,5; 27,1; 27,1; 26,8; 26,7; 26,4; 25,7. Hãy tính nhiệt độ trung bình năm của trạm A.',
          hint: 'Cộng đủ cả 12 tháng rồi chia cho 12; làm tròn 1 chữ số thập phân và ghi đủ đơn vị °C.',
          steps: [
            '<strong>Bước 1 — Công thức:</strong> Nhiệt độ trung bình năm = (Tổng nhiệt độ 12 tháng) : 12.',
            '<strong>Bước 2 — Tính tổng 12 tháng:</strong> 25,8 + 26,7 + 27,9 + 28,9 + 28,3 + 27,5 + 27,1 + 27,1 + 26,8 + 26,7 + 26,4 + 25,7 = <strong>324,9°C</strong>.',
            '<strong>Bước 3 — Chia 12 &amp; kết luận:</strong> 324,9 : 12 = 27,075°C ≈ <strong>27,1°C</strong> (nóng quanh năm, thuộc đới nóng).'
          ]
        },
        {
          type: 'Dạng 2 · Đọc ẩm kế & mô tả 3 bước hình thành mây, mưa',
          problem: 'Một chiếc nhiệt – ẩm kế điện tử (SGK tr. 148) hiển thị 22,8°C và độ ẩm 85%. Còn bao nhiêu % nữa thì không khí bão hoà? Điều gì xảy ra tiếp theo nếu không khí tiếp tục lạnh đi?',
          hint: 'Mốc bão hoà là 100%; lấy 100% trừ số đang hiển thị, sau đó nối chuỗi bão hoà → ngưng tụ → mây → mưa.',
          steps: [
            '<strong>Bước 1 — Độ ẩm còn thiếu để bão hoà:</strong> 100% − 85% = <strong>15%</strong> nữa không khí sẽ đạt trạng thái bão hoà hơi nước.',
            '<strong>Bước 2 — Khi bão hoà &amp; lạnh đi:</strong> Hơi nước ngưng tụ thành các hạt nước nhỏ, nhẹ tập hợp lại thành từng đám gọi là <strong>mây</strong>.',
            '<strong>Bước 3 — Tạo mưa:</strong> Các hạt nước trong mây kết tụ lớn dần, khi đủ nặng thắng sức nâng của không khí sẽ rơi xuống mặt đất tạo thành <strong>mưa</strong>.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Nghĩ Mặt Trời đốt nóng trực tiếp không khí từ trên cao',
          wrong: 'Giải thích "càng lên cao càng gần Mặt Trời nên càng nóng".',
          right: 'Mặt đất hấp thụ nhiệt Mặt Trời rồi <strong>phản hồi lại vào không khí</strong> mới là nguồn nhiệt chính → càng lên cao xa mặt đất càng lạnh.'
        },
        {
          title: 'Nhầm đơn vị và dụng cụ đo nhiệt độ, độ ẩm, lượng mưa',
          wrong: 'Ghi độ ẩm đo bằng mm hoặc lượng mưa đo bằng %.',
          right: 'Nhớ bộ 3 chuẩn: <strong>Nhiệt kế (°C)</strong> · <strong>Ẩm kế (%)</strong> · <strong>Vũ kế / thùng đo mưa (mm)</strong>.'
        }
      ],
      quickCheck: [
        {
          q: 'Vì sao các vùng ở vĩ độ thấp (gần Xích đạo) có nhiệt độ không khí trung bình năm cao hơn vùng vĩ độ cao?',
          opts: [
            'Vì ở gần cực không có Mặt Trời chiếu tới',
            'Vì vùng vĩ độ thấp quanh năm có góc chiếu tia sáng mặt trời lớn nên mặt đất nhận được nhiều nhiệt hơn',
            'Vì vùng vĩ độ thấp có nhiều rừng hơn',
            'Vì không khí ở cực dày đặc hơn ở Xích đạo'
          ],
          ans: 1,
          exp: 'Góc chiếu của tia sáng mặt trời ở vĩ độ thấp lớn nên bề mặt đất nhận được nhiều nhiệt và toả nhiệt vào không khí mạnh hơn.'
        },
        {
          q: 'Nhiệt kế đo nhiệt độ không khí ở các trạm khí tượng phải đặt trong lều sơn trắng cách mặt đất bao nhiêu mét?',
          opts: ['0,5 m', '1,5 m', '3,0 m', '5,0 m'],
          ans: 1,
          exp: 'SGK tr. 146: Nhiệt kế đặt trong lều khí tượng sơn màu trắng, cách mặt đất 1,5 m để tránh ánh nắng trực tiếp và phản xạ nhiệt mặt đất.'
        },
        {
          q: 'Khu vực nào trên Trái Đất có lượng mưa trung bình năm lớn nhất (phần lớn trên 2 000 mm/năm)?',
          opts: ['Khu vực Chí tuyến', 'Khu vực Vòng cực', 'Khu vực Xích đạo', 'Trung tâm lục địa khô hạn'],
          ans: 2,
          exp: 'Khu vực Xích đạo có lượng mưa trên 2 000 mm/năm; trong khi Chí tuyến và vùng cực thường dưới 500 mm/năm.'
        }
      ]
    },
    {
      num: 'Bài 17',
      name: 'Thời tiết và khí hậu. Biến đổi khí hậu',
      pages: 'tr. 150–152',
      core: '<strong>Thời tiết</strong> diễn ra trong thời gian ngắn và luôn thay đổi; <strong>Khí hậu</strong> là tổng hợp thời tiết trong thời gian dài đã thành quy luật. Trái Đất có <strong>5 đới khí hậu</strong>; con người cần chủ động <strong>phòng tránh thiên tai 3 giai đoạn</strong> và giảm phát thải khí nhà kính.',
      example: 'Nói <em>"Thời tiết hôm nay nắng nhẹ thật đẹp!"</em> là đúng (ngắn hạn); còn <em>"Hà Nội mùa đông lạnh, mùa hạ nóng mưa nhiều"</em> là nói về <strong>khí hậu</strong> (quy luật nhiều năm).',
      hook: '<strong>Thời tiết</strong> là "tâm trạng hôm nay" của bầu trời, còn <strong>khí hậu</strong> là "tính cách nhiều năm" — chia Trái Đất thành 5 đới và đang biến đổi mạnh do khí nhà kính.',
      whenUsed: 'Phiếu bài tập yêu cầu phân biệt thời tiết với khí hậu, trình bày đặc điểm 1 trong 5 đới khí hậu, nêu biểu hiện biến đổi khí hậu hoặc đề xuất việc làm cụ thể ứng phó thiên tai và bảo vệ khí hậu.',
      tts: 'Bài 17: Thời tiết và khí hậu, biến đổi khí hậu. Thời tiết là trạng thái của khí quyển tại một thời điểm và khu vực cụ thể, luôn thay đổi. Khí hậu là tổng hợp các yếu tố thời tiết trong thời gian dài và đã trở thành quy luật. Trên Trái Đất có 5 đới khí hậu: 1 đới nóng giữa hai chí tuyến nóng quanh năm trên 20 độ C, mưa 1000 đến trên 2000 mi-li-mét, gió Mậu dịch; 2 đới ôn hoà từ chí tuyến đến vòng cực có nhiệt độ trung bình dưới 20 độ C, tháng nóng nhất từ 10 độ C trở lên, 4 mùa rõ rệt, mưa 500 đến 1000 mi-li-mét, gió Tây ôn đới; và 2 đới lạnh từ vòng cực đến cực có nhiệt độ mọi tháng dưới 10 độ C, băng tuyết quanh năm, mưa dưới 500 mi-li-mét, gió Đông cực. Biến đổi khí hậu biểu hiện qua nóng lên toàn cầu, băng tan, nước biển dâng và thiên tai cực đoan do gia tăng khí nhà kính như các-bô-níc và mê-tan. Phòng tránh thiên tai cần làm tốt cả 3 giai đoạn trước, trong và sau thiên tai, đồng thời tiết kiệm năng lượng, đi phương tiện công cộng và trồng cây xanh.',
      visualSvg: '<svg viewBox="0 0 360 180" class="w-full h-auto" role="img" aria-label="Sơ đồ 5 đới khí hậu trên Trái Đất theo vĩ độ">' +
        '<rect x="6" y="6" width="348" height="168" rx="12" fill="var(--surface-soft)" stroke="var(--border)"/>' +
        '<text x="180" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--sub-dia-li)">5 ĐỚI KHÍ HẬU TRÊN TRÁI ĐẤT THEO VĨ ĐỘ</text>' +
        '<circle cx="96" cy="100" r="64" fill="var(--surface)" stroke="var(--border)" stroke-width="2"/>' +
        '<path d="M52 54 A64 64 0 0 1 140 54 Z" fill="var(--sub-dia-li-soft)" stroke="var(--sub-dia-li)"/>' +
        '<path d="M36 78 L156 78 L140 54 L52 54 Z" fill="var(--surface-soft)" stroke="var(--ok)"/>' +
        '<rect x="33" y="78" width="126" height="44" fill="var(--sub-lich-su-soft)" stroke="var(--active-beacon)"/>' +
        '<path d="M36 122 L156 122 L140 146 L52 146 Z" fill="var(--surface-soft)" stroke="var(--ok)"/>' +
        '<path d="M52 146 A64 64 0 0 0 140 146 Z" fill="var(--sub-dia-li-soft)" stroke="var(--sub-dia-li)"/>' +
        '<line x1="32" y1="100" x2="160" y2="100" stroke="var(--active-beacon)" stroke-width="1.5" stroke-dasharray="3 2"/>' +
        '<text x="96" y="49" text-anchor="middle" font-size="9" font-weight="800" fill="var(--sub-dia-li)">Lạnh (B)</text>' +
        '<text x="96" y="70" text-anchor="middle" font-size="9" font-weight="800" fill="var(--ok)">Ôn hoà (B)</text>' +
        '<text x="96" y="104" text-anchor="middle" font-size="10" font-weight="800" fill="var(--active-beacon)">Đới nóng (0°)</text>' +
        '<text x="96" y="138" text-anchor="middle" font-size="9" font-weight="800" fill="var(--ok)">Ôn hoà (N)</text>' +
        '<text x="96" y="158" text-anchor="middle" font-size="9" font-weight="800" fill="var(--sub-dia-li)">Lạnh (N)</text>' +
        '<rect x="174" y="34" width="170" height="40" rx="8" fill="var(--sub-lich-su-soft)" stroke="var(--active-beacon)"/>' +
        '<text x="182" y="50" font-size="10" font-weight="800" fill="var(--active-beacon)">1 Đới nóng (23°27′B–23°27′N)</text>' +
        '<text x="182" y="65" font-size="9.5" fill="var(--ink)">T ≥ 20°C · 1000–2000+mm · Mậu dịch</text>' +
        '<rect x="174" y="80" width="170" height="40" rx="8" fill="var(--surface)" stroke="var(--ok)"/>' +
        '<text x="182" y="96" font-size="10" font-weight="800" fill="var(--ok)">2 Đới ôn hoà (23°27′–66°33′)</text>' +
        '<text x="182" y="111" font-size="9.5" fill="var(--ink)">T &lt; 20°C · 4 mùa · 500–1000mm · Tây</text>' +
        '<rect x="174" y="126" width="170" height="40" rx="8" fill="var(--sub-dia-li-soft)" stroke="var(--sub-dia-li)"/>' +
        '<text x="182" y="142" font-size="10" font-weight="800" fill="var(--sub-dia-li)">2 Đới lạnh (66°33′–90°)</text>' +
        '<text x="182" y="157" font-size="9.5" fill="var(--ink)">Mọi tháng &lt; 10°C · &lt;500mm · Đông cực</text>' +
        '</svg>',
      points: [
        {
          label: 'Phân biệt Thời tiết và Khí hậu',
          body: '<strong>Thời tiết</strong> là trạng thái khí quyển tại <strong>một thời điểm và khu vực cụ thể</strong> (nhiệt độ, độ ẩm, mưa, mây, gió...), <strong>luôn thay đổi</strong> (quan trắc toàn cầu vào 0, 6, 12, 18 giờ GMT). <strong>Khí hậu</strong> là tổng hợp các yếu tố thời tiết ở một nơi trong <strong>thời gian dài và đã trở thành quy luật</strong>.'
        },
        {
          label: '5 đới khí hậu trên Trái Đất (SGK tr. 151)',
          body: '<strong>1 Đới nóng (23°27′B–23°27′N):</strong> nóng quanh năm, T TB năm ≥ 20°C; mưa 1 000 đến &gt; 2 000 mm; gió Mậu dịch. <strong>2 Đới ôn hoà (23°27′–66°33′):</strong> T TB năm &lt; 20°C, tháng nóng nhất ≥ 10°C, 4 mùa rõ rệt; mưa 500–1 000 mm; gió Tây ôn đới. <strong>2 Đới lạnh (66°33′–90°):</strong> băng tuyết hầu như quanh năm, mọi tháng &lt; 10°C; mưa &lt; 500 mm; gió Đông cực.'
        },
        {
          label: 'Biểu hiện & nguyên nhân Biến đổi khí hậu',
          body: 'Là sự thay đổi khí hậu trong thời gian dài do tự nhiên và hoạt động con người (phát thải nhiều <strong>khí nhà kính: các-bô-níc, mê-tan...</strong>). <strong>3 biểu hiện chính:</strong> nóng lên toàn cầu (băng tan ở cực), mực nước biển dâng, và gia tăng các hiện tượng khí tượng thuỷ văn cực đoan (bão mạnh, lũ lụt, hạn hán như hồ cạn ở Buốc-ki-na Pha-xô).'
        },
        {
          label: 'Phòng tránh thiên tai & Giảm nhẹ biến đổi khí hậu',
          body: '<strong>Phòng tránh thiên tai 3 chặng:</strong> <em>Trước</em> (chủ động phòng ngừa, gia cố nhà, sơ tán), <em>Trong</em> (theo dõi, bảo đảm an toàn cá nhân), <em>Sau</em> (dọn dẹp, vệ sinh, phòng dịch bệnh). <strong>Giảm nhẹ biến đổi khí hậu:</strong> tiết kiệm năng lượng, đi phương tiện công cộng, hạn chế túi ni-lông, trồng cây xanh bảo vệ rừng, ứng dụng KHCN và tuyên truyền cộng đồng.'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Phân biệt Thời tiết vs Khí hậu & Vận dụng đi dã ngoại',
          problem: 'Cuối tuần lớp 6A03 đi dã ngoại; dự báo: nhiệt độ 15°C – 23°C, sáng sớm sương mù trời lạnh, trưa hửng nắng, có lúc có mưa. Bản tin này nói về thời tiết hay khí hậu? Khải cần chuẩn bị những gì?',
          hint: 'Nhìn khung thời gian (chỉ 1 ngày cuối tuần) để gọi tên, rồi đối chiếu từng hiện tượng thời tiết để liệt kê đồ dùng hợp lí.',
          steps: [
            '<strong>Bước 1 — Gọi tên:</strong> Bản tin chỉ mô tả trạng thái khí quyển trong <strong>1 ngày cụ thể</strong> và biến đổi từ sáng đến chiều → đây là <strong>thời tiết</strong>.',
            '<strong>Bước 2 — Chuẩn bị theo buổi sáng (15°C, sương mù):</strong> Mặc áo khoác ấm, mang khăn mỏng và đi giày kín để giữ ấm khi trời lạnh.',
            '<strong>Bước 3 — Chuẩn bị theo trưa chiều (23°C, nắng &amp; có lúc mưa):</strong> Mặc bên trong áo thoáng dễ cởi khi trưa ấm, mang thêm <strong>áo mưa hoặc ô (dù)</strong>, mũ nón và nước uống.'
          ]
        },
        {
          type: 'Dạng 2 · Nêu biện pháp phòng tránh bão & giảm khí nhà kính ở tuổi 11',
          problem: 'Nêu 3 việc làm cụ thể theo 3 giai đoạn để phòng tránh bão và 4 hành động hằng ngày của học sinh lớp 6 giúp giảm nhẹ biến đổi khí hậu.',
          hint: 'Tách rõ 2 vế: phòng tránh bão (Trước – Trong – Sau) và giảm nhẹ khí nhà kính (điện – đi lại – rác nhựa – cây xanh).',
          steps: [
            '<strong>Bước 1 — Phòng tránh bão 3 chặng:</strong> <em>Trước bão:</em> theo dõi tin bão, chằng chống nhà cửa, cắt tỉa cành cây, dự trữ nước &amp; lương thực, sơ tán khỏi vùng nguy hiểm. <em>Trong bão:</em> ở yên nơi trú ẩn an toàn, không ra ngoài. <em>Sau bão:</em> dọn vệ sinh môi trường, kiểm tra điện nước an toàn, phòng chống dịch bệnh.',
            '<strong>Bước 2 — 4 hành động tuổi 11 giảm khí nhà kính:</strong> (1) Tắt đèn, quạt, điều hoà khi ra khỏi phòng; (2) Đi bộ, đi xe đạp hoặc xe buýt đi học; (3) Hạn chế túi ni-lông, mang bình nước cá nhân; (4) Trồng và chăm sóc cây xanh, tuyên truyền bạn bè cùng bảo vệ rừng.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Dùng nhầm từ "khí hậu" cho hiện tượng diễn ra trong ngày',
          wrong: 'Nói "Khí hậu hôm nay nóng quá!" hay "Khí hậu sáng nay có mưa rào".',
          right: 'Hôm nay, sáng nay, tuần này luôn dùng <strong>Thời tiết</strong>; quy luật lặp lại nhiều năm mới dùng <strong>Khí hậu</strong>.'
        },
        {
          title: 'Đếm nhầm thành 3 đới khí hậu thay vì 5 đới',
          wrong: 'Trả lời "Trái Đất có 3 đới khí hậu: nóng, ôn hoà, lạnh".',
          right: 'Có 3 <em>loại</em> nhưng tổng cộng là <strong>5 đới khí hậu</strong>: <strong>1 đới nóng</strong> + <strong>2 đới ôn hoà</strong> (Bắc &amp; Nam) + <strong>2 đới lạnh</strong> (Bắc &amp; Nam).'
        }
      ],
      quickCheck: [
        {
          q: 'Câu nói nào sau đây mô tả đúng về KHÍ HẬU (không phải thời tiết)?',
          opts: [
            'Sáng nay ở Hà Nội có sương mù nhẹ và hơi se lạnh',
            'Chiều mai khu vực miền Trung có thể xuất hiện mưa dông',
            'Miền Bắc nước ta hằng năm có mùa hạ nóng ẩm mưa nhiều, mùa đông lạnh khô',
            'Lúc 13 giờ hôm nay nhiệt độ ngoài trời lên tới 34°C'
          ],
          ans: 2,
          exp: 'Khí hậu phản ánh quy luật lặp đi lặp lại trong thời gian dài (hằng năm); 3 phương án còn lại là thời tiết diễn ra trong ngày.'
        },
        {
          q: 'Đới khí hậu nào có nhiệt độ trung bình của tất cả các tháng trong năm đều dưới 10°C và chịu tác động thường xuyên của gió Đông cực?',
          opts: ['Đới nóng', 'Đới ôn hoà', 'Đới lạnh', 'Vùng Xích đạo'],
          ans: 2,
          exp: 'Đới lạnh (từ 66°33′ đến cực ở cả 2 bán cầu) có băng tuyết gần như quanh năm, mọi tháng đều dưới 10°C và gió Đông cực.'
        },
        {
          q: 'Nguyên nhân chủ yếu làm biến đổi khí hậu ngày nay diễn ra ngày càng nhanh là gì?',
          opts: [
            'Trái Đất ngừng quay quanh trục',
            'Con người thải ngày càng nhiều khí nhà kính (các-bô-níc, mê-tan...) vào khí quyển',
            'Số lượng đới khí hậu tăng lên thành 7 đới',
            'Nước biển bốc hơi ít đi'
          ],
          ans: 1,
          exp: 'Hoạt động sản xuất, giao thông, đốt nhiên liệu hoá thạch của con người thải mạnh khí nhà kính làm Trái Đất nóng lên nhanh.'
        }
      ]
    },
    {
      num: 'Bài 18',
      name: 'Thực hành: Phân tích biểu đồ nhiệt độ, lượng mưa',
      pages: 'tr. 153–154',
      core: 'Biểu đồ nhiệt độ – lượng mưa gồm <strong>trục trái (°C) + đường màu đỏ</strong> thể hiện nhiệt độ, <strong>trục phải (mm) + cột màu xanh</strong> thể hiện lượng mưa qua <strong>12 tháng</strong>. Dựa vào hình dáng đường đỏ và ngưỡng nhiệt–mưa ta biết ngay địa điểm ở <strong>bán cầu nào và đới khí hậu nào</strong>.',
      example: 'Ở <strong>Tích-xi</strong> (đới lạnh), tháng nóng nhất 8°C (T7–8), tháng lạnh nhất −30°C (T1) → biên độ nhiệt năm là <strong>8 − (−30) = 38°C</strong>!',
      hook: 'Chỉ cần nhìn <strong>đường đỏ (nhiệt độ · trục trái)</strong> và <strong>cột xanh (lượng mưa · trục phải)</strong>, Khải sẽ "đọc vị" ngay bán cầu, biên độ nhiệt và đới khí hậu của bất kì thành phố nào trên thế giới!',
      whenUsed: 'Phiếu thực hành và đề kiểm tra học kì cho sẵn biểu đồ nhiệt độ – lượng mưa, yêu cầu đọc giá trị cực đại/cực tiểu, tính biên độ nhiệt năm, xác định mùa mưa, bán cầu và đới khí hậu.',
      tts: 'Bài 18: Thực hành phân tích biểu đồ nhiệt độ và lượng mưa. Biểu đồ kết hợp gồm 5 yếu tố: trục tung bên trái đo nhiệt độ bằng độ C, trục tung bên phải đo lượng mưa bằng mi-li-mét, trục hoành ghi 12 tháng, đường màu đỏ biểu diễn nhiệt độ và cột màu xanh biểu diễn lượng mưa. Khi tính biên độ nhiệt năm, lấy nhiệt độ tháng cao nhất trừ nhiệt độ tháng thấp nhất, đặc biệt chú ý trừ số âm. Nếu đường đỏ nhô cao vào tháng 6 đến tháng 8 là bán cầu Bắc; nếu võng thấp xuống vào tháng 6 tháng 7 và cao vào tháng 12 đến tháng 2 là bán cầu Nam. Qua thực hành 3 trạm SGK: Tích-xi thuộc đới lạnh với trung bình âm 12,8 độ C và 321 mi-li-mét mưa; Xơ-un thuộc đới ôn hoà với 13,3 độ C và 1373 mi-li-mét; Ma-ni-la thuộc đới nóng với 27,3 độ C và 2047 mi-li-mét mưa.',
      visualSvg: '<svg viewBox="0 0 360 180" class="w-full h-auto" role="img" aria-label="Cấu tạo biểu đồ nhiệt độ lượng mưa hai trục tung">' +
        '<rect x="6" y="6" width="348" height="168" rx="12" fill="var(--surface-soft)" stroke="var(--border)"/>' +
        '<text x="180" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--sub-dia-li)">CẤU TẠO BIỂU ĐỒ NHIỆT ĐỘ (°C) – LƯỢNG MƯA (mm)</text>' +
        '<rect x="34" y="34" width="212" height="108" rx="6" fill="var(--surface)" stroke="var(--border)"/>' +
        '<line x1="34" y1="142" x2="246" y2="142" stroke="var(--ink)" stroke-width="1.5"/>' +
        '<line x1="34" y1="34" x2="34" y2="142" stroke="var(--active-beacon)" stroke-width="2"/>' +
        '<line x1="246" y1="34" x2="246" y2="142" stroke="var(--sub-dia-li)" stroke-width="2"/>' +
        '<text x="20" y="42" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--active-beacon)">°C</text>' +
        '<text x="262" y="42" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--sub-dia-li)">mm</text>' +
        '<rect x="44" y="132" width="10" height="10" fill="var(--sub-dia-li)" opacity="0.7"/>' +
        '<rect x="60" y="128" width="10" height="14" fill="var(--sub-dia-li)" opacity="0.7"/>' +
        '<rect x="76" y="122" width="10" height="20" fill="var(--sub-dia-li)" opacity="0.7"/>' +
        '<rect x="92" y="110" width="10" height="32" fill="var(--sub-dia-li)" opacity="0.7"/>' +
        '<rect x="108" y="92" width="10" height="50" fill="var(--sub-dia-li)" opacity="0.75"/>' +
        '<rect x="124" y="76" width="10" height="66" fill="var(--sub-dia-li)" opacity="0.8"/>' +
        '<rect x="140" y="64" width="10" height="78" fill="var(--sub-dia-li)" opacity="0.85"/>' +
        '<rect x="156" y="52" width="10" height="90" fill="var(--sub-dia-li)" opacity="0.9"/>' +
        '<rect x="172" y="78" width="10" height="64" fill="var(--sub-dia-li)" opacity="0.8"/>' +
        '<rect x="188" y="106" width="10" height="36" fill="var(--sub-dia-li)" opacity="0.75"/>' +
        '<rect x="204" y="126" width="10" height="16" fill="var(--sub-dia-li)" opacity="0.7"/>' +
        '<rect x="220" y="132" width="10" height="10" fill="var(--sub-dia-li)" opacity="0.7"/>' +
        '<polyline points="49,96 65,92 81,82 97,70 113,58 129,52 145,50 161,54 177,60 193,70 209,82 225,92" fill="none" stroke="var(--active-beacon)" stroke-width="2.6"/>' +
        '<text x="140" y="158" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--ink)">Trục ngang: Tháng 1 → 12</text>' +
        '<rect x="274" y="34" width="72" height="108" rx="8" fill="var(--surface)" stroke="var(--border)"/>' +
        '<text x="310" y="52" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--active-beacon)">Đường đỏ</text>' +
        '<text x="310" y="65" text-anchor="middle" font-size="9" fill="var(--ink)">Nhiệt độ</text>' +
        '<text x="310" y="77" text-anchor="middle" font-size="9" fill="var(--muted)">(Trục trái)</text>' +
        '<text x="310" y="101" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--sub-dia-li)">Cột xanh</text>' +
        '<text x="310" y="114" text-anchor="middle" font-size="9" fill="var(--ink)">Lượng mưa</text>' +
        '<text x="310" y="126" text-anchor="middle" font-size="9" fill="var(--muted)">(Trục phải)</text>' +
        '<text x="180" y="170" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--ok)">Đỉnh đỏ T6–T8 = Bắc Bán Cầu · Võng T6–T7 = Nam Bán Cầu</text>' +
        '</svg>',
      points: [
        {
          label: '5 yếu tố cấu tạo biểu đồ (mẫu Trạm Láng – Hà Nội)',
          body: '<strong>Trục tung trái:</strong> Nhiệt độ (°C). <strong>Trục tung phải:</strong> Lượng mưa (mm). <strong>Trục hoành (ngang):</strong> 12 tháng (1–12). <strong>Đường màu đỏ:</strong> Nhiệt độ trung bình các tháng. <strong>Cột màu xanh:</strong> Lượng mưa các tháng. Tại Trạm Láng (Hà Nội): <strong>T = 23,8°C, P = 1 684 mm</strong>; nóng nhất T6–T7 (~30°C), lạnh nhất T1 (~16–17°C), mưa đỉnh T8 (~340 mm), ít nhất T1 (~20 mm).'
        },
        {
          label: 'Quy trình 4 bước đọc biểu đồ chuẩn điểm 10',
          body: '<strong>Bước 1 (Nhiệt độ):</strong> Đọc T cao nhất, T thấp nhất (ghi rõ tháng) → tính <strong>Biên độ nhiệt năm = T cao nhất − T thấp nhất</strong>. <strong>Bước 2 (Lượng mưa):</strong> Đọc tháng mưa lớn nhất, nhỏ nhất &amp; nêu mùa mưa (thường các tháng &gt; 100 mm). <strong>Bước 3 (Bán cầu):</strong> Đỉnh đường đỏ T6–T8 → Bán cầu Bắc; đỉnh T12–T2 (võng T6–T7) → Bán cầu Nam. <strong>Bước 4 (Đới khí hậu):</strong> So với 3 ngưỡng Bài 17.'
        },
        {
          label: 'Đối chiếu 3 trạm thực hành SGK (tr. 154)',
          body: '<strong>Tích-xi (Đới lạnh · Bắc Á):</strong> T = −12,8°C, P = 321 mm; T max ~8°C (T7–8), T min ~−30°C (T1), biên độ ~38°C; mưa rất ít quanh năm. <strong>Xơ-un (Đới ôn hoà · Đông Á):</strong> T = 13,3°C, P = 1 373 mm; T max ~26°C (T8), T min ~−2°C (T1), biên độ ~28°C; mưa tập trung mạnh T7–T8 (đỉnh ~390 mm). <strong>Ma-ni-la (Đới nóng · ĐNA):</strong> T = 27,3°C, P = 2 047 mm; nóng quanh năm 25–29°C (biên độ ~4°C), mưa lớn T6–T10 (đỉnh T8 ~440 mm).'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Tính biên độ nhiệt độ năm có số âm (Tích-xi & Xơ-un)',
          problem: 'Dựa vào số liệu SGK tr. 154: Tích-xi có tháng nóng nhất khoảng 8°C (T7–8), tháng lạnh nhất khoảng −30°C (T1); Xơ-un có tháng nóng nhất khoảng 26°C (T8), tháng lạnh nhất khoảng −2°C (T1). Tính biên độ nhiệt năm của hai địa điểm này.',
          hint: 'Nhớ quy tắc trừ số nguyên lớp 6: a − (−b) = a + b!',
          steps: [
            '<strong>Bước 1 — Công thức:</strong> Biên độ nhiệt độ năm = Nhiệt độ tháng cao nhất − Nhiệt độ tháng thấp nhất.',
            '<strong>Bước 2 — Tích-xi:</strong> 8 − (−30) = 8 + 30 = <strong>38°C</strong> (chênh lệch nhiệt giữa mùa hạ và mùa đông rất lớn).',
            '<strong>Bước 3 — Xơ-un:</strong> 26 − (−2) = 26 + 2 = <strong>28°C</strong> (4 mùa nóng lạnh chênh lệch rõ rệt).'
          ]
        },
        {
          type: 'Dạng 2 · Nhận diện Bán cầu và Đới khí hậu từ biểu đồ mới',
          problem: 'Một biểu đồ có đường nhiệt độ võng xuống thấp nhất vào tháng 7 (12°C) và cao nhất vào tháng 1 (23°C); nhiệt độ TB năm 18°C, tổng lượng mưa 1 200 mm. Địa điểm đó nằm ở bán cầu nào và đới khí hậu nào?',
          hint: 'Xem tháng lạnh nhất rơi vào giữa năm (T7) hay đầu năm (T1) để chốt bán cầu, rồi so T TB năm với ngưỡng 20°C và 10°C.',
          steps: [
            '<strong>Bước 1 — Xác định Bán cầu:</strong> Nhiệt độ cao nhất vào <strong>tháng 1</strong> (mùa hạ) và thấp nhất vào <strong>tháng 7</strong> (mùa đông) → địa điểm nằm ở <strong>Bán cầu Nam</strong> (vd: Xít-ni, Ô-xtrây-li-a).',
            '<strong>Bước 2 — Xác định Đới khí hậu:</strong> Nhiệt độ TB năm là 18°C (&lt; 20°C) và tháng nóng nhất 23°C (≥ 10°C) → thuộc <strong>Đới ôn hoà (Nam Bán Cầu)</strong>.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Giống mắt nhầm giữa trục trái (°C) và trục phải (mm)',
          wrong: 'Đọc độ cao cột xanh (lượng mưa) nhưng lại gióng sang trục trái (°C) hoặc ngược lại.',
          right: 'Luôn kiểm tra màu trước khi gióng: <strong>Đường đỏ → gióng TRÁI (°C)</strong> · <strong>Cột xanh → gióng PHẢI (mm)</strong>.'
        },
        {
          title: 'Quên dấu âm khi tính biên độ nhiệt năm',
          wrong: 'Lấy 8 − 30 = 22°C hoặc 26 − 2 = 24°C ở các trạm có mùa đông dưới 0°C.',
          right: 'Khoảng cách từ −30°C lên 8°C phải <strong>cộng độ lớn</strong>: 8 − (−30) = <strong>38°C</strong>; từ −2°C lên 26°C là 26 − (−2) = <strong>28°C</strong>.'
        }
      ],
      quickCheck: [
        {
          q: 'Trên biểu đồ nhiệt độ, lượng mưa chuẩn SGK, yếu tố lượng mưa được thể hiện bằng kí hiệu và trục nào?',
          opts: [
            'Đường màu đỏ và trục tung bên trái (đơn vị °C)',
            'Cột màu xanh và trục tung bên phải (đơn vị mm)',
            'Đường màu xanh và trục ngang (đơn vị %)',
            'Cột màu đỏ và trục tung bên trái (đơn vị mb)'
          ],
          ans: 1,
          exp: 'Chuẩn SGK tr. 153: Cột màu xanh biểu diễn lượng mưa (mm) gióng sang trục tung bên phải; đường màu đỏ biểu diễn nhiệt độ (°C) gióng sang trục trái.'
        },
        {
          q: 'Một trạm khí tượng có tháng nóng nhất 26°C và tháng lạnh nhất −2°C. Biên độ nhiệt độ năm của trạm đó là bao nhiêu?',
          opts: ['24°C', '26°C', '28°C', '−28°C'],
          ans: 2,
          exp: 'Biên độ nhiệt năm = 26 − (−2) = 26 + 2 = 28°C.'
        },
        {
          q: 'Nếu đường nhiệt độ màu đỏ trên biểu đồ nhô cao vào tháng 12–1 và võng xuống thấp nhất vào tháng 6–7, địa điểm đó thuộc bán cầu nào?',
          opts: ['Bán cầu Bắc', 'Bán cầu Nam', 'Nằm đúng trên Xích đạo', 'Cực Bắc'],
          ans: 1,
          exp: 'Ở Bán cầu Nam, mùa hạ nóng rơi vào tháng 12–2 và mùa đông lạnh rơi vào tháng 6–8, ngược với Bán cầu Bắc.'
        }
      ]
    }
  ];
})();
