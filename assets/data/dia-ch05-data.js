/**
 * assets/data/dia-ch05-data.js — Dữ liệu Ôn nhanh 5 phút (5 Mảnh chuẩn v4.2)
 * Địa lí 6 · Chương 5: Nước trên Trái Đất (Bài 19–21 · SGK Kết nối tri thức)
 */
(function () {
  'use strict';

  window.LSDL6_CHAPTER_LESSONS = window.LSDL6_CHAPTER_LESSONS || {};

  window.LSDL6_CHAPTER_LESSONS['dia-ch05'] = [
    {
      num: 'Bài 19',
      name: 'Thuỷ quyển và vòng tuần hoàn lớn của nước',
      pages: 'tr. 156–157',
      core: '<strong>Thuỷ quyển</strong> là toàn bộ lớp nước bao quanh Trái Đất, gồm <strong>97,5% nước mặn</strong> và chỉ <strong>2,5% nước ngọt</strong> (chủ yếu nằm trong băng 68,7% và nước ngầm 30,1%). Nước luôn di chuyển giữa đại dương – khí quyển – lục địa theo <strong>vòng tuần hoàn lớn</strong>: bốc hơi → ngưng tụ → mưa → dòng chảy mặt &amp; ngầm → biển.',
      example: 'Nước biển dưới nắng Mặt Trời bốc hơi lên cao, gió thổi mây vào đất liền tạo mưa trên núi; nước mưa chảy qua sông Hồng và ngấm thành nước ngầm rồi lại đổ ra Biển Đông.',
      hook: 'Hơn 2/3 bề mặt Trái Đất là nước nhưng <strong>nước ngọt dùng trực tiếp chỉ là một giọt cực nhỏ</strong>; nhờ <strong>vòng tuần hoàn lớn của nước</strong>, Mặt Trời làm "máy chưng cất" biến nước biển mặn thành mưa ngọt nuôi sống lục địa.',
      whenUsed: 'Phiếu bài tập hỏi các thành phần và tỉ lệ của thuỷ quyển, mô tả các khâu của vòng tuần hoàn lớn, hoặc giải thích vì sao phải bảo vệ nguồn nước ngọt.',
      tts: 'Bài 19: Thuỷ quyển và vòng tuần hoàn lớn của nước. Thuỷ quyển là toàn bộ lớp nước bao quanh Trái Đất, nằm trên bề mặt và bên trong vỏ Trái Đất. Trong đó nước mặn chiếm 97,5 phần trăm và nước ngọt chỉ chiếm 2,5 phần trăm. Riêng trong phần nước ngọt thì băng chiếm 68,7 phần trăm, nước dưới đất chiếm 30,1 phần trăm, còn nước mặt và nước khác chỉ chiếm 1,2 phần trăm. Vòng tuần hoàn lớn của nước gồm bốn khâu nối tiếp: nước biển bốc hơi nhờ Mặt Trời, mây bay vào đất liền ngưng tụ thành mưa, nước mưa tạo dòng chảy mặt và ngấm xuống thành dòng chảy ngầm, rồi chảy trở về biển và đại dương.',
      visualSvg: '<svg viewBox="0 0 360 170" class="w-full h-auto" role="img" aria-label="Sơ đồ tỉ lệ thuỷ quyển và 4 khâu vòng tuần hoàn lớn của nước">' +
        '<rect x="6" y="6" width="348" height="158" rx="12" fill="var(--surface-soft)" stroke="var(--border)"/>' +
        '<text x="180" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--sub-dia-li)">THUỶ QUYỂN &amp; VÒNG TUẦN HOÀN LỚN</text>' +
        '<rect x="16" y="32" width="132" height="118" rx="10" fill="var(--surface)" stroke="var(--border)"/>' +
        '<text x="82" y="49" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--ink)">Tỉ lệ nước Trái Đất</text>' +
        '<rect x="26" y="58" width="112" height="18" rx="6" fill="var(--sub-dia-li)"/>' +
        '<text x="82" y="71" text-anchor="middle" font-size="10" font-weight="800" fill="#FFFFFF">Nước mặn: 97,5%</text>' +
        '<rect x="26" y="82" width="112" height="18" rx="6" fill="var(--ok)"/>' +
        '<text x="82" y="95" text-anchor="middle" font-size="10" font-weight="800" fill="#FFFFFF">Nước ngọt: 2,5%</text>' +
        '<text x="26" y="114" font-size="9.5" font-weight="700" fill="var(--ink)">• Băng: 68,7%</text>' +
        '<text x="26" y="128" font-size="9.5" font-weight="700" fill="var(--ink)">• Nước ngầm: 30,1%</text>' +
        '<text x="26" y="142" font-size="9.5" font-weight="700" fill="var(--active-beacon)">• Nước mặt: chỉ 1,2%</text>' +
        '<rect x="156" y="32" width="188" height="118" rx="10" fill="var(--surface)" stroke="var(--sub-dia-li)"/>' +
        '<circle cx="182" cy="54" r="11" fill="var(--sub-nangcao)"/>' +
        '<ellipse cx="268" cy="54" rx="28" ry="11" fill="var(--sub-dia-li-soft)" stroke="var(--sub-dia-li)" stroke-width="1.6"/>' +
        '<text x="268" y="57" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--sub-dia-li)">Ngưng tụ</text>' +
        '<path d="M254 68 L248 84 M270 68 L264 84 M284 68 L278 84" stroke="var(--sub-dia-li)" stroke-width="2" stroke-dasharray="3 2"/>' +
        '<polygon points="246,120 296,76 340,120" fill="var(--surface-soft)" stroke="var(--border)" stroke-width="1.5"/>' +
        '<rect x="160" y="116" width="90" height="30" rx="6" fill="var(--sub-dia-li-soft)" stroke="var(--sub-dia-li)"/>' +
        '<text x="205" y="135" text-anchor="middle" font-size="10" font-weight="800" fill="var(--sub-dia-li)">Biển &amp; Đại dương</text>' +
        '<path d="M196 113 Q198 84 234 58" fill="none" stroke="var(--sub-nangcao)" stroke-width="2" stroke-dasharray="4 2"/>' +
        '<text x="204" y="88" font-size="9.5" font-weight="700" fill="var(--sub-nangcao)">Bốc hơi ↑</text>' +
        '<path d="M294 102 Q272 114 252 122" fill="none" stroke="var(--ok)" stroke-width="2.5"/>' +
        '<path d="M312 124 Q282 138 252 136" fill="none" stroke="var(--ink)" stroke-width="1.8" stroke-dasharray="3 2"/>' +
        '<text x="297" y="143" text-anchor="middle" font-size="9" font-weight="700" fill="var(--ink)">Dòng mặt &amp; ngầm →</text>' +
        '</svg>',
      points: [
        {
          label: 'Thuỷ quyển là gì & gồm những thành phần nào?',
          body: '<strong>Thuỷ quyển</strong> là toàn bộ lớp nước bao quanh Trái Đất, nằm trên bề mặt và bên trong của vỏ Trái Đất; gồm nước ở <strong>đại dương, biển, sông, hồ, đầm lầy, nước dưới đất (nước ngầm), tuyết, băng và hơi nước trong khí quyển</strong>,...'
        },
        {
          label: 'Tỉ lệ nước mặn & nước ngọt chuẩn SGK (Hình 1)',
          body: 'Toàn bộ thuỷ quyển: <strong>Nước mặn 97,5%</strong>; <strong>Nước ngọt chỉ 2,5%</strong>. Riêng trong 2,5% nước ngọt đó: <strong>Băng chiếm 68,7%</strong>, <strong>Nước dưới đất (nước ngầm) chiếm 30,1%</strong>, còn <strong>Nước mặt và nước khác chỉ chiếm 1,2%</strong>. Do đó nước ngọt dùng được cho sinh hoạt và sản xuất rất ít và quý giá.'
        },
        {
          label: '4 khâu của Vòng tuần hoàn lớn của nước (Hình 2)',
          body: 'Nước luôn vận động giữa <strong>đại dương – khí quyển – lục địa</strong>: <strong>(1) Bốc hơi</strong> (nước biển, sông, hồ bốc hơi và thực vật thoát hơi nhờ Mặt Trời) → <strong>(2) Ngưng tụ</strong> (hơi nước lên cao gặp lạnh tạo mây, gió đưa vào đất liền) → <strong>(3) Mưa</strong> (rơi xuống núi và lục địa) → <strong>(4) Dòng chảy</strong> (chảy trên mặt qua sông suối và ngấm xuống đất tạo dòng chảy ngầm, cuối cùng chảy về biển).'
        },
        {
          label: 'Các quá trình chuyển trạng thái của nước',
          body: 'Trong vòng tuần hoàn, nước liên tục chuyển đổi 3 trạng thái: <strong>lỏng → hơi</strong> (bốc hơi), <strong>hơi → lỏng</strong> (ngưng tụ), <strong>rắn → lỏng</strong> (tan chảy), <strong>lỏng → rắn</strong> (đông đặc). Cả sông, hồ và cây cối đều tham gia vào vòng tuần hoàn lớn.'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Đọc số liệu biểu đồ Thuỷ quyển & giải thích vì sao phải tiết kiệm nước',
          problem: 'Dựa vào tỉ lệ các thành phần của thuỷ quyển, hãy cho biết nước ngọt tồn tại dưới những dạng nào và vì sao lượng nước ngọt sử dụng trực tiếp lại rất ít?',
          hint: 'Khải tách 2 tầng tỉ lệ: tầng 1 (Mặn 97,5% – Ngọt 2,5%), tầng 2 (chia nhỏ 2,5% nước ngọt thành 3 phần).',
          steps: [
            '<strong>Bước 1 — Toàn bộ thuỷ quyển:</strong> Nước mặn ở biển và đại dương chiếm tới <strong>97,5%</strong>; nước ngọt chỉ chiếm <strong>2,5%</strong>.',
            '<strong>Bước 2 — 3 dạng nước ngọt:</strong> Trong 2,5% nước ngọt đó, <strong>băng</strong> chiếm 68,7%, <strong>nước dưới đất (nước ngầm)</strong> chiếm 30,1%, còn <strong>nước mặt</strong> (sông, hồ, đầm lầy...) và nước khác chỉ chiếm <strong>1,2%</strong>.',
            '<strong>Bước 3 — Kết luận:</strong> Phần lớn nước ngọt bị "khoá" trong băng hà hoặc nằm sâu dưới đất nên nước ngọt dễ dùng cho sinh hoạt, sản xuất cực kì ít và cần tiết kiệm, chống ô nhiễm.'
          ]
        },
        {
          type: 'Dạng 2 · Mô tả Vòng tuần hoàn lớn & vai trò của sông, hồ',
          problem: 'Hãy mô tả vòng tuần hoàn lớn của nước. Nước trong các sông, hồ có tham gia vào vòng tuần hoàn lớn không? Vì sao?',
          hint: 'Đi đủ 4 chặng nối biển → trời → đất liền → biển, rồi chốt 2 con đường sông hồ tham gia.',
          steps: [
            '<strong>Bước 1 — Mô tả 4 khâu:</strong> Mặt Trời làm nước biển <strong>bốc hơi</strong> lên khí quyển → hơi nước lên cao gặp lạnh <strong>ngưng tụ</strong> thành mây, gió thổi vào đất liền → tạo <strong>mưa</strong> rơi xuống lục địa → nước mưa chảy trên mặt đất (<strong>dòng chảy mặt</strong>) và ngấm xuống đất (<strong>dòng chảy ngầm</strong>) đổ về biển, rồi lại tiếp tục bốc hơi.',
            '<strong>Bước 2 — Khẳng định về sông, hồ:</strong> Nước trong sông, hồ <strong>CÓ tham gia</strong> vào vòng tuần hoàn lớn của nước.',
            '<strong>Bước 3 — Giải thích vì sao:</strong> Vì nước sông, hồ trực tiếp nhận nước mưa, nước ngầm rồi làm <strong>dòng chảy mặt đổ ra biển</strong>, đồng thời bề mặt sông, hồ cũng liên tục <strong>bốc hơi</strong> lên khí quyển tạo mây và mưa.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Nhầm 68,7% là tỉ lệ băng so với TOÀN BỘ nước Trái Đất',
          wrong: 'Đọc lướt biểu đồ rồi viết "băng chiếm 68,7% toàn bộ thuỷ quyển".',
          right: '<strong>68,7% là tỉ lệ trong riêng 2,5% nước ngọt</strong> (còn tính trên toàn bộ thuỷ quyển thì nước mặn chiếm tới 97,5%).'
        },
        {
          title: 'Bỏ sót nước ngầm, băng tuyết và hơi nước khi kể tên thuỷ quyển',
          wrong: 'Chỉ kể "thuỷ quyển gồm nước biển, sông, hồ" mà quên nước dưới đất và hơi nước trong khí quyển.',
          right: 'Thuỷ quyển là <strong>toàn bộ lớp nước trên bề mặt VÀ bên trong vỏ Trái Đất</strong>: đại dương, biển, sông, hồ, đầm lầy, nước ngầm, tuyết, băng và hơi nước trong khí quyển.'
        }
      ],
      quickCheck: [
        {
          q: 'Trong toàn bộ thuỷ quyển trên Trái Đất, tỉ lệ giữa nước mặn và nước ngọt là bao nhiêu?',
          opts: [
            'Nước mặn 70%, nước ngọt 30%',
            'Nước mặn 97,5%, nước ngọt 2,5%',
            'Nước mặn 68,7%, nước ngọt 31,3%',
            'Nước mặn 90%, nước ngọt 10%'
          ],
          ans: 1,
          exp: 'Nước mặn chiếm 97,5% toàn bộ thuỷ quyển; nước ngọt chỉ chiếm 2,5%.'
        },
        {
          q: 'Trong tổng lượng nước ngọt (2,5%) của Trái Đất, thành phần nào chiếm tỉ lệ lớn nhất (68,7%)?',
          opts: [
            'Nước sông và hồ trên mặt đất',
            'Hơi nước trong khí quyển',
            'Băng (băng hà ở hai cực và núi cao)',
            'Nước trong đầm lầy và ao'
          ],
          ans: 2,
          exp: 'Trong 2,5% nước ngọt: băng chiếm tới 68,7%, nước dưới đất 30,1%, còn nước mặt và nước khác chỉ 1,2%.'
        },
        {
          q: 'Thứ tự đúng của các khâu trong vòng tuần hoàn lớn của nước bắt đầu từ đại dương là:',
          opts: [
            'Mưa → Ngưng tụ → Bốc hơi → Dòng chảy ra biển',
            'Bốc hơi → Dòng chảy ngầm → Mưa → Ngưng tụ',
            'Bốc hơi → Ngưng tụ thành mây → Mưa trên lục địa → Dòng chảy mặt và ngầm về biển',
            'Ngưng tụ → Bốc hơi → Mưa → Đóng băng tại chỗ'
          ],
          ans: 2,
          exp: 'Vòng tuần hoàn lớn nối liền đại dương – khí quyển – lục địa: Bốc hơi → Ngưng tụ → Mưa → Dòng chảy mặt &amp; dòng chảy ngầm trở về biển.'
        }
      ]
    },
    {
      num: 'Bài 20',
      name: 'Sông và hồ. Nước ngầm và băng hà',
      pages: 'tr. 158–162',
      core: 'Một <strong>hệ thống sông</strong> gồm <strong>sông chính, phụ lưu</strong> (đổ vào) và <strong>chi lưu</strong> (thoát ra), nhận nước từ một <strong>lưu vực sông</strong>; mùa lũ phụ thuộc nguồn cấp nước (mưa, tuyết tan, băng tan). Cần <strong>sử dụng tổng hợp nước sông, hồ</strong> và bảo vệ <strong>nước ngầm</strong> (chống sụt lún, ổn định sông) cùng <strong>băng hà</strong> (chiếm gần 70% nước ngọt, điều hoà nhiệt độ).',
      example: 'Ở sông Hồng, <strong>sông Đà và sông Lô là phụ lưu</strong> (đổ nước vào), còn <strong>sông Đuống và sông Luộc là chi lưu</strong> (thoát nước ra biển). Hồ thuỷ điện Hoà Bình vừa phát điện, chống lũ, tưới tiêu, vừa phát triển giao thông, du lịch, nuôi cá.',
      hook: '<strong>Sông, hồ, nước ngầm và băng hà</strong> là "4 kho nước ngọt" của lục địa: muốn không lãng phí hay sụt lún đất, con người phải <strong>dùng tổng hợp sông hồ</strong> và khai thác hợp lí nước ngầm, bảo vệ băng hà.',
      whenUsed: 'Phiếu bài tập hỏi phân biệt phụ lưu – chi lưu – lưu vực, suy ra mùa lũ theo nguồn cấp nước, nêu lợi ích sử dụng tổng hợp hồ thuỷ điện Hoà Bình, và vai trò của nước ngầm – băng hà.',
      tts: 'Bài 20: Sông và hồ, nước ngầm và băng hà. Sông là dòng chảy thường xuyên tương đối lớn trên lục địa và đảo. Hệ thống sông gồm sông chính, phụ lưu đổ nước vào và chi lưu thoát nước cho sông chính; vùng đất cung cấp nước cho sông gọi là lưu vực sông. Mùa lũ phụ thuộc nguồn cấp nước: sông nuôi bằng mưa có lũ vào mùa mưa; tuyết tan có lũ vào mùa xuân; băng tan có lũ đầu mùa hạ. Sử dụng tổng hợp nước sông hồ cho thuỷ điện, chống lũ, tưới tiêu, giao thông, du lịch, nuôi cá giúp tăng hiệu quả kinh tế và bảo vệ nguồn nước. Nước ngầm cung cấp nước sinh hoạt, tưới tiêu, ổn định dòng chảy sông và ngăn sụt lún đất. Băng hà phủ 10 phần trăm lục địa, chiếm gần 70 phần trăm nước ngọt, giúp điều hoà nhiệt độ và cấp nước cho sông.',
      visualSvg: '<svg viewBox="0 0 360 170" class="w-full h-auto" role="img" aria-label="Sơ đồ hệ thống sông và các nguồn nước ngọt trên lục địa">' +
        '<rect x="6" y="6" width="348" height="158" rx="12" fill="var(--surface-soft)" stroke="var(--border)"/>' +
        '<text x="180" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--sub-dia-li)">HỆ THỐNG SÔNG &amp; 4 KHO NƯỚC NGỌT LỤC ĐỊA</text>' +
        '<rect x="16" y="32" width="194" height="122" rx="10" fill="var(--surface)" stroke="var(--sub-dia-li)"/>' +
        '<ellipse cx="106" cy="92" rx="80" ry="50" fill="none" stroke="var(--muted)" stroke-width="1.4" stroke-dasharray="4 3"/>' +
        '<text x="106" y="48" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--muted)">Lưu vực sông (vùng cấp nước)</text>' +
        '<path d="M36 64 Q60 78 86 88" fill="none" stroke="var(--sub-dia-li)" stroke-width="2.2"/>' +
        '<path d="M44 118 Q68 106 94 94" fill="none" stroke="var(--sub-dia-li)" stroke-width="2.2"/>' +
        '<path d="M34 90 Q105 94 154 92" fill="none" stroke="var(--sub-dia-li)" stroke-width="4.5" stroke-linecap="round"/>' +
        '<path d="M150 92 Q170 76 196 68" fill="none" stroke="var(--ok)" stroke-width="2.4"/>' +
        '<path d="M150 92 Q172 108 196 116" fill="none" stroke="var(--ok)" stroke-width="2.4"/>' +
        '<text x="58" y="62" font-size="9.5" font-weight="800" fill="var(--sub-dia-li)">Phụ lưu →</text>' +
        '<text x="112" y="110" text-anchor="middle" font-size="10" font-weight="800" fill="var(--ink)">Sông chính</text>' +
        '<text x="182" y="61" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--ok)">Chi lưu</text>' +
        '<text x="184" y="132" text-anchor="middle" font-size="9" font-weight="700" fill="var(--muted)">→ Ra biển</text>' +
        '<rect x="218" y="32" width="126" height="58" rx="9" fill="var(--surface)" stroke="var(--border)"/>' +
        '<text x="281" y="49" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--sub-dia-li)">Nước ngầm (30,1%)</text>' +
        '<text x="226" y="65" font-size="9.5" fill="var(--ink)">• Sinh hoạt &amp; tưới tiêu</text>' +
        '<text x="226" y="79" font-size="9.5" fill="var(--ink)">• Ổn định sông, chống lún</text>' +
        '<rect x="218" y="96" width="126" height="58" rx="9" fill="var(--surface)" stroke="var(--ok)"/>' +
        '<text x="281" y="113" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--ok)">Băng hà (~70%)</text>' +
        '<text x="226" y="129" font-size="9.5" fill="var(--ink)">• Phủ 10% lục địa (99% cực)</text>' +
        '<text x="226" y="143" font-size="9.5" fill="var(--ink)">• Điều hoà nhiệt, ít ô nhiễm</text>' +
        '</svg>',
      points: [
        {
          label: 'Các bộ phận của hệ thống sông & chế độ nước (mùa lũ / mùa cạn)',
          body: '<strong>Sông</strong> là dòng chảy thường xuyên tương đối lớn trên lục địa và đảo. <strong>Lưu vực sông</strong> là vùng đất cấp nước thường xuyên cho sông. <strong>Hệ thống sông</strong> = <strong>sông chính</strong> + <strong>phụ lưu</strong> (đổ nước vào) + <strong>chi lưu</strong> (thoát nước ra). Sông A-ma-dôn có lưu vực và lưu lượng lớn nhất thế giới. <strong>Mùa lũ theo nguồn cấp nước:</strong> nước mưa → lũ trùng <strong>mùa mưa</strong>; tuyết tan → lũ vào <strong>mùa xuân</strong>; băng tan → lũ vào <strong>đầu mùa hạ</strong>; nhiều nguồn cấp → mùa lũ phức tạp hơn.'
        },
        {
          label: 'Hồ & Tầm quan trọng của sử dụng tổng hợp nước sông, hồ',
          body: '<strong>Hồ</strong> là vùng trũng chứa nước trên bề mặt Trái Đất, không trực tiếp thông với biển (VD: hồ Cra-tơ Hoa Kỳ từ miệng núi lửa tắt; Hồ Tây Hà Nội là hồ móng ngựa từ khúc uốn sông Hồng). Dùng đơn lẻ gây lãng phí và ô nhiễm; <strong>sử dụng tổng hợp</strong> (thuỷ điện, chống lũ, tưới tiêu, sinh hoạt, giao thông, du lịch, nuôi trồng thuỷ sản — như <strong>hồ thuỷ điện Hoà Bình</strong> trên sông Đà) mang lại hiệu quả kinh tế cao, hạn chế lãng phí và bảo vệ tài nguyên nước.'
        },
        {
          label: 'Nước ngầm (nước dưới đất): hình thành & vai trò',
          body: 'Nước ngầm nằm trong tầng chứa nước thường xuyên dưới mặt đất (do nước mưa, sông, hồ <strong>ngấm qua tầng thấm nước</strong> xuống và giữ lại phía trên <strong>tầng không thấm nước</strong>). Mực nước nông/sâu, nhiều/ít tuỳ địa hình, nguồn cấp và lượng bốc hơi. <strong>Vai trò:</strong> cung cấp nước sinh hoạt và tưới tiêu; ổn định dòng chảy sông ngòi; <strong>cố định các lớp đất đá bên trên, ngăn chặn sự sụt lún</strong>.'
        },
        {
          label: 'Băng hà (sông băng): phân bố & vai trò',
          body: 'Bao phủ <strong>10% diện tích lục địa</strong> (trong đó <strong>99%</strong> ở châu Nam Cực và đảo Grơn-len; <strong>1%</strong> là các sông băng trên núi cao như dãy An-pơ). <strong>Vai trò:</strong> góp phần <strong>điều hoà nhiệt độ Trái Đất</strong>, cung cấp nước cho các dòng sông, và là kho dự trữ lớn nhất — chiếm <strong>gần 70% trữ lượng nước ngọt</strong> của Trái Đất lại ít bị ô nhiễm.'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Phân biệt phụ lưu – chi lưu của sông Hồng & xác định mùa lũ',
          problem: 'Trong các sông: sông Đà, sông Luộc, sông Đuống, sông Lô — sông nào là phụ lưu, sông nào là chi lưu của sông Hồng? Một con sông chủ yếu nhận nước từ tuyết tan sẽ có mùa lũ vào mùa nào?',
          hint: 'Phụ = "phụ giúp đổ thêm nước vào"; Chi = "chia nhánh thoát nước ra biển".',
          steps: [
            '<strong>Bước 1 — Phụ lưu của sông Hồng:</strong> <strong>Sông Đà và sông Lô</strong> là phụ lưu vì hai sông này đổ nước vào dòng chính sông Hồng ở phía thượng – trung lưu.',
            '<strong>Bước 2 — Chi lưu của sông Hồng:</strong> <strong>Sông Đuống và sông Luộc</strong> là chi lưu vì chúng tách nhánh từ sông Hồng để thoát nước ra biển ở vùng đồng bằng.',
            '<strong>Bước 3 — Xác định mùa lũ:</strong> Sông có nguồn cấp chủ yếu từ <strong>tuyết tan</strong> sẽ có mùa lũ vào <strong>mùa xuân</strong> (còn nước mưa → mùa mưa; băng tan → đầu mùa hạ).'
          ]
        },
        {
          type: 'Dạng 2 · Lợi ích sử dụng tổng hợp nước sông, hồ (Ví dụ hồ Hoà Bình)',
          problem: 'Vì sao cần sử dụng tổng hợp nước sông, hồ thay vì chỉ dùng vào một mục đích đơn lẻ? Nêu ví dụ về hồ thuỷ điện Hoà Bình.',
          hint: 'Chốt 3 lợi ích chung (kinh tế – tiết kiệm – bảo vệ nước) rồi kể đủ các nhiệm vụ của hồ Hoà Bình.',
          steps: [
            '<strong>Bước 1 — Hạn chế của dùng đơn lẻ:</strong> Nếu chỉ dùng riêng cho giao thông, tưới tiêu hoặc nuôi cá sẽ gây lãng phí tài nguyên, hiệu quả thấp và dễ làm ô nhiễm nguồn nước.',
            '<strong>Bước 2 — 3 lợi ích của sử dụng tổng hợp:</strong> Mang lại <strong>hiệu quả kinh tế cao</strong>, <strong>hạn chế sự lãng phí nước</strong> và <strong>góp phần bảo vệ tài nguyên nước</strong>.',
            '<strong>Bước 3 — Ví dụ hồ thuỷ điện Hoà Bình (sông Đà, Phú Thọ):</strong> Đồng thời thực hiện nhiều mục đích: <strong>phát điện</strong> chủ lực, <strong>chống lũ</strong> cho đồng bằng sông Hồng, <strong>tưới tiêu</strong> nông nghiệp hạ lưu, cải thiện <strong>giao thông thuỷ</strong>, phát triển <strong>du lịch ven hồ</strong> và <strong>nuôi cá lồng</strong>.'
          ]
        },
        {
          type: 'Dạng 3 · Hậu quả khi khai thác nước ngầm vượt giới hạn & biện pháp bảo vệ',
          problem: 'Việc khai thác nước ngầm quá mức sẽ gây ra hậu quả gì? Nêu các biện pháp sử dụng hợp lí và bảo vệ nước ngầm.',
          hint: 'Nhớ vai trò giữ ổn định đất đá bên trên của nước ngầm để suy ra ngay hậu quả sụt lún!',
          steps: [
            '<strong>Bước 1 — Hậu quả khai thác quá mức:</strong> Làm mực nước ngầm hạ thấp, giếng bị cạn kiệt; làm <strong>sụt lún bề mặt đất</strong> (nhất là ở các đô thị lớn); tăng nguy cơ <strong>xâm nhập mặn</strong> ở vùng ven biển và suy giảm dòng chảy sông mùa cạn.',
            '<strong>Bước 2 — Biện pháp sử dụng hợp lí &amp; bảo vệ:</strong> Dùng nước tiết kiệm, không khoan giếng tự phát; xử lí nước thải sinh hoạt – công nghiệp và rác thải đúng quy định để tránh thấm bẩn xuống tầng nước ngầm; trồng và bảo vệ rừng để tăng lượng nước mưa ngấm xuống đất.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Đảo ngược khái niệm Phụ lưu và Chi lưu',
          wrong: 'Gọi nhánh tách ra ở hạ lưu đổ ra biển là phụ lưu.',
          right: 'Mẹo nhớ cực nhanh: <strong>Phụ lưu = "Phụ" đổ thêm nước VÀO sông chính</strong> (VD: sông Đà, sông Lô). <strong>Chi lưu = "Chia" nước THOÁT RA khỏi sông chính</strong> (VD: sông Đuống, sông Luộc).'
        },
        {
          title: 'Nhầm mùa lũ của sông tuyết tan với sông băng tan',
          wrong: 'Nghĩ tuyết tan và băng tan đều gây lũ vào cùng một mùa.',
          right: 'Phân biệt rạch ròi chuẩn SGK: <strong>Tuyết tan → lũ mùa xuân</strong> (ấm lên sớm đã tan); <strong>Băng tan → lũ đầu mùa hạ</strong> (băng dày cần nắng nóng đầu hạ mới tan mạnh).'
        }
      ],
      quickCheck: [
        {
          q: 'Trong một hệ thống sông, các dòng sông có nhiệm vụ thoát nước cho sông chính đổ ra biển được gọi là gì?',
          opts: [
            'Lưu vực sông',
            'Phụ lưu',
            'Chi lưu',
            'Hồ móng ngựa'
          ],
          ans: 2,
          exp: 'Chi lưu là các nhánh sông tách ra để thoát nước cho sông chính (ví dụ sông Đuống, sông Luộc của sông Hồng).'
        },
        {
          q: 'Con sông có nguồn cung cấp nước chủ yếu là băng tan sẽ có mùa lũ rơi vào thời gian nào trong năm?',
          opts: [
            'Mùa đông',
            'Mùa xuân',
            'Đầu mùa hạ',
            'Cuối mùa thu'
          ],
          ans: 2,
          exp: 'SGK chốt rõ: nước mưa → lũ mùa mưa; tuyết tan → lũ mùa xuân; băng tan → lũ đầu mùa hạ.'
        },
        {
          q: 'Ngoài việc cung cấp nước sinh hoạt, tưới tiêu và ổn định dòng chảy sông, nước ngầm còn có vai trò quan trọng nào đối với đất đá phía trên?',
          opts: [
            'Làm tan chảy hoàn toàn băng hà ở hai cực',
            'Cố định các lớp đất đá bên trên, ngăn chặn sự sụt lún',
            'Tạo ra các dòng biển nóng trong đại dương',
            'Tăng độ muối của nước sông lên 35‰'
          ],
          ans: 1,
          exp: 'Tầng nước ngầm giúp cố định các lớp đất đá bên trên và ngăn chặn hiện tượng sụt lún mặt đất.'
        }
      ]
    },
    {
      num: 'Bài 21',
      name: 'Biển và đại dương',
      pages: 'tr. 163–166',
      core: '<strong>Đại dương thế giới</strong> phủ hơn 70% Trái Đất gồm <strong>4 đại dương</strong> (Thái Bình Dương lớn nhất, Đại Tây Dương, Ấn Độ Dương, Bắc Băng Dương). Nước biển có độ muối TB <strong>35‰</strong>, nhiệt độ mặt TB <strong>~17°C</strong> (giảm từ nhiệt đới sang ôn đới) và có <strong>3 vận động</strong>: <strong>Sóng biển</strong> (do gió; sóng thần do động đất/núi lửa ngầm), <strong>Thuỷ triều</strong> (lực hút Mặt Trăng, Mặt Trời + lực li tâm), <strong>Dòng biển</strong> (nóng/lạnh do gió thường xuyên).',
      example: 'Vùng biển nhiệt đới ấm và mặn hơn ôn đới (24–27°C; 35–36‰ so với 16–18°C; 34–35‰). Vào ngày trăng tròn hoặc không trăng (thẳng hàng), lực hút cộng hưởng tạo ra <strong>triều cường</strong> lớn nhất tháng.',
      hook: 'Biển cả chưa bao giờ đứng yên: nhiệt độ và độ muối đổi theo vĩ độ, còn mặt biển luôn chuyển động theo 3 nhịp <strong>Sóng (tại chỗ do gió) – Thuỷ triều (dâng hạ do Mặt Trăng/Mặt Trời) – Dòng biển (sông chảy trong đại dương)</strong>.',
      whenUsed: 'Phiếu bài tập hỏi 4 đại dương, so sánh độ muối &amp; nhiệt độ biển nhiệt đới với ôn đới, phân biệt 3 vận động của nước biển, giải thích triều cường/triều kém hoặc ảnh hưởng của dòng biển nóng/lạnh.',
      tts: 'Bài 21: Biển và đại dương. Đại dương thế giới bao phủ hơn 70 phần trăm bề mặt Trái Đất gồm bốn đại dương là Thái Bình Dương, Đại Tây Dương, Ấn Độ Dương và Bắc Băng Dương; năm 2021 Hiệp hội Địa lí Quốc gia Hoa Kỳ công nhận thêm Nam Đại Dương. Độ muối trung bình đại dương là 35 phần nghìn, vùng nhiệt đới 35 đến 36 phần nghìn, vùng ôn đới 34 đến 35 phần nghìn. Nhiệt độ trung bình bề mặt đại dương khoảng 17 độ C, nhiệt đới 24 đến 27 độ C, ôn đới 16 đến 18 độ C. Nước biển có ba vận động: sóng biển chủ yếu do gió còn sóng thần do động đất núi lửa ngầm; thuỷ triều do lực hút Mặt Trăng Mặt Trời và lực li tâm Trái Đất với triều cường ngày trăng tròn hoặc không trăng và triều kém ngày trăng khuyết; dòng biển nóng và dòng biển lạnh hình thành chủ yếu do gió thường xuyên.',
      visualSvg: '<svg viewBox="0 0 360 170" class="w-full h-auto" role="img" aria-label="Sơ đồ đặc điểm biển và 3 vận động Sóng, Thuỷ triều, Dòng biển">' +
        '<rect x="6" y="6" width="348" height="158" rx="12" fill="var(--surface-soft)" stroke="var(--border)"/>' +
        '<text x="180" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--sub-dia-li)">BIỂN &amp; ĐẠI DƯƠNG: 3 VẬN ĐỘNG + THÔNG SỐ VÀNG</text>' +
        '<rect x="16" y="32" width="328" height="32" rx="8" fill="var(--surface)" stroke="var(--sub-dia-li)"/>' +
        '<text x="180" y="52" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--ink)">4 Đại dương (TBD lớn nhất) · Độ muối TB 35‰ · Nhiệt độ mặt TB ~17°C</text>' +
        '<rect x="16" y="72" width="104" height="82" rx="9" fill="var(--surface)" stroke="var(--border)"/>' +
        '<text x="68" y="88" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--sub-dia-li)">1. Sóng biển</text>' +
        '<path d="M26 108 Q38 96 50 108 T74 108 T98 108 T110 108" fill="none" stroke="var(--sub-dia-li)" stroke-width="2.5"/>' +
        '<text x="68" y="126" text-anchor="middle" font-size="9.5" fill="var(--ink)">Dao động tại chỗ</text>' +
        '<text x="68" y="140" text-anchor="middle" font-size="9" font-weight="700" fill="var(--active-beacon)">Do gió · Sóng thần: ĐĐ</text>' +
        '<rect x="128" y="72" width="104" height="82" rx="9" fill="var(--surface)" stroke="var(--border)"/>' +
        '<text x="180" y="88" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--ok)">2. Thuỷ triều</text>' +
        '<circle cx="150" cy="108" r="8" fill="var(--sub-nangcao)"/>' +
        '<ellipse cx="184" cy="108" rx="16" ry="9" fill="var(--sub-dia-li-soft)" stroke="var(--sub-dia-li)"/>' +
        '<circle cx="184" cy="108" r="6" fill="var(--ok)"/>' +
        '<circle cx="212" cy="108" r="4.5" fill="var(--muted)"/>' +
        '<text x="180" y="130" text-anchor="middle" font-size="9.5" fill="var(--ink)">Dâng–hạ hằng ngày</text>' +
        '<text x="180" y="144" text-anchor="middle" font-size="9" font-weight="700" fill="var(--ok)">Cường: thẳng · Kém: 90°</text>' +
        '<rect x="240" y="72" width="104" height="82" rx="9" fill="var(--surface)" stroke="var(--border)"/>' +
        '<text x="292" y="88" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--active-beacon)">3. Dòng biển</text>' +
        '<path d="M254 114 Q276 102 326 98" fill="none" stroke="var(--active-beacon)" stroke-width="2.5"/>' +
        '<path d="M326 116 Q296 122 254 118" fill="none" stroke="var(--sub-dia-li)" stroke-width="2.5"/>' +
        '<text x="292" y="132" text-anchor="middle" font-size="9.5" fill="var(--ink)">Nóng: vĩ thấp → cao</text>' +
        '<text x="292" y="145" text-anchor="middle" font-size="9" font-weight="700" fill="var(--sub-dia-li)">Lạnh: vĩ cao → thấp</text>' +
        '</svg>',
      points: [
        {
          label: 'Đại dương thế giới (4 đại dương chính & mở rộng)',
          body: 'Bao phủ <strong>hơn 70%</strong> diện tích bề mặt Trái Đất, là lớp nước liên tục gồm 4 đại dương: <strong>Thái Bình Dương</strong> (lớn nhất), <strong>Đại Tây Dương</strong>, <strong>Ấn Độ Dương</strong> và <strong>Bắc Băng Dương</strong>. (Tháng 6/2021, Hiệp hội Địa lí Quốc gia Hoa Kỳ công nhận thêm <strong>Nam Đại Dương / Nam Băng Dương</strong> là đại dương thứ năm). Biển Đông nước ta thuộc Thái Bình Dương, có hai quần đảo Hoàng Sa và Trường Sa.'
        },
        {
          label: 'Độ muối & Nhiệt độ nước biển: Nhiệt đới so với Ôn đới',
          body: '<strong>Độ muối TB: 35‰</strong> (1 kg nước đại dương có 35 g muối); phụ thuộc lượng nước sông đổ vào, lượng mưa và độ bốc hơi. Vùng biển <strong>nhiệt đới: 35–36‰</strong> (chí tuyến cao nhất do bốc hơi mạnh); <strong>ôn đới: 34–35‰</strong>; đới lạnh thấp (băng tan, ít bốc hơi). <strong>Nhiệt độ mặt TB: ~17°C</strong>; vùng <strong>nhiệt đới: 24–27°C</strong>; vùng <strong>ôn đới: 16–18°C</strong> → cả độ muối và nhiệt độ đều giảm từ vùng biển nhiệt đới sang ôn đới.'
        },
        {
          label: 'Sóng biển (kèm Sóng thần) & Thuỷ triều (Cường vs Kém)',
          body: '<strong>Sóng biển:</strong> nước thực chất <strong>dao động tại chỗ</strong>, hình thành chủ yếu do <strong>gió</strong> (gió càng mạnh, lâu → sóng càng lớn). <strong>Sóng thần</strong> do <strong>động đất hoặc núi lửa ngầm</strong> ngoài khơi (cao &gt; 20 m khi vào bờ; thấy nước biển rút nhanh đột ngột phải báo động và chạy lên chỗ cao xa bờ). <strong>Thuỷ triều:</strong> nước biển dâng cao – hạ thấp theo quy luật hằng ngày do <strong>lực hút Mặt Trăng, Mặt Trời và lực li tâm Trái Đất</strong>. Tháng có 2 lần <strong>triều cường</strong> (lớn nhất — trăng tròn/không trăng, thẳng hàng) và 2 lần <strong>triều kém</strong> (nhỏ nhất — trăng khuyết, vuông góc).'
        },
        {
          label: 'Dòng biển nóng & Dòng biển lạnh',
          body: 'Là các dòng nước chảy trong biển và đại dương, sinh ra chủ yếu do <strong>các loại gió thường xuyên</strong>. <strong>Dòng biển nóng</strong> chảy từ vĩ độ thấp → vĩ độ cao (VD: Cư-rô-si-ô, Gơn-xtơ-rim, Bắc/Nam Xích Đạo), làm ven bờ <strong>ấm áp, mưa nhiều</strong>. <strong>Dòng biển lạnh</strong> chảy từ vĩ độ cao → vĩ độ thấp (VD: Ca-li-phoóc-ni-a, Pê-ru, Ca-na-ri, Ben-ghê-la), làm ven bờ lạnh và khô hơn. Nơi dòng nóng và dòng lạnh gặp nhau là ngư trường giàu hải sản.'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · So sánh độ muối & nhiệt độ giữa vùng biển nhiệt đới và ôn đới',
          problem: 'Hãy nhận xét sự khác biệt về độ muối và nhiệt độ nước biển trên mặt giữa vùng biển nhiệt đới và vùng biển ôn đới. Giải thích ngắn gọn vì sao độ muối các vùng biển không giống nhau.',
          hint: 'Khải đặt đúng 2 cặp số SGK (35–36‰ vs 34–35‰; 24–27°C vs 16–18°C) rồi nêu 3 nhân tố ảnh hưởng độ muối.',
          steps: [
            '<strong>Bước 1 — So sánh độ muối:</strong> Vùng biển <strong>nhiệt đới</strong> có độ muối cao hơn (<strong>35–36‰</strong>) so với vùng biển <strong>ôn đới</strong> (<strong>34–35‰</strong>).',
            '<strong>Bước 2 — So sánh nhiệt độ:</strong> Nhiệt độ nước biển trên mặt vùng <strong>nhiệt đới</strong> ấm hơn rõ rệt (<strong>24–27°C</strong>) so với vùng <strong>ôn đới</strong> (<strong>16–18°C</strong>) do nhận nhiều ánh sáng Mặt Trời hơn.',
            '<strong>Bước 3 — Nguyên nhân độ muối khác nhau:</strong> Tuỳ thuộc vào 3 yếu tố: <strong>lượng nước sông chảy vào</strong> nhiều hay ít, <strong>lượng mưa</strong> và <strong>độ bốc hơi</strong> lớn hay nhỏ (vùng chí tuyến bốc hơi mạnh nên mặn hơn, đới lạnh có băng tan và ít bốc hơi nên nhạt hơn).'
          ]
        },
        {
          type: 'Dạng 2 · Phân biệt 3 dạng vận động của nước biển (Sóng – Thuỷ triều – Dòng biển)',
          problem: 'Lập khung phân biệt 3 dạng vận động của nước biển và đại dương: sóng biển, thuỷ triều và dòng biển (về biểu hiện và nguyên nhân chính).',
          hint: 'Mỗi dạng chốt gọn 2 ý: Biểu hiện là gì? Nguyên nhân chính do đâu?',
          steps: [
            '<strong>Bước 1 — Sóng biển:</strong> Biểu hiện là sự <strong>dao động tại chỗ</strong> của nước biển (nhìn như xô vào bờ). Nguyên nhân chủ yếu do <strong>gió</strong>; riêng <strong>sóng thần</strong> do <strong>động đất hoặc núi lửa ngầm</strong> ngoài khơi.',
            '<strong>Bước 2 — Thuỷ triều:</strong> Biểu hiện là nước biển <strong>dâng cao và hạ thấp theo quy luật hằng ngày</strong> (2 lần triều cường &amp; 2 lần triều kém mỗi tháng). Nguyên nhân do <strong>lực hút của Mặt Trăng, Mặt Trời và lực li tâm của Trái Đất</strong>.',
            '<strong>Bước 3 — Dòng biển:</strong> Biểu hiện là các <strong>dòng nước chảy</strong> trong đại dương (gồm dòng nóng từ vĩ độ thấp → cao và dòng lạnh từ vĩ độ cao → thấp). Nguyên nhân chủ yếu do <strong>các loại gió thường xuyên</strong>.'
          ]
        },
        {
          type: 'Dạng 3 · Đọc tên dòng biển nóng/lạnh & ảnh hưởng tới vùng ven bờ',
          problem: 'Kể tên 2 dòng biển nóng, 2 dòng biển lạnh ở Thái Bình Dương và Đại Tây Dương. Dòng biển nóng và dòng biển lạnh ảnh hưởng thế nào đến khí hậu và hải sản ven bờ?',
          hint: 'Thái Bình Dương nhớ Cư-rô-si-ô (nóng) &amp; Pê-ru (lạnh); Đại Tây Dương nhớ Gơn-xtơ-rim (nóng) &amp; Ca-na-ri (lạnh).',
          steps: [
            '<strong>Bước 1 — Thái Bình Dương:</strong> Dòng nóng: <strong>Cư-rô-si-ô, Đông Ô-xtrây-li-a</strong> (hoặc Bắc/Nam Xích Đạo). Dòng lạnh: <strong>Ca-li-phoóc-ni-a, Pê-ru</strong> (hoặc Bê-rinh).',
            '<strong>Bước 2 — Đại Tây Dương:</strong> Dòng nóng: <strong>Gơn-xtơ-rim, Bra-xin</strong> (hoặc Bắc Đại Tây Dương). Dòng lạnh: <strong>Ca-na-ri, Ben-ghê-la</strong> (hoặc Phôn-len).',
            '<strong>Bước 3 — Ảnh hưởng:</strong> Ven bờ có <strong>dòng biển nóng</strong> chảy qua sẽ <strong>ấm áp, mưa nhiều hơn</strong>; có <strong>dòng biển lạnh</strong> thì mát/lạnh và ít mưa hơn. Nơi dòng nóng gặp dòng lạnh tập trung <strong>nguồn hải sản rất phong phú</strong>.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Tưởng sóng biển đẩy khối nước ngoài khơi chạy thẳng vào bờ',
          wrong: 'Cho rằng sóng biển là nước biển di chuyển mạnh theo chiều ngang từ giữa đại dương vào bờ.',
          right: 'Đó chỉ là cảm giác thị giác! Thực chất trong <strong>sóng biển, nước chỉ dao động tại chỗ</strong> (giống chiếc phao nhấp nhô lên xuống tại chỗ); chỉ có <strong>dòng biển</strong> mới chảy thành dòng dài.'
        },
        {
          title: 'Đảo ngược ngày trăng của Triều cường và Triều kém',
          wrong: 'Nghĩ ngày trăng khuyết tạo triều cường, hoặc quên ngày không trăng cũng có triều cường.',
          right: '<strong>Triều cường</strong> (lớn nhất): <strong>Trăng tròn &amp; Không trăng</strong> (Mặt Trời – Trái Đất – Mặt Trăng <strong>thẳng hàng</strong> → lực hút cộng dồn). <strong>Triều kém</strong> (nhỏ nhất): <strong>Trăng khuyết</strong> (3 thiên thể <strong>vuông góc</strong>).'
        }
      ],
      quickCheck: [
        {
          q: 'Độ muối trung bình và nhiệt độ trung bình bề mặt của toàn bộ đại dương thế giới lần lượt là:',
          opts: [
            '25‰ và 27°C',
            '35‰ và khoảng 17°C',
            '30‰ và 10°C',
            '40‰ và 24°C'
          ],
          ans: 1,
          exp: 'SGK ghi chuẩn: độ muối trung bình của đại dương là 35‰ (35 g muối/1 kg nước) và nhiệt độ trung bình bề mặt khoảng 17°C.'
        },
        {
          q: 'Hiện tượng sóng thần khủng khiếp (có thể cao trên 20 m khi vào bờ) được hình thành chủ yếu do nguyên nhân nào?',
          opts: [
            'Gió thổi nhẹ liên tục trên mặt biển',
            'Lực hút của Mặt Trăng vào ngày trăng khuyết',
            'Động đất hoặc núi lửa phun trào ngầm dưới đáy biển ngoài khơi',
            'Dòng biển lạnh gặp dòng biển nóng'
          ],
          ans: 2,
          exp: 'Sóng biển thường do gió, còn sóng thần do động đất hoặc núi lửa ngầm ngoài khơi gây ra.'
        },
        {
          q: 'Mỗi tháng, hiện tượng triều cường (thuỷ triều lên xuống lớn nhất) xảy ra vào những ngày nào?',
          opts: [
            'Các ngày trăng khuyết (khi Mặt Trời, Trái Đất, Mặt Trăng vuông góc)',
            'Các ngày trăng tròn hoặc không trăng (khi Mặt Trời, Trái Đất, Mặt Trăng thẳng hàng)',
            'Chỉ xảy ra duy nhất một lần vào ngày đầu năm',
            'Chỉ xảy ra vào những ngày trời có bão lớn'
          ],
          ans: 1,
          exp: 'Vào ngày trăng tròn và không trăng, Mặt Trời – Trái Đất – Mặt Trăng nằm thẳng hàng nên lực hút cộng hưởng tạo triều cường.'
        }
      ]
    }
  ];
})();
