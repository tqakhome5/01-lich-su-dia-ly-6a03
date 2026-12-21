/**
 * assets/data/dia-ch03-data.js — Dữ liệu Ôn nhanh 5 phút (5 Mảnh chuẩn v4.2)
 * Địa lí 6 · Chương 3: Cấu tạo của Trái Đất. Vỏ Trái Đất (Bài 10–14 · SGK Kết nối tri thức)
 */
(function () {
  'use strict';

  window.LSDL6_CHAPTER_LESSONS = window.LSDL6_CHAPTER_LESSONS || {};

  window.LSDL6_CHAPTER_LESSONS['dia-ch03'] = [
    {
      num: 'Bài 10',
      name: 'Cấu tạo của Trái Đất. Các mảng kiến tạo',
      pages: 'tr. 129–130',
      core: 'Trái Đất gồm <strong>3 lớp</strong> từ ngoài vào trong: <strong>Vỏ Trái Đất</strong> (rắn, 5–70 km) → <strong>Man-ti</strong> (quánh dẻo → rắn, 2 900 km) → <strong>Nhân</strong> (lỏng → rắn, ~3 400 km). Vỏ Trái Đất ghép từ <strong>7 địa mảng lớn</strong> và các mảng nhỏ nằm trên lớp man-ti, di chuyển rất chậm theo 2 kiểu: <strong>xô vào nhau</strong> hoặc <strong>tách xa nhau</strong>.',
      example: 'Việt Nam nằm trên <strong>mảng Âu – Á</strong>. Ở Nam Mỹ, khi mảng đại dương và mảng lục địa xô vào nhau đã hình thành <strong>dãy núi An-đét</strong> hùng vĩ cùng <strong>vực biển Pê-ru – Chi-lê</strong> sâu thẳm.',
      hook: 'Trái Đất như một <strong>quả đào 3 lớp</strong> nóng dần vào tâm; lớp vỏ ngoài cùng không liền khối mà ghép từ các <strong>mảng kiến tạo nổi trên man-ti</strong> — nơi chúng xô vào hay tách xa nhau chính là "điểm nóng" tạo núi, vực sâu, động đất và núi lửa.',
      whenUsed: 'Phiếu bài tập hỏi lập bảng so sánh 3 lớp Trái Đất (độ dày, trạng thái, nhiệt độ), kể tên 7 địa mảng lớn, xác định Việt Nam thuộc mảng nào, hoặc giải thích hiện tượng ở đới tiếp giáp hai mảng.',
      tts: 'Bài 10: Cấu tạo của Trái Đất và các mảng kiến tạo. Trái Đất gồm ba lớp từ ngoài vào trong: vỏ Trái Đất rắn dày 5 đến 70 km, nhiệt độ sâu tăng tối đa 1 000 độ C; lớp man-ti quánh dẻo đến rắn dày 2 900 km, nhiệt độ 1 500 đến 3 700 độ C; và nhân Trái Đất lỏng đến rắn dày khoảng 3 400 km, nhiệt độ khoảng 5 000 độ C. Vỏ Trái Đất gồm 7 địa mảng lớn như Âu - Á, Thái Bình Dương, Ấn Độ - Ô-xtrây-li-a, Bắc Mỹ, Nam Mỹ, Phi và Nam Cực. Việt Nam nằm trên mảng Âu - Á. Khi hai địa mảng xô vào nhau hoặc tách xa nhau sẽ hình thành dãy núi, vực sâu kèm động đất và núi lửa.',
      visualSvg: '<svg viewBox="0 0 360 170" class="w-full h-auto" role="img" aria-label="Sơ đồ lát cắt 3 lớp cấu tạo Trái Đất và các địa mảng">' +
        '<rect x="6" y="6" width="348" height="158" rx="12" fill="var(--surface-soft)" stroke="var(--border)"/>' +
        '<text x="180" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--sub-dia-li)">CẤU TẠO 3 LỚP TRÁI ĐẤT (TỪ NGOÀI VÀO TRONG)</text>' +
        '<circle cx="96" cy="96" r="56" fill="var(--sub-dia-li)" opacity="0.22" stroke="var(--sub-dia-li)" stroke-width="3"/>' +
        '<circle cx="96" cy="96" r="46" fill="var(--sub-nangcao-soft)" stroke="var(--sub-nangcao)" stroke-width="2"/>' +
        '<circle cx="96" cy="96" r="24" fill="var(--active-beacon)" opacity="0.25" stroke="var(--active-beacon)" stroke-width="2"/>' +
        '<circle cx="96" cy="96" r="11" fill="var(--active-beacon)"/>' +
        '<line x1="148" y1="74" x2="174" y2="54" stroke="var(--sub-dia-li)" stroke-width="1.5"/>' +
        '<line x1="138" y1="96" x2="174" y2="92" stroke="var(--sub-nangcao)" stroke-width="1.5"/>' +
        '<line x1="112" y1="108" x2="174" y2="132" stroke="var(--active-beacon)" stroke-width="1.5"/>' +
        '<rect x="176" y="38" width="168" height="34" rx="8" fill="var(--surface)" stroke="var(--sub-dia-li)"/>' +
        '<text x="184" y="53" font-size="10.5" font-weight="800" fill="var(--sub-dia-li)">1. Vỏ Trái Đất (5–70 km)</text>' +
        '<text x="184" y="66" font-size="9.5" fill="var(--ink)">Rắn · Tối đa 1 000°C · 7 mảng lớn</text>' +
        '<rect x="176" y="77" width="168" height="34" rx="8" fill="var(--surface)" stroke="var(--sub-nangcao)"/>' +
        '<text x="184" y="92" font-size="10.5" font-weight="800" fill="var(--sub-nangcao)">2. Man-ti (2 900 km)</text>' +
        '<text x="184" y="105" font-size="9.5" fill="var(--ink)">Quánh dẻo → Rắn · 1 500–3 700°C</text>' +
        '<rect x="176" y="116" width="168" height="34" rx="8" fill="var(--surface)" stroke="var(--active-beacon)"/>' +
        '<text x="184" y="131" font-size="10.5" font-weight="800" fill="var(--active-beacon)">3. Nhân (~3 400 km)</text>' +
        '<text x="184" y="144" font-size="9.5" fill="var(--ink)">Lỏng → Rắn · ~5 000°C (nóng nhất)</text>' +
        '</svg>',
      points: [
        {
          label: '3 lớp cấu tạo bên trong Trái Đất',
          body: '<strong>Vỏ Trái Đất:</strong> trạng thái rắn, dày 5–70 km, càng xuống sâu nhiệt độ càng tăng (tối đa 1 000°C). <strong>Man-ti:</strong> quánh dẻo đến rắn, dày 2 900 km, nhiệt độ 1 500°C–3 700°C. <strong>Nhân Trái Đất:</strong> lỏng (ngoài) đến rắn (trong), dày khoảng 3 400 km, nhiệt độ khoảng 5 000°C. Các nhà khoa học dùng <strong>phương pháp địa chấn</strong> để suy đoán cấu trúc lòng đất.'
        },
        {
          label: '7 địa mảng lớn & vị trí Việt Nam',
          body: 'Vỏ Trái Đất được cấu tạo từ <strong>7 địa mảng lớn</strong>: <strong>Âu – Á, Bắc Mỹ, Nam Mỹ, Phi, Ấn Độ – Ô-xtrây-li-a, Thái Bình Dương, Nam Cực</strong> cùng các địa mảng nhỏ. <strong>Việt Nam</strong> (cùng hai quần đảo Hoàng Sa và Trường Sa) nằm trên <strong>mảng Âu – Á</strong>.'
        },
        {
          label: 'Vì sao các địa mảng di chuyển & 2 kiểu tiếp xúc',
          body: 'Do tác động của <strong>vật chất nóng chảy (mac-ma)</strong> trong lớp man-ti, các địa mảng di chuyển rất chậm. Khi di chuyển, hai mảng kế nhau có thể <strong>xô vào nhau</strong> (đường màu đỏ trên lược đồ) hoặc <strong>tách xa nhau</strong> (đường màu tím).'
        },
        {
          label: 'Hệ quả ở đới tiếp giáp các địa mảng',
          body: 'Ở đới tiếp giáp hình thành các <strong>dãy núi cao, vực biển sâu</strong> kèm theo <strong>động đất và núi lửa</strong>. Điển hình: mảng đại dương xô vào mảng lục địa ở Nam Mỹ tạo ra <strong>dãy núi An-đét</strong> (lục địa), dải núi lửa rìa lục địa và <strong>vực biển Pê-ru – Chi-lê</strong> (đại dương).'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · So sánh 3 lớp cấu tạo bên trong của Trái Đất',
          problem: 'Hãy lập bảng ngắn so sánh độ dày, trạng thái vật chất và nhiệt độ của Vỏ Trái Đất, Man-ti và Nhân Trái Đất.',
          hint: 'Khải nhớ quy luật "càng vào tâm càng dày và càng nóng": 5–70 km → 2 900 km → ~3 400 km; 1 000°C → 3 700°C → 5 000°C.',
          steps: [
            '<strong>Bước 1 — Vỏ Trái Đất:</strong> Mỏng nhất (5–70 km), trạng thái <strong>rắn</strong>, càng xuống sâu càng nóng, tối đa <strong>1 000°C</strong>.',
            '<strong>Bước 2 — Lớp Man-ti:</strong> Dày <strong>2 900 km</strong>, trạng thái từ <strong>quánh dẻo đến rắn</strong>, nhiệt độ từ <strong>1 500°C đến 3 700°C</strong>.',
            '<strong>Bước 3 — Nhân Trái Đất:</strong> Dày nhất (<strong>~3 400 km</strong>), trạng thái từ <strong>lỏng đến rắn</strong>, nóng nhất khoảng <strong>5 000°C</strong>.'
          ]
        },
        {
          type: 'Dạng 2 · Đọc lược đồ các địa mảng & đới tiếp giáp',
          problem: 'Việt Nam nằm trên địa mảng nào? Điều gì xảy ra khi một mảng đại dương xô vào một mảng lục địa?',
          hint: 'Quan sát vị trí Đông Nam Á trên lược đồ Hình 2 SGK và nhớ ví dụ dãy An-đét ở Nam Mỹ.',
          steps: [
            '<strong>Bước 1 — Xác định vị trí Việt Nam:</strong> Việt Nam (gồm cả quần đảo Hoàng Sa và Trường Sa) nằm trên <strong>mảng Âu – Á</strong>.',
            '<strong>Bước 2 — Phân tích va chạm mảng đại dương &amp; mảng lục địa:</strong> Mảng đại dương bị đẩy chìm xuống dưới, hình thành <strong>vực biển sâu</strong> ở đại dương, còn rìa mảng lục địa bị dồn ép nâng lên thành <strong>dãy núi cao</strong> và <strong>dải núi lửa</strong> (điển hình: dãy An-đét và vực Pê-ru – Chi-lê).'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Nhầm trạng thái vật chất của lớp Man-ti và lớp Nhân',
          wrong: 'Nghĩ lớp Man-ti toàn lỏng còn lớp Nhân toàn rắn.',
          right: 'Chuẩn SGK: <strong>Vỏ = Rắn</strong>; <strong>Man-ti = Quánh dẻo → Rắn</strong>; <strong>Nhân = Lỏng → Rắn</strong> (nhân ngoài lỏng, nhân trong rắn).'
        },
        {
          title: 'Tưởng lớp Vỏ Trái Đất là lớp dày nhất vì ta đang đứng trên nó',
          wrong: 'Cho rằng vỏ Trái Đất dày hàng nghìn km.',
          right: 'Vỏ Trái Đất là lớp <strong>mỏng nhất</strong> (chỉ 5–70 km), mỏng hơn Man-ti (2 900 km) và Nhân (~3 400 km) rất nhiều lần!'
        }
      ],
      quickCheck: [
        {
          q: 'Theo thứ tự từ ngoài vào trong, 3 lớp cấu tạo của Trái Đất lần lượt là:',
          opts: [
            'Man-ti → Vỏ Trái Đất → Nhân',
            'Vỏ Trái Đất → Man-ti → Nhân',
            'Vỏ Trái Đất → Nhân → Man-ti',
            'Nhân → Man-ti → Vỏ Trái Đất'
          ],
          ans: 1,
          exp: 'Từ ngoài vào trong gồm: Vỏ Trái Đất (5–70 km) → Man-ti (2 900 km) → Nhân (~3 400 km).'
        },
        {
          q: 'Việt Nam nằm trên địa mảng lớn nào trong 7 địa mảng của Trái Đất?',
          opts: [
            'Mảng Thái Bình Dương',
            'Mảng Ấn Độ – Ô-xtrây-li-a',
            'Mảng Âu – Á',
            'Mảng Phi'
          ],
          ans: 2,
          exp: 'Toàn bộ lãnh thổ Việt Nam (kể cả QĐ. Hoàng Sa và QĐ. Trường Sa) nằm trên mảng Âu – Á.'
        },
        {
          q: 'Hiện tượng nào thường xảy ra mạnh nhất tại đới tiếp giáp giữa các mảng kiến tạo?',
          opts: [
            'Địa hình hoàn toàn bằng phẳng, ít biến đổi',
            'Hình thành dãy núi cao, vực sâu kèm động đất và núi lửa',
            'Chỉ có hiện tượng gió thổi mạnh trên biển',
            'Mực nước biển hạ xuống đột ngột trên toàn cầu'
          ],
          ans: 1,
          exp: 'Đới tiếp giáp hai địa mảng xô vào hay tách xa nhau là nơi bất ổn của vỏ Trái Đất, tạo núi, vực sâu, động đất và núi lửa.'
        }
      ]
    },
    {
      num: 'Bài 11',
      name: 'Quá trình nội sinh và quá trình ngoại sinh. Hiện tượng tạo núi',
      pages: 'tr. 131–132',
      core: '<strong>Nội sinh</strong> xảy ra trong lòng Trái Đất (uốn nếp, đứt gãy, núi lửa, động đất) làm bề mặt <strong>gồ ghề, nâng cao</strong>. <strong>Ngoại sinh</strong> xảy ra bên ngoài bề mặt (gió, sóng, nước chảy) có xu hướng <strong>phá vỡ, bào mòn, san bằng</strong> nhưng cũng tạo dạng địa hình mới. Hai quá trình luôn tác động <strong>đồng thời</strong> tạo nên núi trẻ và núi già.',
      example: 'Nếp uốn đá và đường đứt gãy là sản phẩm của <strong>nội sinh</strong>; còn vòm đá ven biển bị sóng mài mòn và nấm đá hoang mạc do gió thổi mòn là sản phẩm của <strong>ngoại sinh</strong>.',
      hook: 'Bề mặt Trái Đất là một <strong>"cuộc kéo co" không ngừng</strong>: <strong>Nội sinh</strong> đẩy đất đá vươn lên thành núi cao gồ ghề, còn <strong>Ngoại sinh</strong> (nước, gió, sóng) miệt mài gọt giũa, san bằng chúng suốt hàng triệu năm.',
      whenUsed: 'Phiếu bài tập yêu cầu phân biệt nội sinh và ngoại sinh, phân loại các hình ảnh địa hình (uốn nếp, đứt gãy, nấm đá, vòm đá), hoặc giải thích sự khác nhau giữa núi trẻ và núi già.',
      tts: 'Bài 11: Quá trình nội sinh và quá trình ngoại sinh, hiện tượng tạo núi. Nội sinh là các quá trình xảy ra trong lòng Trái Đất làm di chuyển địa mảng, nén ép đất đá thành uốn nếp, đứt gãy, núi lửa, động đất khiến bề mặt gồ ghề hơn. Ngoại sinh xảy ra bên ngoài bề mặt Trái Đất do gió, nước, sóng biển có xu hướng phá vỡ, san bằng địa hình do nội sinh tạo ra và hình thành địa hình mới như vòm đá, nấm đá. Trong hiện tượng tạo núi, hai quá trình luôn tác động đồng thời: núi trẻ hình thành vài chục triệu năm trước có nội sinh mạnh hơn nên còn nâng cao; núi già hàng trăm triệu năm có ngoại sinh mạnh hơn nên bị bào mòn mạnh.',
      visualSvg: '<svg viewBox="0 0 360 170" class="w-full h-auto" role="img" aria-label="Đối lập và tác động đồng thời giữa Nội sinh và Ngoại sinh">' +
        '<rect x="6" y="6" width="348" height="158" rx="12" fill="var(--surface-soft)" stroke="var(--border)"/>' +
        '<text x="180" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--sub-dia-li)">CUỘC KÉO CO: NỘI SINH ↔ NGOẠI SINH</text>' +
        '<rect x="16" y="34" width="152" height="90" rx="10" fill="var(--sub-lich-su-soft)" stroke="var(--sub-lich-su)"/>' +
        '<text x="92" y="51" text-anchor="middle" font-size="11" font-weight="800" fill="var(--sub-lich-su)">NỘI SINH (Từ lòng đất)</text>' +
        '<polygon points="44,104 92,62 140,104" fill="var(--sub-lich-su)" opacity="0.28" stroke="var(--sub-lich-su)" stroke-width="2"/>' +
        '<path d="M92 114 L92 78" stroke="var(--active-beacon)" stroke-width="2.5" stroke-linecap="round"/>' +
        '<polygon points="87,82 92,73 97,82" fill="var(--active-beacon)"/>' +
        '<text x="92" y="118" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--ink)">Uốn nếp · Đứt gãy · Nâng cao</text>' +
        '<rect x="192" y="34" width="152" height="90" rx="10" fill="var(--sub-dia-li-soft)" stroke="var(--sub-dia-li)"/>' +
        '<text x="268" y="51" text-anchor="middle" font-size="11" font-weight="800" fill="var(--sub-dia-li)">NGOẠI SINH (Bên ngoài)</text>' +
        '<path d="M216 104 Q268 74 320 104" fill="var(--sub-dia-li)" opacity="0.25" stroke="var(--sub-dia-li)" stroke-width="2"/>' +
        '<path d="M268 62 L268 82" stroke="var(--sub-dia-li)" stroke-width="2.5" stroke-linecap="round"/>' +
        '<polygon points="263,78 268,87 273,78" fill="var(--sub-dia-li)"/>' +
        '<text x="268" y="118" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--ink)">Gió · Sóng · Nước bào mòn</text>' +
        '<rect x="16" y="132" width="328" height="24" rx="8" fill="var(--surface)" stroke="var(--border)"/>' +
        '<text x="180" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="var(--ink)">Núi trẻ: Nội sinh &gt; Ngoại sinh (cao thêm) | Núi già: Ngoại sinh &gt; Nội sinh (bào mòn)</text>' +
        '</svg>',
      points: [
        {
          label: 'Quá trình nội sinh (Nguồn lực từ bên trong)',
          body: 'Xảy ra <strong>trong lòng Trái Đất</strong>. Làm di chuyển các mảng kiến tạo, nén ép đất đá gây <strong>uốn nếp, đứt gãy</strong> hoặc đẩy vật chất nóng chảy lên mặt đất tạo <strong>núi lửa, động đất</strong>. Xu hướng chung: làm bề mặt Trái Đất thêm gồ ghề (đỉnh Ê-vơ-rét cao 8 848 m, vực Ma-ri-an sâu ~11 000 m).'
        },
        {
          label: 'Quá trình ngoại sinh (Nguồn lực từ bên ngoài)',
          body: 'Xảy ra <strong>ở bên ngoài, trên bề mặt Trái Đất</strong> (tác động của nước chảy, sóng biển, gió...). Xu hướng chung: <strong>phá vỡ, bào mòn, san bằng</strong> địa hình do nội sinh tạo nên, đồng thời tạo ra dạng địa hình mới (vòm đá do sóng mài mòn, nấm đá do gió thổi mòn).'
        },
        {
          label: 'Cơ chế hiện tượng tạo núi',
          body: 'Khi các địa mảng <strong>xô vào nhau</strong> hoặc <strong>tách xa nhau</strong>, đất đá ở đới tiếp giáp bị dồn ép, uốn lên thành dãy núi (hai mảng lục địa xô nhau tạo dãy núi ở giữa và cao nguyên hai bên); hoặc bị đứt gãy làm vật chất nóng chảy phun trào tạo thành <strong>núi lửa</strong>.'
        },
        {
          label: 'Tác động đồng thời: Phân biệt Núi trẻ & Núi già',
          body: 'Trong quá trình tạo núi, nội sinh nâng cao luôn đi đôi với ngoại sinh phá huỷ. <strong>Núi trẻ</strong> (vài chục triệu năm trước): nội sinh mạnh hơn ngoại sinh nên vẫn đang nâng cao. <strong>Núi già</strong> (hàng trăm triệu năm trước): ngoại sinh mạnh hơn nội sinh nên bị bào mòn mạnh.'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Phân loại địa hình do Nội sinh hay Ngoại sinh',
          problem: 'Xếp các hiện tượng sau vào đúng nhóm Nội sinh hoặc Ngoại sinh: (a) Các lớp đá bị uốn cong thành nếp uốn; (b) Vòm đá ven biển bị sóng mài thủng; (c) Đường đứt gãy địa chất kéo dài; (d) Tảng đá hình cây nấm ở hoang mạc.',
          hint: 'Hỏi nhanh 1 câu: "Lực đẩy từ trong lòng đất hay lực gọt giũa của gió/sóng/nước bên ngoài?"',
          steps: [
            '<strong>Bước 1 — Nhóm Nội sinh (từ trong lòng Trái Đất):</strong> (a) <strong>Nếp uốn các lớp đá</strong> và (c) <strong>Đường đứt gãy địa chất</strong> do lực nén ép, tách giãn bên trong vỏ Trái Đất.',
            '<strong>Bước 2 — Nhóm Ngoại sinh (bên ngoài bề mặt):</strong> (b) <strong>Vòm đá ven biển</strong> (do sóng biển mài mòn) và (d) <strong>Nấm đá hoang mạc</strong> (do gió thổi mòn mang hạt cát).'
          ]
        },
        {
          type: 'Dạng 2 · Giải thích vai trò đồng thời trong hiện tượng tạo núi',
          problem: 'Tại sao có những dãy núi ngày nay vẫn tiếp tục cao thêm, trong khi nhiều dãy núi khác lại thấp dần và sườn thoải hơn?',
          hint: 'So sánh tỉ lệ sức mạnh giữa Nội sinh và Ngoại sinh ở núi trẻ so với núi già.',
          steps: [
            '<strong>Bước 1 — Nguyên tắc chung:</strong> Địa hình núi luôn chịu tác động <strong>đồng thời và trái ngược</strong> của nội sinh (nâng cao) và ngoại sinh (bào mòn, san bằng).',
            '<strong>Bước 2 — Vùng núi trẻ (vài chục triệu năm):</strong> Tác động <strong>nội sinh mạnh hơn ngoại sinh</strong> nên núi vẫn tiếp tục được nâng cao, đỉnh sắc nhọn.',
            '<strong>Bước 3 — Vùng núi già (hàng trăm triệu năm):</strong> Tác động <strong>ngoại sinh mạnh hơn nội sinh</strong> nên bị nước, gió bào mòn mạnh, đỉnh tròn dần và thấp đi.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Nghĩ ngoại sinh chỉ phá huỷ chứ không tạo địa hình mới',
          wrong: 'Viết rằng ngoại sinh chỉ làm mất địa hình, còn mọi địa hình mới đều do nội sinh.',
          right: 'Ngoại sinh vừa phá vỡ, san bằng địa hình nội sinh, <strong>vừa tạo ra các dạng địa hình mới</strong> (nấm đá, vòm đá, bãi cát, đồng bằng bồi tụ...).'
        },
        {
          title: 'Cho rằng nội sinh làm xong hết rồi ngoại sinh mới bắt đầu',
          wrong: 'Nghĩ núi nâng cao xong xuôi thì gió, nước mới bắt đầu bào mòn.',
          right: 'Hai quá trình luôn diễn ra <strong>đồng thời cùng một lúc</strong>; chỉ khác nhau ở bên nào mạnh hơn tại từng giai đoạn (núi trẻ hay núi già).'
        }
      ],
      quickCheck: [
        {
          q: 'Nấm đá có phần chân bị thu nhỏ giữa vùng hoang mạc là kết quả chủ yếu của quá trình nào?',
          opts: [
            'Quá trình nội sinh do uốn nếp đất đá',
            'Quá trình ngoại sinh do gió thổi mòn',
            'Hoạt động phun trào dung nham núi lửa',
            'Hai mảng kiến tạo xô vào nhau'
          ],
          ans: 1,
          exp: 'Gió mang cát thổi mòn phần chân tảng đá sát mặt đất là tác động điển hình của quá trình ngoại sinh.'
        },
        {
          q: 'Vì sao ở các vùng núi trẻ (hình thành vài chục triệu năm trước), núi vẫn tiếp tục được nâng cao?',
          opts: [
            'Vì ở vùng núi trẻ hoàn toàn không có gió và mưa',
            'Vì tác động của nội sinh mạnh hơn tác động của ngoại sinh',
            'Vì ngoại sinh bồi đắp đất đá lên đỉnh núi',
            'Vì nước biển dâng cao đẩy núi lên'
          ],
          ans: 1,
          exp: 'Ở núi trẻ, lực nâng do nội sinh đang thắng thế lực bào mòn của ngoại sinh nên núi tiếp tục nâng cao.'
        },
        {
          q: 'Dạng nào sau đây thuộc tác động của quá trình nội sinh?',
          opts: [
            'Vòm đá ven biển do sóng biển mài mòn',
            'Các lớp đất đá bị nén ép tạo thành nếp uốn và đứt gãy',
            'Đá bị rạn vỡ do nắng mưa ngoài trời',
            'Phù sa sông bồi đắp thành bãi bồi'
          ],
          ans: 1,
          exp: 'Nếp uốn và đứt gãy sinh ra từ lực nén ép, dịch chuyển trong lòng Trái Đất nên thuộc quá trình nội sinh.'
        }
      ]
    },
    {
      num: 'Bài 12',
      name: 'Núi lửa và động đất',
      pages: 'tr. 133–134',
      core: '<strong>Núi lửa</strong> xảy ra khi dòng <strong>mac-ma</strong> theo khe nứt đứt gãy phun trào lên bề mặt thành <strong>dung nham</strong> và tro bụi (vừa gây hại vừa tạo đất đỏ phì nhiêu). <strong>Động đất</strong> là rung chuyển đột ngột, mạnh mẽ của vỏ Trái Đất (đo bằng <strong>thang Rich-te</strong>); cả hai tập trung dày ở <strong>Vành đai lửa Thái Bình Dương</strong>.',
      example: 'Núi lửa <strong>Tam-bô-ra</strong> (In-đô-nê-xi-a, 1815) làm hơn 70 nghìn người chết do nạn đói, dịch bệnh; động đất <strong>Tứ Xuyên</strong> (Trung Quốc, 2008) làm đổ sập nhiều nhà cửa. Khi có động đất, cần <strong>chui gầm bàn, bảo vệ đầu, không đi thang máy hay ô tô</strong>.',
      hook: 'Núi lửa và động đất là hai "van xả năng lượng" dữ dội của lòng đất ở các đới đứt gãy kiến tạo — hiểu <strong>dấu hiệu báo trước</strong> và thuộc lòng <strong>4 kĩ năng ứng phó</strong> giúp con người bảo vệ tính mạng an toàn.',
      whenUsed: 'Phiếu bài tập hỏi phân biệt mac-ma với dung nham, nêu cấu tạo/tác hại/lợi ích của núi lửa, đọc thang Rich-te, hoặc xử lí tình huống ứng phó khi đang ở trong lớp học mà xảy ra động đất.',
      tts: 'Bài 12: Núi lửa và động đất. Núi lửa hình thành nơi vỏ Trái Đất bị đứt gãy, mac-ma từ lò mac-ma theo ống phun trào lên bề mặt thành dung nham và tro bụi. Núi lửa gây vùi lấp nhà cửa, mất mùa, nhưng dung nham phong hoá lại tạo đất đỏ rất phì nhiêu cho nông nghiệp. Động đất là các rung chuyển đột ngột, mạnh mẽ của vỏ Trái Đất do núi lửa, dịch chuyển mảng kiến tạo hoặc đứt gãy gây ra, cường độ đo bằng thang Rich-te. Khi có động đất xảy ra, cần chui xuống gầm bàn chắc chắn, bảo vệ đầu, tuyệt đối không đi thang máy và không đi ô tô.',
      visualSvg: '<svg viewBox="0 0 360 170" class="w-full h-auto" role="img" aria-label="Sơ đồ cấu tạo núi lửa và các bộ phận chính">' +
        '<rect x="6" y="6" width="348" height="158" rx="12" fill="var(--surface-soft)" stroke="var(--border)"/>' +
        '<text x="180" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--active-beacon)">CẤU TẠO NÚI LỬA &amp; PHÂN BIỆT MAC-MA / DUNG NHAM</text>' +
        '<ellipse cx="115" cy="44" rx="34" ry="12" fill="var(--muted)" opacity="0.35"/>' +
        '<text x="115" y="47" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--ink)">Tro bụi</text>' +
        '<polygon points="36,142 98,62 132,62 194,142" fill="var(--sub-lich-su-soft)" stroke="var(--sub-lich-su)" stroke-width="2"/>' +
        '<path d="M108 144 L108 62 L122 62 L122 144 Z" fill="var(--active-beacon)" opacity="0.85"/>' +
        '<path d="M122 104 L152 96" stroke="var(--active-beacon)" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M130 62 Q154 88 176 122" stroke="var(--active-beacon)" stroke-width="4.5" fill="none" stroke-linecap="round"/>' +
        '<ellipse cx="115" cy="148" rx="46" ry="11" fill="var(--active-beacon)"/>' +
        '<text x="115" y="151" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--surface)">Lò mac-ma</text>' +
        '<rect x="206" y="38" width="138" height="36" rx="8" fill="var(--surface)" stroke="var(--active-beacon)"/>' +
        '<text x="214" y="53" font-size="10" font-weight="800" fill="var(--active-beacon)">Dung nham (Ngoài mặt đất)</text>' +
        '<text x="214" y="66" font-size="9.5" fill="var(--ink)">Chảy tràn sườn → đất đỏ tốt</text>' +
        '<rect x="206" y="80" width="138" height="34" rx="8" fill="var(--surface)" stroke="var(--sub-lich-su)"/>' +
        '<text x="214" y="95" font-size="10" font-weight="800" fill="var(--sub-lich-su)">Mac-ma (Trong lòng đất)</text>' +
        '<text x="214" y="108" font-size="9.5" fill="var(--ink)">Theo ống phun &amp; miệng phụ</text>' +
        '<rect x="206" y="120" width="138" height="34" rx="8" fill="var(--surface)" stroke="var(--ok)"/>' +
        '<text x="214" y="135" font-size="10" font-weight="800" fill="var(--ok)">Ứng phó động đất:</text>' +
        '<text x="214" y="148" font-size="9.5" fill="var(--ink)">Gầm bàn · Che đầu · Cấm thang máy</text>' +
        '</svg>',
      points: [
        {
          label: 'Cấu tạo & nguyên nhân hình thành núi lửa',
          body: 'Nơi vỏ Trái Đất bị <strong>đứt gãy</strong>, dòng <strong>mac-ma</strong> từ <strong>lò mac-ma</strong> theo <strong>ống phun</strong> và <strong>miệng chính / miệng phụ</strong> phun trào lên bề mặt (cả trên lục địa lẫn đại dương) thành <strong>dung nham</strong> và <strong>tro bụi</strong>. Tập trung nhiều ở <strong>Vành đai lửa Thái Bình Dương</strong>.'
        },
        {
          label: 'Hai mặt của núi lửa: Tác hại & Lợi ích',
          body: '<strong>Tác hại:</strong> Tro bụi, dung nham vùi lấp thành thị, làng mạc, ruộng nương, ô nhiễm không khí, mất mùa, dịch bệnh (núi lửa Tam-bô-ra 1815 ở In-đô-nê-xi-a làm &gt; 70 nghìn người chết). <strong>Lợi ích:</strong> Vùng <strong>đất đỏ phì nhiêu</strong> do dung nham phong hoá rất thuận lợi cho nông nghiệp.'
        },
        {
          label: 'Động đất, nguyên nhân & thang Rich-te',
          body: 'Là các <strong>rung chuyển đột ngột, mạnh mẽ</strong> của vỏ Trái Đất (lan truyền diện rộng), chủ yếu do hoạt động núi lửa, dịch chuyển mảng kiến tạo hoặc đứt gãy vỏ Trái Đất. Đo bằng <strong>thang Rich-te</strong>: 4–4,9 (nhẹ), 5–5,9 (trung bình), 6–6,9 (mạnh: sập nhà thường), 7–7,9 (rất mạnh), 8–8,9 (cực mạnh), ≥ 9 (phá huỷ).'
        },
        {
          label: 'Dấu hiệu nhận biết & 4 kĩ năng ứng phó an toàn',
          body: '<strong>Trước núi lửa phun:</strong> đất rung nhẹ, nóng hơn, khí bốc ở miệng núi → sơ tán khẩn cấp. <strong>Trước động đất:</strong> nước giếng đổi mực/nổi bong bóng, động vật hoảng loạn. <strong>Khi động đất xảy ra:</strong> (1) Chui xuống gầm bàn; (2) Bảo vệ đầu; (3) Không đi thang máy; (4) Không đi ô tô.'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Phân tích hai mặt (tác hại & lợi ích) của núi lửa',
          problem: 'Núi lửa phun trào gây ra thảm hoạ lớn, nhưng vì sao quanh nhiều chân núi lửa đã tắt vẫn có đông người dân sinh sống và canh tác?',
          hint: 'Nêu ngắn gọn tác hại khi đang phun, rồi nhấn mạnh giá trị lâu dài của lớp dung nham sau khi nguội và phong hoá.',
          steps: [
            '<strong>Bước 1 — Tác hại khi phun trào:</strong> Dung nham và tro bụi vùi lấp nhà cửa, ruộng nương, gây ô nhiễm không khí, mất mùa, thiệt hại nặng về người và tài sản.',
            '<strong>Bước 2 — Lợi ích lâu dài:</strong> Sau khi dung nham nguội và bị phong hoá sẽ tạo thành <strong>các vùng đất đỏ vô cùng phì nhiêu</strong>, giàu khoáng chất, rất thuận lợi cho sản xuất nông nghiệp nên người dân vẫn tập trung sinh sống.'
          ]
        },
        {
          type: 'Dạng 2 · Tình huống thực tế ứng phó khi đang học trong lớp',
          problem: 'Nếu Khải đang ngồi học trên tầng 3 của trường mà đột ngột xảy ra động đất rung lắc mạnh, Khải nên làm gì và tuyệt đối KHÔNG làm gì?',
          hint: 'Áp dụng đúng 4 nguyên tắc an toàn trong Hình minh hoạ SGK trang 134.',
          steps: [
            '<strong>Bước 1 — Hành động ngay khi rung lắc:</strong> Giữ bình tĩnh, nhanh chóng <strong>chui xuống gầm bàn học chắc chắn</strong>, dùng cặp sách hoặc hai tay <strong>bảo vệ đầu và gáy</strong>, tránh xa cửa kính và tủ cao.',
            '<strong>Bước 2 — Điều tuyệt đối KHÔNG làm:</strong> <strong>Không chạy vào thang máy</strong> (dễ mất điện, kẹt cáp), không chen lấn xô đẩy cầu thang khi đất đang rung mạnh và không nhảy từ tầng cao; chờ hết đợt rung lắc mới di chuyển theo hiệu lệnh thầy cô ra sân trống.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Dùng lẫn lộn hai từ "Mac-ma" và "Dung nham"',
          wrong: 'Gọi dòng nóng chảy phun trào chảy trên sườn núi là mac-ma.',
          right: 'Khi còn nằm <strong>dưới lòng đất</strong> (lò, ống phun) gọi là <strong>mac-ma</strong>; khi đã <strong>phun trào ra mặt đất</strong> chảy trên sườn núi gọi là <strong>dung nham</strong>.'
        },
        {
          title: 'Nghĩ đi thang máy khi động đất sẽ xuống tầng 1 nhanh hơn',
          wrong: 'Vội vàng bấm thang máy để chạy thoát khỏi toà nhà cao tầng.',
          right: 'Động đất dễ làm đứt nguồn điện và biến dạng hố thang gây mắc kẹt nguy hiểm → <strong>tuyệt đối KHÔNG đi thang máy</strong>!'
        }
      ],
      quickCheck: [
        {
          q: 'Vật chất nóng chảy phun trào ra ngoài mặt đất chảy tràn xuống sườn núi lửa được gọi là gì?',
          opts: ['Lò mac-ma', 'Dung nham', 'Địa mảng', 'Khoáng sản phi kim'],
          ans: 1,
          exp: 'Trong lòng đất gọi là mac-ma; khi đã trào lên bề mặt chảy xuống sườn núi thì gọi là dung nham.'
        },
        {
          q: 'Theo thang Rich-te trong SGK, trận động đất có cường độ từ 6 – 6,9 độ (mức Mạnh) gây ra hậu quả gì?',
          opts: [
            'Chỉ làm các vật treo nhẹ lúc lắc',
            'Công trình xây dựng thông thường bị sụp đổ',
            'Không thể cảm nhận được bằng giác quan',
            'Môi trường bị biến đổi hoàn toàn ngay lập tức'
          ],
          ans: 1,
          exp: 'Mức 6–6,9 độ (Mạnh) làm công trình xây dựng thông thường bị sụp đổ; 4–4,9 độ chỉ làm vật treo lúc lắc.'
        },
        {
          q: 'Hành động nào sau đây là SAI và gây nguy hiểm khi đang có động đất?',
          opts: [
            'Chui xuống gầm bàn chắc chắn',
            'Dùng tay hoặc cặp sách bảo vệ đầu',
            'Chạy ngay vào thang máy để xuống tầng trệt',
            'Tránh xa cửa kính và đồ vật dễ rơi đổ'
          ],
          ans: 2,
          exp: 'Khi xảy ra động đất, tuyệt đối không đi thang máy và không đi ô tô.'
        }
      ]
    },
    {
      num: 'Bài 13',
      name: 'Các dạng địa hình chính trên Trái Đất. Khoáng sản',
      pages: 'tr. 135–138',
      core: 'Bề mặt Trái Đất có <strong>4 dạng địa hình chính</strong>: <strong>Núi</strong> (≥ 500 m, đỉnh nhọn, sườn dốc), <strong>Đồi</strong> (≤ 200 m so với vùng xung quanh, đỉnh tròn, sườn thoải), <strong>Cao nguyên</strong> (&gt; 500 m, mặt phẳng/gợn sóng, sườn dốc thành vách), <strong>Đồng bằng</strong> (&lt; 200 m, rộng và phẳng). <strong>Khoáng sản</strong> chia làm <strong>3 nhóm</strong>: Năng lượng, Kim loại (đen &amp; màu), Phi kim loại.',
      example: 'Đỉnh <strong>Ê-vơ-rét</strong> thuộc dãy núi Hi-ma-lay-a; liền kề là <strong>cao nguyên Tây Tạng</strong> cao nhất thế giới (&gt; 4 500 m); Việt Nam nổi tiếng với <strong>đồng bằng châu thổ sông Cửu Long</strong> phì nhiêu.',
      hook: 'Để nhận diện đúng 4 dạng địa hình chỉ cần 2 câu hỏi: <strong>"Bề mặt nhọn/tròn hay bằng phẳng?"</strong> và <strong>"Độ cao bao nhiêu mét (so với mực nước biển hay vùng đất xung quanh)?"</strong>; còn khoáng sản mất hàng triệu năm mới thành mỏ nên phải dùng thật tiết kiệm.',
      whenUsed: 'Phiếu bài tập hỏi lập bảng so sánh Núi – Đồi – Cao nguyên – Đồng bằng, phân biệt độ cao tuyệt đối với tương đối, hoặc sắp xếp danh sách khoáng sản vào 3 nhóm chuẩn SGK.',
      tts: 'Bài 13: Các dạng địa hình chính trên Trái Đất và khoáng sản. Bốn dạng địa hình chính gồm: Núi cao từ 500 m trở lên so với mực nước biển, đỉnh nhọn, sườn dốc; Đồi cao không quá 200 m so với vùng đất xung quanh, đỉnh tròn, sườn thoải; Cao nguyên cao trên 500 m so với mực nước biển, bề mặt tương đối bằng phẳng nhưng sườn dốc thành vách; Đồng bằng thấp dưới 200 m so với mực nước biển, rộng và bằng phẳng. Độ cao tuyệt đối đo từ mực nước biển trung bình, còn độ cao tương đối đo từ một điểm trên cao so với một điểm dưới thấp. Khoáng sản gồm ba nhóm: năng lượng như than đá, dầu mỏ; kim loại đen và màu như sắt, đồng, vàng; phi kim loại như đá vôi, muối mỏ, thạch anh.',
      visualSvg: '<svg viewBox="0 0 360 170" class="w-full h-auto" role="img" aria-label="Mặt cắt so sánh 4 dạng địa hình chính trên Trái Đất">' +
        '<rect x="6" y="6" width="348" height="158" rx="12" fill="var(--surface-soft)" stroke="var(--border)"/>' +
        '<text x="180" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--sub-dia-li)">4 DẠNG ĐỊA HÌNH CHÍNH &amp; MỐC ĐỘ CAO CHUẨN</text>' +
        '<line x1="16" y1="138" x2="344" y2="138" stroke="var(--sub-dia-li)" stroke-width="1.5" stroke-dasharray="4 3"/>' +
        '<text x="342" y="152" text-anchor="end" font-size="9" font-weight="700" fill="var(--sub-dia-li)">Mực nước biển (0 m)</text>' +
        '<line x1="16" y1="84" x2="344" y2="84" stroke="var(--border)" stroke-width="1" stroke-dasharray="3 3"/>' +
        '<text x="20" y="80" font-size="9" font-weight="700" fill="var(--muted)">500 m</text>' +
        '<polygon points="24,138 64,42 104,138" fill="var(--sub-lich-su-soft)" stroke="var(--sub-lich-su)" stroke-width="2"/>' +
        '<text x="64" y="128" text-anchor="middle" font-size="10" font-weight="800" fill="var(--sub-lich-su)">Núi ≥500m</text>' +
        '<path d="M108 138 Q138 96 168 138 Z" fill="var(--sub-nangcao-soft)" stroke="var(--sub-nangcao)" stroke-width="2"/>' +
        '<text x="138" y="128" text-anchor="middle" font-size="10" font-weight="800" fill="var(--sub-nangcao)">Đồi ≤200m</text>' +
        '<polygon points="174,138 184,72 254,72 264,138" fill="var(--sub-dia-li-soft)" stroke="var(--sub-dia-li)" stroke-width="2"/>' +
        '<text x="219" y="106" text-anchor="middle" font-size="10" font-weight="800" fill="var(--sub-dia-li)">Cao nguyên</text>' +
        '<text x="219" y="120" text-anchor="middle" font-size="9" fill="var(--ink)">&gt;500m · vách dốc</text>' +
        '<rect x="268" y="122" width="74" height="16" rx="3" fill="var(--surface)" stroke="var(--ok)" stroke-width="2"/>' +
        '<text x="305" y="114" text-anchor="middle" font-size="10" font-weight="800" fill="var(--ok)">Đồng bằng</text>' +
        '<text x="305" y="134" text-anchor="middle" font-size="9" fill="var(--ink)">&lt;200m</text>' +
        '</svg>',
      points: [
        {
          label: 'Độ cao tuyệt đối vs Độ cao tương đối',
          body: '<strong>Độ cao tuyệt đối:</strong> khoảng cách đo theo chiều thẳng đứng từ một địa điểm đến <strong>mực nước biển trung bình</strong>. <strong>Độ cao tương đối:</strong> khoảng cách thẳng đứng từ một điểm trên cao so với <strong>một điểm khác ở dưới thấp</strong> (ví dụ đỉnh núi so với chân núi). Chỗ tiếp giáp núi với mặt đất xung quanh gọi là <strong>chân núi</strong>.'
        },
        {
          label: '4 dạng địa hình chính (So sánh chuẩn SGK)',
          body: '<strong>Núi:</strong> nhô cao rõ rệt, ≥ 500 m (tuyệt đối), đỉnh nhọn, sườn dốc (VD: An-pơ, Hi-ma-lay-a). <strong>Đồi:</strong> nhô cao, ≤ 200 m <strong>so với vùng đất xung quanh</strong> (tương đối), đỉnh tròn, sườn thoải. <strong>Cao nguyên:</strong> mặt khá phẳng/gợn sóng, &gt; 500 m (tuyệt đối), sườn dốc thành vách (VD: Tây Tạng &gt; 4 500 m, Pa-ta-gô-ni). <strong>Đồng bằng:</strong> địa hình thấp, phẳng/hơi gợn sóng, thường &lt; 200 m (tuyệt đối), rộng tới hàng triệu km² (VD: ĐB sông Cửu Long).'
        },
        {
          label: 'Khoáng sản & 3 trạng thái tồn tại',
          body: '<strong>Khoáng sản</strong> là những khoáng vật, khoáng chất có ích trong vỏ Trái Đất con người khai thác dùng cho sản xuất và đời sống. Đa số ở thể <strong>rắn</strong> (quặng, than đá, đá vôi); một số ít ở thể <strong>lỏng</strong> (dầu mỏ, nước khoáng) hoặc thể <strong>khí</strong> (khí thiên nhiên).'
        },
        {
          label: '3 nhóm khoáng sản & ý thức tiết kiệm',
          body: '<strong>(1) Năng lượng (nhiên liệu):</strong> than đá, than bùn, dầu mỏ, khí thiên nhiên. <strong>(2) Kim loại:</strong> đen (sắt, man-gan, crôm) và màu (đồng, chì, vàng, ni-ken, bô-xít). <strong>(3) Phi kim loại:</strong> muối mỏ, thạch anh, đá vôi, cao lanh, phốt phát, kim cương, nước khoáng. Mỏ khoáng sản mất <strong>hàng triệu năm</strong> mới hình thành nên phải khai thác, sử dụng <strong>hợp lí, hiệu quả</strong>.'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Phân biệt Cao nguyên với Đồng bằng & Núi với Đồi',
          problem: 'Nêu điểm giống nhau và khác nhau giữa: (a) Núi và Đồi; (b) Cao nguyên và Đồng bằng.',
          hint: 'Luôn bám đủ 2 tiêu chí: Hình dạng (đỉnh/mặt và sườn) + Mốc độ cao chuẩn SGK.',
          steps: [
            '<strong>Bước 1 — Núi và Đồi:</strong> Giống nhau: đều là địa hình nhô cao. Khác nhau: <strong>Núi</strong> cao ≥ 500 m so với mực nước biển, đỉnh nhọn, sườn dốc; <strong>Đồi</strong> cao ≤ 200 m so với vùng đất xung quanh, đỉnh tròn, sườn thoải.',
            '<strong>Bước 2 — Cao nguyên và Đồng bằng:</strong> Giống nhau: đều có bề mặt khá bằng phẳng hoặc hơi gợn sóng. Khác nhau: <strong>Cao nguyên</strong> cao &gt; 500 m, có sườn dốc dựng đứng thành vách; <strong>Đồng bằng</strong> thấp &lt; 200 m so với mực nước biển.'
          ]
        },
        {
          type: 'Dạng 2 · Nhận diện & phân loại khoáng sản (Bài tập SGK tr. 137)',
          problem: '(a) Trong các vật liệu: nhựa, than đá, gỗ, cát, xi măng, thép, đá vôi — những cái nào là khoáng sản? (b) Xếp vàng, than bùn, khí thiên nhiên, cao lanh, bô-xít, phốt phát, kim cương, ni-ken vào 3 nhóm.',
          hint: 'Khoáng sản phải có sẵn trong tự nhiên ở vỏ Trái Đất (không phải sản phẩm nhân tạo như nhựa, xi măng, thép hay thực vật như gỗ).',
          steps: [
            '<strong>Bước 1 — Lọc vật liệu là khoáng sản tự nhiên:</strong> Chỉ có <strong>than đá, cát, đá vôi</strong> là khoáng sản (nhựa, xi măng, thép là sản phẩm con người chế tạo; gỗ lấy từ cây rừng).',
            '<strong>Bước 2 — Xếp vào 3 nhóm chuẩn:</strong> <strong>Năng lượng:</strong> than bùn, khí thiên nhiên. <strong>Kim loại:</strong> vàng, bô-xít, ni-ken. <strong>Phi kim loại:</strong> cao lanh, phốt phát, kim cương.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Nhầm mốc đo độ cao của Đồi với mực nước biển',
          wrong: 'Viết đồi có độ cao tuyệt đối không quá 200 m so với mực nước biển.',
          right: 'Chuẩn SGK: Núi, cao nguyên, đồng bằng tính theo <strong>mực nước biển</strong> (độ cao tuyệt đối), còn <strong>Đồi</strong> tính không quá 200 m <strong>so với vùng đất xung quanh</strong> (độ cao tương đối)!'
        },
        {
          title: 'Xếp thép, xi măng hoặc kim cương vào nhầm nhóm khoáng sản',
          wrong: 'Cho rằng thép là khoáng sản kim loại, hoặc kim cương thuộc nhóm kim loại quý.',
          right: '<strong>Thép</strong> là sản phẩm luyện từ quặng sắt (không phải khoáng sản tự nhiên); <strong>kim cương</strong> là khoáng sản <strong>phi kim loại</strong>!'
        }
      ],
      quickCheck: [
        {
          q: 'Dạng địa hình nào có bề mặt tương đối bằng phẳng hoặc gợn sóng, cao trên 500 m so với mực nước biển và có sườn dốc thành vách?',
          opts: ['Đồng bằng', 'Đồi', 'Cao nguyên', 'Núi trẻ'],
          ans: 2,
          exp: 'Cao nguyên có bề mặt khá bằng phẳng như đồng bằng nhưng nằm cao trên 500 m và có sườn dốc dựng đứng thành vách.'
        },
        {
          q: 'Khoảng cách đo theo chiều thẳng đứng từ một địa điểm đến mực nước biển trung bình được gọi là:',
          opts: ['Độ cao tương đối', 'Độ cao tuyệt đối', 'Khoảng cao đều', 'Độ sâu đáy biển'],
          ans: 1,
          exp: 'Đo so với mực nước biển trung bình là độ cao tuyệt đối; đo so với một điểm khác ở dưới thấp là độ cao tương đối.'
        },
        {
          q: 'Nhóm nào sau đây chỉ gồm các khoáng sản thuộc nhóm Phi kim loại?',
          opts: [
            'Than đá, dầu mỏ, khí thiên nhiên',
            'Sắt, man-gan, đồng, bô-xít',
            'Đá vôi, muối mỏ, cao lanh, phốt phát',
            'Vàng, bạc, thiếc, than bùn'
          ],
          ans: 2,
          exp: 'Đá vôi, muối mỏ, cao lanh, phốt phát đều thuộc nhóm khoáng sản phi kim loại (dùng làm vật liệu xây dựng, phân bón, gốm sứ).'
        }
      ]
    },
    {
      num: 'Bài 14',
      name: 'Thực hành: Đọc lược đồ địa hình tỉ lệ lớn và lát cắt địa hình đơn giản',
      pages: 'tr. 139–140',
      core: '<strong>Đường đồng mức</strong> nối liền những điểm có cùng độ cao; hiệu độ cao giữa hai đường kề nhau là <strong>khoảng cao đều</strong>. Đường đồng mức <strong>càng gần nhau → địa hình càng dốc</strong>; <strong>càng xa nhau → địa hình càng thoải</strong>. <strong>Lát cắt địa hình</strong> cho thấy rõ hình dáng và độ cao dọc theo một tuyến cắt.',
      example: 'Trên Hình 1 SGK (tỉ lệ 1 : 10 000), khoảng cao đều là <strong>100 m</strong> (600, 700, 800... m); muốn leo đỉnh A2 đỡ mệt hơn phải chọn sườn có các đường đồng mức <strong>thưa (xa nhau) hơn</strong>.',
      hook: 'Đường đồng mức là <strong>"ảnh chụp X-quang từ trên trời"</strong> biến ngọn núi 3D thành bản vẽ 2D phẳng: thấy vạch <strong>sít vào nhau là dốc đứng</strong>, thấy vạch <strong>thưa rộng ra là sườn thoải dễ leo</strong>!',
      whenUsed: 'Phiếu thực hành yêu cầu tìm khoảng cao đều, xác định/so sánh độ cao các điểm B1–B2–B3–C, chọn sườn leo núi đỡ dốc, hoặc đọc các dạng địa hình đi qua trên lát cắt từ dãy Bạch Mã đến Phan Thiết.',
      tts: 'Bài 14: Thực hành đọc lược đồ địa hình tỉ lệ lớn và lát cắt địa hình đơn giản. Đường đồng mức là đường nối liền những điểm có cùng độ cao. Khoảng cách độ cao đều đặn giữa hai đường đồng mức kề nhau gọi là khoảng cao đều. Quy tắc vàng cần nhớ: các đường đồng mức càng gần nhau thì địa hình càng dốc; càng cách xa nhau thì địa hình càng thoải. Khi đọc lát cắt địa hình, ta xác định điểm đầu, điểm cuối, hướng lát cắt, các điểm độ cao và dạng địa hình lần lượt đi qua, ví dụ lát cắt từ dãy Bạch Mã đến Phan Thiết đi qua đỉnh Ngọc Linh cao trên 2 500 m, sông Sê San, cao nguyên Pleiku, hồ Lắk, cao nguyên Đắk Lắk và đồng bằng ven biển miền Trung.',
      visualSvg: '<svg viewBox="0 0 360 170" class="w-full h-auto" role="img" aria-label="Quy tắc đọc đường đồng mức: sít nhau là dốc, thưa nhau là thoải">' +
        '<rect x="6" y="6" width="348" height="158" rx="12" fill="var(--surface-soft)" stroke="var(--border)"/>' +
        '<text x="180" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--sub-dia-li)">ĐƯỜNG ĐỒNG MỨC: SÍT = DỐC · THƯA = THOẢI</text>' +
        '<ellipse cx="145" cy="94" rx="108" ry="50" fill="var(--sub-dia-li-soft)" stroke="var(--sub-dia-li)" stroke-width="1.6"/>' +
        '<ellipse cx="122" cy="94" rx="72" ry="35" fill="var(--surface)" stroke="var(--sub-dia-li)" stroke-width="1.6"/>' +
        '<ellipse cx="102" cy="94" rx="38" ry="20" fill="var(--sub-lich-su-soft)" stroke="var(--sub-lich-su)" stroke-width="1.8"/>' +
        '<polygon points="94,90 100,80 106,90" fill="var(--active-beacon)"/>' +
        '<text x="100" y="102" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--active-beacon)">Đỉnh A (900m)</text>' +
        '<text x="235" y="97" font-size="9" font-weight="700" fill="var(--sub-dia-li)">600m</text>' +
        '<text x="174" y="97" font-size="9" font-weight="700" fill="var(--sub-dia-li)">700m</text>' +
        '<text x="130" y="75" font-size="9" font-weight="700" fill="var(--sub-lich-su)">800m</text>' +
        '<path d="M22 94 L62 94" stroke="var(--active-beacon)" stroke-width="2.5"/>' +
        '<text x="48" y="156" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--active-beacon)">Vạch SÍT → Sườn DỐC</text>' +
        '<path d="M142 94 L252 94" stroke="var(--ok)" stroke-width="2.5" stroke-dasharray="4 3"/>' +
        '<text x="268" y="156" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--ok)">Vạch THƯA → Sườn THOẢI (dễ leo)</text>' +
        '<rect x="264" y="42" width="80" height="72" rx="8" fill="var(--surface)" stroke="var(--border)"/>' +
        '<text x="304" y="58" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--ink)">Khoảng cao</text>' +
        '<text x="304" y="71" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--ink)">đều = 100 m</text>' +
        '<text x="304" y="88" text-anchor="middle" font-size="9" fill="var(--muted)">(700 − 600</text>' +
        '<text x="304" y="101" text-anchor="middle" font-size="9" fill="var(--muted)">= 100 m)</text>' +
        '</svg>',
      points: [
        {
          label: 'Khái niệm Đường đồng mức & Khoảng cao đều',
          body: '<strong>Lược đồ địa hình tỉ lệ lớn</strong> dùng đường đồng mức và màu sắc thể hiện độ cao, độ dốc một khu vực nhỏ. <strong>Đường đồng mức</strong> là đường nối các điểm có cùng độ cao. Độ chênh cao đều đặn giữa hai đường đồng mức kế tiếp gọi là <strong>khoảng cao đều</strong> (VD: 600 → 700 → 800 m thì khoảng cao đều là 100 m).'
        },
        {
          label: '4 bước đọc lược đồ địa hình tỉ lệ lớn',
          body: '(1) Xác định <strong>khoảng cao đều</strong> (lấy trị số hai đường kề nhau trừ nhau). (2) Xác định <strong>độ cao từng điểm</strong> (nằm đúng trên đường nào lấy số đó; nằm giữa hai đường thì cao hơn đường ngoài, thấp hơn đường trong). (3) Nhìn độ dày/thưa để biết <strong>độ dốc</strong> (gần nhau = dốc; xa nhau = thoải). (4) Dựa <strong>tỉ lệ lược đồ</strong> tính khoảng cách thực tế.'
        },
        {
          label: '4 bước đọc lát cắt địa hình đơn giản',
          body: '<strong>Lát cắt địa hình</strong> thể hiện đầy đủ hình dáng và độ cao địa hình dọc theo một tuyến cắt. Khi đọc: (1) Xác định <strong>điểm đầu và điểm cuối</strong>; (2) Xác định <strong>hướng lát cắt</strong>; (3) Kể lần lượt <strong>độ cao, dạng địa hình và biến đổi độ dốc</strong>; (4) Dựa vào <strong>tỉ lệ ngang</strong> tính khoảng cách giữa các địa điểm.'
        },
        {
          label: 'Thực hành lát cắt chuẩn SGK (Bạch Mã → Phan Thiết)',
          body: 'Tỉ lệ ngang 1 : 4 000 000, đi từ <strong>Dãy Bạch Mã</strong> đến <strong>Phan Thiết (Biển Đông)</strong> qua lần lượt: <strong>đỉnh Ngọc Linh</strong> (cao trên 2 500 m), <strong>sông Sê San</strong>, <strong>cao nguyên Pleiku</strong>, <strong>hồ Lắk</strong>, <strong>cao nguyên Đắk Lắk</strong> và <strong>đồng bằng ven biển miền Trung</strong>.'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Chọn sườn leo núi đỡ dốc trên lược đồ đường đồng mức',
          problem: 'Trên Hình 1 SGK (các đường đồng mức 600, 700, 800, 900, 1 000, 1 100, 1 200 m), một bạn muốn leo lên đỉnh A2 sao cho đỡ leo dốc nhất thì nên chọn tuyến đường có đặc điểm đường đồng mức như thế nào?',
          hint: 'Nhớ quy tắc ngược: đường đồng mức càng gần (sít) thì leo càng dốc, càng cách xa (thưa) thì đường càng thoải.',
          steps: [
            '<strong>Bước 1 — Tìm khoảng cao đều:</strong> 700 − 600 = <strong>100 m</strong> (mỗi đường đồng mức cách nhau 100 m độ cao).',
            '<strong>Bước 2 — So sánh hai sườn D1–A2 và D2–A2:</strong> Quan sát khoảng cách giữa các đường đồng mức cắt qua mỗi tuyến đường.',
            '<strong>Bước 3 — Kết luận chọn sườn:</strong> Chọn sườn có các đường đồng mức <strong>cách xa nhau (thưa) hơn</strong> vì cùng độ cao nâng lên nhưng đi quãng đường dài hơn nên <strong>sườn thoải, đỡ leo dốc hơn</strong>.'
          ]
        },
        {
          type: 'Dạng 2 · Đọc lát cắt địa hình từ Dãy Bạch Mã đến Phan Thiết (Hình 2 SGK)',
          problem: 'Quan sát Hình 2 SGK, hãy kể lần lượt các dạng địa hình lát cắt đi qua và xác định độ cao đỉnh Ngọc Linh.',
          hint: 'Đọc từ trái sang phải theo trục ngang, rồi gióng đỉnh Ngọc Linh sang trục tung Độ cao (m).',
          steps: [
            '<strong>Bước 1 — Điểm đầu &amp; điểm cuối:</strong> Bắt đầu từ <strong>Dãy Bạch Mã</strong> (trái) đến <strong>Phan Thiết – Biển Đông</strong> (phải).',
            '<strong>Bước 2 — Các địa điểm &amp; dạng địa hình đi qua:</strong> Vùng núi có <strong>đỉnh Ngọc Linh</strong> → thung lũng <strong>sông Sê San</strong> → <strong>cao nguyên Pleiku</strong> → <strong>hồ Lắk</strong> → <strong>cao nguyên Đắk Lắk</strong> → <strong>đồng bằng ven biển miền Trung</strong>.',
            '<strong>Bước 3 — Độ cao đỉnh Ngọc Linh:</strong> Gióng đỉnh sang trục tung thấy vượt mốc 2 500 m (cao <strong>trên 2 500 m</strong>, khoảng 2 598 m).'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Nhầm ngược quy tắc đường đồng mức gần nhau là thoải',
          wrong: 'Thấy các đường đồng mức xếp sát nhau thì tưởng đường bằng phẳng.',
          right: 'Cùng lên cao 100 m mà quãng đường nằm ngang ngắn tũn (đường <strong>sít gần nhau</strong>) → <strong>sườn rất DỐC</strong>; đường <strong>thưa xa nhau</strong> → <strong>sườn THOẢI</strong>!'
        },
        {
          title: 'Đọc nhầm độ cao điểm nằm giữa hai đường đồng mức',
          wrong: 'Điểm C nằm giữa đường 700 m và 800 m lại ghi đúng bằng 700 m hoặc 800 m.',
          right: 'Điểm nằm lọt giữa hai đường 700 m và 800 m thì có độ cao <strong>lớn hơn 700 m và nhỏ hơn 800 m</strong> (ước lượng khoảng 750 m nếu ở chính giữa).'
        }
      ],
      quickCheck: [
        {
          q: 'Trên lược đồ địa hình tỉ lệ lớn, khu vực có các đường đồng mức xếp rất gần (sít) nhau thể hiện điều gì?',
          opts: [
            'Địa hình ở đó rất bằng phẳng',
            'Địa hình ở đó có sườn rất dốc',
            'Địa hình ở đó là đáy đại dương',
            'Khoảng cao đều bị thay đổi liên tục'
          ],
          ans: 1,
          exp: 'Đường đồng mức càng gần nhau thì độ cao tăng nhanh trên quãng đường ngắn → địa hình càng dốc.'
        },
        {
          q: 'Nếu hai đường đồng mức kế tiếp nhau trên lược đồ ghi trị số 800 m và 900 m thì khoảng cao đều của lược đồ đó là:',
          opts: ['50 m', '100 m', '850 m', '1 700 m'],
          ans: 1,
          exp: 'Khoảng cao đều = hiệu độ cao hai đường đồng mức kề nhau = 900 − 800 = 100 m.'
        },
        {
          q: 'Khi đọc lát cắt địa hình từ Dãy Bạch Mã đến Phan Thiết (Hình 2 SGK), đỉnh núi cao nhất trên tuyến cắt (trên 2 500 m) là đỉnh nào?',
          opts: ['Đỉnh Phan-xi-păng', 'Đỉnh Ngọc Linh', 'Đỉnh Ê-vơ-rét', 'Đỉnh Bạch Mã'],
          ans: 1,
          exp: 'Trên lát cắt từ Dãy Bạch Mã đến Phan Thiết, đỉnh Ngọc Linh nhô cao nhất với độ cao trên 2 500 m.'
        }
      ]
    }
  ];
})();
