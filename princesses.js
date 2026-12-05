// 原創童話公主系列 (1000x750)：全部都是原創角色，風格溫暖可愛
// 用共用零件組合出不同髮型、禮服與場景，所有區塊都是封閉形狀，方便「不塗出去」與油漆桶填色

(function () {
  const W = (inner) => `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 750">
        <g stroke="#1E1B18" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="#FFFFFF">
          ${inner}
        </g>
      </svg>
    `;

  const T = (x, y, inner, flip) =>
    `<g transform="translate(${x} ${y})${flip ? ' scale(-1 1)' : ''}">${inner}</g>`;

  // ---------- 小零件 ----------
  function starPts(cx, cy, R) {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? R : R * 0.45;
      const a = (Math.PI / 5) * i - Math.PI / 2;
      pts.push(`${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`);
    }
    return pts.join(' ');
  }
  const star = (cx, cy, R) => `<polygon points="${starPts(cx, cy, R)}"/>`;

  function flower(cx, cy, r) {
    let s = '';
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i;
      s += `<circle cx="${(cx + Math.cos(a) * r * 0.85).toFixed(1)}" cy="${(cy + Math.sin(a) * r * 0.85).toFixed(1)}" r="${(r * 0.55).toFixed(1)}"/>`;
    }
    return s + `<circle cx="${cx}" cy="${cy}" r="${(r * 0.45).toFixed(1)}"/>`;
  }

  const leaf = (cx, cy, rot, len = 34) =>
    `<path transform="rotate(${rot} ${cx} ${cy})" d="M ${cx} ${cy - len} Q ${cx + len * 0.7} ${cy} ${cx} ${cy + len} Q ${cx - len * 0.7} ${cy} ${cx} ${cy - len} Z"/>`;

  const heart = (cx, cy, s) =>
    `<path d="M ${cx} ${cy + s * 0.9} C ${cx - s * 1.6} ${cy - s * 0.1}, ${cx - s * 0.7} ${cy - s * 1.2}, ${cx} ${cy - s * 0.4} C ${cx + s * 0.7} ${cy - s * 1.2}, ${cx + s * 1.6} ${cy - s * 0.1}, ${cx} ${cy + s * 0.9} Z"/>`;

  const butterfly = (x, y) => T(x, y, `
    <path d="M 0 0 Q -60 -75 -78 -28 Q -72 14 0 0 Z"/>
    <path d="M 0 0 Q 60 -75 78 -28 Q 72 14 0 0 Z"/>
    <path d="M 0 6 Q -58 14 -50 58 Q -18 62 0 6 Z"/>
    <path d="M 0 6 Q 58 14 50 58 Q 18 62 0 6 Z"/>
    <circle cx="-46" cy="-24" r="10"/><circle cx="46" cy="-24" r="10"/>
    <ellipse cx="0" cy="6" rx="7" ry="30"/>
    <path d="M 0 -22 Q -10 -46 -22 -52 M 0 -22 Q 10 -46 22 -52" fill="none"/>`);

  const lantern = (x, y) => T(x, y, `
    <path d="M 0 -62 L 0 -92" fill="none"/>
    <rect x="-30" y="-62" width="60" height="14" rx="5"/>
    <path d="M -30 -48 Q -50 0 -30 48 L 30 48 Q 50 0 30 -48 Z"/>
    <path d="M -14 -48 Q -26 0 -14 48 M 14 -48 Q 26 0 14 48" fill="none"/>
    <rect x="-30" y="48" width="60" height="14" rx="5"/>
    <path d="M 0 62 L 0 84" fill="none"/>
    <circle cx="0" cy="92" r="8"/>`);

  const bird = (x, y, flip) => T(x, y, `
    <path d="M -38 8 L -88 -8 L -80 26 Z"/>
    <ellipse cx="0" cy="0" rx="46" ry="32"/>
    <circle cx="38" cy="-26" r="25"/>
    <polygon points="60,-32 86,-22 60,-14"/>
    <circle cx="46" cy="-31" r="4.5" fill="#1E1B18"/>
    <ellipse cx="-6" cy="4" rx="27" ry="16" transform="rotate(-20 -6 4)"/>
    <path d="M -8 32 L -8 48 M 10 32 L 10 48" fill="none"/>`, flip);

  const cloud = (x, y) => T(x, y, `
    <path d="M -62 22 Q -84 22 -78 0 Q -72 -22 -46 -18 Q -40 -48 -4 -44 Q 28 -46 38 -20 Q 74 -22 74 6 Q 74 22 52 22 Z"/>`);

  const castle = (x, y) => T(x, y, `
    <rect x="-95" y="-60" width="42" height="120"/>
    <polygon points="-100,-60 -74,-112 -48,-60"/>
    <rect x="53" y="-60" width="42" height="120"/>
    <polygon points="48,-60 74,-112 100,-60"/>
    <rect x="-38" y="-95" width="76" height="155"/>
    <polygon points="-46,-95 0,-155 46,-95"/>
    <path d="M -16 60 L -16 18 Q 0 -4 16 18 L 16 60 Z"/>
    <circle cx="0" cy="-55" r="13"/>
    <circle cx="-74" cy="-20" r="9"/><circle cx="74" cy="-20" r="9"/>
    <path d="M 0 -155 L 0 -185" fill="none"/>
    <polygon points="0,-185 28,-175 0,-165"/>`);

  const tree = (x, y) => T(x, y, `
    <rect x="-20" y="0" width="40" height="170"/>
    <circle cx="-40" cy="-10" r="52"/>
    <circle cx="40" cy="-10" r="52"/>
    <circle cx="0" cy="-55" r="58"/>`);

  const pillar = (x) => `
    <rect x="${x}" y="190" width="100" height="450"/>
    <path d="M ${x + 33} 190 L ${x + 33} 640 M ${x + 67} 190 L ${x + 67} 640" fill="none"/>
    <rect x="${x - 14}" y="150" width="128" height="40" rx="8"/>
    <rect x="${x - 14}" y="640" width="128" height="44" rx="8"/>`;

  const lollipop = (x, y, r) => `
    <rect x="${x - 9}" y="${y + r - 6}" width="18" height="${720 - (y + r)}" rx="7"/>
    <circle cx="${x}" cy="${y}" r="${r}"/>
    <circle cx="${x}" cy="${y}" r="${(r * 0.68).toFixed(0)}"/>
    <circle cx="${x}" cy="${y}" r="${(r * 0.34).toFixed(0)}"/>`;

  const cupcake = (x, y) => T(x, y, `
    <path d="M -42 0 L -32 62 L 32 62 L 42 0 Z"/>
    <path d="M -14 0 L -11 62 M 14 0 L 11 62" fill="none"/>
    <path d="M -52 0 Q -62 -26 -32 -32 Q -30 -58 0 -58 Q 30 -58 32 -32 Q 62 -26 52 0 Z"/>
    <circle cx="0" cy="-70" r="13"/>`);

  const candy = (x, y) => T(x, y, `
    <polygon points="-34,0 -78,-26 -78,26"/>
    <polygon points="34,0 78,-26 78,26"/>
    <ellipse cx="0" cy="0" rx="42" ry="32"/>
    <path d="M -14 -30 Q 4 0 -14 30" fill="none"/>`);

  const grassTuft = (x, y) => T(x, y, `<path d="M -22 0 Q -18 -26 -30 -42 Q -6 -28 0 -50 Q 6 -28 30 -42 Q 18 -26 22 0 Z"/>`);

  // ---------- 公主身體零件 ----------
  function hairBack(style) {
    const base = `<circle cx="500" cy="215" r="108"/>`;
    switch (style) {
      case 'long':
        return `<path d="M 400 190 Q 318 300 330 470 Q 340 520 400 505 L 600 505 Q 660 520 670 470 Q 682 300 600 190 Z"/>` + base;
      case 'braid':
        return base +
          [[385, 292], [374, 346], [368, 400]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="${28 - i * 2}" ry="30"/>`).join('') +
          [[615, 292], [626, 346], [632, 400]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="${28 - i * 2}" ry="30"/>`).join('') +
          `<circle cx="366" cy="440" r="14"/><circle cx="634" cy="440" r="14"/>`;
      case 'buns':
        return `<circle cx="380" cy="238" r="46"/><circle cx="620" cy="238" r="46"/>` + base +
          `<circle cx="380" cy="238" r="16"/><circle cx="620" cy="238" r="16"/>`;
      case 'ponytail':
        return `<path d="M 575 140 Q 710 100 745 230 Q 765 340 700 410 Q 668 345 672 270 Q 650 200 588 195 Z"/>` + base +
          `<circle cx="652" cy="168" r="14"/>`;
      case 'curly':
        return [[400, 170], [376, 232], [392, 296], [600, 170], [624, 232], [608, 296], [450, 118], [500, 104], [550, 118]]
          .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="40"/>`).join('') + base;
      default:
        return base;
    }
  }

  function dress(style, trim) {
    const hemWave = `<path d="M 315 620 Q 380 590 435 630 Q 500 590 565 630 Q 620 590 685 620" fill="none"/>`;
    let skirt;
    if (style === 'tiered') {
      skirt = `
        <path d="M 400 470 Q 290 560 250 680 Q 500 725 750 680 Q 710 560 600 470 Z"/>
        <path d="M 410 420 Q 335 500 310 585 Q 500 625 690 585 Q 665 500 590 420 Z"/>
        <path d="M 418 395 Q 370 440 355 492 Q 500 528 645 492 Q 630 440 582 395 Z"/>`;
    } else {
      skirt = `
        <path d="M 415 395 Q 320 510 275 660 Q 500 700 725 660 Q 680 510 585 395 Z"/>
        ${hemWave}`;
    }
    const bodice = `
      <path d="M 415 395 Q 500 435 585 395 L 570 335 Q 500 355 430 335 Z"/>
      <path d="M 420 390 Q 500 420 580 390 Q 585 415 580 425 Q 500 450 420 425 Z"/>`;
    return skirt + bodice + (trim || '');
  }

  const arms = `
    <path d="M 428 345 Q 340 365 315 415 Q 305 435 330 442 Q 355 445 385 395 L 425 385 Z"/>
    <path d="M 572 345 Q 660 365 685 415 Q 695 435 670 442 Q 645 445 615 395 L 575 385 Z"/>
    <circle cx="425" cy="352" r="26"/><circle cx="575" cy="352" r="26"/>`;

  const neck = `<rect x="478" y="295" width="44" height="50"/>`;

  const face = `
    <circle cx="500" cy="220" r="95"/>
    <path d="M 405 205 Q 450 150 500 185 Q 550 150 595 205 Q 565 120 500 120 Q 435 120 405 205 Z"/>
    <circle cx="462" cy="224" r="14" fill="#1E1B18"/>
    <circle cx="538" cy="224" r="14" fill="#1E1B18"/>
    <circle cx="467" cy="218" r="5" stroke="none"/>
    <circle cx="543" cy="218" r="5" stroke="none"/>
    <path d="M 442 200 Q 462 188 482 200 M 518 200 Q 538 188 558 200" fill="none"/>
    <ellipse cx="435" cy="254" rx="16" ry="9"/>
    <ellipse cx="565" cy="254" rx="16" ry="9"/>
    <path d="M 474 266 Q 500 292 526 266" fill="none"/>`;

  function headwear(kind) {
    switch (kind) {
      case 'crown':
        return `<polygon points="435,135 448,70 478,108 500,55 522,108 552,70 565,135"/><circle cx="500" cy="106" r="10"/>`;
      case 'tiara':
        return `<path d="M 440 138 L 458 98 L 480 128 L 500 86 L 520 128 L 542 98 L 560 138 Z"/><circle cx="500" cy="112" r="9"/>`;
      case 'flowers':
        return flower(430, 128, 24) + flower(500, 102, 26) + flower(570, 128, 24);
      case 'leaves':
        return leaf(430, 140, -60, 30) + leaf(462, 112, -25, 32) + leaf(500, 100, 0, 34) + leaf(538, 112, 25, 32) + leaf(570, 140, 60, 30);
      case 'bow':
        return `<polygon points="500,106 440,72 440,140"/><polygon points="500,106 560,72 560,140"/><circle cx="500" cy="106" r="16"/>`;
      case 'star':
        return star(500, 88, 40);
      default:
        return '';
    }
  }

  function princess(o) {
    return hairBack(o.hair) + dress(o.dress, o.trim) + arms + neck + face + headwear(o.head);
  }

  // ---------- 8 位原創公主 ----------
  const garden = W(`
    ${[[130, 430, 46], [205, 560, 38], [870, 400, 50], [795, 565, 40]]
      .map(([x, y, r]) => `<path d="M ${x} ${y + r} L ${x} 705" fill="none"/>` + leaf(x - 24, y + r + 70, -50, 28) + leaf(x + 24, y + r + 110, 50, 28) + flower(x, y, r)).join('')}
    ${butterfly(170, 190)}${butterfly(830, 160)}
    ${princess({
      hair: 'long', dress: 'ball', head: 'flowers',
      trim: flower(440, 540, 22) + flower(560, 540, 22) + flower(500, 600, 22)
    })}
    ${butterfly(300, 90)}
  `);

  const lanterns = W(`
    <path d="M 760 70 A 52 52 0 1 0 760 174 A 40 40 0 1 1 760 70 Z"/>
    ${star(150, 80, 26)}${star(330, 60, 18)}${star(900, 60, 20)}${star(910, 300, 16)}${star(90, 330, 18)}
    ${lantern(150, 190)}${lantern(860, 150)}${lantern(205, 420)}${lantern(805, 420)}${lantern(120, 610)}${lantern(880, 620)}
    ${princess({
      hair: 'braid', dress: 'tiered', head: 'tiara',
      trim: star(500, 600, 26) + star(420, 540, 14) + star(580, 540, 14)
    })}
  `);

  const starry = W(`
    <path d="M 170 70 A 56 56 0 1 0 170 182 A 44 44 0 1 1 170 70 Z"/>
    ${star(860, 90, 36)}${star(300, 140, 22)}${star(120, 330, 24)}${star(880, 520, 28)}${star(170, 560, 26)}${star(90, 470, 16)}${star(930, 360, 18)}
    ${princess({
      hair: 'buns', dress: 'ball', head: 'star',
      trim: star(500, 520, 36) + star(420, 600, 18) + star(580, 600, 18)
    })}
    <path d="M 678 432 L 790 290" fill="none" stroke-width="10"/>
    ${star(808, 255, 52)}
    <circle cx="808" cy="255" r="14"/>
  `);

  const ball = W(`
    ${pillar(70)}${pillar(830)}
    ${heart(250, 120, 22)}${heart(750, 120, 22)}${heart(230, 330, 16)}${heart(770, 330, 16)}
    ${star(260, 560, 16)}${star(740, 560, 16)}
    ${princess({
      hair: 'curly', dress: 'tiered', head: 'crown',
      trim: heart(500, 590, 22) + heart(420, 530, 12) + heart(580, 530, 12)
    })}
  `);

  const archer = W(`
    ${tree(100, 360)}
    <rect x="745" y="470" width="30" height="230"/>
    <circle cx="810" cy="330" r="92"/>
    <circle cx="810" cy="330" r="68"/>
    <circle cx="810" cy="330" r="44"/>
    <circle cx="810" cy="330" r="20"/>
    <path d="M 810 330 L 925 262" fill="none" stroke-width="9"/>
    <polygon points="925,262 952,236 962,280"/>
    ${princess({
      hair: 'ponytail', dress: 'ball', head: 'tiara',
      trim: leaf(440, 520, -30, 28) + leaf(560, 520, 30, 28) + star(500, 575, 24)
    })}
    <path d="M 335 320 Q 205 440 335 570 Z"/>
    <path d="M 335 320 L 335 570" fill="none"/>
    <circle cx="335" cy="445" r="16"/>
  `);

  const birds = W(`
    <path d="M 1000 100 Q 880 125 790 60" fill="none" stroke-width="9"/>
    ${leaf(930, 118, 70, 26)}${leaf(860, 105, -60, 26)}${leaf(815, 76, 80, 24)}
    <path d="M 0 90 Q 90 110 170 60" fill="none" stroke-width="9"/>
    ${leaf(60, 102, 70, 24)}${leaf(130, 92, -60, 24)}
    ${bird(190, 220)}
    ${bird(830, 250, true)}
    ${bird(180, 520)}
    ${bird(840, 560, true)}
    ${princess({
      hair: 'braid', dress: 'ball', head: 'bow',
      trim: flower(440, 540, 22) + flower(560, 540, 22) + leaf(500, 600, 0, 32)
    })}
    ${bird(320, 395)}
  `);

  const candyP = W(`
    ${lollipop(145, 250, 72)}${lollipop(858, 270, 66)}
    ${cupcake(78, 600)}${cupcake(922, 610)}
    ${candy(110, 120)}${candy(900, 90)}
    ${heart(240, 100, 16)}${heart(770, 80, 16)}
    ${princess({
      hair: 'buns', dress: 'tiered', head: 'bow',
      trim: `<circle cx="450" cy="545" r="16"/><circle cx="550" cy="545" r="16"/><circle cx="500" cy="610" r="16"/>`
    })}
  `);

  const dragonP = W(`
    ${castle(150, 250)}
    ${cloud(780, 110)}${cloud(330, 70)}
    ${grassTuft(110, 700)}${grassTuft(900, 705)}
    ${princess({
      hair: 'long', dress: 'ball', head: 'crown',
      trim: heart(500, 560, 22) + flower(430, 520, 16) + flower(570, 520, 16)
    })}
    ${T(825, 600, `
      <path d="M 60 25 Q 120 40 130 -10 Q 160 30 130 72 Q 100 84 56 64 Z"/>
      <path d="M 20 -40 Q 70 -130 118 -112 Q 104 -82 124 -62 Q 90 -56 68 -34 Z"/>
      <ellipse cx="0" cy="0" rx="88" ry="62"/>
      <ellipse cx="-4" cy="14" rx="52" ry="40"/>
      <ellipse cx="-34" cy="66" rx="27" ry="14"/>
      <ellipse cx="36" cy="68" rx="27" ry="14"/>
      <polygon points="-10,-60 4,-86 18,-58"/>
      <polygon points="30,-54 46,-78 58,-48"/>
      <circle cx="-66" cy="-66" r="44"/>
      <ellipse cx="-102" cy="-56" rx="28" ry="21"/>
      <polygon points="-82,-104 -72,-142 -54,-104"/>
      <polygon points="-56,-108 -40,-138 -28,-100"/>
      <circle cx="-78" cy="-80" r="6" fill="#1E1B18"/>
      <circle cx="-112" cy="-62" r="3.5" fill="#1E1B18"/>
      <path d="M -112 -44 Q -98 -38 -84 -46" fill="none"/>`)}
  `);

  const added = [
    { id: 'garden-princess', name: '花園公主', emoji: '🌸', svg: garden },
    { id: 'lantern-princess', name: '燈籠公主', emoji: '🏮', svg: lanterns },
    { id: 'star-princess', name: '星空公主', emoji: '🌟', svg: starry },
    { id: 'ball-princess', name: '舞會公主', emoji: '💃', svg: ball },
    { id: 'archer-princess', name: '弓箭公主', emoji: '🏹', svg: archer },
    { id: 'bird-princess', name: '小鳥公主', emoji: '🐦', svg: birds },
    { id: 'candy-princess', name: '糖果公主', emoji: '🍭', svg: candyP },
    { id: 'dragon-princess', name: '小龍公主', emoji: '🐉', svg: dragonP }
  ];

  const list = window.COLORING_TEMPLATES;
  const at = list.findIndex((t) => t.id === 'blank-canvas');
  list.splice(at < 0 ? list.length : at, 0, ...added);
})();
