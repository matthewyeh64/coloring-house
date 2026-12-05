// 寫實風格公主肖像線稿 (1000x750)：真實臉部比例、細緻髮絲與華麗禮服，全部為原創設計

(function () {
  const W = (inner) => `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 750">
        <defs>
          <clipPath id="eyeclip"><path d="M 414 266 Q 440 244 472 264 Q 442 282 414 266 Z"/></clipPath>
        </defs>
        <g stroke="#1E1B18" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" fill="#FFFFFF">
          ${inner}
        </g>
      </svg>
    `;

  const MIR = (inner) => `<g transform="translate(1000 0) scale(-1 1)">${inner}</g>`;
  const BOTH = (inner) => inner + MIR(inner);
  const T = (x, y, inner) => `<g transform="translate(${x} ${y})">${inner}</g>`;

  // ---------- 小零件 ----------
  const ell = (cx, cy, rx, ry, rot = 0) =>
    `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${rx}" ry="${ry}" transform="rotate(${rot.toFixed(1)} ${cx.toFixed(1)} ${cy.toFixed(1)})"/>`;

  const leaf = (cx, cy, rot, len = 30) =>
    `<path transform="rotate(${rot} ${cx} ${cy})" d="M ${cx} ${cy - len} Q ${cx + len * 0.6} ${cy} ${cx} ${cy + len} Q ${cx - len * 0.6} ${cy} ${cx} ${cy - len} Z"/>` +
    `<path transform="rotate(${rot} ${cx} ${cy})" d="M ${cx} ${cy - len + 4} L ${cx} ${cy + len - 4}" fill="none" stroke-width="2.5"/>`;

  function rose(cx, cy, r) {
    let s = '';
    for (let i = 0; i < 5; i++) s += leaf(cx + Math.cos(i * 1.256 + 0.4) * r * 1.25, cy + Math.sin(i * 1.256 + 0.4) * r * 1.25, i * 72 + 23 + 90, r * 0.55);
    return s +
      `<circle cx="${cx}" cy="${cy}" r="${r}"/>` +
      `<path d="M ${cx - r * 0.75} ${cy - r * 0.1} Q ${cx} ${cy - r * 1.1} ${cx + r * 0.78} ${cy + r * 0.05} Q ${cx + r * 0.2} ${cy + r * 0.9} ${cx - r * 0.75} ${cy - r * 0.1} Z"/>` +
      `<circle cx="${cx}" cy="${cy}" r="${(r * 0.45).toFixed(1)}"/>` +
      `<path d="M ${cx - r * 0.25} ${cy} Q ${cx} ${cy - r * 0.3} ${cx + r * 0.25} ${cy}" fill="none" stroke-width="3"/>`;
  }

  function flower(cx, cy, r) {
    let s = '';
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i;
      s += ell(cx + Math.cos(a) * r * 0.75, cy + Math.sin(a) * r * 0.75, r * 0.55, r * 0.32, (a * 180) / Math.PI);
    }
    return s + `<circle cx="${cx}" cy="${cy}" r="${(r * 0.32).toFixed(1)}"/>`;
  }

  function snowflake(cx, cy, R) {
    let s = '';
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i;
      const ex = cx + Math.cos(a) * R, ey = cy + Math.sin(a) * R;
      s += `<path d="M ${cx} ${cy} L ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none"/>`;
      for (const f of [0.5, 0.75]) {
        const bx = cx + Math.cos(a) * R * f, by = cy + Math.sin(a) * R * f;
        for (const d of [-0.6, 0.6]) {
          s += `<path d="M ${bx.toFixed(1)} ${by.toFixed(1)} L ${(bx + Math.cos(a + d) * R * 0.28).toFixed(1)} ${(by + Math.sin(a + d) * R * 0.28).toFixed(1)}" fill="none"/>`;
        }
      }
    }
    return s + `<circle cx="${cx}" cy="${cy}" r="${(R * 0.12).toFixed(1)}"/>`;
  }

  // ---------- 背景 ----------
  const bgArch = `
    <path d="M 70 750 L 70 310 Q 70 18 500 18 Q 930 18 930 310 L 930 750 Z"/>
    <path d="M 112 750 L 112 316 Q 112 62 500 62 Q 888 62 888 316 L 888 750" fill="none"/>
    <path d="M 500 18 L 500 62 M 250 60 L 262 112 M 750 60 L 738 112" fill="none"/>`;

  const bgRoses = `
    ${rose(60, 560, 38)}${rose(120, 690, 30)}${rose(35, 430, 26)}${rose(940, 540, 40)}${rose(880, 690, 32)}${rose(968, 420, 26)}
    ${rose(60, 140, 30)}${rose(940, 150, 30)}`;

  const bgCurtains = `
    <path d="M 0 0 L 235 0 C 205 120 255 260 175 400 C 135 500 160 640 118 750 L 0 750 Z"/>
    <path d="M 88 0 C 78 200 112 400 62 750 M 158 0 C 148 220 172 420 122 750" fill="none"/>
    ${MIR(`<path d="M 0 0 L 235 0 C 205 120 255 260 175 400 C 135 500 160 640 118 750 L 0 750 Z"/>
    <path d="M 88 0 C 78 200 112 400 62 750 M 158 0 C 148 220 172 420 122 750" fill="none"/>`)}
    <path d="M 120 380 Q 210 345 175 400 Q 160 420 120 380 Z"/>
    ${MIR(`<path d="M 120 380 Q 210 345 175 400 Q 160 420 120 380 Z"/>`)}
    <path d="M 255 40 Q 500 -10 745 40 L 745 78 Q 500 30 255 78 Z"/>`;

  const bgSnow = `
    <path d="M 0 580 L 90 420 L 170 500 L 260 360 L 340 480 L 400 600 L 400 750 L 0 750 Z"/>
    <path d="M 260 360 L 235 410 L 262 398 L 280 420 Z" />
    ${MIR(`<path d="M 0 580 L 90 420 L 170 500 L 260 360 L 340 480 L 400 600 L 400 750 L 0 750 Z"/>
    <path d="M 260 360 L 235 410 L 262 398 L 280 420 Z"/>`)}
    ${snowflake(120, 150, 56)}${snowflake(880, 130, 62)}${snowflake(260, 70, 34)}${snowflake(750, 60, 30)}${snowflake(60, 300, 30)}${snowflake(945, 310, 32)}`;

  // ---------- 髮型 ----------
  const lockA = `
    <path d="M 500 126 C 420 128 380 190 378 270 C 376 340 350 420 318 490 C 296 540 290 600 262 668 C 330 640 372 580 392 510 C 410 450 398 380 396 320 C 392 250 410 200 450 175 C 470 162 488 156 500 150 Z"/>
    <path d="M 440 158 C 400 200 392 262 388 330 C 384 400 360 470 336 530 C 370 480 396 420 404 340 C 410 270 420 210 440 158 Z"/>
    <path d="M 330 500 C 316 560 300 610 278 650" fill="none"/>`;
  const lockStraight = `
    <path d="M 500 126 C 420 130 384 190 380 270 C 376 360 366 470 350 610 C 378 598 398 564 404 520 C 412 440 406 360 406 300 C 406 232 442 182 500 150 Z"/>
    <path d="M 440 160 C 410 210 398 280 394 360 C 390 440 380 520 372 580" fill="none"/>`;

  function hair(kind) {
    switch (kind) {
      case 'wavy':
        return {
          back: `<path d="M 500 112 C 372 108 322 200 330 300 C 336 380 296 450 262 530 C 236 592 262 660 246 750 L 754 750 C 738 660 764 592 738 530 C 704 450 664 380 670 300 C 678 200 628 108 500 112 Z"/>
                 ${BOTH(`<path d="M 300 480 Q 332 520 302 572 Q 274 622 292 690" fill="none"/><path d="M 346 420 Q 322 470 344 524" fill="none"/>`)}`,
          front: BOTH(lockA)
        };
      case 'straight':
        return {
          back: `<path d="M 500 112 C 380 110 330 200 334 310 C 336 420 316 560 300 750 L 700 750 C 684 560 664 420 666 310 C 670 200 620 110 500 112 Z"/>
                 ${BOTH(`<path d="M 352 330 C 346 440 336 560 326 700" fill="none"/>`)}`,
          front: BOTH(lockStraight)
        };
      case 'braidcrown': {
        let crown = '';
        for (let a = 196; a <= 344; a += 12) {
          const r = (a * Math.PI) / 180;
          crown += ell(500 + Math.cos(r) * 132, 238 + Math.sin(r) * 124, 25, 17, a + 90);
        }
        let side = '';
        [[642, 330], [656, 388], [668, 446], [676, 504], [682, 562], [686, 618]].forEach(([x, y], i) => {
          side += ell(x, y, 30 - i * 1.5, 34, 12 - i);
        });
        side += `<circle cx="688" cy="660" r="16"/>`;
        return {
          back: `<path d="M 500 116 C 390 116 360 200 366 280 C 372 350 400 380 400 380 L 600 380 C 600 380 628 350 634 280 C 640 200 610 116 500 116 Z"/>` + crown,
          front: `<path d="M 398 262 C 392 190 440 150 500 148 C 560 150 608 190 602 262 C 585 205 555 178 500 172 C 445 178 415 205 398 262 Z"/>` + side
        };
      }
      case 'updo': {
        const ringlets = [[388, 300, 28, 36, -8], [378, 354, 30, 38, 6], [372, 412, 30, 38, -6], [368, 470, 28, 38, 6], [372, 526, 24, 34, -4]];
        const curlStr = BOTH(ringlets.map(([x, y, rx, ry, rot]) => ell(x, y, rx, ry, rot) + `<path d="M ${x - rx * 0.5} ${y - ry * 0.3} Q ${x} ${y + ry * 0.4} ${x + rx * 0.5} ${y - ry * 0.3}" fill="none" stroke-width="2.5"/>`).join(''));
        return {
          back: `<path d="M 500 116 C 390 116 360 200 366 280 C 372 350 400 380 400 380 L 600 380 C 600 380 628 350 634 280 C 640 200 610 116 500 116 Z"/>
                 <circle cx="500" cy="104" r="66"/>
                 <path d="M 462 104 Q 500 60 540 100 Q 520 142 486 126 Q 470 114 486 100" fill="none"/>`,
          front: `<path d="M 398 262 C 392 190 440 150 500 148 C 560 150 608 190 602 262 C 585 205 555 178 500 172 C 445 178 415 205 398 262 Z"/>` + curlStr
        };
      }
      default:
        return { back: '', front: '' };
    }
  }

  // ---------- 頭飾 ----------
  function headwear(kind) {
    switch (kind) {
      case 'tiara':
        return `
          <path d="M 408 172 Q 500 110 592 172 L 592 186 Q 500 128 408 186 Z"/>
          <path d="M 440 150 L 452 100 L 468 134 Z"/>
          <path d="M 476 128 L 500 62 L 524 128 Z"/>
          <path d="M 532 134 L 548 100 L 560 150 Z"/>
          <circle cx="500" cy="104" r="9"/><circle cx="452" cy="112" r="6"/><circle cx="548" cy="112" r="6"/>
          <circle cx="420" cy="184" r="6"/><circle cx="580" cy="184" r="6"/><circle cx="500" cy="152" r="7"/>`;
      case 'icetiara':
        return `
          <path d="M 410 174 Q 500 114 590 174 L 590 188 Q 500 132 410 188 Z"/>
          <path d="M 424 160 L 432 116 L 446 146 Z"/>
          <path d="M 450 146 L 466 90 L 482 132 Z"/>
          <path d="M 486 130 L 500 44 L 514 130 Z"/>
          <path d="M 518 132 L 534 90 L 550 146 Z"/>
          <path d="M 554 146 L 568 116 L 576 160 Z"/>
          <circle cx="500" cy="152" r="8"/>`;
      case 'flowers': {
        const fl = [[420, 168, 22], [450, 140, 26], [500, 126, 30], [550, 140, 26], [580, 168, 22]];
        return leaf(432, 196, 70, 20) + leaf(568, 196, -70, 20) + fl.map(([x, y, r]) => flower(x, y, r)).join('');
      }
      case 'crown':
        return `
          <path d="M 408 176 L 392 74 L 450 124 L 500 38 L 550 124 L 608 74 L 592 176 Q 500 152 408 176 Z"/>
          <path d="M 410 176 Q 500 152 590 176 L 592 196 Q 500 172 408 196 Z"/>
          <circle cx="500" cy="82" r="10"/><circle cx="392" cy="72" r="8"/><circle cx="608" cy="72" r="8"/>
          <circle cx="450" cy="150" r="7"/><circle cx="550" cy="150" r="7"/><circle cx="500" cy="170" r="8"/>`;
      default:
        return '';
    }
  }

  // ---------- 禮服 ----------
  const bodySkin = `<path d="M 452 420 L 448 500 C 400 512 300 528 240 580 L 205 750 L 795 750 L 760 580 C 700 528 600 512 552 500 L 548 420 Z"/>
    <path d="M 452 468 Q 500 492 548 468" fill="none" stroke-width="3"/>
    <path d="M 410 548 Q 440 530 470 540 M 590 548 Q 560 530 530 540" fill="none" stroke-width="2.5"/>`;

  function gown(kind) {
    switch (kind) {
      case 'sweet':
        return `
          <path d="M 232 600 C 320 570 410 600 452 590 Q 500 650 548 590 C 590 600 680 570 768 600 L 800 750 L 200 750 Z"/>
          <path d="M 232 600 C 320 570 410 600 452 590 Q 500 650 548 590 C 590 600 680 570 768 600 L 764 625 C 680 598 590 628 548 618 Q 500 678 452 618 C 410 628 320 598 236 625 Z"/>
          <path d="M 452 660 L 500 750 L 548 660" fill="none"/>
          ${rose(500, 700, 26)}${rose(420, 722, 17)}${rose(580, 722, 17)}
          ${BOTH(`<path d="M 244 560 C 160 540 130 640 170 700 C 210 740 270 700 290 640 C 300 600 280 570 244 560 Z"/>
                  <path d="M 200 600 Q 220 640 200 690 M 246 590 Q 262 640 246 710" fill="none" stroke-width="3"/>`)}
          <path d="M 470 520 Q 500 580 530 520" fill="none" stroke-width="2.5"/>`;
      case 'offshoulder':
        return `
          <path d="M 215 640 C 320 600 410 632 452 626 Q 500 646 548 626 C 590 632 680 600 785 640 L 800 750 L 200 750 Z"/>
          ${BOTH(`<path d="M 205 612 Q 228 572 270 602 Q 290 560 336 602 Q 360 570 402 612 Q 412 642 382 662 Q 332 692 270 672 Q 215 662 205 612 Z"/>
                  <path d="M 232 606 Q 262 640 250 672 M 300 600 Q 326 640 312 682" fill="none" stroke-width="3"/>`)}
          <path d="M 452 640 L 500 750 L 548 640" fill="none"/>
          ${flower(500, 690, 30)}${flower(425, 725, 18)}${flower(575, 725, 18)}`;
      case 'highcollar': {
        let buttons = '';
        for (let y = 548; y < 740; y += 42) buttons += `<circle cx="500" cy="${y}" r="9"/>`;
        let lace = '';
        for (let i = 0; i < 4; i++) {
          lace += `<polygon points="${430 - i * 16},${580 + i * 38} ${446 - i * 16},${598 + i * 38} ${430 - i * 16},${616 + i * 38} ${414 - i * 16},${598 + i * 38}"/>`;
        }
        return `
          <path d="M 444 440 L 436 500 C 380 515 300 540 240 590 L 205 750 L 795 750 L 760 590 C 700 540 620 515 564 500 L 556 440 Z"/>
          <path d="M 440 436 Q 500 462 560 436 L 566 486 Q 500 512 434 486 Z"/>
          ${BOTH(`<circle cx="268" cy="618" r="42"/><circle cx="268" cy="618" r="24"/>${lace}`)}
          ${buttons}`;
      }
      case 'cape': {
        const fur = [[290, 575], [335, 600], [385, 622], [440, 636], [500, 642], [560, 636], [615, 622], [665, 600], [710, 575]]
          .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="38"/>`).join('');
        return `
          <path d="M 215 560 C 170 640 160 700 150 750 L 850 750 C 840 700 830 640 785 560 L 700 540 Q 500 640 300 540 Z"/>
          <path d="M 330 650 C 310 690 300 720 296 750 M 670 650 C 690 690 700 720 704 750 M 420 690 C 416 715 414 735 412 750 M 580 690 C 584 715 586 735 588 750" fill="none"/>
          ${fur}
          ${snowflake(500, 706, 34)}`;
      }
      default:
        return '';
    }
  }

  const necklace = (pendant) => `
    <path d="M 450 482 Q 500 548 550 482" fill="none" stroke-width="3"/>
    ${pendant ? `<path d="M 500 560 L 514 540 L 500 520 L 486 540 Z"/>` : ''}`;

  // ---------- 臉 ----------
  const eyeL = `
    <path d="M 414 266 Q 440 244 472 264 Q 442 282 414 266 Z"/>
    <g clip-path="url(#eyeclip)">
      <circle cx="443" cy="263" r="13"/>
      <circle cx="443" cy="263" r="5.5" fill="#1E1B18"/>
      <circle cx="449" cy="257" r="3.5" fill="#FFFFFF" stroke="none"/>
    </g>
    <path d="M 410 268 Q 440 238 476 264" fill="none" stroke-width="6"/>
    <path d="M 414 266 L 404 258" fill="none" stroke-width="4"/>
    <path d="M 420 272 Q 442 285 468 271" fill="none" stroke-width="2.5"/>
    <path d="M 420 250 Q 444 232 470 250" fill="none" stroke-width="3"/>
    <path d="M 406 236 Q 438 212 480 228" fill="none" stroke-width="5.5"/>`;

  const face = `
    <path d="M 394 262 C 368 250 362 292 380 322 C 388 334 398 326 400 316 Z"/>
    <path d="M 606 262 C 632 250 638 292 620 322 C 612 334 602 326 600 316 Z"/>
    <path d="M 500 150 C 420 150 392 215 394 285 C 396 350 425 410 470 428 Q 500 440 530 428 C 575 410 604 350 606 285 C 608 215 580 150 500 150 Z"/>
    ${eyeL}${MIR(eyeL)}
    <path d="M 490 276 Q 486 312 479 330 M 510 276 Q 514 312 521 330" fill="none" stroke-width="2.5"/>
    <path d="M 474 334 Q 484 348 497 341 M 526 334 Q 516 348 503 341" fill="none" stroke-width="3.5"/>
    <path d="M 462 376 Q 480 362 500 371 Q 520 362 538 376 Q 520 387 500 385 Q 480 387 462 376 Z"/>
    <path d="M 462 376 Q 500 386 538 376 Q 522 406 500 408 Q 478 406 462 376 Z"/>
    <path d="M 487 418 Q 500 424 513 418" fill="none" stroke-width="2.5"/>
    <path d="M 452 316 Q 440 330 446 346 M 548 316 Q 560 330 554 346" fill="none" stroke-width="2"/>`;

  function portrait(o) {
    const h = hair(o.hair);
    return (o.bg || '') + h.back + bodySkin + gown(o.gown) + necklace(o.pendant) + h.front.replace(/^/, '') + face + headwear(o.head);
  }
  // 前髮要蓋在臉的外側，因此把前髮放在臉之後再畫
  function portraitOrdered(o) {
    const h = hair(o.hair);
    return (o.bg || '') + h.back + bodySkin + gown(o.gown) + necklace(o.pendant) + face + h.front + headwear(o.head);
  }

  const list = [
    {
      id: 'real-rose-princess', name: '玫瑰公主', emoji: '🌹',
      svg: W(portraitOrdered({ bg: bgArch + bgRoses, hair: 'wavy', head: 'tiara', gown: 'sweet', pendant: true }))
    },
    {
      id: 'real-garland-princess', name: '花冠公主', emoji: '💐',
      svg: W(portraitOrdered({ bg: bgArch + bgRoses, hair: 'braidcrown', head: 'flowers', gown: 'offshoulder', pendant: false }))
    },
    {
      id: 'real-palace-princess', name: '皇宮公主', emoji: '👑',
      svg: W(portraitOrdered({ bg: bgCurtains, hair: 'updo', head: 'crown', gown: 'highcollar', pendant: false }))
    },
    {
      id: 'real-ice-princess', name: '冰雪公主', emoji: '❄️',
      svg: W(portraitOrdered({ bg: bgSnow, hair: 'straight', head: 'icetiara', gown: 'cape', pendant: false }))
    }
  ];

  const all = window.COLORING_TEMPLATES;
  const at = all.findIndex((t) => t.id === 'blank-canvas');
  all.splice(at < 0 ? all.length : at, 0, ...list);
})();
