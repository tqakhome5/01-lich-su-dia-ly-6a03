/**
 * assets/geo-svg-library.js — Thư viện 27 sơ đồ SVG vector Địa lí 6 (0 byte Base64)
 * Thay thế toàn bộ ảnh raster Base64 nặng máy (~1,37 MB) bằng sơ đồ vector sắc nét chuẩn lớp 6A03.
 */
(function () {
  'use strict';

  function wrapSvg(body, bg1, bg2, title) {
    return (
      '<svg viewBox="0 0 480 270" class="w-full h-full block select-none" role="img" aria-label="' + (title || 'Sơ đồ Địa lí 6') + '">' +
        '<defs>' +
          '<linearGradient id="bg_' + Math.abs(hashStr(title || body)) + '" x1="0" y1="0" x2="1" y2="1">' +
            '<stop offset="0%" stop-color="' + bg1 + '"/>' +
            '<stop offset="100%" stop-color="' + bg2 + '"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<rect width="480" height="270" rx="14" fill="url(#bg_' + Math.abs(hashStr(title || body)) + ')"/>' +
        body +
      '</svg>'
    );
  }

  function hashStr(s) {
    var h = 0;
    for (var i = 0; i < s.length; i++) h = ((h << 5) - h) + s.charCodeAt(i);
    return h | 0;
  }

  var SVGS = {
    /* ===== CHƯƠNG 1: BẢN ĐỒ ===== */
    b1_grid: wrapSvg(
      '<circle cx="240" cy="135" r="95" fill="#0ea5e9" fill-opacity="0.22" stroke="#38bdf8" stroke-width="2.5"/>' +
      '<ellipse cx="240" cy="135" rx="34" ry="95" fill="none" stroke="#93c5fd" stroke-width="1.5"/>' +
      '<ellipse cx="240" cy="135" rx="68" ry="95" fill="none" stroke="#93c5fd" stroke-width="1.5"/>' +
      '<line x1="240" y1="40" x2="240" y2="230" stroke="#fbbf24" stroke-width="3"/>' +
      '<ellipse cx="240" cy="135" rx="95" ry="26" fill="none" stroke="#f43f5e" stroke-width="3"/>' +
      '<ellipse cx="240" cy="92" rx="84" ry="18" fill="none" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="5 3"/>' +
      '<ellipse cx="240" cy="178" rx="84" ry="18" fill="none" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="5 3"/>' +
      '<circle cx="240" cy="40" r="4.5" fill="#f8fafc"/><circle cx="240" cy="230" r="4.5" fill="#f8fafc"/>' +
      '<text x="240" y="28" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="800">Cực Bắc (90°B)</text>' +
      '<text x="240" y="252" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="800">Cực Nam (90°N)</text>' +
      '<text x="352" y="139" fill="#fda4af" font-size="12" font-weight="800">Xích đạo 0°</text>' +
      '<text x="34" y="88" fill="#fde68a" font-size="12" font-weight="700">Kinh tuyến gốc 0°</text>' +
      '<text x="34" y="106" fill="#bae6fd" font-size="11.5">(Dọc: Bắc → Nam)</text>' +
      '<text x="34" y="182" fill="#e2e8f0" font-size="11.5">Vĩ tuyến (Ngang)</text>',
      '#0f172a', '#1e3a5f', 'Hệ thống kinh tuyến và vĩ tuyến'
    ),
    ch1_grid: null,

    b1_abc: wrapSvg(
      '<rect x="70" y="34" width="340" height="202" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/>' +
      '<line x1="70" y1="135" x2="410" y2="135" stroke="#f43f5e" stroke-width="2.5"/>' +
      '<line x1="240" y1="34" x2="240" y2="236" stroke="#fbbf24" stroke-width="2.5"/>' +
      '<line x1="70" y1="84" x2="410" y2="84" stroke="#475569" stroke-dasharray="4 4"/>' +
      '<line x1="70" y1="186" x2="410" y2="186" stroke="#475569" stroke-dasharray="4 4"/>' +
      '<line x1="155" y1="34" x2="155" y2="236" stroke="#475569" stroke-dasharray="4 4"/>' +
      '<line x1="325" y1="34" x2="325" y2="236" stroke="#475569" stroke-dasharray="4 4"/>' +
      '<circle cx="155" cy="84" r="7" fill="#38bdf8"/><text x="167" y="79" fill="#f8fafc" font-size="13" font-weight="800">A (20°B, 20°T)</text>' +
      '<circle cx="325" cy="84" r="7" fill="#4ade80"/><text x="336" y="79" fill="#bbf7d0" font-size="13" font-weight="800">B (20°B, 20°Đ)</text>' +
      '<circle cx="325" cy="186" r="7" fill="#fb923c"/><text x="336" y="182" fill="#fed7aa" font-size="13" font-weight="800">C (20°N, 20°Đ)</text>' +
      '<text x="240" y="25" text-anchor="middle" fill="#fde68a" font-size="12" font-weight="800">0° (Gốc)</text>' +
      '<text x="36" y="139" fill="#fda4af" font-size="12" font-weight="800">0°</text>' +
      '<text x="240" y="256" text-anchor="middle" fill="#cbd5e1" font-size="12" font-weight="700">Ghi Vĩ độ (B/N) trước — Kinh độ (Đ/T) sau</text>',
      '#0c4a6e', '#0f172a', 'Xác định tọa độ điểm A, B, C'
    ),

    b2_proj: wrapSvg(
      '<g transform="translate(24,26)">' +
        '<rect x="0" y="0" width="206" height="218" rx="12" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5"/>' +
        '<text x="103" y="24" text-anchor="middle" fill="#7dd3fc" font-size="13" font-weight="800">Phép chiếu hình trụ</text>' +
        '<line x1="35" y1="55" x2="171" y2="55" stroke="#94a3b8" stroke-width="1.5"/>' +
        '<line x1="35" y1="95" x2="171" y2="95" stroke="#94a3b8" stroke-width="1.5"/>' +
        '<line x1="35" y1="135" x2="171" y2="135" stroke="#f43f5e" stroke-width="2.2"/>' +
        '<line x1="35" y1="175" x2="171" y2="175" stroke="#94a3b8" stroke-width="1.5"/>' +
        '<line x1="55" y1="44" x2="55" y2="188" stroke="#60a5fa" stroke-width="1.5"/>' +
        '<line x1="103" y1="44" x2="103" y2="188" stroke="#fbbf24" stroke-width="2.2"/>' +
        '<line x1="151" y1="44" x2="151" y2="188" stroke="#60a5fa" stroke-width="1.5"/>' +
        '<text x="103" y="207" text-anchor="middle" fill="#cbd5e1" font-size="11.5">Lưới vuông góc song song</text>' +
      '</g>' +
      '<g transform="translate(250,26)">' +
        '<rect x="0" y="0" width="206" height="218" rx="12" fill="#0f172a" stroke="#a78bfa" stroke-width="1.5"/>' +
        '<text x="103" y="24" text-anchor="middle" fill="#ddd6fe" font-size="13" font-weight="800">Phép chiếu hình nón</text>' +
        '<circle cx="103" cy="54" r="4" fill="#fbbf24"/>' +
        '<line x1="103" y1="54" x2="34" y2="182" stroke="#60a5fa" stroke-width="1.5"/>' +
        '<line x1="103" y1="54" x2="68" y2="188" stroke="#60a5fa" stroke-width="1.5"/>' +
        '<line x1="103" y1="54" x2="103" y2="190" stroke="#fbbf24" stroke-width="2.2"/>' +
        '<line x1="103" y1="54" x2="138" y2="188" stroke="#60a5fa" stroke-width="1.5"/>' +
        '<line x1="103" y1="54" x2="172" y2="182" stroke="#60a5fa" stroke-width="1.5"/>' +
        '<path d="M 70 112 Q 103 128 136 112" fill="none" stroke="#cbd5e1" stroke-width="1.6"/>' +
        '<path d="M 48 154 Q 103 178 158 154" fill="none" stroke="#f43f5e" stroke-width="2.2"/>' +
        '<text x="103" y="207" text-anchor="middle" fill="#cbd5e1" font-size="11.5">Kinh tuyến đồng quy, vĩ tuyến cung</text>' +
      '</g>',
      '#1e293b', '#0f172a', 'Lưới phép chiếu hình trụ và hình nón'
    ),

    b0_dna: wrapSvg(
      '<rect x="20" y="20" width="440" height="230" rx="12" fill="#0c4a6e" fill-opacity="0.45" stroke="#38bdf8" stroke-width="1.5"/>' +
      '<path d="M 185 45 C 215 62, 232 92, 224 128 C 218 160, 238 188, 206 218 C 194 228, 178 216, 188 192 C 198 168, 182 142, 172 110 C 165 84, 168 58, 185 45 Z" fill="#22c55e" stroke="#dcfce7" stroke-width="2"/>' +
      '<circle cx="195" cy="72" r="5" fill="#ef4444" stroke="#fff" stroke-width="1.5"/>' +
      '<text x="115" y="76" fill="#fef08a" font-size="13" font-weight="800">★ Hà Nội</text>' +
      '<circle cx="204" cy="204" r="4.5" fill="#fbbf24"/>' +
      '<text x="112" y="208" fill="#f8fafc" font-size="12" font-weight="700">TP.HCM</text>' +
      '<circle cx="298" cy="116" r="3.5" fill="#fde047"/><text x="308" y="120" fill="#fef08a" font-size="12" font-weight="700">QĐ. Hoàng Sa</text>' +
      '<circle cx="318" cy="186" r="3.5" fill="#fde047"/><text x="328" y="190" fill="#fef08a" font-size="12" font-weight="700">QĐ. Trường Sa</text>' +
      '<text x="320" y="154" text-anchor="middle" fill="#7dd3fc" font-size="15" font-weight="800">BIỂN ĐÔNG</text>' +
      '<text x="240" y="242" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="700">Việt Nam giáp Biển Đông ở 3 hướng: Đông · Nam · Tây Nam</text>',
      '#0f172a', '#0c4a6e', 'Bản đồ Việt Nam và Biển Đông'
    ),
    ch1_map: null,

    b2_dir: wrapSvg(
      '<circle cx="240" cy="135" r="88" fill="#0f172a" stroke="#38bdf8" stroke-width="2.5"/>' +
      '<line x1="240" y1="35" x2="240" y2="235" stroke="#38bdf8" stroke-width="2.5"/>' +
      '<line x1="140" y1="135" x2="340" y2="135" stroke="#38bdf8" stroke-width="2.5"/>' +
      '<line x1="176" y1="71" x2="304" y2="199" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 3"/>' +
      '<line x1="304" y1="71" x2="176" y2="199" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 3"/>' +
      '<polygon points="240,42 230,72 250,72" fill="#ef4444"/>' +
      '<text x="240" y="26" text-anchor="middle" fill="#fca5a5" font-size="15" font-weight="800">BẮC (0°)</text>' +
      '<text x="240" y="256" text-anchor="middle" fill="#bae6fd" font-size="15" font-weight="800">NAM (180°)</text>' +
      '<text x="352" y="140" fill="#fde68a" font-size="15" font-weight="800">ĐÔNG (90°)</text>' +
      '<text x="128" y="140" text-anchor="end" fill="#fde68a" font-size="15" font-weight="800">TÂY (270°)</text>' +
      '<text x="315" y="70" fill="#cbd5e1" font-size="12" font-weight="700">Đông Bắc</text>' +
      '<text x="315" y="208" fill="#cbd5e1" font-size="12" font-weight="700">Đông Nam</text>' +
      '<text x="165" y="70" text-anchor="end" fill="#cbd5e1" font-size="12" font-weight="700">Tây Bắc</text>' +
      '<text x="165" y="208" text-anchor="end" fill="#cbd5e1" font-size="12" font-weight="700">Tây Nam</text>',
      '#0f172a', '#1e3a8a', '8 hướng chính trên bản đồ'
    ),

    b4_sym: wrapSvg(
      '<g transform="translate(20,30)">' +
        '<rect width="136" height="210" rx="12" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/>' +
        '<text x="68" y="28" text-anchor="middle" fill="#7dd3fc" font-size="13" font-weight="800">1. KÍ HIỆU ĐIỂM</text>' +
        '<text x="68" y="82" text-anchor="middle" font-size="28">✈️ ⚓</text>' +
        '<text x="68" y="130" text-anchor="middle" font-size="26">⚡ ⛏️</text>' +
        '<text x="68" y="172" text-anchor="middle" fill="#e2e8f0" font-size="12">Sân bay, cảng biển,</text>' +
        '<text x="68" y="190" text-anchor="middle" fill="#e2e8f0" font-size="12">nhà máy điện, mỏ</text>' +
      '</g>' +
      '<g transform="translate(172,30)">' +
        '<rect width="136" height="210" rx="12" fill="#0f172a" stroke="#fbbf24" stroke-width="1.8"/>' +
        '<text x="68" y="28" text-anchor="middle" fill="#fde68a" font-size="13" font-weight="800">2. KÍ HIỆU ĐƯỜNG</text>' +
        '<line x1="20" y1="74" x2="116" y2="74" stroke="#ef4444" stroke-width="4"/>' +
        '<line x1="20" y1="106" x2="116" y2="106" stroke="#38bdf8" stroke-width="4"/>' +
        '<line x1="20" y1="138" x2="116" y2="138" stroke="#f8fafc" stroke-width="3" stroke-dasharray="8 5"/>' +
        '<text x="68" y="172" text-anchor="middle" fill="#e2e8f0" font-size="12">Đường bộ, sông ngòi,</text>' +
        '<text x="68" y="190" text-anchor="middle" fill="#e2e8f0" font-size="12">biên giới quốc gia</text>' +
      '</g>' +
      '<g transform="translate(324,30)">' +
        '<rect width="136" height="210" rx="12" fill="#0f172a" stroke="#4ade80" stroke-width="1.8"/>' +
        '<text x="68" y="28" text-anchor="middle" fill="#86efac" font-size="13" font-weight="800">3. KÍ HIỆU VÙNG</text>' +
        '<rect x="22" y="54" width="92" height="36" rx="8" fill="#16a34a" fill-opacity="0.7" stroke="#86efac"/>' +
        '<rect x="22" y="102" width="92" height="36" rx="8" fill="#ca8a04" fill-opacity="0.7" stroke="#fde047"/>' +
        '<text x="68" y="172" text-anchor="middle" fill="#e2e8f0" font-size="12">Rừng, vùng trồng lúa,</text>' +
        '<text x="68" y="190" text-anchor="middle" fill="#e2e8f0" font-size="12">đất phù sa, hồ nước</text>' +
      '</g>',
      '#0f172a', '#1e293b', 'Ba loại kí hiệu bản đồ'
    ),

    b5_mem: wrapSvg(
      '<rect x="24" y="24" width="432" height="222" rx="12" fill="#0f172a" stroke="#34d399" stroke-width="1.8"/>' +
      '<path d="M 75 190 L 185 190 L 185 110 L 345 110 L 345 78 L 405 78" fill="none" stroke="#38bdf8" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<rect x="42" y="168" width="54" height="44" rx="8" fill="#f59e0b"/><text x="69" y="196" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">🏠 Nhà</text>' +
      '<circle cx="185" cy="190" r="9" fill="#fbbf24"/><text x="185" y="218" text-anchor="middle" fill="#fde68a" font-size="11.5" font-weight="700">Ngã tư chợ</text>' +
      '<circle cx="185" cy="110" r="9" fill="#4ade80"/><text x="132" y="104" text-anchor="middle" fill="#bbf7d0" font-size="11.5" font-weight="700">🌳 Công viên</text>' +
      '<rect x="374" y="54" width="68" height="44" rx="8" fill="#0ea5e9"/><text x="408" y="81" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">🏫 Trường</text>' +
      '<text x="424" y="220" text-anchor="middle" fill="#fca5a5" font-size="14" font-weight="800">B ↑</text>' +
      '<text x="240" y="48" text-anchor="middle" fill="#cbd5e1" font-size="12.5" font-weight="700">Lược đồ trí nhớ: Điểm đầu → Mốc nhớ → Hướng Bắc → Điểm cuối</text>',
      '#064e3b', '#0f172a', 'Lược đồ trí nhớ đường từ nhà đến trường'
    ),

    /* ===== CHƯƠNG 2: TRÁI ĐẤT & HỆ MẶT TRỜI ===== */
    b6_solar: wrapSvg(
      '<circle cx="42" cy="135" r="34" fill="#f59e0b"/><circle cx="42" cy="135" r="42" fill="#f59e0b" fill-opacity="0.22"/>' +
      '<text x="42" y="140" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">Mặt Trời</text>' +
      '<circle cx="105" cy="135" r="6" fill="#94a3b8"/><text x="105" y="160" text-anchor="middle" fill="#cbd5e1" font-size="11">1.Thuỷ</text>' +
      '<circle cx="145" cy="135" r="9" fill="#fbbf24"/><text x="145" y="162" text-anchor="middle" fill="#fde68a" font-size="11">2.Kim</text>' +
      '<circle cx="192" cy="135" r="11" fill="#0ea5e9" stroke="#86efac" stroke-width="2.5"/><text x="192" y="114" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="800">★ 3.TRÁI ĐẤT</text>' +
      '<circle cx="238" cy="135" r="8" fill="#ef4444"/><text x="238" y="160" text-anchor="middle" fill="#fca5a5" font-size="11">4.Hoả</text>' +
      '<circle cx="292" cy="135" r="20" fill="#fb923c"/><text x="292" y="172" text-anchor="middle" fill="#fed7aa" font-size="11">5.Mộc</text>' +
      '<ellipse cx="352" cy="135" rx="28" ry="8" fill="none" stroke="#fde047" stroke-width="2.5"/><circle cx="352" cy="135" r="15" fill="#eab308"/><text x="352" y="172" text-anchor="middle" fill="#fef08a" font-size="11">6.Thổ</text>' +
      '<circle cx="408" cy="135" r="11" fill="#67e8f9"/><text x="408" y="164" text-anchor="middle" fill="#a5f3fc" font-size="11">7.Thiên</text>' +
      '<circle cx="450" cy="135" r="11" fill="#3b82f6"/><text x="450" y="164" text-anchor="middle" fill="#93c5fd" font-size="11">8.Hải</text>' +
      '<text x="240" y="236" text-anchor="middle" fill="#e2e8f0" font-size="12.5" font-weight="700">Trái Đất đứng thứ 3 — Khoảng cách vàng cho nước lỏng &amp; sự sống</text>',
      '#020617', '#1e1b4b', '8 hành tinh trong Hệ Mặt Trời'
    ),
    ch2_solar: null,

    b7_spin: wrapSvg(
      '<circle cx="240" cy="135" r="84" fill="#0ea5e9" stroke="#38bdf8" stroke-width="2"/>' +
      '<path d="M 240 51 A 84 84 0 0 1 240 219 Z" fill="#0f172a" fill-opacity="0.72"/>' +
      '<line x1="205" y1="36" x2="275" y2="234" stroke="#fbbf24" stroke-width="3" stroke-dasharray="6 4"/>' +
      '<path d="M 164 138 Q 240 165 316 138" fill="none" stroke="#4ade80" stroke-width="3"/>' +
      '<polygon points="318,137 305,130 307,145" fill="#4ade80"/>' +
      '<text x="72" y="130" fill="#fde047" font-size="14" font-weight="800">☀️ NỬA SÁNG</text>' +
      '<text x="72" y="150" fill="#fef08a" font-size="12">(Ban ngày)</text>' +
      '<text x="342" y="130" fill="#cbd5e1" font-size="14" font-weight="800">🌙 NỬA TỐI</text>' +
      '<text x="342" y="150" fill="#94a3b8" font-size="12">(Ban đêm)</text>' +
      '<text x="240" y="252" text-anchor="middle" fill="#86efac" font-size="12.5" font-weight="800">Tự quay từ Tây → Đông (24 giờ) · Trục nghiêng 66°33′</text>',
      '#0f172a', '#1e3a5f', 'Chuyển động tự quay quanh trục'
    ),

    b7_gmt: wrapSvg(
      '<text x="240" y="34" text-anchor="middle" fill="#f8fafc" font-size="14" font-weight="800">24 KHU VỰC GIỜ TRÊN TRÁI ĐẤT (15° = 1 GIỜ)</text>' +
      '<rect x="28" y="66" width="136" height="118" rx="12" fill="#7c2d12" fill-opacity="0.45" stroke="#fb923c" stroke-width="2"/>' +
      '<text x="96" y="96" text-anchor="middle" fill="#fed7aa" font-size="13" font-weight="800">⬅ BÁN CẦU TÂY</text>' +
      '<text x="96" y="122" text-anchor="middle" fill="#fff" font-size="16" font-weight="800">GMT −12 → −1</text>' +
      '<text x="96" y="148" text-anchor="middle" fill="#fdba74" font-size="12">Đi sang Tây: TRỪ giờ</text>' +
      '<text x="96" y="168" text-anchor="middle" fill="#cbd5e1" font-size="11.5">New York (−5)</text>' +
      '<rect x="176" y="66" width="128" height="118" rx="12" fill="#1e293b" stroke="#fbbf24" stroke-width="2.5"/>' +
      '<text x="240" y="96" text-anchor="middle" fill="#fde047" font-size="13" font-weight="800">⭐ GỐC 0°</text>' +
      '<text x="240" y="124" text-anchor="middle" fill="#fff" font-size="18" font-weight="800">GMT 0</text>' +
      '<text x="240" y="148" text-anchor="middle" fill="#fde68a" font-size="12">Greenwich</text>' +
      '<text x="240" y="168" text-anchor="middle" fill="#cbd5e1" font-size="11.5">(Luân Đôn, Anh)</text>' +
      '<rect x="316" y="66" width="136" height="118" rx="12" fill="#0c4a6e" fill-opacity="0.65" stroke="#38bdf8" stroke-width="2"/>' +
      '<text x="384" y="96" text-anchor="middle" fill="#bae6fd" font-size="13" font-weight="800">BÁN CẦU ĐÔNG ➡</text>' +
      '<text x="384" y="122" text-anchor="middle" fill="#fff" font-size="16" font-weight="800">GMT +1 → +12</text>' +
      '<text x="384" y="148" text-anchor="middle" fill="#7dd3fc" font-size="12">Đi sang Đông: CỘNG giờ</text>' +
      '<text x="384" y="168" text-anchor="middle" fill="#86efac" font-size="12" font-weight="800">🇻🇳 Việt Nam (+7)</text>' +
      '<text x="240" y="232" text-anchor="middle" fill="#e2e8f0" font-size="12.5" font-weight="700">Mỗi múi giờ rộng đúng 15° kinh tuyến (360° ÷ 24 = 15°)</text>',
      '#0f172a', '#172554', 'Bản đồ 24 khu vực giờ GMT'
    ),
    ch2_timezone: null,

    b7_coriolis: wrapSvg(
      '<circle cx="240" cy="135" r="88" fill="#0ea5e9" fill-opacity="0.2" stroke="#38bdf8" stroke-width="2"/>' +
      '<line x1="152" y1="135" x2="328" y2="135" stroke="#f43f5e" stroke-width="2.5"/>' +
      '<path d="M 240 62 Q 258 95 272 115" fill="none" stroke="#4ade80" stroke-width="3.5"/>' +
      '<polygon points="276,120 264,114 274,106" fill="#4ade80"/>' +
      '<path d="M 240 208 Q 258 175 272 155" fill="none" stroke="#fb923c" stroke-width="3.5"/>' +
      '<polygon points="276,150 264,156 274,164" fill="#fb923c"/>' +
      '<text x="240" y="34" text-anchor="middle" fill="#86efac" font-size="13.5" font-weight="800">Bắc bán cầu: Lệch sang PHẢI</text>' +
      '<text x="240" y="248" text-anchor="middle" fill="#fed7aa" font-size="13.5" font-weight="800">Nam bán cầu: Lệch sang TRÁI</text>' +
      '<text x="342" y="139" fill="#fda4af" font-size="12" font-weight="800">Xích đạo 0°</text>',
      '#0f172a', '#1e293b', 'Lực Cô-ri-ô-lít làm lệch hướng chuyển động'
    ),

    b7_clocks: wrapSvg(
      '<text x="240" y="34" text-anchor="middle" fill="#f8fafc" font-size="14" font-weight="800">SO SÁNH GIỜ 4 THÀNH PHỐ (KHI HÀ NỘI 19:00)</text>' +
      '<g transform="translate(26,64)"><rect width="98" height="142" rx="12" fill="#1e293b" stroke="#fb923c" stroke-width="2"/><text x="49" y="32" text-anchor="middle" fill="#fed7aa" font-size="12" font-weight="800">🇺🇸 New York</text><text x="49" y="68" text-anchor="middle" fill="#fff" font-size="20" font-weight="800">07:00</text><text x="49" y="96" text-anchor="middle" fill="#fb923c" font-size="12" font-weight="700">GMT −5</text><text x="49" y="122" text-anchor="middle" fill="#cbd5e1" font-size="11.5">Sáng sớm</text></g>' +
      '<g transform="translate(136,64)"><rect width="98" height="142" rx="12" fill="#1e293b" stroke="#fbbf24" stroke-width="2"/><text x="49" y="32" text-anchor="middle" fill="#fde68a" font-size="12" font-weight="800">🇬🇧 Luân Đôn</text><text x="49" y="68" text-anchor="middle" fill="#fff" font-size="20" font-weight="800">12:00</text><text x="49" y="96" text-anchor="middle" fill="#fde047" font-size="12" font-weight="700">GMT 0</text><text x="49" y="122" text-anchor="middle" fill="#cbd5e1" font-size="11.5">Giữa trưa</text></g>' +
      '<g transform="translate(246,64)"><rect width="98" height="142" rx="12" fill="#0c4a6e" stroke="#38bdf8" stroke-width="2.5"/><text x="49" y="32" text-anchor="middle" fill="#bae6fd" font-size="12" font-weight="800">🇻🇳 Hà Nội</text><text x="49" y="68" text-anchor="middle" fill="#fff" font-size="20" font-weight="800">19:00</text><text x="49" y="96" text-anchor="middle" fill="#7dd3fc" font-size="12" font-weight="700">GMT +7</text><text x="49" y="122" text-anchor="middle" fill="#e2e8f0" font-size="11.5">Buổi tối</text></g>' +
      '<g transform="translate(356,64)"><rect width="98" height="142" rx="12" fill="#1e293b" stroke="#4ade80" stroke-width="2"/><text x="49" y="32" text-anchor="middle" fill="#bbf7d0" font-size="12" font-weight="800">🇯🇵 Tokyo</text><text x="49" y="68" text-anchor="middle" fill="#fff" font-size="20" font-weight="800">21:00</text><text x="49" y="96" text-anchor="middle" fill="#4ade80" font-size="12" font-weight="700">GMT +9</text><text x="49" y="122" text-anchor="middle" fill="#cbd5e1" font-size="11.5">Tối muộn</text></g>' +
      '<text x="240" y="242" text-anchor="middle" fill="#cbd5e1" font-size="12">Cùng 1 thời điểm: Phía Đông luôn có giờ lớn hơn phía Tây</text>',
      '#0f172a', '#1e293b', '4 đồng hồ khách sạn quốc tế'
    ),

    b8_orbit: wrapSvg(
      '<ellipse cx="240" cy="135" rx="165" ry="76" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="6 4"/>' +
      '<circle cx="240" cy="135" r="24" fill="#f59e0b"/><text x="240" y="140" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="800">Mặt Trời</text>' +
      '<circle cx="75" cy="135" r="18" fill="#0ea5e9"/><text x="75" y="172" text-anchor="middle" fill="#fde047" font-size="12" font-weight="800">☀️ 22/6 (Hạ)</text>' +
      '<circle cx="405" cy="135" r="18" fill="#0ea5e9"/><text x="405" y="172" text-anchor="middle" fill="#7dd3fc" font-size="12" font-weight="800">❄️ 22/12 (Đông)</text>' +
      '<circle cx="240" cy="59" r="15" fill="#38bdf8"/><text x="240" y="34" text-anchor="middle" fill="#86efac" font-size="12" font-weight="800">🌸 21/3 (Xuân phân)</text>' +
      '<circle cx="240" cy="211" r="15" fill="#38bdf8"/><text x="240" y="248" text-anchor="middle" fill="#fed7aa" font-size="12" font-weight="800">🍂 23/9 (Thu phân)</text>',
      '#020617', '#1e1b4b', 'Quỹ đạo Trái Đất quanh Mặt Trời 4 mùa'
    ),
    ch2_seasons: null,

    b8_angles: wrapSvg(
      '<g transform="translate(24,26)"><rect width="206" height="218" rx="12" fill="#0f172a" stroke="#fb923c" stroke-width="2"/><text x="103" y="26" text-anchor="middle" fill="#fed7aa" font-size="13" font-weight="800">☀️ 22/6 — Chiếu thẳng 90°</text><polygon points="88,46 118,46 126,162 80,162" fill="#f59e0b" fill-opacity="0.45"/><line x1="25" y1="162" x2="181" y2="162" stroke="#f8fafc" stroke-width="2.5"/><text x="103" y="186" text-anchor="middle" fill="#fde047" font-size="12" font-weight="700">Gom nhiệt mạnh → Nóng</text><text x="103" y="205" text-anchor="middle" fill="#cbd5e1" font-size="11.5">Ngày dài (~13,5h) ở VN</text></g>' +
      '<g transform="translate(250,26)"><rect width="206" height="218" rx="12" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/><text x="103" y="26" text-anchor="middle" fill="#bae6fd" font-size="13" font-weight="800">❄️ 22/12 — Chiếu xiên</text><polygon points="28,74 58,58 184,162 96,162" fill="#38bdf8" fill-opacity="0.35"/><line x1="25" y1="162" x2="181" y2="162" stroke="#f8fafc" stroke-width="2.5"/><text x="103" y="186" text-anchor="middle" fill="#7dd3fc" font-size="12" font-weight="700">Tỏa rộng yếu → Lạnh</text><text x="103" y="205" text-anchor="middle" fill="#cbd5e1" font-size="11.5">Ngày ngắn (~10,8h) ở VN</text></g>',
      '#0f172a', '#1e293b', 'Góc chiếu ánh sáng ngày 22/6 và 22/12'
    ),

    b9_compass: wrapSvg(
      '<g transform="translate(30,30)"><circle cx="95" cy="105" r="76" fill="#0f172a" stroke="#38bdf8" stroke-width="2.5"/><polygon points="95,38 84,105 106,105" fill="#ef4444"/><polygon points="95,172 84,105 106,105" fill="#e2e8f0"/><text x="95" y="24" text-anchor="middle" fill="#fca5a5" font-size="13" font-weight="800">Bắc (0°)</text><text x="95" y="200" text-anchor="middle" fill="#cbd5e1" font-size="12" font-weight="700">La bàn từ</text></g>' +
      '<g transform="translate(244,30)"><rect width="206" height="206" rx="14" fill="#0f172a" stroke="#fbbf24" stroke-width="1.8"/><text x="103" y="34" text-anchor="middle" fill="#fde047" font-size="13" font-weight="800">☀️ Mặt Trời mọc &amp; ★ Bắc Cực</text><text x="103" y="76" text-anchor="middle" fill="#f8fafc" font-size="12.5" font-weight="700">Mặt nhìn hướng Đông (mọc):</text><text x="103" y="102" text-anchor="middle" fill="#86efac" font-size="12.5">• Tay trái = BẮC · Tay phải = NAM</text><text x="103" y="126" text-anchor="middle" fill="#7dd3fc" font-size="12.5">• Sau lưng = TÂY</text><text x="103" y="164" text-anchor="middle" fill="#fde68a" font-size="12">Ban đêm: Theo chòm Đại Hùng</text><text x="103" y="184" text-anchor="middle" fill="#fde68a" font-size="12">→ tìm ★ Sao Bắc Cực = BẮC</text></g>',
      '#0f172a', '#1e3a5f', 'Xác định phương hướng ngoài thực tế'
    ),

    /* ===== CHƯƠNG 3 → CHƯƠNG 7 (BAN-DO-DIA-LI-LOP-6) ===== */
    ch3_rockies: wrapSvg(
      '<polygon points="20,220 130,86 225,220" fill="#b45309"/><polygon points="150,220 285,54 415,220" fill="#c2410c"/><polygon points="285,54 252,102 282,92 308,108" fill="#f8fafc"/>' +
      '<path d="M 0 220 L 480 220 L 480 270 L 0 270 Z" fill="#451a03"/>' +
      '<path d="M 110 245 L 185 245 M 370 245 L 295 245" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>' +
      '<text x="240" y="34" text-anchor="middle" fill="#fed7aa" font-size="14" font-weight="800">CHƯƠNG 3: MẢNG KIẾN TẠO · NỘI SINH &amp; NGOẠI SINH</text>' +
      '<text x="240" y="252" text-anchor="middle" fill="#fde68a" font-size="12.5" font-weight="700">2 mảng xô nhau → uốn nếp tạo núi cao · Ngoại sinh bào mòn</text>',
      '#1c1917', '#431407', 'Cấu tạo Trái Đất và hình thành dãy núi'
    ),

    ch4_atmo: wrapSvg(
      '<rect x="40" y="36" width="400" height="58" rx="10" fill="#1d4ed8" fill-opacity="0.45" stroke="#60a5fa"/><text x="240" y="70" text-anchor="middle" fill="#dbeafe" font-size="13" font-weight="800">3. Các tầng cao của khí quyển (trên 50 km)</text>' +
      '<rect x="40" y="104" width="400" height="58" rx="10" fill="#0284c7" fill-opacity="0.55" stroke="#38bdf8"/><text x="240" y="132" text-anchor="middle" fill="#e0f2fe" font-size="13" font-weight="800">2. Tầng bình lưu (16–50 km) — Có lớp Ô-dôn 🛡️ cản tia UV</text>' +
      '<rect x="40" y="172" width="400" height="68" rx="10" fill="#0f766e" fill-opacity="0.6" stroke="#2dd4bf"/><text x="240" y="202" text-anchor="middle" fill="#ccfbf1" font-size="13.5" font-weight="800">1. Tầng đối lưu (0–16 km) — 90% không khí, mây, mưa, gió ☁️</text>' +
      '<text x="240" y="226" text-anchor="middle" fill="#fde68a" font-size="12">Lên cao 100 m → nhiệt độ giảm 0,6°C</text>',
      '#0f172a', '#0c4a6e', 'Các tầng của lớp vỏ khí quyển'
    ),

    ch4_chart: wrapSvg(
      '<text x="240" y="28" text-anchor="middle" fill="#f8fafc" font-size="13.5" font-weight="800">BIỂU ĐỒ NHIỆT ĐỘ (ĐƯỜNG ĐỎ) &amp; LƯỢNG MƯA (CỘT XANH)</text>' +
      '<line x1="65" y1="215" x2="420" y2="215" stroke="#94a3b8" stroke-width="2"/>' +
      '<rect x="82" y="195" width="22" height="20" fill="#38bdf8"/><rect x="136" y="185" width="22" height="30" fill="#38bdf8"/><rect x="190" y="145" width="22" height="70" fill="#38bdf8"/><rect x="244" y="88" width="22" height="127" fill="#0284c7"/><rect x="298" y="112" width="22" height="103" fill="#0284c7"/><rect x="352" y="182" width="22" height="33" fill="#38bdf8"/>' +
      '<polyline points="93,142 147,120 201,85 255,70 309,88 363,136" fill="none" stroke="#ef4444" stroke-width="3.5"/>' +
      '<circle cx="255" cy="70" r="5" fill="#fca5a5"/>' +
      '<text x="93" y="234" text-anchor="middle" fill="#cbd5e1" font-size="11.5">Th.1</text><text x="147" y="234" text-anchor="middle" fill="#cbd5e1" font-size="11.5">Th.3</text><text x="201" y="234" text-anchor="middle" fill="#cbd5e1" font-size="11.5">Th.5</text><text x="255" y="234" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="800">Th.8</text><text x="309" y="234" text-anchor="middle" fill="#cbd5e1" font-size="11.5">Th.10</text><text x="363" y="234" text-anchor="middle" fill="#cbd5e1" font-size="11.5">Th.12</text>' +
      '<text x="240" y="256" text-anchor="middle" fill="#fde68a" font-size="12">Trục trái đọc mm mưa (cột) · Trục phải đọc °C (đường đỏ)</text>',
      '#0f172a', '#1e293b', 'Biểu đồ nhiệt độ và lượng mưa'
    ),

    ch4_zones: wrapSvg(
      '<rect x="40" y="24" width="400" height="38" rx="8" fill="#0284c7"/><text x="240" y="48" text-anchor="middle" fill="#fff" font-size="12.5" font-weight="800">❄️ Đới lạnh Bắc (66°33′B → 90°B)</text>' +
      '<rect x="40" y="68" width="400" height="40" rx="8" fill="#15803d"/><text x="240" y="93" text-anchor="middle" fill="#fff" font-size="12.5" font-weight="800">🍂 Đới ôn hoà Bắc (23°27′B → 66°33′B)</text>' +
      '<rect x="40" y="114" width="400" height="46" rx="8" fill="#ea580c"/><text x="240" y="142" text-anchor="middle" fill="#fff" font-size="13.5" font-weight="800">☀️ ĐỚI NÓNG (23°27′B ↔ 23°27′N · Xích đạo 0°)</text>' +
      '<rect x="40" y="166" width="400" height="40" rx="8" fill="#15803d"/><text x="240" y="191" text-anchor="middle" fill="#fff" font-size="12.5" font-weight="800">🍂 Đới ôn hoà Nam (23°27′N → 66°33′N)</text>' +
      '<rect x="40" y="212" width="400" height="38" rx="8" fill="#0284c7"/><text x="240" y="236" text-anchor="middle" fill="#fff" font-size="12.5" font-weight="800">❄️ Đới lạnh Nam (66°33′N → 90°N)</text>',
      '#0f172a', '#1e293b', '5 đới khí hậu trên Trái Đất'
    ),

    ch5_ocean: wrapSvg(
      '<path d="M 0 185 Q 60 165 120 185 T 240 185 T 360 185 T 480 185 L 480 270 L 0 270 Z" fill="#0284c7"/>' +
      '<path d="M 75 162 C 75 95, 130 75, 185 75" fill="none" stroke="#fde047" stroke-width="3.5" stroke-dasharray="6 4"/>' +
      '<text x="72" y="112" fill="#fde047" font-size="12.5" font-weight="800">1. Bốc hơi ⬆</text>' +
      '<ellipse cx="240" cy="68" rx="64" ry="26" fill="#e2e8f0"/><text x="240" y="73" text-anchor="middle" fill="#0f172a" font-size="12.5" font-weight="800">2. Ngưng tụ (Mây)</text>' +
      '<path d="M 295 82 C 350 92, 385 118, 395 160" fill="none" stroke="#7dd3fc" stroke-width="3.5"/>' +
      '<text x="380" y="116" fill="#bae6fd" font-size="12.5" font-weight="800">3. Mưa ⬇</text>' +
      '<text x="240" y="232" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="800">4. Sông ngòi &amp; nước ngầm đổ lại ra Biển (97% nước mặn · 3% ngọt)</text>',
      '#0c4a6e', '#0f172a', 'Vòng tuần hoàn lớn của nước'
    ),

    ch6_forest: wrapSvg(
      '<rect x="0" y="210" width="480" height="60" fill="#78350f"/>' +
      '<circle cx="110" cy="115" r="52" fill="#15803d"/><rect x="102" y="145" width="16" height="65" fill="#92400e"/>' +
      '<circle cx="240" cy="82" r="60" fill="#16a34a"/><rect x="230" y="120" width="20" height="90" fill="#92400e"/>' +
      '<circle cx="365" cy="126" r="46" fill="#22c55e"/><rect x="357" y="152" width="16" height="58" fill="#92400e"/>' +
      '<text x="240" y="34" text-anchor="middle" fill="#bbf7d0" font-size="14" font-weight="800">RỪNG NHIỆT ĐỚI NHIỀU TẦNG &amp; LỚP ĐẤT MÀU MỠ</text>' +
      '<text x="240" y="244" text-anchor="middle" fill="#fde68a" font-size="12.5" font-weight="700">Lớp đất = Chất khoáng + Chất hữu cơ (mùn) + Nước + Không khí</text>',
      '#052e16', '#0f172a', 'Rừng nhiệt đới và lớp đất trên Trái Đất'
    ),

    ch7_valley: wrapSvg(
      '<path d="M 0 190 Q 120 120 240 165 T 480 140 L 480 270 L 0 270 Z" fill="#15803d" fill-opacity="0.75"/>' +
      '<path d="M 210 160 C 235 190, 200 225, 250 270" fill="none" stroke="#38bdf8" stroke-width="18"/>' +
      '<rect x="76" y="152" width="38" height="32" rx="4" fill="#fbbf24"/><polygon points="72,152 95,134 118,152" fill="#dc2626"/>' +
      '<rect x="330" y="146" width="44" height="36" rx="4" fill="#38bdf8"/><rect x="384" y="132" width="34" height="50" rx="4" fill="#0ea5e9"/>' +
      '<text x="240" y="38" text-anchor="middle" fill="#f8fafc" font-size="14" font-weight="800">CHƯƠNG 7: CON NGƯỜI &amp; PHÁT TRIỂN BỀN VỮNG</text>' +
      '<text x="240" y="64" text-anchor="middle" fill="#bbf7d0" font-size="12.5">Khai thác thông minh · Năng lượng sạch ☀️💨 · Bảo vệ thiên nhiên</text>',
      '#0f172a', '#064e3b', 'Mối quan hệ giữa con người và thiên nhiên'
    )
  };

  /* Aliases cho dùng chung giữa ban-do-dia-li và 2 trang ôn tập */
  SVGS.ch1_grid = SVGS.b1_grid;
  SVGS.ch1_map = SVGS.b0_dna;
  SVGS.ch2_solar = SVGS.b6_solar;
  SVGS.ch2_timezone = SVGS.b7_gmt;
  SVGS.ch2_seasons = SVGS.b8_orbit;

  function getGeoSvg(key) {
    return SVGS[key] || wrapSvg(
      '<text x="240" y="140" text-anchor="middle" fill="#f8fafc" font-size="15" font-weight="800">Sơ đồ Địa lí 6</text>',
      '#0f172a', '#1e3a5f', key || 'Địa lí 6'
    );
  }

  function mountGeoSvgs(root) {
    var scope = root || document;
    scope.querySelectorAll('[data-geo-svg]').forEach(function (el) {
      var key = el.getAttribute('data-geo-svg');
      el.innerHTML = getGeoSvg(key);
    });
    Object.keys(SVGS).forEach(function (k) {
      var img = document.getElementById('img-' + k) || document.getElementById('img_' + k);
      if (img && img.tagName === 'IMG') {
        var box = document.createElement('div');
        box.id = img.id;
        box.className = 'w-full aspect-[16/9] rounded-xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-700';
        box.innerHTML = getGeoSvg(k);
        img.parentNode.replaceChild(box, img);
      }
    });
  }

  window.GEO_SVGS = SVGS;
  window.getGeoSvg = getGeoSvg;
  window.mountGeoSvgs = mountGeoSvgs;
})();
