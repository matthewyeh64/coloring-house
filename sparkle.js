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
    { id: 'scales', name: '人魚鱗片' }
  ];

  const cache = {};
  function ensure(id) {
    if (cache[id]) return cache[id];
    const canvas = newCanvas();
    const ctx = canvas.getContext('2d');
    builders[id](ctx);
    const data = ctx.getImageData(0, 0, W, H).data;
    cache[id] = { canvas, data };
    return cache[id];
  }

  window.SPARKLE = {
    list: LIST,
    has: (id) => LIST.some((s) => s.id === id),
    canvas: (id) => ensure(id).canvas,
    // 取某個像素位置的顏色 (填色用)
    rgbAt(id, x, y) {
      const d = ensure(id).data;
      const i = ((y % H) * W + (x % W)) * 4;
      return [d[i], d[i + 1], d[i + 2]];
    },
    // 小圖示 (調色盤用)
    swatch(id, size) {
      const c = document.createElement('canvas');
      c.width = c.height = size;
      const ctx = c.getContext('2d');
      ctx.drawImage(ensure(id).canvas, 300, 200, 220, 220, 0, 0, size, size);
      return c.toDataURL('image/png');
    },
    sparkleCross
  };
})();
