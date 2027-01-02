(() => {
  'use strict';

  const CANVAS_W = 1000;
  const CANVAS_H = 750;
  const MAX_UNDO = 10;

  // 調色盤：鮮豔 / 粉彩 / 自然與膚色 (閃亮色在 sparkle.js)
  const PALETTES = {
    basic: [
      { name: '蘋果紅', hex: '#FF3B30' }, { name: '深紅', hex: '#C81E3A' }, { name: '草莓粉', hex: '#FF6B9D' },
      { name: '桃紅', hex: '#FF2E93' }, { name: '洋紅', hex: '#E11D8E' }, { name: '橘紅', hex: '#FF5722' },
      { name: '橘子橘', hex: '#FF8C24' }, { name: '琥珀', hex: '#FFB020' }, { name: '太陽黃', hex: '#FFD60A' },
      { name: '檸檬黃', hex: '#F4F03C' }, { name: '萊姆綠', hex: '#7ED957' }, { name: '草綠', hex: '#4CC24A' },
      { name: '森林綠', hex: '#1CA65A' }, { name: '深綠', hex: '#0B6E3A' }, { name: '薄荷綠', hex: '#2EE6A6' },
      { name: '青綠', hex: '#14B8A6' }, { name: '水藍', hex: '#22D3EE' }, { name: '天空藍', hex: '#38BDF8' },
      { name: '海洋藍', hex: '#2563EB' }, { name: '深藍', hex: '#1E3A8A' }, { name: '靛藍', hex: '#4F46E5' },
      { name: '葡萄紫', hex: '#8B5CF6' }, { name: '薰衣草', hex: '#C084FC' }, { name: '紫紅', hex: '#C026D3' },
      { name: '純潔白', hex: '#FFFFFF' }, { name: '烏鴉黑', hex: '#222222' }
    ],
    soft: [
      { name: '櫻花粉', hex: '#FFC2D1' }, { name: '棉花糖粉', hex: '#FFB3C6' }, { name: '淡粉', hex: '#FFD9E2' },
      { name: '蜜桃', hex: '#FFCBA4' }, { name: '杏色', hex: '#FFDAB9' }, { name: '奶油橘', hex: '#FFE5B4' },
      { name: '奶油黃', hex: '#FFF3B0' }, { name: '香蕉黃', hex: '#FDFD96' }, { name: '嫩芽綠', hex: '#E4F5B0' },
      { name: '抹茶綠', hex: '#C9F2C7' }, { name: '薄荷糖', hex: '#B5EAD7' }, { name: '冰藍', hex: '#A0E7E5' },
      { name: '嬰兒藍', hex: '#BDE0FE' }, { name: '粉天藍', hex: '#A2D2FF' }, { name: '淡紫', hex: '#CDB4DB' },
      { name: '丁香', hex: '#E2CFEA' }, { name: '玫瑰粉', hex: '#F4C2C2' }, { name: '珊瑚粉', hex: '#FFB5A7' },
      { name: '米色', hex: '#F7E1D7' }, { name: '雲朵白', hex: '#EDEDE9' }, { name: '橄欖淡綠', hex: '#DDE5B6' },
      { name: '灰綠', hex: '#CAD2C5' }, { name: '淡青', hex: '#CFF5F0' }, { name: '淡藍紫', hex: '#C8C6F5' }
    ],
    earth: [
      { name: '淺膚色', hex: '#FFE0BD' }, { name: '膚色', hex: '#FFD0A8' }, { name: '小麥色', hex: '#F1C27D' },
      { name: '蜜糖色', hex: '#E0AC69' }, { name: '古銅膚', hex: '#C68642' }, { name: '深膚色', hex: '#8D5524' },
      { name: '深咖啡膚', hex: '#5C3317' }, { name: '巧克力', hex: '#8B5A2B' }, { name: '赭紅', hex: '#A0522D' },
      { name: '磚紅', hex: '#B04A3A' }, { name: '鐵鏽', hex: '#7C2D12' }, { name: '咖啡', hex: '#6B4423' },
      { name: '卡其', hex: '#D2B48C' }, { name: '沙色', hex: '#C2B280' }, { name: '橄欖綠', hex: '#7A8B3A' },
      { name: '苔蘚綠', hex: '#556B2F' }, { name: '墨綠', hex: '#2F4F4F' }, { name: '海軍藍', hex: '#1F2A44' },
      { name: '石板灰', hex: '#708090' }, { name: '淺灰', hex: '#CBD5E1' }, { name: '灰色', hex: '#9CA3AF' },
      { name: '深灰', hex: '#4B5563' }, { name: '酒紅', hex: '#722F37' }, { name: '焦糖', hex: '#C47F33' }
    ]
  };
  const COLORS = PALETTES.basic;

  // DOM 元素
  const canvasStage = document.getElementById('canvas-stage');
  const paperFrame = document.getElementById('paper-frame');
  const paintCanvas = document.getElementById('paint-canvas');
  const strokeCanvas = document.getElementById('stroke-canvas');
  const outlineCanvas = document.getElementById('outline-canvas');

  const paintCtx = paintCanvas.getContext('2d', { willReadFrequently: true });
  const strokeCtx = strokeCanvas.getContext('2d', { willReadFrequently: true });
  const outlineCtx = outlineCanvas.getContext('2d', { willReadFrequently: true });

  // 離屏區域遮罩畫布：GPU 加速 destination-in 裁切「不塗出去」範圍
  const maskCanvas = document.createElement('canvas');
  maskCanvas.width = CANVAS_W;
  maskCanvas.height = CANVAS_H;
  const maskCtx = maskCanvas.getContext('2d');

  const colorGrid = document.getElementById('color-grid');
  const toolList = document.getElementById('tool-list');
  const sizePicker = document.getElementById('size-picker');

  const btnTemplates = document.getElementById('btn-templates');
  const btnStayInside = document.getElementById('btn-stay-inside');
  const btnUndo = document.getElementById('btn-undo');
  const btnClear = document.getElementById('btn-clear');
  const btnSave = document.getElementById('btn-save');
  const btnSound = document.getElementById('btn-sound');

  const badgeEmoji = document.getElementById('badge-emoji');
  const badgeName = document.getElementById('badge-name');

  const templatesModal = document.getElementById('templates-modal');
  const templatesGrid = document.getElementById('templates-grid');
  const closeTemplatesBtn = document.getElementById('close-templates');
  const customImageInput = document.getElementById('custom-image-input');

  const clearModal = document.getElementById('clear-modal');
  const cancelClearBtn = document.getElementById('cancel-clear');
  const confirmClearBtn = document.getElementById('confirm-clear');
  const toastEl = document.getElementById('toast');

  // 應用程式狀態
  const state = {
    tool: 'crayon', // crayon | marker | watercolor | sparkle | bucket | eraser
    color: COLORS[0].hex,
    brushSize: 30,
    stayInside: true,
    soundOn: true,
    age: '1', // 圖案年齡層：1 | 2 | 3 | all
    currentTemplateId: window.COLORING_TEMPLATES[0].id,
    isDrawing: false,
    activePointerId: null,
    lastPt: null,
    pressureScale: 1, // Apple Pencil 壓力 → 筆刷粗細倍率
    lastPenTime: 0,   // 用於手掌誤觸防護
    rainbowHue: 0,
    special: null,
    paletteSet: 'basic',
    cat: 'all',
    regionMask: null, // Uint8Array(CANVAS_W * CANVAS_H) 用於不塗出去遮罩
    outlineBinary: null, // Uint8Array(CANVAS_W * CANVAS_H) 1=線稿牆壁, 0=可塗區域
    outlineImageData: null,
    undoStacks: new Map(), // templateId -> ImageData[]
    savedDrawings: new Map(), // templateId -> ImageData
    customTemplates: [] // 匯入的圖片轉線稿
  };

  // --- 輕量 Web Audio 可愛音效 ---
  let audioCtx = null;
  function playTone(freq, duration = 0.08, type = 'sine', gainVal = 0.09) {
    if (!state.soundOn) return;
    try {
      if (!audioCtx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;
        audioCtx = new AudioContext();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (_) {
      // 忽略瀏覽器音效限制
    }
  }

  function playPopSound() {
    playTone(520, 0.07, 'sine', 0.08);
  }

  function playFillSound() {
    playTone(440, 0.08, 'triangle', 0.09);
    setTimeout(() => playTone(660, 0.11, 'triangle', 0.09), 55);
  }

  function playSuccessSound() {
    playTone(523.25, 0.09, 'sine', 0.08);
    setTimeout(() => playTone(659.25, 0.09, 'sine', 0.08), 80);
    setTimeout(() => playTone(783.99, 0.16, 'sine', 0.09), 160);
  }

  // --- 畫紙尺寸自適應 ---
  function fitPaperFrame() {
    const rect = canvasStage.getBoundingClientRect();
    const pad = 12;
    const availW = Math.max(200, rect.width - pad);
    const availH = Math.max(150, rect.height - pad);
    const targetRatio = CANVAS_W / CANVAS_H;

    let w = availW;
    let h = w / targetRatio;
    if (h > availH) {
      h = availH;
      w = h * targetRatio;
    }
    paperFrame.style.width = `${Math.floor(w)}px`;
    paperFrame.style.height = `${Math.floor(h)}px`;
  }

  if (window.ResizeObserver) {
    new ResizeObserver(fitPaperFrame).observe(canvasStage);
  }
  window.addEventListener('resize', fitPaperFrame);

  // --- 色彩工具 ---
  function hexToRgba(hex) {
    const clean = hex.replace('#', '');
    return [
      parseInt(clean.slice(0, 2), 16),
      parseInt(clean.slice(2, 4), 16),
      parseInt(clean.slice(4, 6), 16),
      255
    ];
  }

  function hslToHex(h, s, l) {
    s /= 100;
    l /= 100;
    const a = s * Math.min(l, 1 - l);
    const f = (n) => {
      const k = (n + h / 30) % 12;
      const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
      return Math.round(255 * color).toString(16).padStart(2, '0');
    };
    return `#${f(0)}${f(8)}${f(4)}`;
  }

  // --- 初始化調色盤與工具 ---
  function renderPalette() {
    colorGrid.innerHTML = '';
    document.querySelectorAll('#palette-tabs .ptab').forEach(b => {
      b.classList.toggle('active', b.dataset.set === state.paletteSet);
    });
    if (state.paletteSet === 'shiny' && window.SPARKLE) {
      window.SPARKLE.list.forEach((s) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'color-swatch shiny' + (state.special === s.id ? ' active' : '');
        btn.style.backgroundSize = 'cover';
        btn.dataset.sid = s.id;
        btn.style.backgroundColor = '#EEE';
        btn.setAttribute('aria-label', s.name);
        btn.title = s.name;
        btn.addEventListener('click', () => {
          state.special = s.id;
          if (state.tool === 'eraser' || state.tool === 'sparkle') selectTool('crayon');
          document.querySelectorAll('.color-swatch').forEach(el => el.classList.remove('active'));
          btn.classList.add('active');
          playPopSound();
        });
        colorGrid.appendChild(btn);
      });
      // 材質圖一張一張慢慢畫，避免一次卡住
      const token = (renderPalette.token = (renderPalette.token || 0) + 1);
      const todo = [...colorGrid.querySelectorAll('.color-swatch.shiny')];
      const step = () => {
        if (renderPalette.token !== token) return;
        if (!todo.length) { window.SPARKLE.releaseScratch(); return; }
        const b = todo.shift();
        b.style.backgroundImage = `url(${window.SPARKLE.swatch(b.dataset.sid, 92)})`;
        setTimeout(step, 16);
      };
      step();
      return;
    }
    (PALETTES[state.paletteSet] || COLORS).forEach((c, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'color-swatch' + (c.hex === '#FFFFFF' ? ' is-white' : '') + (!state.special && c.hex === state.color ? ' active' : '');
      btn.style.backgroundColor = c.hex;
      btn.setAttribute('aria-label', c.name);
      btn.title = c.name;
      btn.addEventListener('click', () => {
        state.color = c.hex;
        state.special = null;
        // 如果正在用橡皮擦，選顏色自動切回蠟筆，對小朋友更直覺！
        if (state.tool === 'eraser') {
          selectTool('crayon');
        }
        document.querySelectorAll('.color-swatch').forEach(el => el.classList.remove('active'));
        btn.classList.add('active');
        playPopSound();
      });
      colorGrid.appendChild(btn);
    });
  }

  function selectTool(toolName) {
    state.tool = toolName;
    document.querySelectorAll('.tool-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tool === toolName);
    });
  }

  toolList.addEventListener('click', (e) => {
    const btn = e.target.closest('.tool-btn');
    if (!btn) return;
    selectTool(btn.dataset.tool);
    playPopSound();
  });

  sizePicker.addEventListener('click', (e) => {
    const btn = e.target.closest('.size-btn');
    if (!btn) return;
    state.brushSize = Number(btn.dataset.size);
    document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    playPopSound();
  });

  // --- Undo 堆疊管理 ---
  function getUndoStack(id = state.currentTemplateId) {
    if (!state.undoStacks.has(id)) {
      state.undoStacks.set(id, []);
    }
    return state.undoStacks.get(id);
  }

  function pushUndoSnapshot() {
    const stack = getUndoStack();
    const snap = paintCtx.getImageData(0, 0, CANVAS_W, CANVAS_H);
    stack.push(snap);
    if (stack.length > MAX_UNDO) {
      stack.shift();
    }
    updateUndoButton();
  }

  function updateUndoButton() {
    const stack = getUndoStack();
    btnUndo.disabled = stack.length === 0;
  }

  function performUndo() {
    const stack = getUndoStack();
    if (stack.length === 0) return;
    const prev = stack.pop();
    paintCtx.putImageData(prev, 0, 0);
    state.savedDrawings.set(state.currentTemplateId, paintCtx.getImageData(0, 0, CANVAS_W, CANVAS_H));
    updateUndoButton();
    persistDrawing();
    playPopSound();
  }

  btnUndo.addEventListener('click', performUndo);

  // --- 載入線稿圖案 (將白色轉為透明底黑色線稿) ---
  function buildOutlineBinaryFromCanvas() {
    const imgData = outlineCtx.getImageData(0, 0, CANVAS_W, CANVAS_H);
    state.outlineImageData = imgData;
    const d = imgData.data;
    const bin = new Uint8Array(CANVAS_W * CANVAS_H);
    for (let i = 0, p = 0; i < d.length; i += 4, p++) {
      // alpha >= 75 視為黑色線條邊界
      bin[p] = d[i + 3] >= 75 ? 1 : 0;
    }
    state.outlineBinary = bin;
  }

  function whiteToTransparentOutline() {
    const imgData = outlineCtx.getImageData(0, 0, CANVAS_W, CANVAS_H);
    const d = imgData.data;
    for (let i = 0; i < d.length; i += 4) {
      const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
      // 白色底轉透明，深色線條保留為銳利深炭色
      const alpha = Math.min(255, Math.max(0, Math.round((240 - lum) * 1.6)));
      d[i] = 30;
      d[i + 1] = 27;
      d[i + 2] = 24;
      d[i + 3] = alpha;
    }
    outlineCtx.putImageData(imgData, 0, 0);
    buildOutlineBinaryFromCanvas();
  }

  function getAllTemplates() {
    return [...window.COLORING_TEMPLATES, ...state.customTemplates];
  }

  let loadToken = 0;
  function loadTemplate(templateId) {
    // 切換前先暫存當前畫作
    if (state.booted && state.currentTemplateId) {
      state.savedDrawings.set(
        state.currentTemplateId,
        paintCtx.getImageData(0, 0, CANVAS_W, CANVAS_H)
      );
    }

    const tpl = getAllTemplates().find(t => t.id === templateId) || window.COLORING_TEMPLATES[0];
    state.currentTemplateId = tpl.id;
    badgeEmoji.textContent = tpl.emoji;
    badgeName.textContent = tpl.name;

    // 恢復之前畫到一半的圖，或開啟全新白紙
    paintCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);
    if (state.savedDrawings.has(tpl.id)) {
      paintCtx.putImageData(state.savedDrawings.get(tpl.id), 0, 0);
    }
    strokeCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);
    // 只保留目前這張圖的復原紀錄，省記憶體 (iPad 很吃記憶體)
    for (const k of [...state.undoStacks.keys()]) {
      if (k !== tpl.id) state.undoStacks.delete(k);
    }
    updateUndoButton();

    // 快速連續切換圖案時，只認最後一次載入的結果
    const token = ++loadToken;
    const isStale = () => token !== loadToken;
    outlineCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);
    state.outlineBinary = null;

    if (tpl.customOutlineCanvas) {
      outlineCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);
      outlineCtx.drawImage(tpl.customOutlineCanvas, 0, 0);
      buildOutlineBinaryFromCanvas();
      return Promise.resolve();
    }

    // 圖片檔圖案 (AI 生成的線稿)
    if (tpl.src) {
      return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
          if (isStale()) return resolve();
          outlineCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);
          outlineCtx.fillStyle = '#FFFFFF';
          outlineCtx.fillRect(0, 0, CANVAS_W, CANVAS_H);
          outlineCtx.drawImage(img, 0, 0, CANVAS_W, CANVAS_H);
          whiteToTransparentOutline();
          resolve();
        };
        img.onerror = () => {
          if (isStale()) return resolve();
          outlineCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);
          buildOutlineBinaryFromCanvas();
          resolve();
        };
        img.src = tpl.src;
      });
    }

    return new Promise((resolve) => {
      const svgBlob = new Blob([tpl.svg], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(svgBlob);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        if (isStale()) return resolve();
        outlineCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);
        outlineCtx.fillStyle = '#FFFFFF';
        outlineCtx.fillRect(0, 0, CANVAS_W, CANVAS_H);
        outlineCtx.drawImage(img, 0, 0, CANVAS_W, CANVAS_H);
        whiteToTransparentOutline();
        resolve();
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        if (isStale()) return resolve();
        outlineCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);
        buildOutlineBinaryFromCanvas();
        resolve();
      };
      img.src = url;
    });
  }

  // --- 座標轉換 ---
  function getCanvasPoint(e) {
    const rect = paintCanvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * CANVAS_W;
    const y = ((e.clientY - rect.top) / rect.height) * CANVAS_H;
    return {
      x: Math.max(0, Math.min(CANVAS_W - 1, x)),
      y: Math.max(0, Math.min(CANVAS_H - 1, y))
    };
  }

  // --- 尋找最近的非線稿起點 (對三歲小孩超重要：點到黑線也能順利填色/防出界！) ---
  function findNearestOpenPixel(startX, startY) {
    const ix = Math.round(startX);
    const iy = Math.round(startY);
    const bin = state.outlineBinary;
    if (!bin) return { x: ix, y: iy };
    if (bin[iy * CANVAS_W + ix] === 0) return { x: ix, y: iy };

    for (let r = 1; r <= 7; r++) {
      for (let dy = -r; dy <= r; dy++) {
        for (let dx = -r; dx <= r; dx++) {
          const nx = ix + dx;
          const ny = iy + dy;
          if (nx >= 0 && nx < CANVAS_W && ny >= 0 && ny < CANVAS_H) {
            if (bin[ny * CANVAS_W + nx] === 0) {
              return { x: nx, y: ny };
            }
          }
        }
      }
    }
    return null;
  }

  // --- 計算封閉區域遮罩 (用於「不塗出去」模式) ---
  function computeRegionMask(startX, startY) {
    const seed = findNearestOpenPixel(startX, startY);
    if (!seed) return null;

    const bin = state.outlineBinary;
    const mask = new Uint8Array(CANVAS_W * CANVAS_H);
    const stack = new Int32Array(CANVAS_W * CANVAS_H);
    let sp = 0;

    const startIdx = seed.y * CANVAS_W + seed.x;
    mask[startIdx] = 1;
    stack[sp++] = startIdx;

    while (sp > 0) {
      const idx = stack[--sp];
      const x = idx % CANVAS_W;
      const y = (idx - x) / CANVAS_W;

      if (x > 0) {
        const left = idx - 1;
        if (mask[left] === 0 && bin[left] === 0) {
          mask[left] = 1;
          stack[sp++] = left;
        }
      }
      if (x < CANVAS_W - 1) {
        const right = idx + 1;
        if (mask[right] === 0 && bin[right] === 0) {
          mask[right] = 1;
          stack[sp++] = right;
        }
      }
      if (y > 0) {
        const up = idx - CANVAS_W;
        if (mask[up] === 0 && bin[up] === 0) {
          mask[up] = 1;
          stack[sp++] = up;
        }
      }
      if (y < CANVAS_H - 1) {
        const down = idx + CANVAS_W;
        if (mask[down] === 0 && bin[down] === 0) {
          mask[down] = 1;
          stack[sp++] = down;
        }
      }
    }
    return mask;
  }

  function prepareMaskCanvas(mask) {
    if (!mask) return false;
    const maskImg = maskCtx.createImageData(CANVAS_W, CANVAS_H);
    const md = maskImg.data;
    for (let p = 0; p < mask.length; p++) {
      if (mask[p]) {
        const i = p * 4;
        md[i] = 255;
        md[i + 1] = 255;
        md[i + 2] = 255;
        md[i + 3] = 255;
      }
    }
    maskCtx.putImageData(maskImg, 0, 0);
    return true;
  }

  // --- 油漆桶填色 (含邊緣 1px 擴張消除白邊) ---
  function floodFillAt(startX, startY, fillHex) {
    const seed = findNearestOpenPixel(startX, startY);
    if (!seed) return false;

    const bin = state.outlineBinary;
    const paintImg = paintCtx.getImageData(0, 0, CANVAS_W, CANVAS_H);
    const data = paintImg.data;
    const special = state.special;
    const [fr, fg, fb, fa] = hexToRgba(special ? '#FFFFFF' : fillHex);
    const setPx = (p, i) => {
      if (special) {
        const c = window.SPARKLE.rgbAt(special, i % CANVAS_W, (i / CANVAS_W) | 0);
        data[p] = c[0];
        data[p + 1] = c[1];
        data[p + 2] = c[2];
      } else {
        data[p] = fr;
        data[p + 1] = fg;
        data[p + 2] = fb;
      }
      data[p + 3] = fa;
    };

    const sIdx = (seed.y * CANVAS_W + seed.x) * 4;
    const tr = data[sIdx];
    const tg = data[sIdx + 1];
    const tb = data[sIdx + 2];
    const ta = data[sIdx + 3];

    // 如果目標顏色跟目前填充色幾乎一樣，就不用重填
    if (
      !special &&
      Math.abs(tr - fr) <= 6 &&
      Math.abs(tg - fg) <= 6 &&
      Math.abs(tb - fb) <= 6 &&
      Math.abs(ta - fa) <= 6
    ) {
      return false;
    }

    pushUndoSnapshot();

    const tol = 36;
    const visited = new Uint8Array(CANVAS_W * CANVAS_H);
    const filled = new Uint8Array(CANVAS_W * CANVAS_H);
    const stack = new Int32Array(CANVAS_W * CANVAS_H);
    let sp = 0;

    function matchesTarget(pixelIdx) {
      if (bin && bin[pixelIdx] === 1) return false;
      const p = pixelIdx * 4;
      const a = data[p + 3];
      if (ta < 20 && a < 20) return true;
      return (
        Math.abs(data[p] - tr) <= tol &&
        Math.abs(data[p + 1] - tg) <= tol &&
        Math.abs(data[p + 2] - tb) <= tol &&
        Math.abs(a - ta) <= tol
      );
    }

    const startPixel = seed.y * CANVAS_W + seed.x;
    visited[startPixel] = 1;
    stack[sp++] = startPixel;

    while (sp > 0) {
      const idx = stack[--sp];
      filled[idx] = 1;

      const x = idx % CANVAS_W;
      const y = (idx - x) / CANVAS_W;

      if (x > 0) {
        const n = idx - 1;
        if (!visited[n] && matchesTarget(n)) {
          visited[n] = 1;
          stack[sp++] = n;
        }
      }
      if (x < CANVAS_W - 1) {
        const n = idx + 1;
        if (!visited[n] && matchesTarget(n)) {
          visited[n] = 1;
          stack[sp++] = n;
        }
      }
      if (y > 0) {
        const n = idx - CANVAS_W;
        if (!visited[n] && matchesTarget(n)) {
          visited[n] = 1;
          stack[sp++] = n;
        }
      }
      if (y < CANVAS_H - 1) {
        const n = idx + CANVAS_W;
        if (!visited[n] && matchesTarget(n)) {
          visited[n] = 1;
          stack[sp++] = n;
        }
      }
    }

    // 上色 + 往黑線下方擴張 1px 消除抗鋸齒白邊
    for (let i = 0; i < filled.length; i++) {
      if (filled[i]) setPx(i * 4, i);
    }

    if (bin) {
      for (let y = 1; y < CANVAS_H - 1; y++) {
        for (let x = 1; x < CANVAS_W - 1; x++) {
          const i = y * CANVAS_W + x;
          if (!filled[i] && bin[i] === 1) {
            if (
              filled[i - 1] ||
              filled[i + 1] ||
              filled[i - CANVAS_W] ||
              filled[i + CANVAS_W]
            ) {
              setPx(i * 4, i);
            }
          }
        }
      }
    }

    paintCtx.putImageData(paintImg, 0, 0);
    state.savedDrawings.set(state.currentTemplateId, paintImg);
    return true;
  }

  // --- 各種畫筆繪製邏輯 ---
  function drawStar(ctx, cx, cy, outerR, color) {
    const innerR = outerR * 0.45;
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const angle = (Math.PI / 5) * i - Math.PI / 2;
      const px = cx + Math.cos(angle) * r;
      const py = cy + Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function stampCrayon(ctx, x, y, radius, color) {
    ctx.fillStyle = color;
    const density = Math.max(16, Math.round(radius * 1.4));
    if (typeof color !== 'string') {
      // 材質圖案一顆一顆填在手機上會卡死，改成整把顆粒一次填完
      ctx.globalAlpha = 0.7;
      ctx.beginPath();
      for (let i = 0; i < density; i++) {
        const angle = Math.random() * Math.PI * 2;
        const dist = Math.sqrt(Math.random()) * radius;
        const px = x + Math.cos(angle) * dist;
        const py = y + Math.sin(angle) * dist;
        const dotR = 1.2 + Math.random() * 2.2;
        ctx.moveTo(px + dotR, py);
        ctx.arc(px, py, dotR, 0, Math.PI * 2);
      }
      ctx.fill();
      ctx.globalAlpha = 1;
      return;
    }
    for (let i = 0; i < density; i++) {
      const angle = Math.random() * Math.PI * 2;
      const dist = Math.sqrt(Math.random()) * radius;
      const px = x + Math.cos(angle) * dist;
      const py = y + Math.sin(angle) * dist;
      const dotR = 1.2 + Math.random() * 2.2;
      ctx.globalAlpha = 0.35 + Math.random() * 0.5;
      ctx.beginPath();
      ctx.arc(px, py, dotR, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  // 目前的顏色：一般色是 hex，閃亮色是材質圖案
  // 材質圖案很占記憶體，只留目前這一個
  let patternId = null;
  let pattern = null;
  function currentPaint() {
    if (!state.special || !window.SPARKLE) return state.color;
    if (patternId !== state.special) {
      pattern = strokeCtx.createPattern(window.SPARKLE.canvas(state.special), 'repeat');
      patternId = state.special;
    }
    return pattern;
  }

  // 閃亮色畫的時候，偶爾冒出小星星光點
  function addGlints(x, y, size) {
    if (!state.special || state.special === 'candy') return;
    if (Math.random() > 0.3) return;
    const gx = x + (Math.random() - 0.5) * size;
    const gy = y + (Math.random() - 0.5) * size;
    window.SPARKLE.sparkleCross(strokeCtx, gx, gy, 3 + Math.random() * Math.max(3, size * 0.18), 'rgba(255,255,255,0.95)');
  }

  function drawSegmentOnBuffer(from, to) {
    const dist = Math.hypot(to.x - from.x, to.y - from.y);
    const size = state.brushSize * state.pressureScale;
    const radius = size / 2;

    if (state.tool === 'eraser') {
      paintCtx.save();
      paintCtx.globalCompositeOperation = 'destination-out';
      paintCtx.lineCap = 'round';
      paintCtx.lineJoin = 'round';
      paintCtx.lineWidth = size * 1.2;
      paintCtx.strokeStyle = 'rgba(0,0,0,1)';
      paintCtx.beginPath();
      paintCtx.moveTo(from.x, from.y);
      paintCtx.lineTo(to.x, to.y);
      paintCtx.stroke();
      paintCtx.restore();
      return;
    }

    if (state.tool === 'marker' || state.tool === 'watercolor') {
      strokeCtx.save();
      strokeCtx.lineCap = 'round';
      strokeCtx.lineJoin = 'round';
      strokeCtx.lineWidth = size;
      strokeCtx.strokeStyle = currentPaint();
      strokeCtx.beginPath();
      strokeCtx.moveTo(from.x, from.y);
      strokeCtx.lineTo(to.x, to.y);
      strokeCtx.stroke();
      strokeCtx.restore();
      addGlints(to.x, to.y, size);
      return;
    }

    if (state.tool === 'crayon') {
      const steps = Math.max(1, Math.ceil(dist / 3));
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const x = from.x + (to.x - from.x) * t;
        const y = from.y + (to.y - from.y) * t;
        stampCrayon(strokeCtx, x, y, radius, currentPaint());
      }
      addGlints(to.x, to.y, size);
      return;
    }

    if (state.tool === 'sparkle') {
      const steps = Math.max(1, Math.ceil(dist / 6));
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const x = from.x + (to.x - from.x) * t;
        const y = from.y + (to.y - from.y) * t;
        state.rainbowHue = (state.rainbowHue + 4) % 360;
        const rainbowColor = hslToHex(state.rainbowHue, 92, 58);

        strokeCtx.fillStyle = rainbowColor;
        strokeCtx.beginPath();
        strokeCtx.arc(x, y, radius * 0.72, 0, Math.PI * 2);
        strokeCtx.fill();

        if (Math.random() < 0.45) {
          const sx = x + (Math.random() - 0.5) * size * 1.4;
          const sy = y + (Math.random() - 0.5) * size * 1.4;
          const starColor = hslToHex((state.rainbowHue + 45) % 360, 95, 65);
          drawStar(strokeCtx, sx, sy, Math.max(5, radius * 0.45), starColor);
        }
      }
    }
  }

  // 把不塗出去的區域遮罩套用到 strokeCanvas (GPU destination-in)
  function applyRegionMaskToStroke() {
    if (!state.stayInside || !state.regionMask) return;
    strokeCtx.save();
    strokeCtx.globalCompositeOperation = 'destination-in';
    strokeCtx.drawImage(maskCanvas, 0, 0);
    strokeCtx.restore();
  }

  // 滑鼠/觸控筆畫事件
  paintCanvas.addEventListener('pointerdown', (e) => {
    if (state.isDrawing) return;
    e.preventDefault();
    if (!state.outlineBinary) return; // 圖案還在載入

    // 手掌防誤觸：用 Apple Pencil 時，忽略剛剛才出現的手指觸碰
    if (e.pointerType === 'pen') {
      state.lastPenTime = Date.now();
    } else if (e.pointerType === 'touch' && Date.now() - state.lastPenTime < 1500) {
      return;
    }
    updatePressure(e);
    const pt = getCanvasPoint(e);

    if (state.tool === 'bucket') {
      if (floodFillAt(pt.x, pt.y, state.color)) {
        playFillSound();
        persistDrawing();
      }
      return;
    }

    pushUndoSnapshot();
    state.isDrawing = true;
    state.activePointerId = e.pointerId;
    state.lastPt = pt;
    paintCanvas.setPointerCapture(e.pointerId);

    // 準備不塗出去遮罩 (橡皮擦除外)
    if (state.stayInside && state.tool !== 'eraser') {
      const mask = computeRegionMask(pt.x, pt.y);
      state.regionMask = prepareMaskCanvas(mask) ? true : null;
    } else {
      state.regionMask = null;
    }

    strokeCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);
    strokeCanvas.style.opacity = state.tool === 'watercolor' ? '0.48' : '1';

    drawSegmentOnBuffer(pt, pt);
    applyRegionMaskToStroke();
  });

  paintCanvas.addEventListener('pointermove', (e) => {
    if (!state.isDrawing || e.pointerId !== state.activePointerId) return;
    e.preventDefault();
    // 使用合併事件，Apple Pencil 的線條更滑順
    const events = (e.getCoalescedEvents && e.getCoalescedEvents()) || [];
    const list = events.length ? events : [e];
    for (const ev of list) {
      updatePressure(ev);
      const pt = getCanvasPoint(ev);
      drawSegmentOnBuffer(state.lastPt, pt);
      state.lastPt = pt;
    }
    applyRegionMaskToStroke();
  });

  function finishStroke(e) {
    if (!state.isDrawing || e.pointerId !== state.activePointerId) return;
    state.isDrawing = false;
    state.activePointerId = null;

    if (state.tool !== 'eraser') {
      applyRegionMaskToStroke();
      paintCtx.save();
      paintCtx.globalAlpha = state.tool === 'watercolor' ? 0.48 : 1;
      paintCtx.drawImage(strokeCanvas, 0, 0);
      paintCtx.restore();
    }

    strokeCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);
    strokeCanvas.style.opacity = '1';
    state.regionMask = null;
    state.pressureScale = 1;
    state.savedDrawings.set(state.currentTemplateId, paintCtx.getImageData(0, 0, CANVAS_W, CANVAS_H));
    persistDrawing();
  }

  function updatePressure(e) {
    if (e.pointerType === 'pen' && e.pressure > 0) {
      state.pressureScale = 0.55 + e.pressure * 0.9;
    } else {
      state.pressureScale = 1;
    }
  }

  paintCanvas.addEventListener('pointerup', finishStroke);
  paintCanvas.addEventListener('pointercancel', finishStroke);

  // --- 頂部按鈕功能 ---
  btnStayInside.addEventListener('click', () => {
    state.stayInside = !state.stayInside;
    btnStayInside.classList.toggle('active', state.stayInside);
    btnStayInside.setAttribute('aria-pressed', String(state.stayInside));
    btnStayInside.querySelector('.btn-label').textContent = state.stayInside ? '不塗出去' : '自由畫';
    btnStayInside.querySelector('.btn-icon').textContent = state.stayInside ? '🛡️' : '🔓';
    playPopSound();
  });

  btnSound.addEventListener('click', () => {
    state.soundOn = !state.soundOn;
    try { localStorage.setItem('gh-sound', state.soundOn ? '1' : '0'); } catch (_) {}
    btnSound.classList.toggle('active', state.soundOn);
    btnSound.setAttribute('aria-pressed', String(state.soundOn));
    btnSound.querySelector('.btn-icon').textContent = state.soundOn ? '🔊' : '🔇';
    if (state.soundOn) playPopSound();
  });

  // 全部擦掉確認
  btnClear.addEventListener('click', () => {
    clearModal.classList.remove('hidden');
    playPopSound();
  });

  cancelClearBtn.addEventListener('click', () => {
    clearModal.classList.add('hidden');
    playPopSound();
  });

  confirmClearBtn.addEventListener('click', () => {
    pushUndoSnapshot();
    paintCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);
    state.savedDrawings.set(state.currentTemplateId, paintCtx.getImageData(0, 0, CANVAS_W, CANVAS_H));
    clearModal.classList.add('hidden');
    persistDrawing(true);
    playPopSound();
  });

  // 存成圖片 (合併白底 + 顏色層 + 線稿層)
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove('hidden');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toastEl.classList.add('hidden');
    }, 2600);
  }

  btnSave.addEventListener('click', () => {
    const out = document.createElement('canvas');
    out.width = CANVAS_W;
    out.height = CANVAS_H;
    const octx = out.getContext('2d');
    octx.fillStyle = '#FFFFFF';
    octx.fillRect(0, 0, CANVAS_W, CANVAS_H);
    octx.drawImage(paintCanvas, 0, 0);
    octx.drawImage(outlineCanvas, 0, 0);

    const tpl = getAllTemplates().find(t => t.id === state.currentTemplateId);
    const filename = `${tpl ? tpl.name : '我的畫作'}-${Date.now()}.png`;

    out.toBlob(async (blob) => {
      if (!blob) {
        showToast('😢 存檔失敗了，再試一次吧！');
        return;
      }
      const file = new File([blob], filename, { type: 'image/png' });

      // iPad：開啟系統分享表，可直接選「儲存影像」存進相簿
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({ files: [file], title: filename });
          playSuccessSound();
          showToast('🎉 太棒了！作品已經存起來囉！');
        } catch (err) {
          // 使用者按取消就什麼都不做
        }
        return;
      }

      // 電腦：直接下載
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      playSuccessSound();
      showToast('🎉 太棒了！作品已經存起來囉！');
    }, 'image/png');
  });

  // --- 換圖案彈窗 ---
  function renderTemplateGallery() {
    templatesGrid.innerHTML = '';
    syncAgeTabs();
    syncCatTabs();
    getAllTemplates()
      .filter(tpl => tpl.age === undefined || tpl.age === 0 || state.age === 'all' || String(tpl.age) === state.age)
      .filter(tpl => state.cat === 'all' || tpl.cat === state.cat || tpl.age === 0)
      .forEach(tpl => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'template-card' + (tpl.id === state.currentTemplateId ? ' active' : '');

      const thumb = document.createElement('div');
      thumb.className = 'template-thumb';
      if (tpl.thumbUrl) {
        const img = document.createElement('img');
        img.src = tpl.thumbUrl;
        img.alt = tpl.name;
        thumb.appendChild(img);
      } else {
        thumb.innerHTML = tpl.svg;
      }

      const title = document.createElement('div');
      title.className = 'template-title';
      title.textContent = `${tpl.emoji} ${tpl.name}`;

      card.appendChild(thumb);
      card.appendChild(title);

      // 匯入的圖案可以刪除 (家長用)
      if (tpl.customOutlineCanvas) {
        const del = document.createElement('span');
        del.className = 'template-delete';
        del.textContent = '✕';
        del.setAttribute('role', 'button');
        del.setAttribute('aria-label', '刪除這張匯入的圖案');
        del.addEventListener('click', (ev) => {
          ev.stopPropagation();
          if (window.confirm(`要刪除「${tpl.name}」和上面的塗色嗎？刪除後就找不回來囉。`)) {
            deleteCustomTemplate(tpl.id);
          }
        });
        card.appendChild(del);
      }

      card.addEventListener('click', async () => {
        await loadTemplate(tpl.id);
        templatesModal.classList.add('hidden');
        playSuccessSound();
      });

      templatesGrid.appendChild(card);
    });
  }

  // --- 年齡層分頁：切換時順便套用適合的筆刷大小 ---
  const ageTabs = document.getElementById('age-tabs');
  const catTabs = document.getElementById('cat-tabs');
  function syncCatTabs() {
    catTabs.querySelectorAll('.cat-tab').forEach(b => b.classList.toggle('active', b.dataset.cat === state.cat));
  }
  catTabs.addEventListener('click', (e) => {
    const b = e.target.closest('.cat-tab');
    if (!b) return;
    state.cat = b.dataset.cat;
    playPopSound();
    renderTemplateGallery();
  });
  function syncAgeTabs() {
    ageTabs.querySelectorAll('.age-tab').forEach(b => b.classList.toggle('active', b.dataset.age === state.age));
  }
  ageTabs.addEventListener('click', (e) => {
    const b = e.target.closest('.age-tab');
    if (!b) return;
    state.age = b.dataset.age;
    if (window.GH && GH.AGES[state.age] && GH.age !== state.age) GH.setAge(state.age);
    const sizeByAge = { '1': 54, '2': 30, '3': 14 };
    if (sizeByAge[state.age]) {
      state.brushSize = sizeByAge[state.age];
      if (state.age === '1') state.stayInside = true;
      syncUIWithState();
    }
    playPopSound();
    renderTemplateGallery();
    saveSettings();
  });

  btnTemplates.addEventListener('click', () => {
    renderTemplateGallery();
    templatesModal.classList.remove('hidden');
    playPopSound();
  });

  closeTemplatesBtn.addEventListener('click', () => {
    templatesModal.classList.add('hidden');
    playPopSound();
  });

  // 點擊彈窗外部背景關閉
  templatesModal.addEventListener('click', (e) => {
    if (e.target === templatesModal) templatesModal.classList.add('hidden');
  });
  clearModal.addEventListener('click', (e) => {
    if (e.target === clearModal) clearModal.classList.add('hidden');
  });

  // --- 家長匯入圖片自動轉成著色線稿 ---
  function convertPhotoToLineArt(img) {
    const tmp = document.createElement('canvas');
    tmp.width = CANVAS_W;
    tmp.height = CANVAS_H;
    const tctx = tmp.getContext('2d', { willReadFrequently: true });

    tctx.fillStyle = '#FFFFFF';
    tctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

    // 等比例縮放至 1000x750 畫紙內
    const scale = Math.min((CANVAS_W - 40) / img.width, (CANVAS_H - 40) / img.height);
    const dw = img.width * scale;
    const dh = img.height * scale;
    const dx = (CANVAS_W - dw) / 2;
    const dy = (CANVAS_H - dh) / 2;
    tctx.drawImage(img, dx, dy, dw, dh);

    const src = tctx.getImageData(0, 0, CANVAS_W, CANVAS_H);
    const sd = src.data;

    // 判斷是否已經是黑白線稿 (高比例接近純白/純黑)
    let bwCount = 0;
    const totalPixels = CANVAS_W * CANVAS_H;
    const gray = new Uint8Array(totalPixels);
    for (let i = 0, p = 0; i < sd.length; i += 4, p++) {
      const g = Math.round(0.299 * sd[i] + 0.587 * sd[i + 1] + 0.114 * sd[i + 2]);
      gray[p] = g;
      if (g > 215 || g < 65) bwCount++;
    }

    const out = tctx.createImageData(CANVAS_W, CANVAS_H);
    const od = out.data;

    if (bwCount / totalPixels > 0.82) {
      // 已經是線稿圖：直接做清晰二值化去白底
      for (let p = 0; p < totalPixels; p++) {
        const i = p * 4;
        const alpha = gray[p] < 175 ? 255 : 0;
        od[i] = 30;
        od[i + 1] = 27;
        od[i + 2] = 24;
        od[i + 3] = alpha;
      }
    } else {
      // 一般彩色圖片：使用 Sobel 邊緣偵測轉粗線稿
      for (let y = 1; y < CANVAS_H - 1; y++) {
        for (let x = 1; x < CANVAS_W - 1; x++) {
          const idx = y * CANVAS_W + x;
          const gx =
            -gray[idx - CANVAS_W - 1] + gray[idx - CANVAS_W + 1] -
            2 * gray[idx - 1] + 2 * gray[idx + 1] -
            gray[idx + CANVAS_W - 1] + gray[idx + CANVAS_W + 1];
          const gy =
            -gray[idx - CANVAS_W - 1] - 2 * gray[idx - CANVAS_W] - gray[idx - CANVAS_W + 1] +
            gray[idx + CANVAS_W - 1] + 2 * gray[idx + CANVAS_W] + gray[idx + CANVAS_W + 1];
          const mag = Math.sqrt(gx * gx + gy * gy);
          const i = idx * 4;
          if (mag > 95) {
            od[i] = 30;
            od[i + 1] = 27;
            od[i + 2] = 24;
            od[i + 3] = 255;
          }
        }
      }
    }

    tctx.putImageData(out, 0, 0);
    return tmp;
  }

  customImageInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = async () => {
        const lineCanvas = convertPhotoToLineArt(img);
        const customId = `custom-${Date.now()}`;
        const thumbCanvas = document.createElement('canvas');
        thumbCanvas.width = 400;
        thumbCanvas.height = 300;
        const thCtx = thumbCanvas.getContext('2d');
        thCtx.fillStyle = '#FFFFFF';
        thCtx.fillRect(0, 0, 400, 300);
        thCtx.drawImage(lineCanvas, 0, 0, 400, 300);

        const newTpl = {
          id: customId,
          name: `我的匯入圖案 ${state.customTemplates.length + 1}`,
          emoji: '🖼️',
          customOutlineCanvas: lineCanvas,
          thumbUrl: thumbCanvas.toDataURL('image/png')
        };
        state.customTemplates.push(newTpl);
        persistCustomTemplate(newTpl);

        await loadTemplate(customId);
        templatesModal.classList.add('hidden');
        playSuccessSound();
        showToast('✨ 圖片已經變成著色線稿囉！');
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  });

  // --- 自動存檔：畫作存在 IndexedDB，設定存在 localStorage ---
  const DB_NAME = 'coloring-house';
  const STORE = 'drawings';
  const SETTINGS_KEY = 'coloring-house-settings';

  const dbPromise = new Promise((resolve) => {
    if (!window.indexedDB) return resolve(null);
    try {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => req.result.createObjectStore(STORE);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch (_) {
      resolve(null);
    }
  });

  async function idbRun(mode, fn) {
    const db = await dbPromise;
    if (!db) return null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE, mode);
        const result = fn(tx.objectStore(STORE));
        tx.oncomplete = () => resolve(result && result.result !== undefined ? result.result : null);
        tx.onerror = tx.onabort = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    });
  }

  // 立即抓取目前畫布快照（toBlob 同步取樣），再非同步寫入
  function persistDrawing(isEmpty = false) {
    const id = state.currentTemplateId;
    if (isEmpty) {
      idbRun('readwrite', (s) => s.delete(id));
      return;
    }
    paintCanvas.toBlob((blob) => {
      if (blob) idbRun('readwrite', (s) => s.put(blob, id));
    }, 'image/png');
  }

  function blobToImageData(blob) {
    return new Promise((resolve) => {
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        const c = document.createElement('canvas');
        c.width = CANVAS_W;
        c.height = CANVAS_H;
        const cx = c.getContext('2d', { willReadFrequently: true });
        cx.drawImage(img, 0, 0);
        URL.revokeObjectURL(url);
        resolve(cx.getImageData(0, 0, CANVAS_W, CANVAS_H));
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        resolve(null);
      };
      img.src = url;
    });
  }

  async function restoreDrawings() {
    const db = await dbPromise;
    if (!db) return;
    const entries = await new Promise((resolve) => {
      const list = [];
      try {
        const req = db.transaction(STORE, 'readonly').objectStore(STORE).openCursor();
        req.onsuccess = () => {
          const cur = req.result;
          if (cur) {
            list.push([cur.key, cur.value]);
            cur.continue();
          } else {
            resolve(list);
          }
        };
        req.onerror = () => resolve(list);
      } catch (_) {
        resolve(list);
      }
    });
    for (const [key, value] of entries) {
      if (String(key).startsWith('tpl:')) {
        // 匯入的圖案：還原線稿
        if (!value || !value.outline) continue;
        const cvs = await blobToCanvas(value.outline);
        if (cvs && !state.customTemplates.some(t => t.id === value.id)) {
          state.customTemplates.push({
            id: value.id,
            name: value.name,
            emoji: value.emoji,
            customOutlineCanvas: cvs,
            thumbUrl: value.thumbUrl
          });
        }
      } else if (value instanceof Blob) {
        const data = await blobToImageData(value);
        if (data) state.savedDrawings.set(key, data);
      }
    }
    state.customTemplates.sort((a, b) => a.id.localeCompare(b.id));
  }

  function blobToCanvas(blob) {
    return new Promise((resolve) => {
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        const c = document.createElement('canvas');
        c.width = CANVAS_W;
        c.height = CANVAS_H;
        c.getContext('2d', { willReadFrequently: true }).drawImage(img, 0, 0);
        URL.revokeObjectURL(url);
        resolve(c);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        resolve(null);
      };
      img.src = url;
    });
  }

  function persistCustomTemplate(tpl) {
    tpl.customOutlineCanvas.toBlob((blob) => {
      if (!blob) return;
      idbRun('readwrite', (s) => s.put({
        id: tpl.id, name: tpl.name, emoji: tpl.emoji, thumbUrl: tpl.thumbUrl, outline: blob
      }, 'tpl:' + tpl.id));
    }, 'image/png');
  }

  async function deleteCustomTemplate(id) {
    state.customTemplates = state.customTemplates.filter(t => t.id !== id);
    state.savedDrawings.delete(id);
    state.undoStacks.delete(id);
    await idbRun('readwrite', (s) => s.delete('tpl:' + id));
    await idbRun('readwrite', (s) => s.delete(id));
    if (state.currentTemplateId === id) {
      await loadTemplate(window.COLORING_TEMPLATES[0].id);
    }
    renderTemplateGallery();
  }

  function saveSettings() {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify({
        tool: state.tool,
        color: state.color,
        special: state.special,
        brushSize: state.brushSize,
        stayInside: state.stayInside,
        soundOn: state.soundOn,
        age: state.age,
        templateId: state.currentTemplateId
      }));
    } catch (_) { /* 私密瀏覽模式可能不能存 */ }
  }

  function loadSettings() {
    try {
      const s = JSON.parse(localStorage.getItem(SETTINGS_KEY) || 'null');
      if (!s) return;
      if (['crayon', 'marker', 'watercolor', 'sparkle', 'bucket', 'eraser'].includes(s.tool)) state.tool = s.tool;
      if (COLORS.some(c => c.hex === s.color)) state.color = s.color;
      if (s.special && window.SPARKLE && window.SPARKLE.has(s.special)) {
        state.special = s.special;
        state.paletteSet = 'shiny';
      }
      if ([14, 30, 54].includes(s.brushSize)) state.brushSize = s.brushSize;
      if (typeof s.stayInside === 'boolean') state.stayInside = s.stayInside;
      if (typeof s.soundOn === 'boolean') state.soundOn = s.soundOn;
      if (['1', '2', '3', 'all'].includes(String(s.age))) state.age = String(s.age);
      // 匯入的圖案稍後才會還原；找不到時 loadTemplate 會自動改用第一張
      if (typeof s.templateId === 'string') state.currentTemplateId = s.templateId;
    } catch (_) { /* 忽略壞掉的設定 */ }
  }

  function syncUIWithState() {
    selectTool(state.tool);
    document.querySelectorAll('.size-btn').forEach(b => {
      b.classList.toggle('active', Number(b.dataset.size) === state.brushSize);
    });
    btnStayInside.classList.toggle('active', state.stayInside);
    btnStayInside.setAttribute('aria-pressed', String(state.stayInside));
    btnStayInside.querySelector('.btn-label').textContent = state.stayInside ? '不塗出去' : '自由畫';
    btnStayInside.querySelector('.btn-icon').textContent = state.stayInside ? '🛡️' : '🔓';
    btnSound.classList.toggle('active', state.soundOn);
    btnSound.setAttribute('aria-pressed', String(state.soundOn));
    btnSound.querySelector('.btn-icon').textContent = state.soundOn ? '🔊' : '🔇';
  }

  // 任何按鈕被按下後都順手保存設定
  document.addEventListener('click', () => setTimeout(saveSettings, 0));
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') saveSettings();
  });
  window.addEventListener('pagehide', saveSettings);

  // --- iPad 手勢防護：禁止雙指縮放、長按選單、雙擊放大 ---
  ['gesturestart', 'gesturechange', 'gestureend'].forEach(evt => {
    document.addEventListener(evt, (e) => e.preventDefault());
  });
  document.addEventListener('contextmenu', (e) => e.preventDefault());
  let lastTouchEnd = 0;
  document.addEventListener('touchend', (e) => {
    const now = Date.now();
    if (now - lastTouchEnd < 300) e.preventDefault();
    lastTouchEnd = now;
  }, { passive: false });

  // --- 鍵盤快捷鍵 (電腦使用) ---
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
      e.preventDefault();
      performUndo();
    } else if (e.key === 'Escape') {
      templatesModal.classList.add('hidden');
      clearModal.classList.add('hidden');
    }
  });

  // --- 離線支援 ---
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    });
  }

  // --- 啟動應用 ---
  document.getElementById('palette-tabs').addEventListener('click', (e) => {
    const b = e.target.closest('.ptab');
    if (!b) return;
    state.paletteSet = b.dataset.set;
    renderPalette();
    playPopSound();
  });

  // 年齡層：以共用的選擇為準（進站時選的）
  function applyAge(a, fromPicker) {
    state.age = a;
    const sizeByAge = { '1': 54, '2': 30, '3': 14 };
    if (fromPicker && sizeByAge[a]) {
      state.brushSize = sizeByAge[a];
      if (a === '1') state.stayInside = true;
    }
    if (state.booted) {
      syncUIWithState();
      renderTemplateGallery();
    }
    syncAgeTabs();
    saveSettings();
  }
  if (window.GH) {
    GH.onAge((a) => applyAge(a, true));
    const slot = document.getElementById('age-chip-slot');
    if (slot) GH.mountAgeChip(slot);
  }

  (async function boot() {
    loadSettings();
    if (window.GH && GH.age) state.age = GH.age;
    renderPalette();
    syncUIWithState();
    fitPaperFrame();
    await restoreDrawings();
    await loadTemplate(state.currentTemplateId);
    state.booted = true;
  })();
})();
