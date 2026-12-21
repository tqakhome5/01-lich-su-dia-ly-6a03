/**
 * assets/data/dia-ch06-data.js — Dữ liệu Ôn nhanh 5 phút (5 Mảnh chuẩn v4.2)
 * Địa lí 6 · Chương 6: Đất và sinh vật trên Trái Đất (Bài 22–26 · SGK Kết nối tri thức)
 */
(function () {
  'use strict';

  window.LSDL6_CHAPTER_LESSONS = window.LSDL6_CHAPTER_LESSONS || {};

  window.LSDL6_CHAPTER_LESSONS['dia-ch06'] = [
    {
      num: 'Bài 22',
      name: 'Lớp đất trên Trái Đất',
      pages: 'tr. 168–170',
      core: 'Đất là lớp vật chất mỏng, vụn bở phủ trên lục địa và đảo, đặc trưng bởi <strong>độ phì</strong>. Một phẫu diện đất gồm <strong>tầng hữu cơ &amp; tầng đất mặt (chứa mùn), tầng tích tụ, tầng đá mẹ</strong>; thành phần gồm <strong>khoáng (45%), không khí (25%), nước (25%), chất hữu cơ (5%)</strong> do 5 nhân tố tự nhiên và con người tạo thành.',
      example: 'Ở Việt Nam, nhóm đất phổ biến nhất là <strong>đất đỏ vàng nhiệt đới (fe-ra-lit)</strong>; còn loại đất tốt nhất thế giới là <strong>đất đen thảo nguyên ôn đới</strong> (giàu mùn, phân bố nhiều ở Liên bang Nga, Đông Âu, Bắc Mỹ).',
      hook: 'Đất không chỉ là "bụi đá" mà là <strong>lớp da sống có độ phì</strong>: dù chất hữu cơ (mùn) chỉ chiếm <strong>5%</strong> nhưng chính nó quyết định cây trồng có xanh tốt hay không!',
      whenUsed: 'Phiếu bài tập hỏi kể tên các tầng đất, vẽ/đọc biểu đồ 4 thành phần của đất, phân tích 5 nhân tố hình thành đất + vai trò con người, hoặc xác định 3 nhóm đất điển hình trên bản đồ.',
      tts: 'Bài 22: Lớp đất trên Trái Đất. Đất là lớp vật chất mỏng vụn bở bao phủ lục địa và đảo, đặc trưng bởi độ phì. Phẫu diện đất gồm tầng hữu cơ và tầng đất mặt chứa mùn, tầng tích tụ và tầng đá mẹ. Thành phần trung bình của đất gồm 45 phần trăm hạt khoáng, 25 phần trăm không khí, 25 phần trăm nước và 5 phần trăm chất hữu cơ quyết định độ phì. Đất hình thành do năm nhân tố: đá mẹ, khí hậu, sinh vật, địa hình, thời gian cùng tác động của con người. Ba nhóm đất điển hình là đất đỏ vàng nhiệt đới ở Việt Nam và vùng nội chí tuyến, đất đen thảo nguyên ôn đới tốt nhất thế giới và đất pốt dôn chua nghèo mùn ở vĩ độ cao.',
      visualSvg: '<svg viewBox="0 0 360 175" class="w-full h-auto" role="img" aria-label="Phẫu diện các tầng đất và 4 thành phần chính của đất">' +
        '<rect x="6" y="6" width="348" height="163" rx="12" fill="var(--surface-soft)" stroke="var(--border)"/>' +
        '<text x="180" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--sub-dia-li)">PHẪU DIỆN TẦNG ĐẤT &amp; 4 THÀNH PHẦN</text>' +
        '<rect x="16" y="34" width="152" height="18" rx="4" fill="var(--ok)" opacity="0.28" stroke="var(--ok)"/>' +
        '<text x="92" y="46" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--ink)">1. Tầng hữu cơ (thảm mục)</text>' +
        '<rect x="16" y="54" width="152" height="28" rx="4" fill="var(--sub-lich-su-soft)" stroke="var(--sub-lich-su)"/>' +
        '<text x="92" y="67" text-anchor="middle" font-size="10" font-weight="800" fill="var(--sub-lich-su)">2. Tầng đất mặt (chứa mùn)</text>' +
        '<text x="92" y="78" text-anchor="middle" font-size="9" fill="var(--ink)">Trực tiếp nuôi rễ cây</text>' +
        '<rect x="16" y="84" width="152" height="26" rx="4" fill="var(--sub-nangcao-soft)" stroke="var(--sub-nangcao)"/>' +
        '<text x="92" y="101" text-anchor="middle" font-size="10" font-weight="700" fill="var(--ink)">3. Tầng tích tụ (nâu sẫm)</text>' +
        '<rect x="16" y="112" width="152" height="26" rx="4" fill="var(--surface)" stroke="var(--muted)"/>' +
        '<text x="92" y="129" text-anchor="middle" font-size="10" font-weight="700" fill="var(--muted)">4. Tầng đá mẹ (mảnh đá vụn)</text>' +
        '<rect x="180" y="34" width="164" height="104" rx="10" fill="var(--surface)" stroke="var(--border)"/>' +
        '<text x="262" y="50" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--sub-dia-li)">Tỉ lệ 4 thành phần đất</text>' +
        '<text x="190" y="68" font-size="9.5" font-weight="700" fill="var(--ink)">Hạt khoáng: 45%</text>' +
        '<rect x="190" y="72" width="140" height="8" rx="4" fill="var(--surface-soft)"/><rect x="190" y="72" width="63" height="8" rx="4" fill="var(--sub-lich-su)"/>' +
        '<text x="190" y="93" font-size="9.5" font-weight="700" fill="var(--ink)">Nước 25% · Không khí 25%</text>' +
        '<rect x="190" y="97" width="140" height="8" rx="4" fill="var(--surface-soft)"/><rect x="190" y="97" width="35" height="8" rx="4" fill="var(--sub-dia-li)"/><rect x="227" y="97" width="35" height="8" rx="4" fill="var(--muted)"/>' +
        '<text x="190" y="118" font-size="9.5" font-weight="800" fill="var(--ok)">Chất hữu cơ (mùn): 5%</text>' +
        '<rect x="190" y="122" width="140" height="8" rx="4" fill="var(--surface-soft)"/><rect x="190" y="122" width="12" height="8" rx="4" fill="var(--ok)"/>' +
        '<rect x="16" y="144" width="328" height="20" rx="6" fill="var(--surface)" stroke="var(--border)"/>' +
        '<text x="180" y="158" text-anchor="middle" font-size="9.8" font-weight="700" fill="var(--ink)">3 nhóm đất: Đỏ vàng (fe-ra-lit) · Đen thảo nguyên · Pốt dôn</text>' +
        '</svg>',
      points: [
        {
          label: 'Khái niệm đất, độ phì & Các tầng đất',
          body: 'Đất là lớp vật chất mỏng, vụn bở bao phủ bề mặt lục địa và đảo, đặc trưng bởi <strong>độ phì</strong> (khả năng cung cấp nước, chất dinh dưỡng, nhiệt độ, không khí cho cây sinh trưởng). Đào thẳng đứng thấy các tầng từ trên xuống: <strong>tầng hữu cơ</strong> (lá rụng, thảm mục) &amp; <strong>tầng đất mặt (tầng chứa mùn)</strong> — nơi trực tiếp nuôi rễ thực vật → <strong>tầng tích tụ</strong> (màu nâu sẫm hơn) → <strong>tầng đá mẹ</strong> (lẫn nhiều mảnh đá vụn).'
        },
        {
          label: '4 thành phần chính của đất (tỉ lệ trung bình)',
          body: 'Gồm: <strong>Hạt khoáng (45%)</strong> — chiếm tỉ lệ lớn nhất; <strong>Không khí (25%)</strong>; <strong>Nước (25%)</strong>; và <strong>Chất hữu cơ / mùn (5%)</strong>. Dù chỉ chiếm khoảng 5% nhưng chất hữu cơ cung cấp dinh dưỡng thiết yếu, giữ ẩm và tạo độ tơi xốp nên <strong>quyết định độ phì của đất</strong>.'
        },
        {
          label: '5 nhân tố hình thành đất & tác động của con người',
          body: '<strong>Đá mẹ</strong> sinh thành phần khoáng, quyết định tính chất và màu sắc đất; <strong>Khí hậu</strong> (nhiệt độ, lượng mưa) chi phối tốc độ phân giải khoáng và hữu cơ; <strong>Sinh vật</strong> tạo chất hữu cơ (vi sinh vật phân huỷ thành mùn, động vật đất làm tơi xốp); <strong>Địa hình</strong> (độ cao, độ dốc) ảnh hưởng độ dày và độ phì (dốc dễ xói mòn); <strong>Thời gian</strong> càng lâu tầng đất càng dày. <strong>Con người</strong> có tác động 2 mặt: phá rừng/thuốc trừ sâu làm giảm độ phì ↔ phủ xanh đồi trọc, canh tác bền vững làm đất tốt hơn.'
        },
        {
          label: '3 nhóm đất điển hình trên Trái Đất',
          body: '<strong>① Đất đỏ vàng nhiệt đới (fe-ra-lit):</strong> vùng nội chí tuyến (Nam Mỹ, châu Phi, Nam Á, Đông Nam Á trong đó có <strong>Việt Nam</strong>, đông bắc Ô-xtrây-li-a); tích tụ oxit sắt và nhôm mạnh nên màu đỏ vàng, tầng dày, tương đối chua, ít dinh dưỡng. <strong>② Đất đen thảo nguyên ôn đới:</strong> thảo nguyên Bắc Mỹ, Nam Mỹ, Đông Âu, Trung Á (Liên bang Nga); giàu mùn, màu đen — <strong>tốt nhất thế giới</strong>. <strong>③ Đất pốt dôn:</strong> dải rộng vĩ độ cao Bắc Mỹ, Bắc Âu, Bắc Á; đặc tính chua, nghèo mùn, ít dinh dưỡng.'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Giải thích vai trò của chất hữu cơ (5%) & tầng đất mặt',
          problem: 'Trong đất, hạt khoáng chiếm 45% còn chất hữu cơ chỉ chiếm 5%. Vì sao chất hữu cơ chiếm tỉ lệ rất nhỏ nhưng lại có ý nghĩa quyết định đối với cây trồng?',
          hint: 'Khải gắn chất hữu cơ với chữ "mùn" và "độ phì" — nguồn thức ăn chính nuôi rễ cây ở tầng đất mặt.',
          steps: [
            '<strong>Bước 1 — Nguồn gốc:</strong> Chất hữu cơ hình thành từ xác động, thực vật được vi sinh vật phân huỷ thành <strong>chất mùn</strong>, tập trung chủ yếu ở tầng đất mặt (tầng chứa mùn).',
            '<strong>Bước 2 — Vai trò dinh dưỡng:</strong> Chất mùn cung cấp nguồn chất dinh dưỡng quan trọng nhất cho thực vật sinh trưởng và phát triển.',
            '<strong>Bước 3 — Cải thiện cấu trúc đất:</strong> Chất hữu cơ còn giúp đất giữ nước, giữ ẩm, thoáng khí và tơi xốp hơn → trực tiếp <strong>quyết định độ phì của đất</strong>.'
          ]
        },
        {
          type: 'Dạng 2 · Bảo vệ đất & giải thích việc phủ xanh đồi núi trọc',
          problem: 'Tại sao để bảo vệ đất ở vùng đồi núi dốc (như Tây Nguyên), chúng ta phải phủ xanh đất trống, đồi núi trọc?',
          hint: 'Liên hệ 2 nhân tố: địa hình dốc (dễ rửa trôi khi mưa lớn) và vai trò giữ đất – tạo mùn của lớp phủ thực vật.',
          steps: [
            '<strong>Bước 1 — Hậu quả khi mất cây:</strong> Vùng đồi núi có độ dốc lớn; nếu mất lớp phủ thực vật, mưa lớn sẽ trực tiếp xói mòn, rửa trôi tầng đất mặt giàu mùn và trơ đá mẹ.',
            '<strong>Bước 2 — Tác dụng chắn mưa &amp; giữ đất:</strong> Tán cây cản sức rơi của giọt mưa, bộ rễ đan chặt giữ đất và thấm nước xuống sâu, giảm mạnh tốc độ dòng chảy trên sườn dốc.',
            '<strong>Bước 3 — Bồi đắp độ phì:</strong> Cành lá rụng phân huỷ liên tục bổ sung chất hữu cơ (mùn), giúp phục hồi và nâng cao độ phì của đất.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Nhầm thành phần chiếm tỉ lệ lớn nhất với thành phần quyết định độ phì',
          wrong: 'Thấy hạt khoáng chiếm 45% (lớn nhất) nên ghi hạt khoáng quyết định độ phì của đất.',
          right: 'Chiếm tỉ lệ lớn nhất là <strong>hạt khoáng (45%)</strong>; nhưng thành phần tạo mùn và quyết định <strong>độ phì</strong> là <strong>chất hữu cơ (5%)</strong>.'
        },
        {
          title: 'Nhầm đặc điểm đất đỏ vàng Việt Nam với đất đen thảo nguyên',
          wrong: 'Tưởng đất đỏ vàng nhiệt đới (fe-ra-lit) giàu mùn và tốt nhất thế giới.',
          right: '<strong>Đất đen thảo nguyên ôn đới</strong> mới giàu mùn và tốt nhất thế giới. <strong>Đất đỏ vàng nhiệt đới</strong> có tầng dày nhưng tương đối chua, ít dinh dưỡng do rửa trôi và tích tụ oxit sắt – nhôm.'
        }
      ],
      quickCheck: [
        {
          q: 'Trong biểu đồ tỉ lệ trung bình các thành phần của đất (SGK), thành phần nào chiếm tỉ lệ lớn nhất?',
          opts: ['Chất hữu cơ (5%)', 'Nước (25%)', 'Không khí (25%)', 'Hạt khoáng (45%)'],
          ans: 3,
          exp: 'Hạt khoáng chiếm 45% (lớn nhất), kế đến là nước 25%, không khí 25% và chất hữu cơ 5%.'
        },
        {
          q: 'Nhóm đất nào giàu mùn, có màu đen đặc trưng và được coi là loại đất tốt nhất thế giới?',
          opts: ['Đất đỏ vàng nhiệt đới', 'Đất đen thảo nguyên ôn đới', 'Đất pốt dôn', 'Đất đài nguyên'],
          ans: 1,
          exp: 'Đất đen thảo nguyên ôn đới (Bắc Mỹ, Đông Âu, Trung Á, Liên bang Nga) rất giàu mùn và là loại đất tốt nhất thế giới.'
        },
        {
          q: 'Trong các tầng đất, tầng nào trực tiếp tác động mạnh nhất đến sự sinh trưởng và phát triển của thực vật?',
          opts: ['Tầng đá mẹ', 'Tầng đá gốc', 'Tầng đất mặt (tầng chứa mùn)', 'Lớp sỏi sâu dưới lòng đất'],
          ans: 2,
          exp: 'Tầng đất mặt (tầng chứa mùn) nằm ngay dưới lớp thảm mục hữu cơ, chứa nhiều dinh dưỡng và là nơi bộ rễ cây hút nước, khoáng trực tiếp.'
        }
      ]
    },
    {
      num: 'Bài 23',
      name: 'Sự sống trên Trái Đất',
      pages: 'tr. 171–172',
      core: 'Sinh vật trên Trái Đất vô cùng phong phú ở cả <strong>đại dương</strong> (phân hoá theo vĩ độ và <strong>5 vùng độ sâu</strong>) lẫn <strong>lục địa</strong> (thực vật phân hoá rõ theo đới khí hậu; động vật chịu ảnh hưởng khí hậu ít hơn vì <strong>có khả năng di chuyển</strong>).',
      example: 'Ở vùng biển khơi mặt (0–200 m) giàu ánh sáng có san hô, cỏ biển, cá ngừ, rùa; xuống sâu thẳm (4 000–6 000 m) tối đen, áp suất lớn lại có cá cần câu và mực ma thích nghi.',
      hook: 'Ở đâu có môi trường khác nhau (nhiệt độ, ánh sáng, độ sâu, lượng mưa), ở đó sự sống tự "biến hình" để thích nghi — tạo nên <strong>bức tranh đa dạng sinh học rực rỡ</strong> từ đỉnh núi xuống đáy vực thẳm!',
      whenUsed: 'Phiếu bài tập hỏi kể tên sinh vật theo 5 vùng độ sâu đại dương, nêu tên thực – động vật theo từng đới khí hậu lục địa, giải thích vì sao động vật ít phụ thuộc khí hậu hơn thực vật, hoặc nêu biện pháp chống tuyệt chủng.',
      tts: 'Bài 23: Sự sống trên Trái Đất. Dưới đại dương, nhiệt độ, độ muối, áp suất, ánh sáng và oxy thay đổi theo vĩ độ và độ sâu tạo nên 5 vùng sinh vật: biển khơi mặt 0 đến 200 mét, biển khơi trung 200 đến 1000 mét, biển khơi sâu 1000 đến 4000 mét, biển khơi sâu thẳm 4000 đến 6000 mét và đáy vực thẳm dưới 6000 mét. Trên lục địa, thực vật phân hoá rõ theo khí hậu: đới nóng có rừng mưa nhiệt đới, rừng gió mùa, xa van; đới ôn hoà có rừng lá rộng, rừng lá kim, thảo nguyên; đới lạnh có đài nguyên. Động vật chịu ảnh hưởng khí hậu ít hơn thực vật vì có thể di chuyển.',
      visualSvg: '<svg viewBox="0 0 360 175" class="w-full h-auto" role="img" aria-label="Sơ đồ 5 vùng sinh vật đại dương và thực động vật lục địa">' +
        '<rect x="6" y="6" width="348" height="163" rx="12" fill="var(--surface-soft)" stroke="var(--border)"/>' +
        '<text x="180" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--sub-dia-li)">SỰ SỐNG ĐA DẠNG: ĐẠI DƯƠNG &amp; LỤC ĐỊA</text>' +
        '<rect x="16" y="33" width="156" height="126" rx="10" fill="var(--surface)" stroke="var(--sub-dia-li)"/>' +
        '<text x="94" y="48" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--sub-dia-li)">5 VÙNG ĐẠI DƯƠNG</text>' +
        '<rect x="24" y="54" width="140" height="17" rx="4" fill="var(--sub-dia-li-soft)"/>' +
        '<text x="94" y="66" text-anchor="middle" font-size="9" font-weight="700" fill="var(--ink)">0–200m: San hô, cá ngừ, rùa</text>' +
        '<rect x="24" y="74" width="140" height="17" rx="4" fill="var(--sub-dia-li)" opacity="0.2"/>' +
        '<text x="94" y="86" text-anchor="middle" font-size="9" font-weight="700" fill="var(--ink)">200–1000m: Cua, cá mập, mực</text>' +
        '<rect x="24" y="94" width="140" height="17" rx="4" fill="var(--sub-dia-li)" opacity="0.32"/>' +
        '<text x="94" y="106" text-anchor="middle" font-size="9" font-weight="700" fill="var(--ink)">1000–4000m: Sao biển, bạch tuộc</text>' +
        '<rect x="24" y="114" width="140" height="17" rx="4" fill="var(--sub-dia-li)" opacity="0.45"/>' +
        '<text x="94" y="126" text-anchor="middle" font-size="9" font-weight="700" fill="var(--ink)">4000–6000m: Cá cần câu, mực ma</text>' +
        '<rect x="24" y="134" width="140" height="17" rx="4" fill="var(--muted)" opacity="0.3"/>' +
        '<text x="94" y="146" text-anchor="middle" font-size="9" font-weight="700" fill="var(--ink)">&gt;6000m Đáy vực: Hải quỳ</text>' +
        '<rect x="184" y="33" width="160" height="126" rx="10" fill="var(--surface)" stroke="var(--ok)"/>' +
        '<text x="264" y="48" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--ok)">SINH VẬT LỤC ĐỊA</text>' +
        '<text x="193" y="67" font-size="9.5" font-weight="800" fill="var(--active-beacon)">• Đới nóng:</text>' +
        '<text x="193" y="80" font-size="9" fill="var(--ink)">Rừng mưa, xa van · Voọc, ngựa vằn</text>' +
        '<text x="193" y="98" font-size="9.5" font-weight="800" fill="var(--ok)">• Đới ôn hoà:</text>' +
        '<text x="193" y="111" font-size="9" fill="var(--ink)">Rừng lá rộng, lá kim, thảo nguyên</text>' +
        '<text x="193" y="129" font-size="9.5" font-weight="800" fill="var(--sub-dia-li)">• Đới lạnh &amp; Sa mạc:</text>' +
        '<text x="193" y="142" font-size="9" fill="var(--ink)">Đài nguyên (tuần lộc, gấu) · Lạc đà</text>' +
        '</svg>',
      points: [
        {
          label: '5 vùng sinh vật theo độ sâu dưới đại dương',
          body: 'Do <strong>nhiệt độ, độ muối, áp suất, ánh sáng, nồng độ oxy</strong> thay đổi theo vĩ độ và độ sâu: <strong>① Biển khơi mặt (0–200 m):</strong> cỏ biển, san hô, tôm, cá ngừ, sứa, rùa; <strong>② Biển khơi trung (200–1 000 m):</strong> cua, cá mập, mực; <strong>③ Biển khơi sâu (1 000–4 000 m):</strong> sao biển, bạch tuộc; <strong>④ Biển khơi sâu thẳm (4 000–6 000 m):</strong> cá cần câu, mực ma; <strong>⑤ Đáy vực thẳm (dưới 6 000 m):</strong> hải quỳ.'
        },
        {
          label: 'Thực vật trên lục địa phân hoá rõ theo khí hậu',
          body: 'Phụ thuộc chặt chẽ vào <strong>nhiệt độ và lượng mưa</strong> từng đới: <strong>Đới nóng</strong> có rừng mưa nhiệt đới (Trung Mỹ rậm rạp nhiều tầng, dây leo), rừng nhiệt đới gió mùa, xa van (châu Phi: đồng cỏ xen cây gỗ tán rộng); <strong>Đới ôn hoà</strong> có rừng lá rộng, rừng lá kim (châu Âu: cây cao thẳng), thảo nguyên, rừng cận nhiệt đới; <strong>Đới lạnh</strong> có thảm thực vật <strong>đài nguyên</strong> (rêu, cỏ thấp xen băng tuyết).'
        },
        {
          label: 'Động vật trên lục địa & cơ chế thích nghi',
          body: 'Động vật chịu ảnh hưởng khí hậu <strong>ít hơn thực vật vì có thể di chuyển</strong>, nhưng vẫn đa dạng theo đới: <strong>Rừng mưa nhiệt đới</strong> nhiều loài leo trèo giỏi (voọc, khỉ), côn trùng, chim, thú; <strong>Xa van &amp; thảo nguyên</strong> có loài ăn cỏ chạy nhanh (ngựa vằn, linh dương) và ăn thịt (sư tử, linh cẩu); <strong>Đới lạnh</strong> ngủ đông hoặc di cư (gấu trắng, tuần lộc, ngỗng trời); <strong>Sa mạc</strong> chịu nóng khô (bọ cạp, rắn, lạc đà).'
        },
        {
          label: 'Nguyên nhân tuyệt chủng & bảo vệ sinh vật',
          body: 'Nhiều loài đứng trước nguy cơ tuyệt chủng do <strong>phá rừng làm mất nơi cư trú, săn bắt buôn bán trái phép, ô nhiễm môi trường và biến đổi khí hậu</strong>. Biện pháp: lập khu bảo tồn/vườn quốc gia, trồng rừng, nghiêm cấm săn bắt – buôn bán động vật hoang dã, giảm rác thải nhựa và khí thải.'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · So sánh thực vật giữa rừng mưa nhiệt đới, rừng lá kim và đài nguyên',
          problem: 'Nêu sự khác nhau về thực vật giữa rừng mưa nhiệt đới, rừng lá kim và đài nguyên.',
          hint: 'Đối chiếu 3 tiêu chí: số tầng tán – độ dày rậm – loại cây chủ yếu (lá rộng quanh năm / lá kim / rêu cỏ thấp).',
          steps: [
            '<strong>Bước 1 — Rừng mưa nhiệt đới (đới nóng):</strong> Khí hậu nóng ẩm quanh năm nên rừng rất rậm rạp, có <strong>4–5 tầng tán</strong>, đa dạng cây thân gỗ lá rộng xanh quanh năm và dây leo chằng chịt.',
            '<strong>Bước 2 — Rừng lá kim (đới ôn hoà lạnh):</strong> Khí hậu lạnh hơn, tuyết rơi mùa đông nên chủ yếu là <strong>cây lá kim cao thẳng</strong> (thông, vân sam, linh sam) để giảm thoát hơi nước và tránh tuyết đọng gãy cành.',
            '<strong>Bước 3 — Đài nguyên (đới lạnh):</strong> Khí hậu cực kì khắc nghiệt, băng tuyết phủ dài ngày nên không có rừng gỗ lớn; thực vật <strong>thấp lùn</strong>, chủ yếu là <strong>rêu, địa y, cỏ thấp</strong> mọc trong mùa hạ ngắn ngủi.'
          ]
        },
        {
          type: 'Dạng 2 · Giải thích câu hỏi bản chất về động vật & đại dương',
          problem: 'Vì sao sinh vật biển tập trung phong phú nhất ở vùng biển khơi mặt (0–200 m), còn trên lục địa động vật lại ít chịu ảnh hưởng trực tiếp của khí hậu hơn thực vật?',
          hint: 'Biển mặt nhớ 2 từ: ánh sáng + nhiệt độ ấm/oxy; Lục địa nhớ 1 khả năng mà cây không có: di chuyển!',
          steps: [
            '<strong>Bước 1 — Vùng biển khơi mặt (0–200 m):</strong> Nhận đủ ánh sáng mặt trời cho cỏ biển, tảo quang hợp tạo nguồn thức ăn dồi dào, nhiệt độ ấm, áp suất thấp và giàu oxy nên sinh vật (san hô, tôm, cá ngừ, rùa, sứa) rất phong phú.',
            '<strong>Bước 2 — Động vật lục địa so với thực vật:</strong> Thực vật cắm rễ cố định một chỗ nên phụ thuộc hoàn toàn vào khí hậu tại chỗ; còn <strong>động vật có thể di chuyển</strong> từ nơi này sang nơi khác (như ngỗng trời di cư tránh rét) hoặc ngủ đông để thích nghi.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Xếp nhầm động vật sa mạc hoặc đới lạnh vào xa van',
          wrong: 'Ghi lạc đà sống ở xa van hoặc sư tử sống ở rừng lá kim.',
          right: 'Nhớ bộ cặp chuẩn: <strong>Rừng mưa</strong> = voọc, khỉ · <strong>Xa van</strong> = ngựa vằn, linh dương, sư tử · <strong>Sa mạc</strong> = lạc đà, bọ cạp, rắn · <strong>Đới lạnh</strong> = gấu trắng, tuần lộc, ngỗng trời.'
        },
        {
          title: 'Nghĩ dưới 4 000 m đại dương không còn sự sống',
          wrong: 'Cho rằng biển sâu tối tăm và áp suất cao nên không có loài nào sống được.',
          right: 'Dù tối đen và áp suất cực lớn, đại dương vẫn có sự sống tới tận đáy vực thẳm: <strong>cá cần câu, mực ma</strong> (4 000–6 000 m) và <strong>hải quỳ</strong> (dưới 6 000 m).'
        }
      ],
      quickCheck: [
        {
          q: 'Vì sao trên lục địa, động vật chịu ảnh hưởng của khí hậu ít hơn so với thực vật?',
          opts: [
            'Vì động vật không cần nước và không khí',
            'Vì động vật có thể di chuyển từ nơi này sang nơi khác',
            'Vì tất cả động vật đều sống dưới lòng đất',
            'Vì động vật không ăn thực vật'
          ],
          ans: 1,
          exp: 'Thực vật mọc cố định một chỗ, còn động vật có thể di chuyển (di cư theo mùa) hoặc trú ẩn/ngủ đông nên ít lệ thuộc khí hậu tại chỗ hơn.'
        },
        {
          q: 'San hô, cỏ biển, cá ngừ, sứa và rùa tập trung chủ yếu ở vùng nào của đại dương?',
          opts: [
            'Vùng biển khơi mặt (0 – 200 m)',
            'Vùng biển khơi sâu (1 000 – 4 000 m)',
            'Vùng biển khơi sâu thẳm (4 000 – 6 000 m)',
            'Vùng đáy vực thẳm (dưới 6 000 m)'
          ],
          ans: 0,
          exp: 'Vùng biển khơi mặt (0–200 m) có nhiều ánh sáng, oxy và thức ăn nên là nơi sống của cỏ biển, san hô, tôm, cá ngừ, sứa, rùa.'
        },
        {
          q: 'Loài động vật nào thích nghi với khí hậu khắc nghiệt của đới lạnh (có thể di cư hoặc ngủ đông)?',
          opts: ['Lạc đà và bọ cạp', 'Sư tử và linh cẩu', 'Gấu trắng, tuần lộc và ngỗng trời', 'Voọc và khỉ'],
          ans: 2,
          exp: 'Gấu trắng, tuần lộc và ngỗng trời là các loài tiêu biểu của đới lạnh (SGK Bài 23).'
        }
      ]
    },
    {
      num: 'Bài 24',
      name: 'Rừng nhiệt đới',
      pages: 'tr. 173–174',
      core: 'Rừng nhiệt đới phân bố từ <strong>Xích đạo đến hết vành đai nhiệt đới</strong> (nhiệt độ TB năm <strong>&gt; 21°C</strong>, mưa <strong>&gt; 1 700 mm</strong>), gồm nhiều tầng tán, dây leo chằng chịt, chia 2 kiểu chính: <strong>rừng mưa nhiệt đới</strong> (4–5 tầng, xanh quanh năm) và <strong>rừng nhiệt đới gió mùa</strong> (rụng lá mùa khô).',
      example: 'Ở <strong>Việt Nam</strong>, kiểu rừng chiếm ưu thế là <strong>rừng nhiệt đới gió mùa</strong>; còn <strong>rừng mưa A-ma-dôn</strong> (Nam Mỹ) tạo ra khoảng <strong>20% lượng oxy (O₂)</strong> Trái Đất nên gọi là "lá phổi của hành tinh".',
      hook: 'Cây rừng nhiệt đới xếp thành <strong>4–5 tầng cao thấp như chung cư xanh</strong> để tranh nhau ánh nắng mặt trời — và rừng nhiệt đới chính là <strong>lá phổi điều hoà khí hậu</strong> đang mất đi 130 nghìn km² mỗi năm!',
      whenUsed: 'Phiếu bài tập yêu cầu nêu điều kiện khí hậu và cấu trúc rừng nhiệt đới, phân biệt rừng mưa nhiệt đới với rừng nhiệt đới gió mùa, giải thích vì sao rừng có nhiều tầng, hoặc đề xuất hành động bảo vệ rừng.',
      tts: 'Bài 24: Rừng nhiệt đới. Rừng nhiệt đới trải từ Xích đạo đến hết vành đai nhiệt đới ở cả hai bán cầu, nhiệt độ trung bình năm trên 21 độ C, lượng mưa trung bình năm trên 1700 mi-li-mét. Rừng gồm nhiều tầng tán, cây thân gỗ, dây leo chằng chịt, phong lan tầm gửi địa y bám thân và động vật leo trèo phong phú. Rừng mưa nhiệt đới hình thành nơi mưa quanh năm như A-ma-dôn, Công-gô, có 4 đến 5 tầng rậm rạp. Rừng nhiệt đới gió mùa ở Đông Nam Á và Đông Ấn Độ có mùa mưa và mùa khô rõ rệt nên phần lớn cây rụng lá mùa khô, ít tầng hơn. Mỗi năm Trái Đất mất khoảng 130 nghìn ki-lô-mét vuông rừng nhiệt đới nên chúng ta cần bảo vệ và dùng tiết kiệm sản phẩm từ rừng.',
      visualSvg: '<svg viewBox="0 0 360 175" class="w-full h-auto" role="img" aria-label="Cấu trúc 4 tầng rừng mưa nhiệt đới và so sánh 2 kiểu rừng">' +
        '<rect x="6" y="6" width="348" height="163" rx="12" fill="var(--surface-soft)" stroke="var(--border)"/>' +
        '<text x="180" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--ok)">CẤU TRÚC NHIỀU TẦNG RỪNG NHIỆT ĐỚI</text>' +
        '<line x1="20" y1="146" x2="188" y2="146" stroke="var(--sub-lich-su)" stroke-width="4"/>' +
        '<line x1="58" y1="54" x2="58" y2="146" stroke="var(--sub-lich-su)" stroke-width="5"/>' +
        '<ellipse cx="58" cy="48" rx="28" ry="13" fill="var(--ok)"/>' +
        '<line x1="112" y1="76" x2="112" y2="146" stroke="var(--sub-lich-su)" stroke-width="4"/>' +
        '<ellipse cx="112" cy="74" rx="34" ry="15" fill="var(--ok)" opacity="0.82"/>' +
        '<line x1="154" y1="100" x2="154" y2="146" stroke="var(--sub-lich-su)" stroke-width="3"/>' +
        '<ellipse cx="154" cy="99" rx="22" ry="12" fill="var(--ok)" opacity="0.62"/>' +
        '<ellipse cx="86" cy="134" rx="26" ry="10" fill="var(--ok)" opacity="0.45"/>' +
        '<text x="200" y="49" font-size="9.5" font-weight="800" fill="var(--ok)">Tầng 1: Cây vượt tán (&gt;40m)</text>' +
        '<text x="200" y="75" font-size="9.5" font-weight="800" fill="var(--ink)">Tầng 2: Tán rừng rậm rạp</text>' +
        '<text x="200" y="101" font-size="9.5" font-weight="700" fill="var(--ink)">Tầng 3: Cây gỗ nhỏ, dây leo</text>' +
        '<text x="200" y="128" font-size="9.5" font-weight="700" fill="var(--muted)">Tầng 4–5: Cây bụi &amp; cỏ thấp</text>' +
        '<rect x="16" y="150" width="328" height="16" rx="5" fill="var(--surface)" stroke="var(--border)"/>' +
        '<text x="180" y="161" text-anchor="middle" font-size="9.3" font-weight="700" fill="var(--ink)">Nhiệt &gt;21°C · Mưa &gt;1 700 mm · A-ma-dôn tạo ~20% O₂ · Mất ~130 000 km²/năm</text>' +
        '</svg>',
      points: [
        {
          label: 'Phạm vi, khí hậu & cấu trúc đặc trưng',
          body: 'Trải từ vùng <strong>Xích đạo đến hết vành đai nhiệt đới</strong> ở cả bán cầu Bắc và Nam. Khí hậu nóng ẩm: nhiệt độ TB năm <strong>trên 21°C</strong>, lượng mưa TB năm <strong>trên 1 700 mm</strong>. Rừng có nhiều tầng (cây vượt tán, tán rừng rậm, cây gỗ nhỏ, cây bụi và thảm cỏ), rễ bạnh vè lớn, dây leo chằng chịt, phong lan/tầm gửi/địa y bám thân. Động vật phong phú: khỉ, vượn leo trèo giỏi, chim ăn quả sặc sỡ...'
        },
        {
          label: 'Phân biệt 2 kiểu rừng nhiệt đới (theo phân bố mưa)',
          body: '<strong>① Rừng mưa nhiệt đới:</strong> nơi mưa nhiều quanh năm (lưu vực <strong>A-ma-dôn</strong> ở Nam Mỹ, lưu vực <strong>Công-gô</strong> ở châu Phi, một phần Đông Nam Á); rừng rậm rạp xanh quanh năm, có <strong>4–5 tầng</strong>. <strong>② Rừng nhiệt đới gió mùa:</strong> nơi có 1 mùa mưa và 1 mùa khô rõ rệt (Đông Nam Á — <strong>kiểu rừng ưu thế ở Việt Nam</strong>, Đông Ấn Độ như rừng Ben-gan); cây thấp hơn, ít tầng hơn, <strong>phần lớn rụng lá vào mùa khô</strong>.'
        },
        {
          label: 'Vai trò "lá phổi hành tinh" & thực trạng báo động',
          body: 'Ổn định khí hậu Trái Đất, bảo tồn đa dạng sinh học, cung cấp dược liệu, thực phẩm, gỗ... Riêng rừng mưa <strong>A-ma-dôn</strong> tạo khoảng <strong>20% lượng oxy (O₂)</strong> của Trái Đất. Tuy nhiên diện tích rừng nhiệt đới đang giảm nghiêm trọng: <strong>mỗi năm mất khoảng 130 nghìn km²</strong> do cháy rừng (như cháy A-ma-dôn 2019) và hoạt động chặt phá của con người.'
        },
        {
          label: 'Trách nhiệm & hành động bảo vệ rừng của học sinh',
          body: 'Sử dụng tiết kiệm, hợp lí sản phẩm có nguồn gốc từ rừng (không lãng phí giấy vở, đồ gỗ), tái chế giấy, tham gia trồng và chăm sóc cây xanh ở trường/địa phương, tuyên truyền phòng chống cháy rừng và nói không với sản phẩm từ động thực vật rừng quý hiếm.'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Giải thích vì sao rừng nhiệt đới có nhiều tầng',
          problem: 'Hãy giải thích vì sao rừng nhiệt đới lại phát triển thành cấu trúc nhiều tầng (4–5 tầng)?',
          hint: 'Kết hợp 2 yếu tố: nguồn nhiệt–ẩm dồi dào cho nhiều loài mọc dày đặc + sự khác nhau về nhu cầu ánh sáng.',
          steps: [
            '<strong>Bước 1 — Điều kiện sống lí tưởng:</strong> Nhiệt độ trung bình năm trên 21°C, lượng mưa trên 1 700 mm giúp hàng nghìn loài cây sinh trưởng dày đặc trên cùng một diện tích.',
            '<strong>Bước 2 — Sự phân hoá nhu cầu ánh sáng:</strong> Các loài cây ưa sáng mạnh vươn cao lên trên tạo thành <strong>tầng vượt tán</strong> và <strong>tầng tán rừng</strong> để đón ánh nắng trực tiếp.',
            '<strong>Bước 3 — Tận dụng không gian dưới tán:</strong> Bên dưới tán rậm ít sáng hơn là nơi sống của cây gỗ nhỏ, cây bụi, cỏ thấp ưa bóng râm và dây leo bám thân vươn lên → hình thành cấu trúc 4–5 tầng hoàn chỉnh.'
          ]
        },
        {
          type: 'Dạng 2 · So sánh rừng mưa nhiệt đới & rừng nhiệt đới gió mùa',
          problem: 'So sánh sự khác nhau giữa rừng mưa nhiệt đới và rừng nhiệt đới gió mùa. Kiểu rừng nào chiếm ưu thế ở Việt Nam?',
          hint: 'So đúng 4 gạch đầu dòng: chế độ mưa → phân bố → số tầng/độ cao → trạng thái lá mùa khô, rồi chốt Việt Nam.',
          steps: [
            '<strong>Bước 1 — Rừng mưa nhiệt đới:</strong> Mưa nhiều quanh năm (A-ma-dôn, Công-gô, một phần ĐNA); rừng rất rậm rạp, xanh tốt quanh năm, có <strong>4–5 tầng</strong>.',
            '<strong>Bước 2 — Rừng nhiệt đới gió mùa:</strong> Có 1 mùa mưa và 1 mùa khô rõ rệt (Đông Nam Á, Đông Ấn Độ như rừng Ben-gan); cây thấp hơn, ít tầng hơn, <strong>phần lớn rụng lá vào mùa khô</strong> để giảm thoát hơi nước.',
            '<strong>Bước 3 — Liên hệ Việt Nam:</strong> Do nằm trong khu vực khí hậu nhiệt đới gió mùa có mùa mưa – mùa khô rõ rệt nên <strong>rừng nhiệt đới gió mùa</strong> chiếm ưu thế ở nước ta.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Tưởng rừng nhiệt đới nào cũng xanh tốt quanh năm không rụng lá',
          wrong: 'Ghi toàn bộ rừng nhiệt đới đều xanh quanh năm và có 4–5 tầng.',
          right: 'Chỉ <strong>rừng mưa nhiệt đới</strong> xanh quanh năm 4–5 tầng. Còn <strong>rừng nhiệt đới gió mùa</strong> (như rừng Ben-gan hay nhiều rừng Việt Nam) có <strong>phần lớn cây rụng lá vào mùa khô</strong> và ít tầng hơn.'
        },
        {
          title: 'Nhầm con số lượng oxy của A-ma-dôn hoặc diện tích rừng bị mất',
          wrong: 'Ghi A-ma-dôn tạo 80% oxy hoặc mỗi năm mất 13 nghìn km² rừng.',
          right: 'Chốt 2 mốc chuẩn SGK: rừng A-ma-dôn tạo khoảng <strong>20% lượng oxy</strong> Trái Đất; mỗi năm thế giới mất khoảng <strong>130 nghìn km²</strong> rừng nhiệt đới.'
        }
      ],
      quickCheck: [
        {
          q: 'Điều kiện khí hậu đặc trưng của rừng nhiệt đới theo SGK là gì?',
          opts: [
            'Nhiệt độ TB năm dưới 10°C, mưa dưới 500 mm',
            'Nhiệt độ TB năm trên 21°C, lượng mưa TB năm trên 1 700 mm',
            'Nhiệt độ TB năm khoảng 15°C, mưa 800 mm',
            'Băng tuyết phủ quanh năm, không có mưa'
          ],
          ans: 1,
          exp: 'Rừng nhiệt đới có nhiệt độ trung bình năm trên 21°C và lượng mưa trung bình năm trên 1 700 mm.'
        },
        {
          q: 'Điểm khác biệt rõ nhất của rừng nhiệt đới gió mùa so với rừng mưa nhiệt đới là gì?',
          opts: [
            'Chỉ có rêu và địa y thấp lùn',
            'Phân bố ở gần hai cực Bắc và Nam',
            'Cây thấp hơn, ít tầng hơn và phần lớn rụng lá vào mùa khô',
            'Không có động vật sinh sống'
          ],
          ans: 2,
          exp: 'Do có mùa khô rõ rệt, rừng nhiệt đới gió mùa thấp hơn, ít tầng hơn và phần lớn cây rụng lá vào mùa khô.'
        },
        {
          q: 'Ở Việt Nam, kiểu rừng nhiệt đới nào chiếm ưu thế?',
          opts: ['Rừng Tai-ga lá kim', 'Rừng nhiệt đới gió mùa', 'Thảm thực vật đài nguyên', 'Xa van bán hoang mạc'],
          ans: 1,
          exp: 'Việt Nam thuộc khu vực Đông Nam Á có khí hậu nhiệt đới gió mùa nên rừng nhiệt đới gió mùa chiếm ưu thế.'
        }
      ]
    },
    {
      num: 'Bài 25',
      name: 'Sự phân bố các đới thiên nhiên trên Trái Đất',
      pages: 'tr. 175–176',
      core: 'Tương ứng với 5 đới khí hậu là <strong>5 đới thiên nhiên</strong> trên Trái Đất: <strong>1 đới nóng</strong> (giữa hai chí tuyến), <strong>2 đới ôn hoà</strong> (chí tuyến → vòng cực) và <strong>2 đới lạnh</strong> (vòng cực → hai cực). Khí hậu quyết định diện mạo đất và sinh vật mỗi đới.',
      example: 'Ở đới ôn hoà lạnh có <strong>rừng Tai-ga lá kim</strong> rộng nhất Trái Đất (chiếm <strong>9% diện tích Trái Đất</strong>, đất pốt dôn); còn <strong>Việt Nam</strong> nằm trong <strong>đới nóng</strong>.',
      hook: 'Đi từ Xích đạo về hai cực giống như đổi qua <strong>3 phòng khí hậu khổng lồ</strong>: Đới nóng rậm rạp đổi theo lượng mưa → Đới ôn hoà đổi theo 4 mùa → Đới lạnh băng tuyết đài nguyên!',
      whenUsed: 'Phiếu bài tập yêu cầu hoàn thành bảng so sánh 3 đới thiên nhiên (phạm vi, khí hậu, thực vật, động vật), xác định ranh giới 5 đới trên bản đồ, hoặc liên hệ đặc điểm thiên nhiên Việt Nam.',
      tts: 'Bài 25: Sự phân bố các đới thiên nhiên trên Trái Đất. Tương ứng với năm đới khí hậu là năm đới thiên nhiên: một đới nóng, hai đới ôn hoà và hai đới lạnh. Đới nóng nằm giữa hai chí tuyến, nhiệt độ cao, cảnh quan đổi theo chế độ mưa với rừng nhiệt đới và xa van; Việt Nam nằm ở đới nóng. Hai đới ôn hoà nằm từ chí tuyến đến vòng cực, khí hậu trung gian, thiên nhiên đổi rõ theo bốn mùa, nổi bật có rừng Tai-ga lá kim rộng nhất Trái Đất chiếm 9 phần trăm diện tích trên đất pốt dôn. Hai đới lạnh nằm từ vòng cực về hai cực, băng tuyết khắc nghiệt, đất đài nguyên mỏng, có rêu địa y, gấu trắng và chim cánh cụt.',
      visualSvg: '<svg viewBox="0 0 360 175" class="w-full h-auto" role="img" aria-label="Sơ đồ 5 đới thiên nhiên từ cực Bắc đến cực Nam">' +
        '<rect x="6" y="6" width="348" height="163" rx="12" fill="var(--surface-soft)" stroke="var(--border)"/>' +
        '<text x="180" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--sub-dia-li)">5 ĐỚI THIÊN NHIÊN TRÊN TRÁI ĐẤT (3 KIỂU ĐỚI)</text>' +
        '<rect x="18" y="32" width="324" height="22" rx="6" fill="var(--sub-dia-li-soft)" stroke="var(--sub-dia-li)"/>' +
        '<text x="180" y="46" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--sub-dia-li)">ĐỚI LẠNH BẮC (66°33&apos;B–90°B): Đài nguyên · Rêu, địa y, gấu trắng</text>' +
        '<rect x="18" y="58" width="324" height="24" rx="6" fill="var(--surface)" stroke="var(--ok)"/>' +
        '<text x="180" y="74" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--ok)">ĐỚI ÔN HOÀ BẮC (23°27&apos;B–66°33&apos;B): 4 mùa · Tai-ga (9%), thảo nguyên</text>' +
        '<rect x="18" y="86" width="324" height="30" rx="6" fill="var(--sub-lich-su-soft)" stroke="var(--active-beacon)" stroke-width="1.5"/>' +
        '<text x="180" y="100" text-anchor="middle" font-size="10" font-weight="800" fill="var(--active-beacon)">1 ĐỚI NÓNG (23°27&apos;B – 23°27&apos;N · CÓ VIỆT NAM)</text>' +
        '<text x="180" y="112" text-anchor="middle" font-size="9" font-weight="700" fill="var(--ink)">Nhiệt cao · Đổi theo lượng mưa: Rừng nhiệt đới, Xa van</text>' +
        '<rect x="18" y="120" width="324" height="20" rx="6" fill="var(--surface)" stroke="var(--ok)"/>' +
        '<text x="180" y="133" text-anchor="middle" font-size="9.3" font-weight="700" fill="var(--ok)">ĐỚI ÔN HOÀ NAM (23°27&apos;N – 66°33&apos;N)</text>' +
        '<rect x="18" y="144" width="324" height="20" rx="6" fill="var(--sub-dia-li-soft)" stroke="var(--sub-dia-li)"/>' +
        '<text x="180" y="157" text-anchor="middle" font-size="9.3" font-weight="700" fill="var(--sub-dia-li)">ĐỚI LẠNH NAM (66°33&apos;N – 90°N · Chim cánh cụt)</text>' +
        '</svg>',
      points: [
        {
          label: 'Hệ thống 5 đới thiên nhiên (1 nóng · 2 ôn hoà · 2 lạnh)',
          body: 'Tương ứng với 5 đới khí hậu trên bản đồ Hình 2 SGK: <strong>1 đới nóng</strong> nằm giữa khoảng Chí tuyến Bắc (23°27&apos;B) và Chí tuyến Nam (23°27&apos;N); <strong>2 đới ôn hoà</strong> từ khoảng chí tuyến đến vòng cực (66°33&apos;) ở hai bán cầu; <strong>2 đới lạnh</strong> từ khoảng vòng cực về cực Bắc và cực Nam.'
        },
        {
          label: 'Đới nóng — Giàu sự sống nhất, đổi theo chế độ mưa',
          body: 'Phạm vi: phần lớn châu Phi, Nam Mỹ, Nam Á, Đông Nam Á (<strong>có Việt Nam</strong>), bắc Ô-xtrây-li-a. Nhiệt độ cao quanh năm; cảnh quan đổi chủ yếu theo <strong>chế độ mưa</strong>: mưa nhiều có rừng mưa &amp; rừng gió mùa; mùa khô dài có <strong>xa van</strong> (như Tan-da-ni-a ở châu Phi: cỏ cao, cây bao báp ưa khô; voi, linh dương, ngựa vằn, sư tử, linh cẩu, kền kền).'
        },
        {
          label: 'Đới ôn hoà — Thay đổi rõ theo 4 mùa & Rừng Tai-ga',
          body: 'Khí hậu mang tính trung gian giữa đới nóng và đới lạnh; thiên nhiên thay đổi <strong>rõ rệt theo mùa</strong>, theo vĩ độ và ảnh hưởng của <strong>dòng biển nóng, gió Tây ôn đới</strong>. Nổi bật ở ôn đới lạnh là <strong>rừng Tai-ga</strong> — khu rừng rộng nhất Trái Đất (<strong>9% diện tích Trái Đất</strong>), đất pốt dôn nghèo dinh dưỡng, cây lá kim (thông, linh sam, vân sam, tuyết tùng), động vật: sóc, nhím, gấu nâu, chó sói, hổ Xi-bia.'
        },
        {
          label: 'Đới lạnh — Xứ sở băng tuyết & Cảnh quan đài nguyên',
          body: 'Khí hậu vô cùng khắc nghiệt, băng tuyết bao phủ; tầng <strong>đất đài nguyên mỏng</strong>. Thực vật thấp lùn chủ yếu là <strong>rêu, địa y</strong> và cây thân thảo mọc trong mùa hạ ngắn ngủi tạo cảnh quan <strong>đài nguyên</strong>. Động vật chịu lạnh có lớp mỡ/lông dày hoặc di cư: <strong>gấu trắng</strong> (Bắc Cực), <strong>chim cánh cụt</strong> (Nam Cực), tuần lộc.'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Hoàn thành bảng so sánh 3 đới thiên nhiên (Luyện tập 1 SGK)',
          problem: 'Lập bảng tóm tắt Phạm vi, Khí hậu và Sinh vật tiêu biểu của 3 đới thiên nhiên: Đới nóng, Đới ôn hoà, Đới lạnh.',
          hint: 'Chốt gọn mỗi đới đúng 3 ô: Ranh giới đường vĩ tuyến → Khí hậu đặc trưng → Thực vật & động vật chuẩn SGK.',
          steps: [
            '<strong>Bước 1 — Đới nóng:</strong> Giữa 2 chí tuyến (1 đới) · Nhiệt độ cao quanh năm, cảnh quan đổi theo chế độ mưa · Rừng mưa nhiệt đới, rừng gió mùa, xa van (bao báp, cỏ cao); động vật rất phong phú (khỉ, vượn, voi, ngựa vằn, sư tử...).',
            '<strong>Bước 2 — Đới ôn hoà:</strong> Từ chí tuyến đến vòng cực ở 2 bán cầu (2 đới) · Khí hậu trung gian, 4 mùa rõ rệt · Rừng lá rộng, rừng cận nhiệt, thảo nguyên đất đen, rừng Tai-ga lá kim (thông, vân sam); sóc, nhím, gấu nâu, chó sói, hổ Xi-bia.',
            '<strong>Bước 3 — Đới lạnh:</strong> Từ vòng cực về 2 cực (2 đới) · Xứ sở băng tuyết vô cùng khắc nghiệt, tầng đất đài nguyên mỏng · Rêu, địa y, cây thân thảo mùa hạ ngắn; gấu trắng, chim cánh cụt, tuần lộc.'
          ]
        },
        {
          type: 'Dạng 2 · Xác định vị trí & đặc điểm thiên nhiên Việt Nam (Vận dụng 2 SGK)',
          problem: 'Xác định vị trí Việt Nam trên bản đồ các đới thiên nhiên và nêu những đặc điểm thiên nhiên tiêu biểu của nước ta.',
          hint: 'Nhìn vĩ độ Việt Nam nằm hoàn toàn giữa Xích đạo và Chí tuyến Bắc → thuộc đới nào → kéo theo khí hậu, đất và rừng tương ứng.',
          steps: [
            '<strong>Bước 1 — Vị trí trên bản đồ:</strong> Việt Nam nằm ở khu vực Đông Nam Á, hoàn toàn trong phạm vi <strong>Đới nóng</strong> (nội chí tuyến bán cầu Bắc).',
            '<strong>Bước 2 — Đặc điểm khí hậu &amp; đất:</strong> Khí hậu nhiệt đới ẩm gió mùa (nhiệt độ cao, lượng mưa lớn, có mùa mưa – mùa khô); nhóm đất phổ biến nhất là <strong>đất đỏ vàng nhiệt đới (fe-ra-lit)</strong>.',
            '<strong>Bước 3 — Đặc điểm sinh vật:</strong> Hệ sinh thái rừng nhiệt đới gió mùa chiếm ưu thế, giới động – thực vật vô cùng phong phú và đa dạng.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Nhầm số lượng đới thiên nhiên (3 hay 5 đới?)',
          wrong: 'Trả lời trên Trái Đất chỉ có 3 đới thiên nhiên.',
          right: 'Có <strong>3 kiểu đới</strong> nhưng tổng cộng có <strong>5 đới thiên nhiên</strong> trên địa cầu: <strong>1 đới nóng + 2 đới ôn hoà + 2 đới lạnh</strong> (ở cả bán cầu Bắc và bán cầu Nam).'
        },
        {
          title: 'Nhầm nơi sống của gấu trắng và chim cánh cụt hoặc xếp Tai-ga vào đới lạnh',
          wrong: 'Xếp rừng Tai-ga lá kim vào đới lạnh, hoặc tưởng gấu trắng và chim cánh cụt sống chung một cực.',
          right: '<strong>Rừng Tai-ga</strong> thuộc <strong>vùng ôn đới lạnh của Đới ôn hoà</strong> (đất pốt dôn). Đới lạnh chỉ có đài nguyên rêu–địa y; <strong>gấu trắng ở Bắc Cực</strong>, còn <strong>chim cánh cụt ở Nam Cực</strong>.'
        }
      ],
      quickCheck: [
        {
          q: 'Trên Trái Đất có bao nhiêu đới thiên nhiên tương ứng với các đới khí hậu?',
          opts: [
            '3 đới (1 nóng, 1 ôn hoà, 1 lạnh)',
            '4 đới (2 nóng, 2 lạnh)',
            '5 đới (1 đới nóng, 2 đới ôn hoà, 2 đới lạnh)',
            '6 đới (2 nóng, 2 ôn hoà, 2 lạnh)'
          ],
          ans: 2,
          exp: 'Trái Đất có 5 đới thiên nhiên: 1 đới nóng nằm giữa 2 chí tuyến, 2 đới ôn hoà và 2 đới lạnh ở hai bán cầu.'
        },
        {
          q: 'Khu rừng nào có diện tích rộng nhất trên Trái Đất (chiếm 9% diện tích Trái Đất), phát triển trên đất pốt dôn ở vùng ôn đới lạnh?',
          opts: ['Rừng mưa A-ma-dôn', 'Rừng nhiệt đới gió mùa Ben-gan', 'Rừng Tai-ga lá kim', 'Xa van Tan-da-ni-a'],
          ans: 2,
          exp: 'Rừng Tai-ga (thông, linh sam, vân sam, tuyết tùng) ở ôn đới lạnh chiếm 9% diện tích Trái Đất — là rừng rộng nhất hành tinh.'
        },
        {
          q: 'Cảnh quan thiên nhiên ở Đới nóng thay đổi chủ yếu phụ thuộc vào yếu tố nào?',
          opts: ['Chế độ mưa (lượng mưa và mùa khô)', 'Độ dày băng tuyết quanh năm', 'Gió Tây ôn đới', 'Vòng cực Bắc và vòng cực Nam'],
          ans: 0,
          exp: 'Đới nóng có nhiệt độ cao quanh năm nên cảnh quan (rừng mưa → rừng gió mùa → xa van) đổi chủ yếu theo chế độ mưa.'
        }
      ]
    },
    {
      num: 'Bài 26',
      name: 'Thực hành: Tìm hiểu môi trường tự nhiên địa phương',
      pages: 'tr. 177–178',
      core: 'Tìm hiểu môi trường tự nhiên địa phương xoay quanh <strong>5 nội dung</strong> (Địa hình · Khí hậu · Sông ngòi · Đất · Sinh vật), triển khai qua <strong>5 bước khoa học</strong> (lập nhóm → phân công → chọn lịch &amp; địa điểm → thu thập &amp; xử lí tài liệu → viết và trình bày báo cáo).',
      example: 'Khi nhóm của Khải chọn chủ đề <strong>Sông ngòi Hà Nội</strong> (sông Hồng, sông Tô Lịch), nhóm vừa tra sách/internet, vừa đi thực địa chụp ảnh, hỏi người dân ven sông rồi viết báo cáo 3 phần: Ý nghĩa – Hiện trạng &amp; nguyên nhân – Giải pháp.',
      hook: 'Bài thực hành biến Khải thành <strong>"nhà địa lí nhí"</strong>: quan sát nơi mình sống không rời rạc mà luôn nhìn ra <strong>mối quan hệ qua lại</strong> giữa địa hình, khí hậu, sông ngòi, đất và sinh vật!',
      whenUsed: 'Phiếu bài tập hoặc dự án nhóm yêu cầu lập kế hoạch khảo sát địa phương, nêu phương pháp thu thập tài liệu (gồm phương pháp xã hội học), hoặc viết dàn ý báo cáo thực hành.',
      tts: 'Bài 26: Thực hành tìm hiểu môi trường tự nhiên địa phương. Có năm nội dung gợi ý là địa hình, khí hậu, sông ngòi, đất và sinh vật, luôn chú ý mối quan hệ giữa thành phần đó với các thành phần tự nhiên khác. Quy trình năm bước gồm: thành lập nhóm và chọn nội dung; phân công nhiệm vụ; xác định thời gian và địa điểm tham quan; thu thập và xử lí tài liệu qua sách vở internet, tham quan thực tế và hỏi người dân địa phương theo phương pháp xã hội học; cuối cùng viết báo cáo ngắn gọn gồm ý nghĩa, hiện trạng và nguyên nhân, giải pháp rồi trình bày kèm tranh ảnh, bảng số liệu và biểu đồ.',
      visualSvg: '<svg viewBox="0 0 360 175" class="w-full h-auto" role="img" aria-label="Quy trình 5 bước thực hành tìm hiểu môi trường tự nhiên địa phương">' +
        '<rect x="6" y="6" width="348" height="163" rx="12" fill="var(--surface-soft)" stroke="var(--border)"/>' +
        '<text x="180" y="23" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--sub-dia-li)">5 NỘI DUNG &amp; 5 BƯỚC THỰC HÀNH ĐỊA PHƯƠNG</text>' +
        '<rect x="16" y="33" width="328" height="32" rx="8" fill="var(--surface)" stroke="var(--ok)"/>' +
        '<text x="180" y="47" text-anchor="middle" font-size="10" font-weight="800" fill="var(--ok)">5 nội dung chọn 1: Địa hình · Khí hậu · Sông ngòi · Đất · Sinh vật</text>' +
        '<text x="180" y="60" text-anchor="middle" font-size="9" fill="var(--muted)">Luôn gắn mối quan hệ qua lại giữa các thành phần tự nhiên</text>' +
        '<rect x="16" y="74" width="60" height="44" rx="8" fill="var(--sub-dia-li-soft)" stroke="var(--sub-dia-li)"/>' +
        '<text x="46" y="92" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--sub-dia-li)">B1</text>' +
        '<text x="46" y="106" text-anchor="middle" font-size="8.5" fill="var(--ink)">Lập nhóm</text>' +
        '<rect x="83" y="74" width="60" height="44" rx="8" fill="var(--sub-dia-li-soft)" stroke="var(--sub-dia-li)"/>' +
        '<text x="113" y="92" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--sub-dia-li)">B2</text>' +
        '<text x="113" y="106" text-anchor="middle" font-size="8.5" fill="var(--ink)">Phân công</text>' +
        '<rect x="150" y="74" width="60" height="44" rx="8" fill="var(--sub-dia-li-soft)" stroke="var(--sub-dia-li)"/>' +
        '<text x="180" y="92" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--sub-dia-li)">B3</text>' +
        '<text x="180" y="106" text-anchor="middle" font-size="8.5" fill="var(--ink)">Lịch &amp; điểm</text>' +
        '<rect x="217" y="74" width="60" height="44" rx="8" fill="var(--sub-nangcao-soft)" stroke="var(--sub-nangcao)"/>' +
        '<text x="247" y="92" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--sub-nangcao)">B4</text>' +
        '<text x="247" y="106" text-anchor="middle" font-size="8.5" fill="var(--ink)">Thu &amp; xử lí</text>' +
        '<rect x="284" y="74" width="60" height="44" rx="8" fill="var(--sub-lich-su-soft)" stroke="var(--active-beacon)"/>' +
        '<text x="314" y="92" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--active-beacon)">B5</text>' +
        '<text x="314" y="106" text-anchor="middle" font-size="8.5" fill="var(--ink)">Báo cáo</text>' +
        '<rect x="16" y="126" width="328" height="35" rx="8" fill="var(--surface)" stroke="var(--border)"/>' +
        '<text x="180" y="141" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--ink)">Báo cáo 3 ý: ① Ý nghĩa · ② Hiện trạng &amp; Nguyên nhân · ③ Giải pháp</text>' +
        '<text x="180" y="155" text-anchor="middle" font-size="9" fill="var(--muted)">Minh hoạ kèm: Tranh ảnh, bảng số liệu, biểu đồ</text>' +
        '</svg>',
      points: [
        {
          label: '5 nội dung gợi ý tìm hiểu môi trường tự nhiên',
          body: 'Nhóm chọn 1 trong 5 chủ đề: <strong>① Địa hình</strong> (đặc điểm chung, dạng chính); <strong>② Khí hậu</strong> (nhiệt độ, độ ẩm, lượng mưa, gió); <strong>③ Sông ngòi</strong> (mạng lưới, hướng chảy, mùa lũ–cạn); <strong>④ Đất</strong> (các loại đất, phân bố); <strong>⑤ Sinh vật</strong> (độ che phủ thực vật tự nhiên, động vật hoang dã). Mọi chủ đề đều phải chỉ ra <strong>mối quan hệ với các thành phần tự nhiên khác</strong>.'
        },
        {
          label: 'Quy trình 5 bước tiến hành chuẩn SGK',
          body: '<strong>(a)</strong> Thành lập nhóm và lựa chọn nội dung → <strong>(b)</strong> Phân công nhiệm vụ cho từng thành viên → <strong>(c)</strong> Xác định thời gian và địa điểm tham quan địa phương → <strong>(d)</strong> Thu thập và xử lí tài liệu → <strong>(đ)</strong> Viết và trình bày báo cáo trước lớp.'
        },
        {
          label: '3 nguồn thu thập & 3 thao tác xử lí tài liệu',
          body: 'Thu thập từ 3 nguồn: <strong>(1)</strong> sách vở, internet, cơ quan quản lí địa phương; <strong>(2)</strong> tham quan, quan sát trực tiếp thực địa; <strong>(3)</strong> phỏng vấn người dân địa phương (<strong>phương pháp xã hội học</strong>). Sau đó xử lí bằng cách <strong>phân tích, tổng hợp và so sánh</strong> các kết quả.'
        },
        {
          label: 'Cấu trúc 3 phần của Báo cáo & kỹ năng thuyết trình',
          body: 'Viết ngắn gọn, súc tích đủ 3 phần: <strong>① Ý nghĩa của việc tìm hiểu môi trường tự nhiên</strong>; <strong>② Hiện trạng và nguyên nhân</strong>; <strong>③ Một số giải pháp</strong>. Khi trình bày trước lớp cần phân công người báo cáo và chuẩn bị <strong>tranh ảnh, bảng số liệu, biểu đồ</strong> kèm theo.'
        }
      ],
      workedExamples: [
        {
          type: 'Dạng 1 · Lập dàn ý báo cáo tìm hiểu Sông ngòi / Đất địa phương',
          problem: 'Hãy lập dàn ý ngắn gọn cho bản báo cáo thực hành tìm hiểu về sông ngòi (hoặc đất) ở địa phương em đang sống.',
          hint: 'Bám sát đúng khung 3 phần SGK (Ý nghĩa → Hiện trạng & nguyên nhân → Giải pháp) + 1 minh hoạ trực quan.',
          steps: [
            '<strong>Bước 1 — Ý nghĩa:</strong> Giúp em hiểu rõ vai trò của sông ngòi (cấp nước, bồi đắp phù sa, điều hoà khí hậu) hoặc đất đai đối với đời sống quê hương và nâng cao ý thức bảo vệ môi trường.',
            '<strong>Bước 2 — Hiện trạng &amp; nguyên nhân:</strong> Nêu tên sông/loại đất chính (VD: sông Hồng, đất phù sa); đặc điểm mùa lũ – mùa cạn; chỉ ra vấn đề tồn tại (ô nhiễm rác thải, sạt lở bờ sông) và nguyên nhân (nước thải sinh hoạt, khai thác cát, mưa bão).',
            '<strong>Bước 3 — Giải pháp &amp; minh hoạ:</strong> Đề xuất giải pháp thiết thực (không xả rác xuống sông, trồng cây giữ bờ, tuyên truyền bảo vệ nguồn nước); đính kèm ảnh chụp thực địa và bảng số liệu lượng mưa/mực nước.'
          ]
        },
        {
          type: 'Dạng 2 · Sắp xếp quy trình & nêu mối quan hệ tự nhiên',
          problem: 'Khi tìm hiểu về "Đất" ở vùng núi (như ruộng bậc thang Lào Cai), vì sao phải gắn với địa hình, khí hậu và sinh vật?',
          hint: 'Nhớ nguyên lý xuyên suốt Chương 6: các thành phần tự nhiên tác động qua lại lẫn nhau, không tách rời.',
          steps: [
            '<strong>Bước 1 — Gắn với địa hình:</strong> Sườn núi dốc dễ rửa trôi đất, nên người dân đắp ruộng bậc thang theo đường đồng mức để giữ đất và giữ nước tưới.',
            '<strong>Bước 2 — Gắn với khí hậu &amp; sông ngòi:</strong> Lượng mưa mùa hạ dồi dào và nước suối cung cấp ẩm cho lúa, đồng thời khí hậu mát ảnh hưởng quá trình tạo mùn.',
            '<strong>Bước 3 — Gắn với sinh vật:</strong> Cây rừng đầu nguồn phía trên ruộng bậc thang giúp giữ nước ngầm, chống sạt lở và bổ sung chất hữu cơ cho đất canh tác.'
          ]
        }
      ],
      pitfalls: [
        {
          title: 'Chỉ chép thông tin trên mạng mà bỏ qua thực địa và phương pháp xã hội học',
          wrong: 'Nghĩ làm báo cáo thực hành chỉ cần tìm bài viết trên internet rồi chép lại.',
          right: 'SGK yêu cầu kết hợp <strong>3 kênh</strong>: tài liệu sách báo/internet + <strong>tham quan thực tế</strong> + <strong>hỏi người dân địa phương (phương pháp xã hội học)</strong>, rồi tự phân tích, tổng hợp, so sánh.'
        },
        {
          title: 'Viết báo cáo thiếu phần nguyên nhân hoặc giải pháp',
          wrong: 'Chỉ kể tên con sông hay loại đất ở địa phương rồi dừng lại.',
          right: 'Một bản báo cáo chuẩn barem luôn phải đủ <strong>3 phần</strong>: ① Ý nghĩa · ② Hiện trạng &amp; nguyên nhân · ③ Giải pháp cụ thể, kèm tranh ảnh/biểu đồ.'
        }
      ],
      quickCheck: [
        {
          q: 'Trong Bài 26, việc phỏng vấn, tìm hiểu thông tin qua người dân địa phương thuộc phương pháp nào?',
          opts: ['Phương pháp phòng thí nghiệm', 'Phương pháp xã hội học', 'Phương pháp đo đạc vệ tinh', 'Phương pháp hoá học'],
          ans: 1,
          exp: 'SGK Bài 26 nêu rõ: tìm hiểu qua người dân địa phương gọi là phương pháp xã hội học.'
        },
        {
          q: 'Khi viết báo cáo tìm hiểu môi trường tự nhiên địa phương, cần đảm bảo đủ 3 nội dung chính nào?',
          opts: [
            'Lịch sử cổ đại – Dân số – Kinh tế công nghiệp',
            'Ý nghĩa – Hiện trạng và nguyên nhân – Một số giải pháp',
            'Tên bài hát – Tranh vẽ – Câu đố vui',
            'Chỉ cần bảng số liệu, không cần chữ viết'
          ],
          ans: 1,
          exp: 'Báo cáo thực hành cần viết ngắn gọn, súc tích đủ 3 ý: Ý nghĩa, Hiện trạng và nguyên nhân, Một số giải pháp.'
        },
        {
          q: 'Trong 5 nội dung gợi ý tìm hiểu môi trường tự nhiên địa phương, nội dung nào KHÔNG thuộc danh sách của Bài 26?',
          opts: ['Địa hình và Khí hậu', 'Sông ngòi và Đất', 'Sinh vật', 'Chế tạo máy bay và tên lửa'],
          ans: 3,
          exp: '5 nội dung tự nhiên của Bài 26 gồm: Địa hình, Khí hậu, Sông ngòi, Đất và Sinh vật.'
        }
      ]
    }
  ];
})();
