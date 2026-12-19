/* ==========================================================================
   Bespoke Storybook SVG Illustrations for Pre-Literate Children
   ========================================================================== */
(function () {
  window.BanglaApp = window.BanglaApp || {};

  // Helper to wrap SVG body with consistent viewBox
  function svg(inner, bg) {
    var circleBg = bg ? '<circle cx="100" cy="100" r="88" fill="' + bg + '"/>' : '';
    return '<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">' + circleBg + inner + '</svg>';
  }

  // Reusable friendly person portrait generator for Family members
  function personSvg(opts) {
    var bg = opts.bg || '#FFF3D6';
    var skin = opts.skin || '#D99B6C';
    var hair = opts.hair || '#2B2220';
    var outfit = opts.outfit || '#0F9D8A';
    var accent = opts.accent || '#FFB703';
    var glasses = opts.glasses ? '<g stroke="#4A5568" stroke-width="4" fill="rgba(255,255,255,0.35)"><circle cx="80" cy="94" r="13"/><circle cx="120" cy="94" r="13"/><line x1="93" y1="94" x2="107" y2="94"/></g>' : '';
    var beard = opts.beard ? '<path d="M68 106 Q100 144 132 106 Q130 130 100 138 Q70 130 68 106Z" fill="' + hair + '"/>' : '';
    var mustache = opts.mustache ? '<path d="M84 111 Q100 103 116 111 Q100 116 84 111Z" fill="' + hair + '"/>' : '';
    var bindi = opts.bindi ? '<circle cx="100" cy="80" r="4" fill="#E63946"/>' : '';
    var dupatta = opts.dupatta ? '<path d="M50 165 Q65 130 100 138 Q135 130 150 165 L146 184 L54 184Z" fill="' + accent + '" opacity="0.88"/>' : '';
    var hairTop = opts.longHair
      ? '<path d="M52 96 Q50 42 100 42 Q150 42 148 96 L152 146 Q100 154 48 146Z" fill="' + hair + '"/>'
      : opts.bun
        ? '<circle cx="100" cy="40" r="18" fill="' + hair + '"/><path d="M56 96 Q56 46 100 46 Q144 46 144 96Z" fill="' + hair + '"/>'
        : '<path d="M58 92 Q58 46 100 46 Q142 46 142 92 Q122 68 100 72 Q78 68 58 92Z" fill="' + hair + '"/>';
    var topi = opts.topi ? '<path d="M64 62 Q100 40 136 62 L134 74 Q100 66 66 74Z" fill="#FFFFFF" stroke="#D9E2EC" stroke-width="3"/>' : '';
    var heart = opts.heart ? '<path d="M156 54 C156 46 146 44 143 51 C140 44 130 46 130 54 C130 64 143 72 143 72 C143 72 156 64 156 54Z" fill="#FF6B57"/>' : '';
    var scale = opts.child ? ' transform="translate(10,14) scale(0.9)"' : '';

    return svg(
      '<g' + scale + '>' +
        hairTop +
        '<path d="M46 182 Q52 138 100 138 Q148 138 154 182Z" fill="' + outfit + '"/>' +
        dupatta +
        '<rect x="88" y="122" width="24" height="22" rx="10" fill="' + skin + '"/>' +
        '<circle cx="62" cy="98" r="10" fill="' + skin + '"/>' +
        '<circle cx="138" cy="98" r="10" fill="' + skin + '"/>' +
        '<circle cx="100" cy="94" r="38" fill="' + skin + '"/>' +
        (opts.longHair || opts.bun ? '<path d="M62 84 Q80 62 100 66 Q120 62 138 84 Q124 54 100 54 Q76 54 62 84Z" fill="' + hair + '"/>' : '') +
        topi +
        beard +
        '<circle cx="84" cy="94" r="5" fill="#24303C"/>' +
        '<circle cx="116" cy="94" r="5" fill="#24303C"/>' +
        '<circle cx="86" cy="92" r="1.8" fill="#FFF"/>' +
        '<circle cx="118" cy="92" r="1.8" fill="#FFF"/>' +
        '<circle cx="72" cy="105" r="6" fill="#FF8FA3" opacity="0.5"/>' +
        '<circle cx="128" cy="105" r="6" fill="#FF8FA3" opacity="0.5"/>' +
        bindi +
        mustache +
        '<path d="M86 112 Q100 124 114 112" stroke="#5A2A27" stroke-width="4.5" stroke-linecap="round" fill="none"/>' +
        glasses +
        heart +
      '</g>',
      bg
    );
  }

  var ILLUSTRATIONS = {
    /* -------------------- FAMILY -------------------- */
    amma: personSvg({ bg: '#FFE8EE', skin: '#D79A6B', hair: '#261C1A', outfit: '#E63946', accent: '#FFB703', longHair: true, bindi: true, dupatta: true, heart: true }),
    abba: personSvg({ bg: '#E3F6F5', skin: '#CC8B5E', hair: '#241E1D', outfit: '#0F9D8A', mustache: true, glasses: true }),
    dadu: personSvg({ bg: '#EEF2FF', skin: '#CFA07A', hair: '#DCE2E8', outfit: '#3B82F6', beard: true, glasses: true, topi: true }),
    dadi: personSvg({ bg: '#FFF0E6', skin: '#D4A37E', hair: '#DCE2E8', outfit: '#9333EA', accent: '#FDE047', bun: true, glasses: true, dupatta: true }),
    nanu: personSvg({ bg: '#E8FAF0', skin: '#C8926A', hair: '#CFD8DF', outfit: '#10B981', mustache: true, glasses: true }),
    nani: personSvg({ bg: '#FFF6D6', skin: '#D8A27A', hair: '#D9E1E8', outfit: '#F97316', accent: '#0F9D8A', bun: true, bindi: true, dupatta: true }),
    apu: personSvg({ bg: '#F3E8FF', skin: '#D99E72', hair: '#261C1A', outfit: '#EC4899', accent: '#38BDF8', longHair: true, child: true }),
    bhaiya: personSvg({ bg: '#E0F2FE', skin: '#D39669', hair: '#261C1A', outfit: '#F59E0B', child: true }),

    /* -------------------- GREETINGS & POLITE -------------------- */
    salam: svg(
      '<circle cx="100" cy="86" r="36" fill="#D99B6C"/>' +
      '<path d="M64 80 Q100 44 136 80 Q120 56 100 58 Q80 56 64 80Z" fill="#261C1A"/>' +
      '<circle cx="86" cy="84" r="4.8" fill="#24303C"/><circle cx="114" cy="84" r="4.8" fill="#24303C"/>' +
      '<path d="M86 100 Q100 112 114 100" stroke="#5A2A27" stroke-width="4.5" stroke-linecap="round" fill="none"/>' +
      '<path d="M56 172 Q62 128 100 128 Q138 128 144 172Z" fill="#0F9D8A"/>' +
      '<g transform="translate(132,76) rotate(14)">' +
        '<rect x="0" y="14" width="26" height="32" rx="12" fill="#D99B6C"/>' +
        '<rect x="2" y="-2" width="7" height="22" rx="3.5" fill="#D99B6C"/>' +
        '<rect x="10" y="-6" width="7" height="24" rx="3.5" fill="#D99B6C"/>' +
        '<rect x="18" y="-2" width="7" height="22" rx="3.5" fill="#D99B6C"/>' +
      '</g>' +
      '<path d="M158 58 Q170 68 164 82" stroke="#FFB703" stroke-width="5" stroke-linecap="round" fill="none"/>' +
      '<path d="M168 50 Q183 64 175 84" stroke="#FFB703" stroke-width="5" stroke-linecap="round" fill="none"/>',
      '#E6F8F5'
    ),
    nomoshkar: svg(
      '<circle cx="100" cy="78" r="34" fill="#D99B6C"/>' +
      '<path d="M66 72 Q100 38 134 72Z" fill="#261C1A"/>' +
      '<circle cx="88" cy="76" r="4.5" fill="#24303C"/><circle cx="112" cy="76" r="4.5" fill="#24303C"/>' +
      '<path d="M88 92 Q100 102 112 92" stroke="#5A2A27" stroke-width="4" stroke-linecap="round" fill="none"/>' +
      '<path d="M54 174 Q60 124 100 124 Q140 124 146 174Z" fill="#FF6B57"/>' +
      '<path d="M88 152 L98 112 Q100 106 102 112 L112 152 Q100 160 88 152Z" fill="#E6AD80" stroke="#B87A4E" stroke-width="3"/>' +
      '<line x1="100" y1="112" x2="100" y2="155" stroke="#B87A4E" stroke-width="3"/>',
      '#FFF1E6'
    ),
    bhalo: svg(
      '<circle cx="100" cy="100" r="62" fill="#FFD166"/>' +
      '<circle cx="78" cy="88" r="7" fill="#24303C"/>' +
      '<circle cx="122" cy="88" r="7" fill="#24303C"/>' +
      '<circle cx="66" cy="104" r="9" fill="#FF8FA3" opacity="0.6"/>' +
      '<circle cx="134" cy="104" r="9" fill="#FF8FA3" opacity="0.6"/>' +
      '<path d="M72 110 Q100 140 128 110" stroke="#24303C" stroke-width="7" stroke-linecap="round" fill="none"/>' +
      '<path d="M148 64 L154 50 L160 64 L174 68 L160 74 L154 88 L148 74 L134 68Z" fill="#0F9D8A"/>',
      '#E8FAF0'
    ),
    dhonnobad: svg(
      '<path d="M100 156 C52 124 44 86 64 68 C78 55 94 64 100 76 C106 64 122 55 136 68 C156 86 148 124 100 156Z" fill="#FF6B57"/>' +
      '<path d="M100 138 C68 116 62 92 75 80 C84 72 95 78 100 86 C105 78 116 72 125 80 C138 92 132 116 100 138Z" fill="#FF9283"/>' +
      '<circle cx="52" cy="54" r="8" fill="#FFB703"/>' +
      '<circle cx="152" cy="58" r="6" fill="#0F9D8A"/>' +
      '<circle cx="144" cy="146" r="8" fill="#8B5CF6"/>',
      '#FFF0EE'
    ),
    biday: svg(
      '<circle cx="100" cy="106" r="46" fill="#FFE0B2"/>' +
      '<g transform="translate(66,46)">' +
        '<rect x="14" y="42" width="44" height="52" rx="20" fill="#F4B183"/>' +
        '<rect x="12" y="10" width="11" height="42" rx="5.5" fill="#F4B183"/>' +
        '<rect x="25" y="2" width="11" height="46" rx="5.5" fill="#F4B183"/>' +
        '<rect x="38" y="6" width="11" height="44" rx="5.5" fill="#F4B183"/>' +
        '<rect x="50" y="18" width="10" height="36" rx="5" fill="#F4B183"/>' +
        '<rect x="-2" y="48" width="22" height="12" rx="6" transform="rotate(-35 8 54)" fill="#F4B183"/>' +
      '</g>' +
      '<path d="M44 68 Q34 52 48 40" stroke="#0F9D8A" stroke-width="6" stroke-linecap="round" fill="none"/>' +
      '<path d="M156 68 Q166 52 152 40" stroke="#0F9D8A" stroke-width="6" stroke-linecap="round" fill="none"/>',
      '#E0F2FE'
    ),
    haa: svg(
      '<circle cx="100" cy="100" r="64" fill="#2EB872"/>' +
      '<path d="M68 102 L92 126 L136 74" stroke="#FFFFFF" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
      '#E4F8EE'
    ),
    na: svg(
      '<circle cx="100" cy="100" r="64" fill="#FF6B57"/>' +
      '<path d="M74 74 L126 126 M126 74 L74 126" stroke="#FFFFFF" stroke-width="16" stroke-linecap="round" fill="none"/>',
      '#FFEAE7'
    ),

    /* -------------------- YUMMY FOOD -------------------- */
    pani: svg(
      '<path d="M68 62 L78 158 Q100 168 122 158 L132 62Z" fill="#E0F7FF" stroke="#0EA5E9" stroke-width="6" stroke-linejoin="round"/>' +
      '<path d="M73 96 Q100 88 127 96 L121 154 Q100 162 79 154Z" fill="#38BDF8"/>' +
      '<ellipse cx="100" cy="62" rx="32" ry="8" fill="#BAE6FD" stroke="#0EA5E9" stroke-width="5"/>' +
      '<path d="M100 28 C100 28 114 44 114 52 C114 59 108 64 100 64 C92 64 86 59 86 52 C86 44 100 28 100 28Z" fill="#0EA5E9"/>',
      '#E6F7FF'
    ),
    bhat: svg(
      '<path d="M48 112 Q100 62 152 112Z" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="4"/>' +
      '<circle cx="78" cy="96" r="6" fill="#F1F5F9"/><circle cx="96" cy="86" r="6" fill="#F1F5F9"/><circle cx="116" cy="94" r="6" fill="#F1F5F9"/><circle cx="102" cy="102" r="5" fill="#F1F5F9"/>' +
      '<path d="M42 110 L158 110 Q152 162 100 162 Q48 162 42 110Z" fill="#FF6B57"/>' +
      '<rect x="74" y="156" width="52" height="10" rx="5" fill="#DC4B38"/>' +
      '<path d="M84 62 Q78 48 86 38 M102 58 Q96 44 104 34 M120 62 Q114 48 122 38" stroke="#CBD5E1" stroke-width="4.5" stroke-linecap="round" fill="none"/>',
      '#FFF3E8'
    ),
    aam: svg(
      '<path d="M106 46 Q124 30 144 40 Q126 56 108 54Z" fill="#2EB872"/>' +
      '<path d="M104 42 L100 58" stroke="#78350F" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M100 54 C138 54 152 94 138 134 C126 164 90 170 72 152 C52 132 58 76 100 54Z" fill="#FFB703"/>' +
      '<path d="M100 54 C128 56 142 84 134 114 C118 90 100 78 80 78 C84 64 92 54 100 54Z" fill="#FB8500" opacity="0.65"/>' +
      '<ellipse cx="84" cy="98" rx="9" ry="18" transform="rotate(-18 84 98)" fill="#FFE599" opacity="0.7"/>',
      '#FFF8DC'
    ),
    kola: svg(
      '<path d="M56 138 C78 160 132 152 150 96 C158 72 150 52 142 46 C140 62 128 112 72 126 C62 128 52 132 56 138Z" fill="#FACC15" stroke="#EAB308" stroke-width="4"/>' +
      '<path d="M138 42 L148 48 L142 56 L134 50Z" fill="#78350F"/>' +
      '<path d="M84 134 Q124 126 140 84" stroke="#FEF08A" stroke-width="6" stroke-linecap="round" fill="none"/>',
      '#FEFCE8'
    ),
    mishti: svg(
      '<ellipse cx="100" cy="144" rx="64" ry="20" fill="#E2E8F0"/>' +
      '<ellipse cx="100" cy="140" rx="58" ry="16" fill="#FFFFFF"/>' +
      '<circle cx="76" cy="126" r="22" fill="#FDE68A" stroke="#F59E0B" stroke-width="3"/>' +
      '<circle cx="124" cy="126" r="22" fill="#F97316" stroke="#C2410C" stroke-width="3"/>' +
      '<circle cx="100" cy="98" r="23" fill="#FFFBEB" stroke="#F59E0B" stroke-width="3"/>' +
      '<circle cx="100" cy="86" r="4" fill="#2EB872"/><circle cx="76" cy="116" r="4" fill="#FF6B57"/><circle cx="124" cy="116" r="4" fill="#2EB872"/>',
      '#FFF1F2'
    ),
    dudh: svg(
      '<rect x="70" y="64" width="60" height="96" rx="14" fill="#FFFFFF" stroke="#94A3B8" stroke-width="5"/>' +
      '<path d="M76 64 L82 44 L118 44 L124 64Z" fill="#38BDF8"/>' +
      '<rect x="78" y="36" width="44" height="10" rx="4" fill="#0284C7"/>' +
      '<circle cx="100" cy="112" r="18" fill="#E0F2FE"/>' +
      '<path d="M100 98 C100 98 110 110 110 116 C110 122 106 126 100 126 C94 126 90 122 90 116 C90 110 100 98 100 98Z" fill="#FFFFFF"/>',
      '#EFF6FF'
    ),
    ruti: svg(
      '<circle cx="100" cy="104" r="56" fill="#F3D5A5" stroke="#D4A373" stroke-width="5"/>' +
      '<ellipse cx="82" cy="88" rx="14" ry="9" fill="#C68B59" opacity="0.65"/>' +
      '<ellipse cx="122" cy="96" rx="12" ry="8" fill="#C68B59" opacity="0.6"/>' +
      '<ellipse cx="96" cy="126" rx="16" ry="10" fill="#C68B59" opacity="0.55"/>' +
      '<circle cx="116" cy="122" r="6" fill="#A46B3E" opacity="0.55"/>',
      '#FEF7EC'
    ),
    machh: svg(
      '<path d="M144 100 L172 74 L166 100 L172 126Z" fill="#0EA5E9"/>' +
      '<path d="M40 100 C54 64 114 60 150 100 C114 140 54 136 40 100Z" fill="#38BDF8"/>' +
      '<path d="M88 70 L108 54 L112 72Z" fill="#0284C7"/>' +
      '<path d="M90 128 L108 144 L112 128Z" fill="#0284C7"/>' +
      '<circle cx="64" cy="94" r="6" fill="#FFFFFF"/><circle cx="63" cy="94" r="3.5" fill="#1E293B"/>' +
      '<path d="M88 86 Q96 100 88 114 M108 82 Q116 100 108 118 M126 88 Q132 100 126 112" stroke="#E0F2FE" stroke-width="4" stroke-linecap="round" fill="none"/>',
      '#E0F7FA'
    ),

    /* -------------------- BANGLADESH TRIP -------------------- */
    biman: svg(
      '<g transform="rotate(-14 100 100)">' +
        '<path d="M36 104 L88 94 L114 50 L132 54 L116 94 L160 92 Q174 94 174 104 Q174 114 160 116 L116 116 L132 152 L114 156 L88 116 L46 116 L32 132 L22 128 L32 106 L22 86 L32 82Z" fill="#FFFFFF" stroke="#0F9D8A" stroke-width="5" stroke-linejoin="round"/>' +
        '<circle cx="144" cy="103" r="5" fill="#38BDF8"/>' +
        '<circle cx="128" cy="103" r="4" fill="#38BDF8"/>' +
        '<circle cx="114" cy="103" r="4" fill="#38BDF8"/>' +
        '<circle cx="38" cy="104" r="6" fill="#E63946"/>' +
      '</g>',
      '#E0F2FE'
    ),
    rickshaw: svg(
      '<circle cx="64" cy="144" r="22" fill="none" stroke="#334155" stroke-width="7"/>' +
      '<circle cx="142" cy="144" r="22" fill="none" stroke="#334155" stroke-width="7"/>' +
      '<circle cx="64" cy="144" r="6" fill="#FFB703"/><circle cx="142" cy="144" r="6" fill="#FFB703"/>' +
      '<path d="M96 126 L154 126 L148 92 Q144 62 114 62 L92 62 L96 126Z" fill="#FF6B57"/>' +
      '<path d="M92 62 Q132 48 156 84 L148 92 Q126 70 92 78Z" fill="#FFB703"/>' +
      '<rect x="98" y="96" width="44" height="24" rx="6" fill="#0F9D8A"/>' +
      '<circle cx="112" cy="108" r="5" fill="#FFE066"/><circle cx="128" cy="108" r="5" fill="#FFE066"/>' +
      '<path d="M64 144 L82 106 L100 126 M74 96 L90 96" stroke="#1E293B" stroke-width="6" stroke-linecap="round" fill="none"/>',
      '#FFF3D6'
    ),
    nouka: svg(
      '<path d="M32 138 Q66 128 100 138 Q134 148 168 138 L168 168 Q100 182 32 168Z" fill="#38BDF8" opacity="0.5"/>' +
      '<path d="M36 126 Q100 162 164 126 Q142 146 100 146 Q58 146 36 126Z" fill="#92400E"/>' +
      '<path d="M64 126 Q100 76 136 126Z" fill="#F59E0B" stroke="#B45309" stroke-width="4"/>' +
      '<path d="M84 126 Q100 92 116 126" stroke="#FEF3C7" stroke-width="4" fill="none"/>' +
      '<line x1="146" y1="112" x2="128" y2="152" stroke="#78350F" stroke-width="6" stroke-linecap="round"/>',
      '#E0F7FA'
    ),
    gari: svg(
      '<path d="M44 114 L62 78 Q68 70 80 70 L122 70 Q134 70 140 78 L156 114Z" fill="#FF6B57"/>' +
      '<rect x="34" y="108" width="132" height="34" rx="14" fill="#FF6B57"/>' +
      '<path d="M66 82 L94 82 L94 106 L56 106Z" fill="#BAE6FD"/>' +
      '<path d="M104 82 L132 82 L142 106 L104 106Z" fill="#BAE6FD"/>' +
      '<circle cx="66" cy="144" r="18" fill="#1E293B"/><circle cx="66" cy="144" r="8" fill="#E2E8F0"/>' +
      '<circle cx="134" cy="144" r="18" fill="#1E293B"/><circle cx="134" cy="144" r="8" fill="#E2E8F0"/>' +
      '<circle cx="158" cy="122" r="6" fill="#FFE066"/>',
      '#FFF1EE'
    ),
    bari: svg(
      '<polygon points="100,40 38,94 162,94" fill="#FF6B57"/>' +
      '<rect x="52" y="94" width="96" height="68" rx="6" fill="#FFE8B6"/>' +
      '<rect x="86" y="118" width="28" height="44" rx="6" fill="#0F9D8A"/>' +
      '<circle cx="108" cy="140" r="3" fill="#FFB703"/>' +
      '<rect x="60" y="106" width="18" height="18" rx="4" fill="#7DD3FC"/>' +
      '<rect x="122" y="106" width="18" height="18" rx="4" fill="#7DD3FC"/>',
      '#E8FAF0'
    ),
    brishti: svg(
      '<path d="M56 108 Q40 108 40 92 Q40 76 56 76 Q62 54 88 54 Q114 54 122 72 Q148 70 154 90 Q158 108 138 108Z" fill="#94A3B8"/>' +
      '<path d="M68 124 L60 144 M94 124 L86 148 M120 124 L112 144 M140 124 L134 140" stroke="#0EA5E9" stroke-width="7" stroke-linecap="round"/>',
      '#EFF6FF'
    ),

    /* -------------------- ANIMALS & NATURE -------------------- */
    bagh: svg(
      '<circle cx="62" cy="64" r="18" fill="#F97316"/><circle cx="62" cy="64" r="10" fill="#FED7AA"/>' +
      '<circle cx="138" cy="64" r="18" fill="#F97316"/><circle cx="138" cy="64" r="10" fill="#FED7AA"/>' +
      '<circle cx="100" cy="104" r="50" fill="#FB923C"/>' +
      '<path d="M88 58 L94 74 M100 54 L100 72 M112 58 L106 74" stroke="#1E293B" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M54 96 L70 100 M54 110 L70 110 M146 96 L130 100 M146 110 L130 110" stroke="#1E293B" stroke-width="5" stroke-linecap="round"/>' +
      '<ellipse cx="100" cy="122" rx="22" ry="18" fill="#FFF7ED"/>' +
      '<circle cx="82" cy="96" r="6" fill="#1E293B"/><circle cx="118" cy="96" r="6" fill="#1E293B"/>' +
      '<polygon points="100,110 92,120 108,120" fill="#EA580C"/>' +
      '<path d="M90 128 Q100 136 110 128" stroke="#1E293B" stroke-width="4" stroke-linecap="round" fill="none"/>',
      '#FFF3E0'
    ),
    biral: svg(
      '<polygon points="56,88 64,46 92,70" fill="#F4A261"/>' +
      '<polygon points="144,88 136,46 108,70" fill="#F4A261"/>' +
      '<polygon points="64,80 68,58 84,72" fill="#FBCFE8"/>' +
      '<polygon points="136,80 132,58 116,72" fill="#FBCFE8"/>' +
      '<circle cx="100" cy="108" r="46" fill="#F4A261"/>' +
      '<circle cx="82" cy="102" r="6" fill="#1E293B"/><circle cx="118" cy="102" r="6" fill="#1E293B"/>' +
      '<polygon points="100,112 94,120 106,120" fill="#EC4899"/>' +
      '<path d="M90 126 Q100 134 110 126" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round" fill="none"/>' +
      '<path d="M46 110 L70 114 M46 122 L70 120 M154 110 L130 114 M154 122 L130 120" stroke="#78350F" stroke-width="3.5" stroke-linecap="round"/>',
      '#FEF3C7'
    ),
    kukur: svg(
      '<ellipse cx="52" cy="102" rx="18" ry="34" transform="rotate(14 52 102)" fill="#92400E"/>' +
      '<ellipse cx="148" cy="102" rx="18" ry="34" transform="rotate(-14 148 102)" fill="#92400E"/>' +
      '<circle cx="100" cy="104" r="46" fill="#D97706"/>' +
      '<ellipse cx="100" cy="122" rx="22" ry="18" fill="#FEF3C7"/>' +
      '<circle cx="82" cy="96" r="6" fill="#1E293B"/><circle cx="118" cy="96" r="6" fill="#1E293B"/>' +
      '<ellipse cx="100" cy="112" rx="9" ry="7" fill="#1E293B"/>' +
      '<path d="M92 128 Q100 142 108 128" fill="#FB7185"/>',
      '#FFF7ED'
    ),
    pakhi: svg(
      '<ellipse cx="104" cy="114" rx="42" ry="34" fill="#2EB872"/>' +
      '<circle cx="76" cy="84" r="26" fill="#2EB872"/>' +
      '<polygon points="52,84 34,92 52,98" fill="#F59E0B"/>' +
      '<circle cx="70" cy="80" r="5" fill="#1E293B"/><circle cx="71" cy="78" r="2" fill="#FFF"/>' +
      '<path d="M98 104 Q134 94 142 120 Q114 134 98 104Z" fill="#15803D"/>' +
      '<path d="M142 114 L168 102 L156 124Z" fill="#15803D"/>' +
      '<path d="M94 146 L94 164 M112 146 L112 164" stroke="#F59E0B" stroke-width="5" stroke-linecap="round"/>',
      '#E8FAF0'
    ),
    shapla: svg(
      '<ellipse cx="100" cy="144" rx="64" ry="18" fill="#2EB872"/>' +
      '<path d="M100 144 L138 156 L154 144Z" fill="#E0F7FA"/>' +
      '<path d="M100 54 C118 82 118 118 100 136 C82 118 82 82 100 54Z" fill="#FFFFFF" stroke="#F472B6" stroke-width="4"/>' +
      '<path d="M62 78 C88 86 102 112 96 136 C70 126 56 102 62 78Z" fill="#FCE7F3" stroke="#F472B6" stroke-width="4"/>' +
      '<path d="M138 78 C112 86 98 112 104 136 C130 126 144 102 138 78Z" fill="#FCE7F3" stroke="#F472B6" stroke-width="4"/>' +
      '<circle cx="100" cy="116" r="10" fill="#FACC15"/>',
      '#E0F7FA'
    ),
    gach: svg(
      '<rect x="88" y="108" width="24" height="58" rx="8" fill="#92400E"/>' +
      '<circle cx="100" cy="76" r="36" fill="#2EB872"/>' +
      '<circle cx="70" cy="96" r="28" fill="#22C55E"/>' +
      '<circle cx="130" cy="96" r="28" fill="#22C55E"/>' +
      '<circle cx="84" cy="74" r="6" fill="#FFB703"/><circle cx="118" cy="86" r="6" fill="#FFB703"/>',
      '#ECFDF5'
    ),
    chad: svg(
      '<path d="M120 44 C80 48 54 84 64 124 C74 160 116 172 146 148 C116 150 92 126 94 94 C96 72 106 54 120 44Z" fill="#FACC15"/>' +
      '<circle cx="136" cy="70" r="6" fill="#FEF08A"/>' +
      '<circle cx="152" cy="96" r="4" fill="#FEF08A"/>' +
      '<circle cx="122" cy="108" r="5" fill="#FEF08A"/>',
      '#1E293B'
    ),

    /* -------------------- FEELINGS & NEEDS -------------------- */
    khida: svg(
      '<circle cx="100" cy="104" r="50" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="6"/>' +
      '<circle cx="100" cy="104" r="34" fill="#FEF3C7"/>' +
      '<path d="M40 66 L40 142 M32 66 L32 90 Q36 96 40 90 M48 66 L48 90 Q44 96 40 90" stroke="#64748B" stroke-width="5" stroke-linecap="round" fill="none"/>' +
      '<path d="M160 66 L160 142" stroke="#64748B" stroke-width="6" stroke-linecap="round"/>' +
      '<ellipse cx="160" cy="76" rx="10" ry="15" fill="#64748B"/>' +
      '<path d="M84 102 Q100 120 116 102" stroke="#F97316" stroke-width="6" stroke-linecap="round" fill="none"/>',
      '#FFF3E0'
    ),
    pipasha: svg(
      '<path d="M100 36 C100 36 144 86 144 118 C144 144 124 164 100 164 C76 164 56 144 56 118 C56 86 100 36 100 36Z" fill="#38BDF8"/>' +
      '<path d="M82 114 Q84 134 96 142" stroke="#E0F2FE" stroke-width="7" stroke-linecap="round" fill="none"/>' +
      '<circle cx="88" cy="106" r="5" fill="#1E293B"/><circle cx="112" cy="106" r="5" fill="#1E293B"/>' +
      '<path d="M90 122 Q100 130 110 122" stroke="#1E293B" stroke-width="4" stroke-linecap="round" fill="none"/>',
      '#E0F7FF'
    ),
    ghum: svg(
      '<circle cx="100" cy="108" r="52" fill="#A78BFA"/>' +
      '<path d="M72 104 Q82 114 92 104 M108 104 Q118 114 128 104" stroke="#FFFFFF" stroke-width="5.5" stroke-linecap="round" fill="none"/>' +
      '<circle cx="100" cy="126" r="7" fill="#FFFFFF"/>' +
      '<text x="132" y="68" fill="#6D28D9" font-size="28" font-weight="700" font-family="Fredoka, sans-serif">Z</text>' +
      '<text x="150" y="48" fill="#8B5CF6" font-size="20" font-weight="700" font-family="Fredoka, sans-serif">z</text>',
      '#F3E8FF'
    ),
    khushi: svg(
      '<circle cx="100" cy="100" r="58" fill="#FDE047"/>' +
      '<path d="M72 88 Q82 76 92 88 M108 88 Q118 76 128 88" stroke="#1E293B" stroke-width="6" stroke-linecap="round" fill="none"/>' +
      '<path d="M72 108 Q100 142 128 108 Z" fill="#FF6B57"/>' +
      '<circle cx="64" cy="104" r="8" fill="#FB7185" opacity="0.5"/>' +
      '<circle cx="136" cy="104" r="8" fill="#FB7185" opacity="0.5"/>',
      '#FEFCE8'
    ),
    khela: svg(
      '<circle cx="100" cy="100" r="54" fill="#FFFFFF" stroke="#1E293B" stroke-width="5"/>' +
      '<polygon points="100,74 122,90 114,116 86,116 78,90" fill="#1E293B"/>' +
      '<path d="M100 74 L100 46 M122 90 L148 80 M114 116 L132 142 M86 116 L68 142 M78 90 L52 80" stroke="#1E293B" stroke-width="4.5"/>' +
      '<circle cx="100" cy="100" r="54" fill="none" stroke="#0F9D8A" stroke-width="6" stroke-dasharray="14 14"/>',
      '#E6F8F5'
    ),
    bhalobashi: svg(
      '<path d="M100 160 C46 124 38 82 62 62 C78 48 94 58 100 72 C106 58 122 48 138 62 C162 82 154 124 100 160Z" fill="#EC4899"/>' +
      '<circle cx="82" cy="96" r="5.5" fill="#FFFFFF"/><circle cx="118" cy="96" r="5.5" fill="#FFFFFF"/>' +
      '<path d="M86 114 Q100 126 114 114" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" fill="none"/>',
      '#FDF2F8'
    ),

    /* -------------------- EXTRA PROFILE AVATARS -------------------- */
    elephant: svg(
      '<circle cx="52" cy="102" r="28" fill="#94A3B8"/><circle cx="52" cy="102" r="18" fill="#FBCFE8"/>' +
      '<circle cx="148" cy="102" r="28" fill="#94A3B8"/><circle cx="148" cy="102" r="18" fill="#FBCFE8"/>' +
      '<circle cx="100" cy="98" r="44" fill="#94A3B8"/>' +
      '<path d="M90 112 Q90 154 114 152 Q122 150 118 140 Q106 140 108 112Z" fill="#94A3B8"/>' +
      '<circle cx="84" cy="92" r="5.5" fill="#1E293B"/><circle cx="116" cy="92" r="5.5" fill="#1E293B"/>',
      '#F1F5F9'
    ),
    star: svg(
      '<polygon points="100,32 120,76 168,82 132,114 142,162 100,138 58,162 68,114 32,82 80,76" fill="#FFB703" stroke="#F59E0B" stroke-width="5" stroke-linejoin="round"/>' +
      '<circle cx="86" cy="98" r="5.5" fill="#1E293B"/><circle cx="114" cy="98" r="5.5" fill="#1E293B"/>' +
      '<path d="M88 114 Q100 124 112 114" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round" fill="none"/>',
      '#FFF8DC'
    )
  };

  window.BanglaApp.AVATARS = [
    { id: 'bagh', label: 'Tiger Cub' },
    { id: 'aam', label: 'Mango' },
    { id: 'rickshaw', label: 'Rickshaw' },
    { id: 'shapla', label: 'Water Lily' },
    { id: 'elephant', label: 'Elephant' },
    { id: 'pakhi', label: 'Parrot' },
    { id: 'nouka', label: 'River Boat' },
    { id: 'star', label: 'Happy Star' }
  ];

  window.BanglaApp.PROFILE_COLORS = [
    '#0F9D8A',
    '#FF6B57',
    '#FFB703',
    '#8B5CF6',
    '#2EB872',
    '#0EA5E9'
  ];

  window.BanglaApp.getIllustration = function (key) {
    return ILLUSTRATIONS[key] || ILLUSTRATIONS.star;
  };
})();
