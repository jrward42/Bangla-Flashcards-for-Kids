/* ==========================================================================
   Sticker Reward Themes & Custom Die-Cut SVG Sticker Art
   4 Themes x (4 Common Daily-Goal + 2 Rare Level-Up + 1 Extra Special Set Bonus)
   ========================================================================== */
(function () {
  window.BanglaApp = window.BanglaApp || {};

  function stickerSvg(inner, bg, border) {
    var ring = border || '#FFFFFF';
    return '<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">' +
      '<circle cx="100" cy="100" r="92" fill="' + ring + '"/>' +
      '<circle cx="100" cy="100" r="82" fill="' + bg + '"/>' +
      inner +
      '</svg>';
  }

  function crownBadge() {
    return '<g transform="translate(64,14)">' +
      '<polygon points="8,36 16,12 36,26 56,12 64,36" fill="#FFD166" stroke="#B45309" stroke-width="4" stroke-linejoin="round"/>' +
      '<circle cx="16" cy="10" r="4.5" fill="#FF6B57"/>' +
      '<circle cx="36" cy="18" r="5" fill="#0F9D8A"/>' +
      '<circle cx="56" cy="10" r="4.5" fill="#8B5CF6"/>' +
      '</g>';
  }

  function sparkles(color) {
    var c = color || '#FFE066';
    return '<g fill="' + c + '">' +
      '<path d="M38 50 L42 38 L46 50 L58 54 L46 58 L42 70 L38 58 L26 54Z"/>' +
      '<path d="M158 44 L161 36 L164 44 L172 47 L164 50 L161 58 L158 50 L150 47Z"/>' +
      '<circle cx="162" cy="144" r="5"/>' +
      '<circle cx="40" cy="148" r="4"/>' +
      '</g>';
  }

  var STICKER_ART = {
    /* ==================== THEME 1: SUNDARBANS ANIMALS ==================== */
    st_anim_cub: stickerSvg(
      '<circle cx="66" cy="68" r="17" fill="#F97316"/><circle cx="134" cy="68" r="17" fill="#F97316"/>' +
      '<circle cx="100" cy="104" r="46" fill="#FB923C"/>' +
      '<path d="M90 62 L94 76 M100 58 L100 74 M110 62 L106 76" stroke="#1E293B" stroke-width="5" stroke-linecap="round"/>' +
      '<ellipse cx="100" cy="122" rx="20" ry="15" fill="#FFF7ED"/>' +
      '<circle cx="84" cy="96" r="5.5" fill="#1E293B"/><circle cx="116" cy="96" r="5.5" fill="#1E293B"/>' +
      '<polygon points="100,110 93,118 107,118" fill="#EA580C"/>' +
      '<path d="M90 126 Q100 134 110 126" stroke="#1E293B" stroke-width="4" stroke-linecap="round" fill="none"/>',
      '#FFF3E0'
    ),
    st_anim_dolphin: stickerSvg(
      '<path d="M46 124 Q64 70 116 74 Q146 76 158 104 Q166 106 168 112 Q152 118 144 114 Q124 134 86 128 L66 148 L62 128 L42 134Z" fill="#38BDF8" stroke="#0284C7" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M96 74 L106 52 L118 76Z" fill="#0284C7"/>' +
      '<circle cx="134" cy="96" r="5" fill="#1E293B"/><circle cx="135" cy="94" r="1.8" fill="#FFF"/>' +
      '<path d="M46 154 Q74 144 100 154 Q126 164 154 154" stroke="#0EA5E9" stroke-width="5" stroke-linecap="round" fill="none"/>',
      '#E0F7FF'
    ),
    st_anim_parrot: stickerSvg(
      '<ellipse cx="106" cy="116" rx="38" ry="32" fill="#22C55E"/>' +
      '<circle cx="78" cy="84" r="24" fill="#22C55E"/>' +
      '<path d="M56 80 Q38 82 44 100 Q54 96 60 90Z" fill="#EF4444"/>' +
      '<circle cx="74" cy="80" r="5" fill="#1E293B"/><circle cx="75" cy="78" r="1.8" fill="#FFF"/>' +
      '<path d="M96 106 Q132 96 138 122 Q112 134 96 106Z" fill="#15803D"/>' +
      '<path d="M138 114 L164 104 L152 128Z" fill="#FACC15"/>',
      '#E8FAF0'
    ),
    st_anim_deer: stickerSvg(
      '<path d="M78 62 L66 38 M72 48 L60 48 M122 62 L134 38 M128 48 L140 48" stroke="#92400E" stroke-width="5" stroke-linecap="round"/>' +
      '<ellipse cx="64" cy="76" rx="14" ry="8" transform="rotate(-24 64 76)" fill="#D97706"/>' +
      '<ellipse cx="136" cy="76" rx="14" ry="8" transform="rotate(24 136 76)" fill="#D97706"/>' +
      '<circle cx="100" cy="102" r="40" fill="#F59E0B"/>' +
      '<circle cx="84" cy="84" r="4" fill="#FEF3C7"/><circle cx="116" cy="84" r="4" fill="#FEF3C7"/><circle cx="100" cy="78" r="4" fill="#FEF3C7"/>' +
      '<circle cx="84" cy="102" r="5.5" fill="#1E293B"/><circle cx="116" cy="102" r="5.5" fill="#1E293B"/>' +
      '<ellipse cx="100" cy="120" rx="14" ry="11" fill="#FEF3C7"/>' +
      '<circle cx="100" cy="116" r="5" fill="#1E293B"/>',
      '#FEF9E7'
    ),
    st_anim_peacock: stickerSvg(
      sparkles('#FDE047') +
      '<circle cx="100" cy="94" r="58" fill="#0F9D8A" opacity="0.28"/>' +
      '<g fill="#10B981" stroke="#047857" stroke-width="3">' +
        '<ellipse cx="100" cy="56" rx="14" ry="26"/>' +
        '<ellipse cx="66" cy="68" rx="14" ry="26" transform="rotate(-34 66 68)"/>' +
        '<ellipse cx="134" cy="68" rx="14" ry="26" transform="rotate(34 134 68)"/>' +
        '<ellipse cx="52" cy="100" rx="14" ry="24" transform="rotate(-68 52 100)"/>' +
        '<ellipse cx="148" cy="100" rx="14" ry="24" transform="rotate(68 148 100)"/>' +
      '</g>' +
      '<circle cx="100" cy="48" r="6" fill="#FACC15"/><circle cx="64" cy="62" r="6" fill="#FACC15"/><circle cx="136" cy="62" r="6" fill="#FACC15"/>' +
      '<ellipse cx="100" cy="126" rx="22" ry="32" fill="#2563EB"/>' +
      '<circle cx="100" cy="92" r="17" fill="#2563EB"/>' +
      '<polygon points="100,94 94,104 106,104" fill="#FACC15"/>' +
      '<circle cx="94" cy="88" r="3.5" fill="#FFF"/><circle cx="106" cy="88" r="3.5" fill="#FFF"/>',
      '#EDE9FE',
      '#FDE047'
    ),
    st_anim_firefly: stickerSvg(
      sparkles('#FDE047') +
      '<ellipse cx="70" cy="88" rx="28" ry="15" transform="rotate(-24 70 88)" fill="#E0F2FE" opacity="0.9"/>' +
      '<ellipse cx="130" cy="88" rx="28" ry="15" transform="rotate(24 130 88)" fill="#E0F2FE" opacity="0.9"/>' +
      '<circle cx="100" cy="126" r="28" fill="#FDE047" opacity="0.45"/>' +
      '<ellipse cx="100" cy="124" rx="18" ry="22" fill="#FACC15"/>' +
      '<circle cx="100" cy="88" r="20" fill="#4C1D95"/>' +
      '<circle cx="92" cy="86" r="4" fill="#FFF"/><circle cx="108" cy="86" r="4" fill="#FFF"/>' +
      '<path d="M92 68 Q84 54 78 58 M108 68 Q116 54 122 58" stroke="#4C1D95" stroke-width="4" stroke-linecap="round" fill="none"/>',
      '#1E1B4B',
      '#FDE047'
    ),
    st_anim_special: stickerSvg(
      sparkles('#FFFFFF') +
      '<circle cx="64" cy="78" r="16" fill="#F59E0B"/><circle cx="136" cy="78" r="16" fill="#F59E0B"/>' +
      '<circle cx="100" cy="112" r="46" fill="#FBBF24" stroke="#B45309" stroke-width="4"/>' +
      '<path d="M88 70 L93 84 M100 66 L100 82 M112 70 L107 84" stroke="#78350F" stroke-width="5" stroke-linecap="round"/>' +
      '<ellipse cx="100" cy="128" rx="20" ry="15" fill="#FFFBEB"/>' +
      '<circle cx="84" cy="104" r="5.5" fill="#1E293B"/><circle cx="116" cy="104" r="5.5" fill="#1E293B"/>' +
      '<polygon points="100,118 93,126 107,126" fill="#EA580C"/>' +
      '<path d="M90 134 Q100 142 110 134" stroke="#1E293B" stroke-width="4" stroke-linecap="round" fill="none"/>' +
      crownBadge(),
      '#FEF3C7',
      '#FFB703'
    ),

    /* ==================== THEME 2: YUMMY TREATS ==================== */
    st_food_mango: stickerSvg(
      '<path d="M106 46 Q126 30 144 42 Q126 56 108 54Z" fill="#22C55E"/>' +
      '<path d="M100 54 C138 54 150 96 136 134 C124 162 88 168 72 150 C52 130 60 76 100 54Z" fill="#FFB703"/>' +
      '<circle cx="88" cy="106" r="5" fill="#1E293B"/><circle cx="114" cy="106" r="5" fill="#1E293B"/>' +
      '<path d="M92 120 Q101 128 110 120" stroke="#1E293B" stroke-width="4" stroke-linecap="round" fill="none"/>',
      '#FFF8DC'
    ),
    st_food_rosogolla: stickerSvg(
      '<path d="M44 108 L156 108 Q148 160 100 160 Q52 160 44 108Z" fill="#0F9D8A"/>' +
      '<circle cx="78" cy="100" r="20" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="3"/>' +
      '<circle cx="122" cy="100" r="20" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="3"/>' +
      '<circle cx="100" cy="78" r="21" fill="#FFFDF7" stroke="#E2E8F0" stroke-width="3"/>' +
      '<circle cx="100" cy="68" r="4" fill="#22C55E"/>',
      '#E6F8F5'
    ),
    st_food_jalebi: stickerSvg(
      '<path d="M100 100 m0,-44 a44,44 0 1,1 -32,14 a32,32 0 1,1 24,-10 a20,20 0 1,1 -14,8 a10,10 0 1,1 10,-4" fill="none" stroke="#F97316" stroke-width="14" stroke-linecap="round"/>' +
      '<path d="M100 100 m0,-44 a44,44 0 1,1 -32,14 a32,32 0 1,1 24,-10" fill="none" stroke="#FDBA74" stroke-width="4" stroke-linecap="round"/>',
      '#FFF3E0'
    ),
    st_food_daab: stickerSvg(
      '<line x1="112" y1="74" x2="132" y2="38" stroke="#FF6B57" stroke-width="8" stroke-linecap="round"/>' +
      '<circle cx="100" cy="112" r="48" fill="#22C55E" stroke="#15803D" stroke-width="4"/>' +
      '<ellipse cx="100" cy="74" rx="24" ry="9" fill="#FEF9C3" stroke="#15803D" stroke-width="4"/>' +
      '<circle cx="84" cy="114" r="5" fill="#1E293B"/><circle cx="116" cy="114" r="5" fill="#1E293B"/>' +
      '<path d="M90 128 Q100 136 110 128" stroke="#1E293B" stroke-width="4" stroke-linecap="round" fill="none"/>',
      '#ECFDF5'
    ),
    st_food_kulfi: stickerSvg(
      sparkles('#FDE047') +
      '<rect x="94" y="132" width="12" height="36" rx="6" fill="#D97706"/>' +
      '<path d="M70 134 L82 54 Q100 42 118 54 L130 134 Z" fill="#F472B6"/>' +
      '<path d="M74 108 L126 108 L122 82 L78 82 Z" fill="#FDE047"/>' +
      '<path d="M78 82 L122 82 L118 56 Q100 44 82 56 Z" fill="#34D399"/>' +
      '<circle cx="92" cy="96" r="3.5" fill="#1E293B"/><circle cx="108" cy="96" r="3.5" fill="#1E293B"/>',
      '#FDF2F8',
      '#FDE047'
    ),
    st_food_mishtibox: stickerSvg(
      sparkles('#FDE047') +
      '<rect x="46" y="76" width="108" height="74" rx="14" fill="#EC4899" stroke="#BE185D" stroke-width="4"/>' +
      '<rect x="92" y="76" width="16" height="74" fill="#FDE047"/>' +
      '<rect x="46" y="106" width="108" height="14" fill="#FDE047"/>' +
      '<path d="M100 76 C76 46 58 64 82 76 Z M100 76 C124 46 142 64 118 76 Z" fill="#FACC15" stroke="#CA8A04" stroke-width="3"/>',
      '#FFF1F2',
      '#FDE047'
    ),
    st_food_special: stickerSvg(
      sparkles('#FFFFFF') +
      '<ellipse cx="100" cy="142" rx="64" ry="22" fill="#F59E0B" stroke="#B45309" stroke-width="4"/>' +
      '<circle cx="72" cy="120" r="20" fill="#FFB703"/><circle cx="128" cy="120" r="20" fill="#FF6B57"/>' +
      '<circle cx="100" cy="100" r="24" fill="#FFFBEB" stroke="#F59E0B" stroke-width="4"/>' +
      '<circle cx="100" cy="96" r="7" fill="#EC4899"/>' +
      crownBadge(),
      '#FEF3C7',
      '#FFB703'
    ),

    /* ==================== THEME 3: DHAKA RIDES ==================== */
    st_ride_rickshaw: stickerSvg(
      '<circle cx="64" cy="142" r="20" fill="none" stroke="#334155" stroke-width="7"/>' +
      '<circle cx="140" cy="142" r="20" fill="none" stroke="#334155" stroke-width="7"/>' +
      '<path d="M96 124 L150 124 L144 90 Q140 64 112 64 L92 64Z" fill="#FF6B57"/>' +
      '<path d="M92 64 Q130 50 152 84 L144 92 Q122 72 92 78Z" fill="#FFB703"/>' +
      '<rect x="98" y="96" width="42" height="22" rx="5" fill="#0F9D8A"/>' +
      '<path d="M64 142 L82 104 L98 124" stroke="#1E293B" stroke-width="6" stroke-linecap="round" fill="none"/>',
      '#FFF3D6'
    ),
    st_ride_boat: stickerSvg(
      '<path d="M36 138 Q100 156 164 138 L164 160 Q100 172 36 160Z" fill="#38BDF8" opacity="0.5"/>' +
      '<path d="M38 124 Q100 158 162 124 Q140 144 100 144 Q60 144 38 124Z" fill="#92400E"/>' +
      '<path d="M66 124 Q100 76 134 124Z" fill="#F59E0B" stroke="#B45309" stroke-width="4"/>',
      '#E0F7FA'
    ),
    st_ride_bus: stickerSvg(
      '<rect x="44" y="62" width="112" height="78" rx="14" fill="#EF4444" stroke="#B91C1C" stroke-width="4"/>' +
      '<rect x="54" y="72" width="26" height="20" rx="4" fill="#BAE6FD"/>' +
      '<rect x="86" y="72" width="26" height="20" rx="4" fill="#BAE6FD"/>' +
      '<rect x="118" y="72" width="28" height="20" rx="4" fill="#BAE6FD"/>' +
      '<rect x="54" y="102" width="92" height="18" rx="4" fill="#E0F2FE"/>' +
      '<circle cx="72" cy="144" r="14" fill="#1E293B"/><circle cx="128" cy="144" r="14" fill="#1E293B"/>',
      '#FFEAE7'
    ),
    st_ride_pinwheel: stickerSvg(
      '<line x1="100" y1="96" x2="100" y2="168" stroke="#92400E" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M100 96 L64 60 Q100 44 100 96Z" fill="#FF6B57"/>' +
      '<path d="M100 96 L136 60 Q152 96 100 96Z" fill="#FFB703"/>' +
      '<path d="M100 96 L136 132 Q100 148 100 96Z" fill="#0F9D8A"/>' +
      '<path d="M100 96 L64 132 Q48 96 100 96Z" fill="#8B5CF6"/>' +
      '<circle cx="100" cy="96" r="10" fill="#FFFFFF" stroke="#1E293B" stroke-width="4"/>',
      '#F3E8FF'
    ),
    st_ride_ferry: stickerSvg(
      sparkles('#FDE047') +
      '<path d="M40 128 L160 128 L148 152 L52 152 Z" fill="#F8FAFC" stroke="#0EA5E9" stroke-width="4"/>' +
      '<rect x="62" y="96" width="76" height="32" rx="6" fill="#38BDF8"/>' +
      '<rect x="78" y="74" width="44" height="22" rx="5" fill="#FDE047"/>' +
      '<circle cx="78" cy="112" r="5" fill="#FFF"/><circle cx="100" cy="112" r="5" fill="#FFF"/><circle cx="122" cy="112" r="5" fill="#FFF"/>',
      '#1E293B',
      '#FDE047'
    ),
    st_ride_plane: stickerSvg(
      sparkles('#FDE047') +
      '<g transform="rotate(-14 100 100)">' +
        '<path d="M38 104 L88 94 L112 54 L128 58 L114 94 L158 92 Q170 94 170 104 Q170 114 158 116 L114 116 L128 150 L112 154 L88 116 L46 116 L34 130 L24 126 L34 106 L24 88 L34 84Z" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="5" stroke-linejoin="round"/>' +
        '<circle cx="140" cy="103" r="5" fill="#38BDF8"/><circle cx="124" cy="103" r="4" fill="#38BDF8"/>' +
      '</g>',
      '#E0F2FE',
      '#FDE047'
    ),
    st_ride_special: stickerSvg(
      sparkles('#FFFFFF') +
      '<path d="M34 94 Q54 70 84 90 Q62 108 34 94Z" fill="#FFFFFF" opacity="0.9"/>' +
      '<path d="M166 94 Q146 70 116 90 Q138 108 166 94Z" fill="#FFFFFF" opacity="0.9"/>' +
      '<circle cx="68" cy="144" r="18" fill="none" stroke="#B45309" stroke-width="6"/>' +
      '<circle cx="134" cy="144" r="18" fill="none" stroke="#B45309" stroke-width="6"/>' +
      '<path d="M92 128 L142 128 L138 96 Q134 74 110 74 L90 74Z" fill="#FBBF24" stroke="#B45309" stroke-width="4"/>' +
      '<rect x="96" y="102" width="36" height="20" rx="5" fill="#EC4899"/>' +
      crownBadge(),
      '#FEF3C7',
      '#FFB703'
    ),

    /* ==================== THEME 4: FLOWERS & SKY ==================== */
    st_nat_shapla: stickerSvg(
      '<ellipse cx="100" cy="142" rx="60" ry="16" fill="#22C55E"/>' +
      '<path d="M100 56 C116 82 116 116 100 134 C84 116 84 82 100 56Z" fill="#FFFFFF" stroke="#EC4899" stroke-width="4"/>' +
      '<path d="M64 80 C88 86 102 110 96 134 C72 124 58 102 64 80Z" fill="#FCE7F3" stroke="#EC4899" stroke-width="4"/>' +
      '<path d="M136 80 C112 86 98 110 104 134 C128 124 142 102 136 80Z" fill="#FCE7F3" stroke="#EC4899" stroke-width="4"/>' +
      '<circle cx="100" cy="114" r="9" fill="#FACC15"/>',
      '#E0F7FA'
    ),
    st_nat_marigold: stickerSvg(
      '<circle cx="100" cy="100" r="46" fill="#F97316"/>' +
      '<circle cx="100" cy="100" r="34" fill="#FB923C" stroke="#FDE047" stroke-width="6" stroke-dasharray="10 6"/>' +
      '<circle cx="100" cy="100" r="18" fill="#FACC15"/>',
      '#FFF3E0'
    ),
    st_nat_cloud: stickerSvg(
      '<path d="M58 112 Q42 112 42 96 Q42 80 58 80 Q64 58 90 58 Q116 58 124 76 Q148 74 154 94 Q158 112 138 112Z" fill="#FFFFFF" stroke="#38BDF8" stroke-width="4"/>' +
      '<circle cx="86" cy="92" r="4.5" fill="#1E293B"/><circle cx="114" cy="92" r="4.5" fill="#1E293B"/>' +
      '<path d="M92 102 Q100 108 108 102" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round" fill="none"/>' +
      '<path d="M74 126 L68 142 M100 126 L94 146 M126 126 L120 142" stroke="#0EA5E9" stroke-width="6" stroke-linecap="round"/>',
      '#E0F2FE'
    ),
    st_nat_sun: stickerSvg(
      '<circle cx="100" cy="100" r="38" fill="#FACC15" stroke="#F59E0B" stroke-width="5"/>' +
      '<g stroke="#F59E0B" stroke-width="7" stroke-linecap="round">' +
        '<line x1="100" y1="36" x2="100" y2="50"/><line x1="100" y1="150" x2="100" y2="164"/>' +
        '<line x1="36" y1="100" x2="50" y2="100"/><line x1="150" y1="100" x2="164" y2="100"/>' +
        '<line x1="56" y1="56" x2="66" y2="66"/><line x1="134" y1="134" x2="144" y2="144"/>' +
        '<line x1="144" y1="56" x2="134" y2="66"/><line x1="66" y1="134" x2="56" y2="144"/>' +
      '</g>' +
      '<circle cx="88" cy="96" r="4.5" fill="#1E293B"/><circle cx="112" cy="96" r="4.5" fill="#1E293B"/>' +
      '<path d="M90 110 Q100 118 110 110" stroke="#1E293B" stroke-width="4" stroke-linecap="round" fill="none"/>',
      '#FEFCE8'
    ),
    st_nat_moon: stickerSvg(
      sparkles('#FEF08A') +
      '<path d="M118 48 C80 52 56 84 66 122 C76 156 116 168 144 146 C116 148 94 124 96 94 C98 74 106 58 118 48Z" fill="#FDE047"/>',
      '#1E1B4B',
      '#FDE047'
    ),
    st_nat_kite: stickerSvg(
      sparkles('#FDE047') +
      '<polygon points="100,44 146,96 100,142 54,96" fill="#EC4899" stroke="#FFFFFF" stroke-width="4"/>' +
      '<polygon points="100,44 146,96 100,96" fill="#FACC15"/>' +
      '<polygon points="100,96 54,96 100,142" fill="#38BDF8"/>' +
      '<path d="M100 142 Q114 156 96 168" stroke="#FFFFFF" stroke-width="5" fill="none" stroke-linecap="round"/>',
      '#E0F2FE',
      '#FDE047'
    ),
    st_nat_special: stickerSvg(
      sparkles('#FFFFFF') +
      '<ellipse cx="100" cy="146" rx="58" ry="16" fill="#10B981"/>' +
      '<path d="M100 66 C118 90 118 122 100 140 C82 122 82 90 100 66Z" fill="#FEF08A" stroke="#D97706" stroke-width="4"/>' +
      '<path d="M64 88 C88 94 102 116 96 140 C72 130 58 108 64 88Z" fill="#FDE68A" stroke="#D97706" stroke-width="4"/>' +
      '<path d="M136 88 C112 94 98 116 104 140 C128 130 142 108 136 88Z" fill="#FDE68A" stroke="#D97706" stroke-width="4"/>' +
      '<circle cx="100" cy="120" r="10" fill="#EC4899"/>' +
      crownBadge(),
      '#FEF3C7',
      '#FFB703'
    ),

    /* ==================== THEME 5: MAGICAL UNICORNS ==================== */
    st_uni_baby: stickerSvg(
      '<polygon points="100,26 90,68 110,68" fill="#FACC15" stroke="#D97706" stroke-width="3" stroke-linejoin="round"/>' +
      '<ellipse cx="66" cy="74" rx="12" ry="20" transform="rotate(-24 66 74)" fill="#FFFFFF" stroke="#F472B6" stroke-width="4"/>' +
      '<ellipse cx="134" cy="74" rx="12" ry="20" transform="rotate(24 134 74)" fill="#FFFFFF" stroke="#F472B6" stroke-width="4"/>' +
      '<path d="M72 72 Q100 50 128 72 Q122 86 100 84 Q78 86 72 72Z" fill="#F472B6"/>' +
      '<circle cx="100" cy="108" r="42" fill="#FFFFFF" stroke="#E9D5FF" stroke-width="4"/>' +
      '<ellipse cx="100" cy="126" rx="26" ry="18" fill="#FCE7F3"/>' +
      '<circle cx="84" cy="100" r="5.5" fill="#1E293B"/><circle cx="116" cy="100" r="5.5" fill="#1E293B"/>' +
      '<circle cx="85" cy="98" r="2" fill="#FFF"/><circle cx="117" cy="98" r="2" fill="#FFF"/>' +
      '<circle cx="92" cy="124" r="3" fill="#EC4899"/><circle cx="108" cy="124" r="3" fill="#EC4899"/>' +
      '<path d="M90 134 Q100 142 110 134" stroke="#BE185D" stroke-width="3.5" stroke-linecap="round" fill="none"/>',
      '#FDF2F8'
    ),
    st_uni_rainbow: stickerSvg(
      '<path d="M44 128 A56 56 0 0 1 156 128" fill="none" stroke="#FF6B57" stroke-width="12" stroke-linecap="round"/>' +
      '<path d="M56 128 A44 44 0 0 1 144 128" fill="none" stroke="#FACC15" stroke-width="12" stroke-linecap="round"/>' +
      '<path d="M68 128 A32 32 0 0 1 132 128" fill="none" stroke="#34D399" stroke-width="12" stroke-linecap="round"/>' +
      '<path d="M80 128 A20 20 0 0 1 120 128" fill="none" stroke="#A855F7" stroke-width="12" stroke-linecap="round"/>' +
      '<circle cx="54" cy="134" r="18" fill="#FFFFFF"/><circle cx="72" cy="138" r="15" fill="#FFFFFF"/>' +
      '<circle cx="146" cy="134" r="18" fill="#FFFFFF"/><circle cx="128" cy="138" r="15" fill="#FFFFFF"/>',
      '#EFF6FF'
    ),
    st_uni_cupcake: stickerSvg(
      '<polygon points="100,32 92,66 108,66" fill="#FACC15" stroke="#D97706" stroke-width="3"/>' +
      '<path d="M62 108 Q60 66 100 66 Q140 66 138 108 Z" fill="#F9A8D4"/>' +
      '<path d="M68 92 Q100 76 132 92" stroke="#A855F7" stroke-width="7" stroke-linecap="round" fill="none"/>' +
      '<path d="M64 108 L74 156 L126 156 L136 108 Z" fill="#38BDF8" stroke="#0284C7" stroke-width="4" stroke-linejoin="round"/>' +
      '<circle cx="84" cy="96" r="4" fill="#1E293B"/><circle cx="116" cy="96" r="4" fill="#1E293B"/>' +
      '<path d="M94 102 Q100 108 106 102" stroke="#1E293B" stroke-width="3" stroke-linecap="round" fill="none"/>',
      '#F5F3FF'
    ),
    st_uni_star: stickerSvg(
      '<path d="M36 136 Q66 112 96 108" stroke="#F472B6" stroke-width="10" stroke-linecap="round" fill="none"/>' +
      '<path d="M44 148 Q72 126 100 120" stroke="#38BDF8" stroke-width="8" stroke-linecap="round" fill="none"/>' +
      '<polygon points="116,44 128,80 166,82 136,104 146,142 116,120 86,142 96,104 66,82 104,80" fill="#FDE047" stroke="#F59E0B" stroke-width="4" stroke-linejoin="round"/>' +
      '<circle cx="106" cy="94" r="4.5" fill="#1E293B"/><circle cx="126" cy="94" r="4.5" fill="#1E293B"/>' +
      '<path d="M108 106 Q116 114 124 106" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round" fill="none"/>',
      '#FDF4FF'
    ),
    st_uni_pegasus: stickerSvg(
      sparkles('#FDE047') +
      '<path d="M36 96 Q58 64 92 92 Q66 116 36 96Z" fill="#E0E7FF" stroke="#818CF8" stroke-width="4"/>' +
      '<path d="M164 96 Q142 64 108 92 Q134 116 164 96Z" fill="#E0E7FF" stroke="#818CF8" stroke-width="4"/>' +
      '<polygon points="100,32 91,70 109,70" fill="#FACC15" stroke="#D97706" stroke-width="3"/>' +
      '<circle cx="100" cy="108" r="38" fill="#F3E8FF" stroke="#A855F7" stroke-width="4"/>' +
      '<path d="M72 80 Q100 58 128 80" stroke="#EC4899" stroke-width="10" stroke-linecap="round" fill="none"/>' +
      '<circle cx="86" cy="104" r="5" fill="#1E293B"/><circle cx="114" cy="104" r="5" fill="#1E293B"/>' +
      '<path d="M90 120 Q100 128 110 120" stroke="#6B21A8" stroke-width="4" stroke-linecap="round" fill="none"/>',
      '#FAF5FF',
      '#FDE047'
    ),
    st_uni_castle: stickerSvg(
      sparkles('#FDE047') +
      '<rect x="64" y="92" width="72" height="58" rx="6" fill="#FBCFE8" stroke="#EC4899" stroke-width="4"/>' +
      '<rect x="48" y="84" width="24" height="66" rx="4" fill="#F9A8D4" stroke="#EC4899" stroke-width="3"/>' +
      '<rect x="128" y="84" width="24" height="66" rx="4" fill="#F9A8D4" stroke="#EC4899" stroke-width="3"/>' +
      '<polygon points="60,52 44,86 76,86" fill="#A855F7"/>' +
      '<polygon points="140,52 124,86 156,86" fill="#A855F7"/>' +
      '<polygon points="100,40 82,92 118,92" fill="#FACC15" stroke="#D97706" stroke-width="3"/>' +
      '<path d="M88 150 L88 120 Q100 108 112 120 L112 150 Z" fill="#A855F7"/>' +
      '<circle cx="52" cy="154" r="14" fill="#FFFFFF"/><circle cx="100" cy="158" r="16" fill="#FFFFFF"/><circle cx="148" cy="154" r="14" fill="#FFFFFF"/>',
      '#EDE9FE',
      '#FDE047'
    ),
    st_uni_special: stickerSvg(
      sparkles('#FFFFFF') +
      '<path d="M56 90 Q100 52 144 90" stroke="#FF6B57" stroke-width="14" stroke-linecap="round" fill="none"/>' +
      '<path d="M62 96 Q100 62 138 96" stroke="#38BDF8" stroke-width="10" stroke-linecap="round" fill="none"/>' +
      '<circle cx="100" cy="116" r="42" fill="#FFFFFF" stroke="#F59E0B" stroke-width="4"/>' +
      '<ellipse cx="100" cy="134" rx="24" ry="15" fill="#FCE7F3"/>' +
      '<circle cx="84" cy="108" r="5.5" fill="#1E293B"/><circle cx="116" cy="108" r="5.5" fill="#1E293B"/>' +
      '<path d="M90 138 Q100 146 110 138" stroke="#BE185D" stroke-width="4" stroke-linecap="round" fill="none"/>' +
      crownBadge(),
      '#FEF3C7',
      '#FFB703'
    ),

    /* ==================== THEME 6: FRIENDLY DINOSAURS ==================== */
    st_dino_trex: stickerSvg(
      '<path d="M52 148 Q46 114 78 106 L82 72 Q84 48 116 48 Q148 48 148 76 Q148 96 124 98 L120 118 Q134 120 136 130 L124 134 L122 156 L104 156 L104 142 L84 142 L84 156 L66 156 Z" fill="#22C55E" stroke="#15803D" stroke-width="4" stroke-linejoin="round"/>' +
      '<circle cx="122" cy="68" r="6" fill="#FFFFFF"/><circle cx="123" cy="68" r="3.5" fill="#1E293B"/>' +
      '<path d="M116 86 Q132 92 142 84" stroke="#15803D" stroke-width="4" stroke-linecap="round" fill="none"/>' +
      '<circle cx="96" cy="116" r="5" fill="#86EFAC"/><circle cx="82" cy="126" r="4" fill="#86EFAC"/>',
      '#ECFDF5'
    ),
    st_dino_bronto: stickerSvg(
      '<path d="M46 146 Q52 108 92 108 L104 108 L112 58 Q114 44 132 46 Q146 48 144 62 Q142 74 128 74 L126 116 Q138 120 138 148 L120 148 L120 134 L94 134 L94 148 L74 148 L74 134 L54 146 Z" fill="#38BDF8" stroke="#0284C7" stroke-width="4" stroke-linejoin="round"/>' +
      '<circle cx="130" cy="56" r="4.5" fill="#1E293B"/>' +
      '<path d="M144 60 Q158 52 162 62 Q152 70 144 60Z" fill="#22C55E"/>' +
      '<circle cx="90" cy="118" r="6" fill="#BAE6FD"/><circle cx="108" cy="122" r="5" fill="#BAE6FD"/>',
      '#E0F7FF'
    ),
    st_dino_trike: stickerSvg(
      '<circle cx="100" cy="96" r="46" fill="#FB923C" stroke="#C2410C" stroke-width="4" stroke-dasharray="18 6"/>' +
      '<circle cx="100" cy="108" r="38" fill="#F97316"/>' +
      '<polygon points="74,78 66,46 88,70" fill="#FEF3C7" stroke="#B45309" stroke-width="3"/>' +
      '<polygon points="126,78 134,46 112,70" fill="#FEF3C7" stroke="#B45309" stroke-width="3"/>' +
      '<polygon points="100,98 93,116 107,116" fill="#FEF3C7" stroke="#B45309" stroke-width="3"/>' +
      '<circle cx="84" cy="100" r="5" fill="#1E293B"/><circle cx="116" cy="100" r="5" fill="#1E293B"/>' +
      '<path d="M88 124 Q100 132 112 124" stroke="#7C2D12" stroke-width="4" stroke-linecap="round" fill="none"/>',
      '#FFF3E0'
    ),
    st_dino_egg: stickerSvg(
      '<circle cx="100" cy="78" r="28" fill="#4ADE80" stroke="#15803D" stroke-width="4"/>' +
      '<circle cx="90" cy="74" r="5" fill="#1E293B"/><circle cx="110" cy="74" r="5" fill="#1E293B"/>' +
      '<path d="M92 86 Q100 93 108 86" stroke="#15803D" stroke-width="3.5" stroke-linecap="round" fill="none"/>' +
      '<path d="M56 102 L72 114 L88 100 L102 114 L118 100 L132 114 L144 102 Q146 158 100 160 Q54 158 56 102Z" fill="#FEF9C3" stroke="#D97706" stroke-width="4" stroke-linejoin="round"/>' +
      '<circle cx="82" cy="134" r="7" fill="#F472B6" opacity="0.65"/><circle cx="118" cy="138" r="6" fill="#38BDF8" opacity="0.65"/>',
      '#FEFCE8'
    ),
    st_dino_stego: stickerSvg(
      sparkles('#FDE047') +
      '<polygon points="72,84 82,58 94,82" fill="#FACC15" stroke="#B45309" stroke-width="3"/>' +
      '<polygon points="94,80 108,52 118,80" fill="#FACC15" stroke="#B45309" stroke-width="3"/>' +
      '<polygon points="118,86 132,64 138,92" fill="#FACC15" stroke="#B45309" stroke-width="3"/>' +
      '<path d="M46 132 Q54 84 106 84 Q146 84 154 126 L166 132 L150 140 L146 152 L128 152 L128 138 L92 138 L92 152 L74 152 L74 136 L44 136 Z" fill="#8B5CF6" stroke="#5B21B6" stroke-width="4" stroke-linejoin="round"/>' +
      '<circle cx="66" cy="110" r="5" fill="#FFFFFF"/><circle cx="65" cy="110" r="3" fill="#1E293B"/>',
      '#F3E8FF',
      '#FDE047'
    ),
    st_dino_ptero: stickerSvg(
      sparkles('#FDE047') +
      '<path d="M30 96 Q68 62 100 94 Q132 62 170 96 Q136 116 100 112 Q64 116 30 96Z" fill="#FF6B57" stroke="#B91C1C" stroke-width="4" stroke-linejoin="round"/>' +
      '<polygon points="100,72 86,102 114,102" fill="#FB923C"/>' +
      '<polygon points="100,102 92,134 108,134" fill="#FACC15"/>' +
      '<circle cx="94" cy="94" r="4" fill="#1E293B"/><circle cx="106" cy="94" r="4" fill="#1E293B"/>',
      '#E0F2FE',
      '#FDE047'
    ),
    st_dino_special: stickerSvg(
      sparkles('#FFFFFF') +
      '<path d="M56 152 Q52 120 80 112 L84 82 Q86 60 116 60 Q146 60 146 86 Q146 104 124 106 L120 124 Q134 126 136 136 L124 140 L122 158 L104 158 L104 146 L86 146 L86 158 L68 158 Z" fill="#FBBF24" stroke="#B45309" stroke-width="4" stroke-linejoin="round"/>' +
      '<circle cx="122" cy="78" r="6" fill="#FFFFFF"/><circle cx="123" cy="78" r="3.5" fill="#1E293B"/>' +
      '<path d="M116 94 Q130 100 140 92" stroke="#92400E" stroke-width="4" stroke-linecap="round" fill="none"/>' +
      crownBadge(),
      '#FEF3C7',
      '#FFB703'
    )
  };

  window.BanglaApp.STICKER_THEMES = [
    {
      id: 'animals',
      title: 'Sundarbans Animals',
      icon: '🐯',
      color: '#F97316',
      stickers: [
        { id: 'st_anim_cub',     name: 'Baby Tiger Cub',   rarity: 'common', art: 'st_anim_cub' },
        { id: 'st_anim_dolphin', name: 'River Dolphin',    rarity: 'common', art: 'st_anim_dolphin' },
        { id: 'st_anim_parrot',  name: 'Tiya Parrot',      rarity: 'common', art: 'st_anim_parrot' },
        { id: 'st_anim_deer',    name: 'Spotted Deer',     rarity: 'common', art: 'st_anim_deer' },
        { id: 'st_anim_peacock', name: 'Golden Peacock',   rarity: 'rare',   art: 'st_anim_peacock' },
        { id: 'st_anim_firefly', name: 'Firefly King',     rarity: 'rare',   art: 'st_anim_firefly' }
      ],
      special: { id: 'st_anim_special', name: 'Crowned Royal Tiger', rarity: 'special', art: 'st_anim_special' }
    },
    {
      id: 'treats',
      title: 'Yummy Treats',
      icon: '🥭',
      color: '#FFB703',
      stickers: [
        { id: 'st_food_mango',     name: 'Smiling Mango',     rarity: 'common', art: 'st_food_mango' },
        { id: 'st_food_rosogolla', name: 'Rosogolla Bowl',    rarity: 'common', art: 'st_food_rosogolla' },
        { id: 'st_food_jalebi',    name: 'Jalebi Swirl',      rarity: 'common', art: 'st_food_jalebi' },
        { id: 'st_food_daab',      name: 'Fresh Coconut',     rarity: 'common', art: 'st_food_daab' },
        { id: 'st_food_kulfi',     name: 'Rainbow Kulfi',     rarity: 'rare',   art: 'st_food_kulfi' },
        { id: 'st_food_mishtibox', name: 'Golden Mishti Box', rarity: 'rare',   art: 'st_food_mishtibox' }
      ],
      special: { id: 'st_food_special', name: 'Grand Feast Platter', rarity: 'special', art: 'st_food_special' }
    },
    {
      id: 'rides',
      title: 'Dhaka Rides',
      icon: '🛺',
      color: '#0EA5E9',
      stickers: [
        { id: 'st_ride_rickshaw', name: 'Art Rickshaw',    rarity: 'common', art: 'st_ride_rickshaw' },
        { id: 'st_ride_boat',     name: 'River Nouka',     rarity: 'common', art: 'st_ride_boat' },
        { id: 'st_ride_bus',      name: 'Red City Bus',    rarity: 'common', art: 'st_ride_bus' },
        { id: 'st_ride_pinwheel', name: 'Spin Pinwheel',   rarity: 'common', art: 'st_ride_pinwheel' },
        { id: 'st_ride_ferry',    name: 'Starlight Ferry', rarity: 'rare',   art: 'st_ride_ferry' },
        { id: 'st_ride_plane',    name: 'Cloud Biman',     rarity: 'rare',   art: 'st_ride_plane' }
      ],
      special: { id: 'st_ride_special', name: 'Golden Flying Rickshaw', rarity: 'special', art: 'st_ride_special' }
    },
    {
      id: 'nature',
      title: 'Flowers & Sky',
      icon: '🌸',
      color: '#EC4899',
      stickers: [
        { id: 'st_nat_shapla',   name: 'Pink Shapla',     rarity: 'common', art: 'st_nat_shapla' },
        { id: 'st_nat_marigold', name: 'Marigold Flower', rarity: 'common', art: 'st_nat_marigold' },
        { id: 'st_nat_cloud',    name: 'Happy Raincloud', rarity: 'common', art: 'st_nat_cloud' },
        { id: 'st_nat_sun',      name: 'Sunny Smile',     rarity: 'common', art: 'st_nat_sun' },
        { id: 'st_nat_moon',     name: 'Chand Mama',      rarity: 'rare',   art: 'st_nat_moon' },
        { id: 'st_nat_kite',     name: 'Rainbow Kite',    rarity: 'rare',   art: 'st_nat_kite' }
      ],
      special: { id: 'st_nat_special', name: 'Golden Shapla Crown', rarity: 'special', art: 'st_nat_special' }
    },
    {
      id: 'unicorns',
      title: 'Magical Unicorns',
      icon: '🦄',
      color: '#A855F7',
      stickers: [
        { id: 'st_uni_baby',    name: 'Baby Unicorn',    rarity: 'common', art: 'st_uni_baby' },
        { id: 'st_uni_rainbow', name: 'Rainbow Cloud',   rarity: 'common', art: 'st_uni_rainbow' },
        { id: 'st_uni_cupcake', name: 'Unicorn Cupcake', rarity: 'common', art: 'st_uni_cupcake' },
        { id: 'st_uni_star',    name: 'Wishing Star',    rarity: 'common', art: 'st_uni_star' },
        { id: 'st_uni_pegasus', name: 'Winged Pegasus',  rarity: 'rare',   art: 'st_uni_pegasus' },
        { id: 'st_uni_castle',  name: 'Cloud Castle',    rarity: 'rare',   art: 'st_uni_castle' }
      ],
      special: { id: 'st_uni_special', name: 'Rainbow Crown Unicorn', rarity: 'special', art: 'st_uni_special' }
    },
    {
      id: 'dinosaurs',
      title: 'Friendly Dinosaurs',
      icon: '🦖',
      color: '#16A34A',
      stickers: [
        { id: 'st_dino_trex',   name: 'Happy T-Rex',     rarity: 'common', art: 'st_dino_trex' },
        { id: 'st_dino_bronto', name: 'Long-Neck Bronto', rarity: 'common', art: 'st_dino_bronto' },
        { id: 'st_dino_trike',  name: 'Triceratops',     rarity: 'common', art: 'st_dino_trike' },
        { id: 'st_dino_egg',    name: 'Hatching Dino Egg', rarity: 'common', art: 'st_dino_egg' },
        { id: 'st_dino_stego',  name: 'Sparkle Stego',   rarity: 'rare',   art: 'st_dino_stego' },
        { id: 'st_dino_ptero',  name: 'Flying Ptero',    rarity: 'rare',   art: 'st_dino_ptero' }
      ],
      special: { id: 'st_dino_special', name: 'Golden T-Rex King', rarity: 'special', art: 'st_dino_special' }
    }
  ];

  window.BanglaApp.getStickerTheme = function (themeId) {
    return window.BanglaApp.STICKER_THEMES.find(function (t) { return t.id === themeId; }) || window.BanglaApp.STICKER_THEMES[0];
  };

  window.BanglaApp.getStickerArt = function (artKey) {
    return STICKER_ART[artKey] || STICKER_ART.st_anim_cub;
  };
})();
