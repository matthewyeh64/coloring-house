// 閃亮特殊色彩：用程式畫出金箔、銀河、鑽石等材質，著色時當作「圖案顏色」使用
(function () {
  'use strict';
  const W = 1000;
  const H = 750;

  // 固定亂數，每次打開材質長得一樣
  function rng(seed) {
    let s = seed >>> 0;
    return () => {
      s = (s + 0x6D2B79F5) >>> 0;
      let t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function newCanvas() {
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    return c;
  }

  function glitter(ctx, rand, n, colors, maxR) {
    for (let i = 0; i < n; i++) {
      const x = rand() * W;
      const y = rand() * H;
      const r = 0.6 + rand() * maxR;
      ctx.globalAlpha = 0.55 + rand() * 0.45;
      ctx.fillStyle = colors[Math.floor(rand() * colors.length)];
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function sparkleCross(ctx, x, y, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y - r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.quadraticCurveTo(x, y, x, y + r);
    ctx.quadraticCurveTo(x, y, x - r, y);
    ctx.quadraticCurveTo(x, y, x, y - r);
    ctx.fill();
  }

  // 簡單的線性漸層底色 (整張畫布斜向重複)
  function stripes(ctx, stops, period, angle) {
    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.rotate(angle);
    const total = Math.hypot(W, H) * 1.2;
    const n = Math.ceil(total / period);
    for (let i = -n; i <= n; i++) {
      const g = ctx.createLinearGradient(i * period, 0, (i + 1) * period, 0);
      stops.forEach((c, k) => g.addColorStop(k / (stops.length - 1), c));
      ctx.fillStyle = g;
      ctx.fillRect(i * period, -total, period + 1, total * 2);
    }
    ctx.restore();
  }

  // 寶石切面：底色漸層 + 隨機三角形明暗 + 亮點
  function facets(ctx, r, cols) {
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, cols[0]);
    g.addColorStop(0.5, cols[1]);
    g.addColorStop(1, cols[2]);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 170; i++) {
      const x = r() * W;
      const y = r() * H;
      const sz = 50 + r() * 110;
      ctx.fillStyle = r() < 0.5 ? `rgba(255,255,255,${0.06 + r() * 0.2})` : `rgba(0,0,0,${0.05 + r() * 0.16})`;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + (r() - 0.3) * sz * 2, y + (r() - 0.5) * sz);
      ctx.lineTo(x + (r() - 0.5) * sz, y + (r() - 0.2) * sz * 2);
      ctx.closePath();
      ctx.fill();
    }
    glitter(ctx, r, 900, ['#FFFFFF', '#FFFFFF', cols[1]], 1.6);
    for (let i = 0; i < 30; i++) sparkleCross(ctx, r() * W, r() * H, 4 + r() * 8, 'rgba(255,255,255,0.95)');
  }

  function glitterBase(ctx, r, cols, gl) {
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, cols[0]);
    g.addColorStop(0.5, cols[1]);
    g.addColorStop(1, cols[2]);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    glitter(ctx, r, 6000, gl, 2.2);
  }

  function heartPath(ctx, x, y, r) {
    ctx.beginPath();
    ctx.moveTo(x, y + r * 0.9);
    ctx.bezierCurveTo(x - r * 1.6, y - r * 0.2, x - r * 0.9, y - r * 1.3, x, y - r * 0.4);
    ctx.bezierCurveTo(x + r * 0.9, y - r * 1.3, x + r * 1.6, y - r * 0.2, x, y + r * 0.9);
    ctx.closePath();
  }

  function starPath(ctx, x, y, r) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const rad = i % 2 ? r * 0.45 : r;
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      ctx.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad);
    }
    ctx.closePath();
  }

  const builders = {
    gold(ctx) {
      const r = rng(11);
      stripes(ctx, ['#B8860B', '#FFE27A', '#E0A82E', '#FFF5C2', '#C48A12'], 150, 0.6);
      glitter(ctx, r, 2600, ['#FFFFFF', '#FFF3B0', '#FFD700'], 1.8);
    },
    silver(ctx) {
      const r = rng(22);
      stripes(ctx, ['#8E98A3', '#F5F8FB', '#B5BEC8', '#FFFFFF', '#8A939E'], 140, -0.7);
      glitter(ctx, r, 2600, ['#FFFFFF', '#E3F0FF', '#CFD8E3'], 1.8);
    },
    rosegold(ctx) {
      const r = rng(33);
      stripes(ctx, ['#B76E79', '#F9D3CF', '#D58C95', '#FFE9E3', '#BE7580'], 150, 0.5);
      glitter(ctx, r, 2600, ['#FFFFFF', '#FFE0DA', '#FFC1BA'], 1.8);
    },
    rainbow(ctx) {
      const r = rng(44);
      stripes(ctx, ['#FF5D5D', '#FFB347', '#FFEB5B', '#6BE585', '#55C8FF', '#8F7CFF', '#FF6FD8', '#FF5D5D'], 240, 0.75);
      glitter(ctx, r, 2200, ['#FFFFFF', '#FFFFFF', '#FFF7B0'], 1.7);
    },
    galaxy(ctx) {
      const r = rng(55);
      const g = ctx.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, '#12104A');
      g.addColorStop(0.45, '#4B1F86');
      g.addColorStop(0.75, '#1C4DA8');
      g.addColorStop(1, '#0E1C5E');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      // 星雲
      for (let i = 0; i < 9; i++) {
        const x = r() * W;
        const y = r() * H;
        const rad = 120 + r() * 220;
        const rg = ctx.createRadialGradient(x, y, 0, x, y, rad);
        const col = ['255,100,200', '120,140,255', '170,90,255'][i % 3];
        rg.addColorStop(0, `rgba(${col},0.45)`);
        rg.addColorStop(1, `rgba(${col},0)`);
        ctx.fillStyle = rg;
        ctx.fillRect(0, 0, W, H);
      }
      glitter(ctx, r, 1400, ['#FFFFFF', '#CFE3FF', '#FFE8A8'], 1.4);
      for (let i = 0; i < 70; i++) sparkleCross(ctx, r() * W, r() * H, 3 + r() * 6, 'rgba(255,255,255,0.95)');
    },
    pearl(ctx) {
      const r = rng(66);
      ctx.fillStyle = '#FFF4F8';
      ctx.fillRect(0, 0, W, H);
      const cols = ['255,182,213', '183,224,255', '196,255,224', '255,238,170', '224,198,255'];
      for (let i = 0; i < 16; i++) {
        const x = r() * W;
        const y = r() * H;
        const rad = 160 + r() * 220;
        const rg = ctx.createRadialGradient(x, y, 0, x, y, rad);
        const col = cols[i % cols.length];
        rg.addColorStop(0, `rgba(${col},0.85)`);
        rg.addColorStop(1, `rgba(${col},0)`);
        ctx.fillStyle = rg;
        ctx.fillRect(0, 0, W, H);
      }
      glitter(ctx, r, 900, ['#FFFFFF'], 1.5);
    },
    candy(ctx) {
      stripes(ctx, ['#FF4D6D', '#FF4D6D', '#FFFFFF', '#FFFFFF'], 60, 0.785);
      // 讓條紋邊緣硬一點：再疊一次亮光
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, 'rgba(255,255,255,0.18)');
      g.addColorStop(1, 'rgba(0,0,0,0.06)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    },
    ice(ctx) {
      const r = rng(88);
      const g = ctx.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, '#9FE0FF');
      g.addColorStop(0.5, '#E9FAFF');
      g.addColorStop(1, '#8FD0F5');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = 'rgba(255,255,255,0.55)';
      ctx.lineWidth = 1.5;
      for (let i = 0; i < 80; i++) {
        const x = r() * W;
        const y = r() * H;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + (r() - 0.5) * 120, y + (r() - 0.5) * 120);
        ctx.stroke();
      }
      glitter(ctx, r, 1500, ['#FFFFFF', '#D8F4FF'], 1.6);
      for (let i = 0; i < 60; i++) sparkleCross(ctx, r() * W, r() * H, 3 + r() * 7, '#FFFFFF');
    },
    pinkglitter(ctx) {
      const r = rng(99);
      const g = ctx.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, '#FF5FB0');
      g.addColorStop(0.5, '#FF9BD2');
      g.addColorStop(1, '#F23A9A');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      glitter(ctx, r, 6000, ['#FFFFFF', '#FFD6EE', '#FF7CC4', '#FFF0A8'], 2.2);
    },
    scales(ctx) {
      const r = rng(111);
      ctx.fillStyle = '#1AA6B7';
      ctx.fillRect(0, 0, W, H);
      const s = 46;
      const pal = [['#27D3C6', '#0E8FA8'], ['#7C6CFF', '#3FA9F5'], ['#FF7AD1', '#9B6BFF']];
      for (let row = -1; row < H / (s * 0.5) + 2; row++) {
        for (let col = -1; col < W / s + 2; col++) {
          const x = col * s + (row % 2 ? s / 2 : 0);
          const y = row * s * 0.5;
          const p = pal[(row + col * 2 + 99) % 3];
          const g = ctx.createRadialGradient(x, y - s * 0.2, 2, x, y, s * 0.62);
          g.addColorStop(0, p[0]);
          g.addColorStop(1, p[1]);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(x, y, s * 0.52, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = 'rgba(255,255,255,0.45)';
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }
      }
      glitter(ctx, r, 1200, ['#FFFFFF', '#E0FFFF'], 1.5);
    },
    // ---- 寶石與金屬 ----
    copper(ctx) {
      const r = rng(121);
      stripes(ctx, ['#7A3E22', '#E59A6A', '#B5683F', '#F3B98F', '#8A4A2A'], 150, 0.55);
      glitter(ctx, r, 2400, ['#FFFFFF', '#FFD9BF', '#F2A877'], 1.7);
    },
    champagne(ctx) {
      const r = rng(122);
      stripes(ctx, ['#C9B27C', '#FFF4D6', '#E6D3A3', '#FFFFFF', '#CDB67F'], 160, -0.5);
      glitter(ctx, r, 2400, ['#FFFFFF', '#FFF1C9'], 1.7);
    },
    emerald(ctx) { facets(ctx, rng(123), ['#064E3B', '#10B981', '#065F46']); },
    ruby(ctx) { facets(ctx, rng(124), ['#7F1D1D', '#F04545', '#991B1B']); },
    sapphire(ctx) { facets(ctx, rng(125), ['#172554', '#3B82F6', '#1E3A8A']); },
    amethyst(ctx) { facets(ctx, rng(126), ['#4C1D95', '#B49BFF', '#5B21B6']); },
    opal(ctx) {
      const r = rng(127);
      ctx.fillStyle = '#F4FBFF';
      ctx.fillRect(0, 0, W, H);
      const cols = ['120,220,255', '255,150,220', '170,255,200', '255,230,130', '180,150,255'];
      for (let i = 0; i < 26; i++) {
        const x = r() * W;
        const y = r() * H;
        const rad = 90 + r() * 160;
        const rg = ctx.createRadialGradient(x, y, 0, x, y, rad);
        const col = cols[i % cols.length];
        rg.addColorStop(0, `rgba(${col},0.9)`);
        rg.addColorStop(1, `rgba(${col},0)`);
        ctx.fillStyle = rg;
        ctx.fillRect(0, 0, W, H);
      }
      glitter(ctx, r, 1300, ['#FFFFFF'], 1.6);
    },
    holo(ctx) {
      const r = rng(128);
      stripes(ctx, ['#FF9AD5', '#FFE29A', '#9AFFD9', '#9AC8FF', '#D29AFF', '#FF9AD5'], 120, 0.4);
      glitter(ctx, r, 2600, ['#FFFFFF', '#FFFFFF', '#E8F6FF'], 1.9);
    },
    // ---- 天空與大自然 ----
    aurora(ctx) {
      const r = rng(129);
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#050B2E');
      g.addColorStop(1, '#13296B');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      const bands = [['80,255,170', 220], ['90,200,255', 360], ['190,110,255', 500], ['80,255,200', 620]];
      bands.forEach(([col, base], bi) => {
        const rg = ctx.createLinearGradient(0, base - 90, 0, base + 90);
        rg.addColorStop(0, `rgba(${col},0)`);
        rg.addColorStop(0.5, `rgba(${col},0.55)`);
        rg.addColorStop(1, `rgba(${col},0)`);
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.moveTo(0, base - 90);
        for (let x = 0; x <= W; x += 20) ctx.lineTo(x, base - 90 + Math.sin(x / 130 + bi * 1.7) * 55);
        for (let x = W; x >= 0; x -= 20) ctx.lineTo(x, base + 90 + Math.sin(x / 130 + bi * 1.7) * 55);
        ctx.fill();
      });
      glitter(ctx, r, 900, ['#FFFFFF', '#CFE3FF'], 1.3);
      for (let i = 0; i < 40; i++) sparkleCross(ctx, r() * W, r() * H, 3 + r() * 5, 'rgba(255,255,255,0.95)');
    },
    sunset(ctx) {
      const r = rng(130);
      const g = ctx.createLinearGradient(0, 0, W * 0.3, H);
      g.addColorStop(0, '#FF512F');
      g.addColorStop(0.35, '#F9A825');
      g.addColorStop(0.65, '#FF6FB5');
      g.addColorStop(1, '#7B2FF7');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      glitter(ctx, r, 2200, ['#FFFFFF', '#FFE8B0'], 1.7);
    },
    oceanglow(ctx) {
      const r = rng(131);
      const g = ctx.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, '#00B4DB');
      g.addColorStop(0.5, '#0083B0');
      g.addColorStop(1, '#6DD5ED');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = 'rgba(255,255,255,0.4)';
      ctx.lineWidth = 2;
      for (let y = 20; y < H; y += 34) {
        ctx.beginPath();
        for (let x = 0; x <= W; x += 12) ctx.lineTo(x, y + Math.sin(x / 45 + y) * 8);
        ctx.stroke();
      }
      glitter(ctx, r, 1800, ['#FFFFFF', '#BDF1FF'], 1.7);
    },
    fire(ctx) {
      const r = rng(132);
      stripes(ctx, ['#B91C1C', '#F97316', '#FDE047', '#F97316', '#B91C1C'], 200, 1.25);
      glitter(ctx, r, 1800, ['#FFF3B0', '#FFD27A', '#FFFFFF'], 1.6);
    },
    clouds(ctx) {
      const r = rng(133);
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#5EC2F7');
      g.addColorStop(1, '#D8F1FF');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(255,255,255,0.95)';
      for (let k = 0; k < 14; k++) {
        const cx = r() * W;
        const cy = r() * H;
        const s = 26 + r() * 30;
        [[0, 0, 1], [-1.2, 0.3, 0.8], [1.2, 0.3, 0.8], [0.5, -0.5, 0.9], [-0.5, -0.4, 0.8]].forEach(([dx, dy, m]) => {
          ctx.beginPath();
          ctx.arc(cx + dx * s, cy + dy * s, s * m, 0, Math.PI * 2);
          ctx.fill();
        });
      }
    },
    marble(ctx) {
      const r = rng(134);
      ctx.fillStyle = '#F6F6F9';
      ctx.fillRect(0, 0, W, H);
      for (let i = 0; i < 30; i++) {
        ctx.strokeStyle = `rgba(90,95,120,${0.12 + r() * 0.35})`;
        ctx.lineWidth = 0.8 + r() * 3.2;
        ctx.beginPath();
        let x = r() * W;
        let y = 0;
        ctx.moveTo(x, y);
        while (y < H) {
          x += (r() - 0.5) * 90;
          y += 30 + r() * 40;
          ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      glitter(ctx, r, 500, ['#FFFFFF'], 1.2);
    },
    wood(ctx) {
      const r = rng(135);
      ctx.fillStyle = '#C98F5B';
      ctx.fillRect(0, 0, W, H);
      for (let y = 0; y < H; y += 4) {
        ctx.strokeStyle = `rgba(${r() < 0.5 ? '110,66,30' : '236,184,128'},${0.1 + r() * 0.22})`;
        ctx.lineWidth = 1 + r() * 2.4;
        ctx.beginPath();
        const ph = r() * 6;
        for (let x = 0; x <= W; x += 14) ctx.lineTo(x, y + Math.sin(x / 90 + ph) * 5);
        ctx.stroke();
      }
    },
    // ---- 亮粉 ----
    mintglitter(ctx) { glitterBase(ctx, rng(136), ['#2DD4BF', '#7CF2DE', '#14B8A6'], ['#FFFFFF', '#D5FFF6', '#7CF2DE']); },
    blueglitter(ctx) { glitterBase(ctx, rng(137), ['#2563EB', '#60A5FA', '#1D4ED8'], ['#FFFFFF', '#D6E8FF', '#8FC1FF']); },
    purpleglitter(ctx) { glitterBase(ctx, rng(138), ['#9333EA', '#C084FC', '#7E22CE'], ['#FFFFFF', '#EBD5FF', '#D29BFF']); },
    // ---- 可愛圖案 ----
    hearts(ctx) {
      ctx.fillStyle = '#FFC2DA';
      ctx.fillRect(0, 0, W, H);
      const s = 70;
      for (let row = -1; row < H / s + 2; row++) {
        for (let col = -1; col < W / s + 2; col++) {
          const x = col * s + (row % 2 ? s / 2 : 0);
          const y = row * s;
          heartPath(ctx, x, y, s * 0.36);
          ctx.fillStyle = (row + col) % 2 ? '#FF4D8D' : '#FFFFFF';
          ctx.fill();
        }
      }
    },
    starsPattern(ctx) {
      ctx.fillStyle = '#2B5BE8';
      ctx.fillRect(0, 0, W, H);
      const s = 80;
      for (let row = -1; row < H / s + 2; row++) {
        for (let col = -1; col < W / s + 2; col++) {
          const x = col * s + (row % 2 ? s / 2 : 0);
          const y = row * s;
          starPath(ctx, x, y, s * 0.3);
          ctx.fillStyle = (row + col) % 2 ? '#FFD93D' : '#FFFFFF';
          ctx.fill();
        }
      }
    },
    polka(ctx) {
      ctx.fillStyle = '#FFD6EC';
      ctx.fillRect(0, 0, W, H);
      const s = 64;
      for (let row = -1; row < H / s + 2; row++) {
        for (let col = -1; col < W / s + 2; col++) {
          const x = col * s + (row % 2 ? s / 2 : 0);
          const y = row * s * 0.9;
          ctx.fillStyle = (row + col) % 3 === 0 ? '#FF5CA8' : (row + col) % 3 === 1 ? '#FFFFFF' : '#9B6BFF';
          ctx.beginPath();
          ctx.arc(x, y, s * 0.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    },
    rainbowstripes(ctx) {
      stripes(ctx, ['#FF4D4D', '#FF4D4D', '#FF9F43', '#FF9F43', '#FFE04D', '#FFE04D', '#4DD16F', '#4DD16F', '#4DB8FF', '#4DB8FF', '#8E6BFF', '#8E6BFF'], 220, 0.6);
    }

  };

  const LIST = [
    { id: 'gold', name: '金色閃閃' },
    { id: 'silver', name: '銀色閃閃' },
    { id: 'rosegold', name: '玫瑰金' },
    { id: 'rainbow', name: '彩虹閃粉' },
    { id: 'galaxy', name: '銀河星空' },
    { id: 'pearl', name: '珍珠光澤' },
    { id: 'candy', name: '糖果條紋' },
    { id: 'ice', name: '冰晶閃耀' },
    { id: 'pinkglitter', name: '粉紅亮粉' },
    { id: 'scales', name: '人魚鱗片' },
    { id: 'champagne', name: '香檳金' },
    { id: 'copper', name: '古銅色' },
    { id: 'holo', name: '鐳射全像' },
    { id: 'opal', name: '蛋白石' },
    { id: 'emerald', name: '翡翠綠寶石' },
    { id: 'ruby', name: '紅寶石' },
    { id: 'sapphire', name: '藍寶石' },
    { id: 'amethyst', name: '紫水晶' },
    { id: 'aurora', name: '北極光' },
    { id: 'sunset', name: '夕陽晚霞' },
    { id: 'oceanglow', name: '閃閃海洋' },
    { id: 'fire', name: '火焰' },
    { id: 'clouds', name: '藍天白雲' },
    { id: 'mintglitter', name: '薄荷亮粉' },
    { id: 'blueglitter', name: '藍色亮粉' },
    { id: 'purpleglitter', name: '紫色亮粉' },
    { id: 'hearts', name: '愛心圖案' },
    { id: 'starsPattern', name: '星星圖案' },
    { id: 'polka', name: '圓點點' },
    { id: 'rainbowstripes', name: '彩虹條紋' },
    { id: 'marble', name: '大理石' },
    { id: 'wood', name: '木紋' }
  ];

  // 只保留最近用到的幾種材質 (每張 1000x750 很吃記憶體)，其餘用到再重畫
  const cache = new Map();
  const swatches = {};
  const release = (c) => { c.width = c.height = 0; };
  let scratch = null; // 畫小圖示共用的一張暫存畫布
  function ensure(id) {
    const hit = cache.get(id);
    if (hit) { cache.delete(id); cache.set(id, hit); return hit; }
    const canvas = newCanvas();
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    builders[id](ctx);
    const entry = { canvas, data: null };
    cache.set(id, entry);
    // iPhone/iPad 對畫布總記憶體有上限，丟掉的畫布要歸零才會馬上釋放
    while (cache.size > 2) {
      const old = cache.keys().next().value;
      release(cache.get(old).canvas);
      cache.delete(old);
    }
    return entry;
  }
  function dataOf(id) {
    const e = ensure(id);
    if (!e.data) e.data = e.canvas.getContext('2d').getImageData(0, 0, W, H).data;
    return e.data;
  }

  window.SPARKLE = {
    list: LIST,
    has: (id) => LIST.some((s) => s.id === id),
    canvas: (id) => ensure(id).canvas,
    // 取某個像素位置的顏色 (填色用)
    rgbAt(id, x, y) {
      const d = dataOf(id);
      const i = ((y % H) * W + (x % W)) * 4;
      return [d[i], d[i + 1], d[i + 2]];
    },
    // 全部小圖示畫完後釋放暫存畫布
    releaseScratch() { if (scratch) { release(scratch); scratch = null; } },
    // 小圖示 (調色盤用)
    swatch(id, size) {
      const key = id + size;
      if (swatches[key]) return swatches[key];
      const c = document.createElement('canvas');
      c.width = c.height = size;
      const ctx = c.getContext('2d');
      let src = cache.get(id) && cache.get(id).canvas;
      if (!src) { // 32 種材質全用同一張暫存畫布畫，不各自占記憶體
        if (!scratch) scratch = newCanvas();
        src = scratch;
        const sctx = src.getContext('2d', { willReadFrequently: true });
        sctx.clearRect(0, 0, W, H);
        builders[id](sctx);
      }
      ctx.drawImage(src, 300, 200, 220, 220, 0, 0, size, size);
      swatches[key] = c.toDataURL('image/png');
      release(c);
      return swatches[key];
    },
    sparkleCross
  };
})();
