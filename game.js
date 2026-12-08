(() => {
  'use strict';

  // ---------- 資料 ----------
  const THINGS = [
    { e: '🐶', n: '小狗' }, { e: '🐱', n: '小貓' }, { e: '🐰', n: '兔子' }, { e: '🐻', n: '小熊' },
    { e: '🐼', n: '熊貓' }, { e: '🐸', n: '青蛙' }, { e: '🐥', n: '小雞' }, { e: '🐷', n: '小豬' },
    { e: '🐮', n: '乳牛' }, { e: '🐵', n: '猴子' }, { e: '🦁', n: '獅子' }, { e: '🐘', n: '大象' },
    { e: '🍎', n: '蘋果' }, { e: '🍌', n: '香蕉' }, { e: '🍓', n: '草莓' }, { e: '🍇', n: '葡萄' },
    { e: '🍊', n: '橘子' }, { e: '🍉', n: '西瓜' }, { e: '🍑', n: '水蜜桃' }, { e: '🍒', n: '櫻桃' },
    { e: '🚗', n: '汽車' }, { e: '🚌', n: '公車' }, { e: '🚲', n: '腳踏車' }, { e: '✈️', n: '飛機' },
    { e: '🚂', n: '火車' }, { e: '🚁', n: '直升機' }, { e: '🚢', n: '輪船' }, { e: '🚀', n: '火箭' },
    { e: '🌞', n: '太陽' }, { e: '⭐', n: '星星' }, { e: '🌈', n: '彩虹' }, { e: '🎈', n: '氣球' },
    { e: '🦋', n: '蝴蝶' }, { e: '🍦', n: '冰淇淋' }, { e: '🍪', n: '餅乾' }, { e: '🍩', n: '甜甜圈' },
    { e: '🍰', n: '蛋糕' }, { e: '🍕', n: '披薩' }, { e: '🍔', n: '漢堡' }, { e: '🌙', n: '月亮' },
    { e: '🐯', n: '老虎' }, { e: '🦊', n: '狐狸' }, { e: '🐨', n: '無尾熊' }, { e: '🐙', n: '章魚' },
    { e: '🦒', n: '長頸鹿' }, { e: '🦓', n: '斑馬' }, { e: '🐢', n: '烏龜' }, { e: '🐬', n: '海豚' },
    { e: '🐳', n: '鯨魚' }, { e: '🦀', n: '螃蟹' }, { e: '🐞', n: '瓢蟲' }, { e: '🐝', n: '蜜蜂' },
    { e: '🐔', n: '母雞' }, { e: '🐑', n: '綿羊' }, { e: '🐴', n: '馬' }, { e: '🦆', n: '鴨子' },
    { e: '🐭', n: '老鼠' }, { e: '🐧', n: '企鵝' }, { e: '🦉', n: '貓頭鷹' }, { e: '🦜', n: '鸚鵡' },
    { e: '🍋', n: '檸檬' }, { e: '🥝', n: '奇異果' }, { e: '🍍', n: '鳳梨' }, { e: '🍐', n: '梨子' },
    { e: '🥕', n: '紅蘿蔔' }, { e: '🌽', n: '玉米' }, { e: '🍅', n: '番茄' }, { e: '🥦', n: '花椰菜' },
    { e: '🍆', n: '茄子' }, { e: '🥭', n: '芒果' },
    { e: '🚒', n: '消防車' }, { e: '🚓', n: '警車' }, { e: '🚑', n: '救護車' }, { e: '🚜', n: '曳引機' },
    { e: '🛵', n: '機車' }, { e: '🚤', n: '快艇' }, { e: '🚕', n: '計程車' },
    { e: '🌸', n: '花朵' }, { e: '🌳', n: '大樹' }, { e: '⚽', n: '足球' }, { e: '🎁', n: '禮物' },
    { e: '👑', n: '皇冠' }, { e: '☂️', n: '雨傘' }, { e: '🎸', n: '吉他' }, { e: '🥁', n: '鼓' },
    { e: '🏠', n: '房子' }, { e: '🔔', n: '鈴鐺' }
  ];
  const NAME = Object.fromEntries(THINGS.map((t) => [t.e, t.n]));
  const byE = (list) => list.map((e) => ({ e, n: NAME[e] }));

  // 簡單好認的一組，給年紀小的玩 (只放最常見的)
  const EASY = byE(['🐶', '🐱', '🐰', '🐻', '🐼', '🐸', '🐥', '🐷', '🐮', '🍎', '🍌', '🍓', '🍇', '🚗', '🚌', '✈️', '🌞', '⭐', '🌈', '🎈', '🦋',
    '🐯', '🐧', '🐢', '🐬', '🐝', '🐞', '🍋', '🍍', '🥕', '🍅', '🚒', '🚓', '🚜', '🚤', '🌸', '🌳', '⚽', '🎁', '👑', '🏠', '🍊', '🍉', '🦁', '🐘']);

  const CATS = [
    { k: 'animal', n: '動物', e: '🐾', items: ['🐶', '🐱', '🐰', '🐻', '🐼', '🐸', '🐷', '🐮', '🐵', '🦁', '🐘', '🐯', '🦊', '🐨', '🦒', '🦓', '🐧', '🐔', '🐴', '🐑'] },
    { k: 'fruit', n: '水果', e: '🍎', items: ['🍎', '🍌', '🍓', '🍇', '🍊', '🍉', '🍑', '🍒', '🍋', '🥝', '🍍', '🍐', '🥭'] },
    { k: 'veg', n: '蔬菜', e: '🥕', items: ['🥕', '🌽', '🍅', '🥦', '🍆'] },
    { k: 'vehicle', n: '交通工具', e: '🚗', items: ['🚗', '🚌', '🚲', '✈️', '🚂', '🚁', '🚢', '🚀', '🚒', '🚓', '🚑', '🚜', '🛵', '🚤', '🚕'] },
    { k: 'sweet', n: '點心', e: '🍰', items: ['🍦', '🍪', '🍩', '🍰', '🍕', '🍔'] },
    { k: 'sky', n: '天空', e: '☁️', items: ['🌞', '⭐', '🌈', '🌙'] }
  ];

  const COLORS = [
    { c: '#FF3B30', n: '紅色' }, { c: '#FFD60A', n: '黃色' }, { c: '#34C759', n: '綠色' },
    { c: '#2E9BF0', n: '藍色' }, { c: '#FF9500', n: '橘色' }, { c: '#AF52DE', n: '紫色' },
    { c: '#FF7EB6', n: '粉紅色' }, { c: '#FFFFFF', n: '白色' }, { c: '#222222', n: '黑色' }, { c: '#8D8D93', n: '灰色' }
  ];
  const C = Object.fromEntries(COLORS.map((c) => [c.n, c]));
  const MIXES = [
    { a: '紅色', b: '黃色', r: '橘色' }, { a: '藍色', b: '黃色', r: '綠色' }, { a: '紅色', b: '藍色', r: '紫色' },
    { a: '紅色', b: '白色', r: '粉紅色' }, { a: '黑色', b: '白色', r: '灰色' }
  ];

  const LINKS = [
    { a: '🐶', b: '🦴', say: '小狗愛吃骨頭' }, { a: '🐱', b: '🐟', say: '小貓愛吃魚' },
    { a: '🐰', b: '🥕', say: '兔子愛吃紅蘿蔔' }, { a: '🐵', b: '🍌', say: '猴子愛吃香蕉' },
    { a: '🐻', b: '🍯', say: '小熊愛吃蜂蜜' }, { a: '🐦', b: '🪺', say: '小鳥住在鳥巢' },
    { a: '🐝', b: '🌻', say: '蜜蜂愛找花' }, { a: '🐭', b: '🧀', say: '老鼠愛吃起司' },
    { a: '🐮', b: '🌿', say: '乳牛愛吃草' }, { a: '🐔', b: '🌽', say: '母雞愛吃玉米' },
    { a: '🐼', b: '🎋', say: '熊貓愛吃竹子' }, { a: '🐿️', b: '🌰', say: '松鼠愛吃松果' },
    { a: '🐢', b: '🥬', say: '烏龜愛吃青菜' }, { a: '🦆', b: '💧', say: '鴨子愛玩水' },
    { a: '🐸', b: '🐛', say: '青蛙愛吃小蟲' }, { a: '🐘', b: '🥜', say: '大象愛吃花生' },
    { a: '🦁', b: '🍖', say: '獅子愛吃肉' }, { a: '🦒', b: '🍃', say: '長頸鹿愛吃樹葉' },
    { a: '🐨', b: '🌱', say: '無尾熊愛吃嫩葉' }, { a: '🐧', b: '🧊', say: '企鵝愛玩冰' },
    { a: '🐴', b: '🍎', say: '馬愛吃蘋果' }, { a: '🐑', b: '🧶', say: '綿羊身上有羊毛' },
    { a: '🐷', b: '🥔', say: '小豬愛吃馬鈴薯' }, { a: '🐞', b: '🌹', say: '瓢蟲愛停在花上' },
    { a: '🦀', b: '🏖️', say: '螃蟹住在沙灘' }, { a: '🐬', b: '⚽', say: '海豚愛玩球' },
    { a: '🦉', b: '🌙', say: '貓頭鷹晚上不睡覺' }, { a: '🦋', b: '🌷', say: '蝴蝶愛找花' },
    { a: '☔', b: '🌧️', say: '下雨要撐雨傘' }, { a: '🧦', b: '👟', say: '襪子和鞋子是好朋友' },
    { a: '🪥', b: '🦷', say: '刷牙讓牙齒乾乾淨淨' }, { a: '🔑', b: '🚪', say: '鑰匙可以開門' },
    { a: '🥄', b: '🍜', say: '用湯匙吃麵' }, { a: '✏️', b: '📓', say: '鉛筆可以寫字' }
  ];
  let linkSeen = []; // 已經出過的配對，同一輪遊戲不重複
  // 3 歲只出最熟悉的配對
  const LINK_EASY = ['🐶', '🐱', '🐰', '🐵', '🐻', '🐝', '🐭', '🐮', '🐔', '🐼', '🦆', '🐘', '🐴', '🦋', '☔'];
  // 7 歲以上：算式連答案
  function mathLinks(n) {
    const out = [];
    while (out.length < n) {
      const plus = Math.random() < 0.5;
      const a = plus ? rint(2, 10) : rint(8, 20);
      const b = plus ? rint(2, 10) : rint(2, a - 2);
      const ans = plus ? a + b : a - b;
      if (out.some((p) => p.b === String(ans))) continue;
      out.push({ a: `${a}${plus ? '＋' : '－'}${b}`, b: String(ans), say: `${CN[a]}${plus ? '加' : '減'}${CN[b]}，等於${CN[ans]}` });
    }
    return out;
  }

  const SOUNDS = [
    { e: '🐶', n: '小狗', f: 'dog' }, { e: '🐱', n: '小貓', f: 'cat' }, { e: '🐮', n: '乳牛', f: 'cow' },
    { e: '🐷', n: '小豬', f: 'pig' }, { e: '🐓', n: '公雞', f: 'rooster' }, { e: '🐸', n: '青蛙', f: 'frog' },
    { e: '🐑', n: '綿羊', f: 'sheep' }, { e: '🦆', n: '鴨子', f: 'duck' }, { e: '🐴', n: '馬', f: 'horse' }
  ];

  const GROUPS = [
    ['🐶', '🐱', '🐰', '🐻', '🐼', '🐸', '🐷', '🐮'],
    ['🍎', '🍌', '🍓', '🍇', '🍊', '🍉'],
    ['🚗', '🚌', '🚲', '✈️', '🚂', '🚁'],
    ['🌞', '⭐', '🌙', '☁️', '🌈', '❄️'],
    ['🥕', '🌽', '🍅', '🥦', '🍆'],
    ['🐯', '🦊', '🐨', '🦒', '🦓', '🐧'],
    ['🐙', '🐬', '🐳', '🦀', '🐢'],
    ['🚒', '🚓', '🚑', '🚜', '🛵', '🚤'],
    ['🍋', '🥝', '🍍', '🍐', '🥭', '🍑']
  ];
  const SIMILAR = [['🍎', '🍅'], ['😀', '😃'], ['🐶', '🐕'], ['🐱', '😺'], ['🍓', '🍒'], ['🌞', '🌝'], ['🍊', '🍑'], ['🐰', '🐇'], ['🦋', '🐝'], ['⭐', '🌟'], ['🐯', '🐱'], ['🍋', '🍌'], ['🚓', '🚑'], ['🐧', '🐦']];

  // 7 歲以上：長得像的字 (每組四個)
  const LOOKALIKE = [
    [['晴', '晴天的晴'], ['清', '清水的清'], ['請', '請坐的請'], ['情', '心情的情']],
    [['跑', '跑步的跑'], ['抱', '擁抱的抱'], ['泡', '泡泡的泡'], ['飽', '吃飽的飽']],
    [['媽', '媽媽的媽'], ['嗎', '好嗎的嗎'], ['馬', '小馬的馬'], ['罵', '責罵的罵']],
    [['河', '河水的河'], ['何', '如何的何'], ['可', '可以的可'], ['呵', '笑呵呵的呵']],
    [['未', '未來的未'], ['末', '週末的末'], ['本', '書本的本'], ['木', '樹木的木']],
    [['住', '居住的住'], ['注', '注意的注'], ['柱', '柱子的柱'], ['往', '往前的往']],
    [['說', '說話的說'], ['脫', '脫鞋的脫'], ['稅', '稅金的稅'], ['悅', '喜悅的悅']],
    [['記', '記得的記'], ['紀', '紀念的紀'], ['起', '起床的起'], ['己', '自己的己']]
  ];
  const CN = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九', '二十'];

  const STICKERS = ['🦄', '🐉', '🧚', '👑', '🏰', '🌈', '🦋', '🐬', '🦕', '🚀', '🛸', '🎠', '🎡', '🍭', '🧁', '🍩', '🐙', '🦁', '🐯', '🦊',
    '🐧', '🦉', '🦜', '🐢', '🌻', '🌸', '🍄', '⛄', '🎀', '💎', '🔮', '🎈', '🪁', '🏆', '🥇', '🎸', '🎺', '🪄', '🐳', '🦒'];

  const PRAISE = ['太棒了！', '好厲害！', '答對了！', '你好聰明！', '耶！'];

  // ---------- 小工具 ----------
  const $ = (s) => document.querySelector(s);
  const stage = $('#stage');
  const titleEl = $('#title');
  const starsEl = $('#stars');
  const soundBtn = $('#btn-sound');
  const overlay = $('#overlay');
  const GH = window.GH;

  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const rint = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const lvl = () => Number((GH && GH.age) || 1);
  const speak = (t, o) => { if (GH) GH.speak(t, o); };
  const byLvl = (a, b, c) => [null, a, b, c][lvl()];
  // 「最近出過」袋子：同一個遊戲連續玩時，先把沒出過的用完才會重複
  const bags = {};
  function draw(key, pool, n, idf = (x) => (x && x.e) || (x && x.f) || String(x)) {
    const seen = bags[key] || (bags[key] = []);
    const fresh = pool.filter((x) => !seen.includes(idf(x)));
    let out = shuffle(fresh).slice(0, n);
    if (out.length < n) {
      seen.length = 0;
      const rest = shuffle(pool.filter((x) => !out.includes(x))).slice(0, n - out.length);
      out = out.concat(rest);
    }
    out.forEach((x) => seen.push(idf(x)));
    return out;
  }
  const drawOne = (key, pool, idf) => draw(key, pool, 1, idf)[0];
  // 在某個元素上方飄出一個小字(鼓勵/得分)，1 秒後自己消失
  function floatText(el, txt) {
    if (!el) return;
    const r = el.getBoundingClientRect();
    const f = document.createElement('span');
    f.className = 'float-text';
    f.textContent = txt;
    f.style.left = `${r.left + r.width / 2}px`;
    f.style.top = `${r.top + r.height / 3}px`;
    document.body.appendChild(f);
    setTimeout(() => f.remove(), 1000);
  }

  const state = {
    sound: localStorage.getItem('gh-sound') !== '0',
    stars: Number(localStorage.getItem('gh-stars') || 0),
    music: localStorage.getItem('gh-music') === '1',
    stickers: [],
    onAgain: null,
    cleanup: null
  };
  try {
    const s = JSON.parse(localStorage.getItem('gh-stickers') || '[]');
    if (Array.isArray(s)) state.stickers = s.filter((x) => STICKERS.includes(x));
  } catch (_) { /* 忽略 */ }

  // 計時器統一管理：離開遊戲時一次清掉，避免回到選單還有舊計時器亂跑
  const timers = new Set();
  const intervals = new Set();
  const resizers = new Set();
  function later(fn, ms) {
    const id = setTimeout(() => { timers.delete(id); fn(); }, ms);
    timers.add(id);
    return id;
  }
  function every(fn, ms) {
    const id = setInterval(fn, ms);
    intervals.add(id);
    return id;
  }
  const onResize = (fn) => resizers.add(fn);
  window.addEventListener('resize', () => resizers.forEach((fn) => fn()));
  window.addEventListener('orientationchange', () => later(() => resizers.forEach((fn) => fn()), 300));

  function leaveGame() {
    timers.forEach(clearTimeout); timers.clear();
    intervals.forEach(clearInterval); intervals.clear();
    resizers.clear();
    if (state.cleanup) { state.cleanup(); state.cleanup = null; }
    if (GH) GH.stopSpeak();
  }

  function renderStars() { starsEl.textContent = `⭐ ${state.stars}`; }
  renderStars();
  soundBtn.textContent = state.sound ? '🔊' : '🔇';

  const musicBtn = $('#btn-music');
  const renderMusicBtn = () => {
    musicBtn.textContent = state.music ? '🎵' : '🎶';
    musicBtn.classList.toggle('off', !state.music);
  };
  renderMusicBtn();
  musicBtn.addEventListener('click', () => {
    state.music = !state.music;
    localStorage.setItem('gh-music', state.music ? '1' : '0');
    renderMusicBtn();
    if (state.music) { startMusic(); sndMagic(); } else stopMusic();
  });
  document.addEventListener('pointerdown', () => { if (state.music) startMusic(); }, { once: true });

  soundBtn.addEventListener('click', () => {
    state.sound = !state.sound;
    localStorage.setItem('gh-sound', state.sound ? '1' : '0');
    soundBtn.textContent = state.sound ? '🔊' : '🔇';
    if (!state.sound) { if (GH) GH.stopSpeak(); } else tone(660, 0.1);
  });

  // ---------- 聲音 ----------
  let audioCtx = null;
  function ctx() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  }
  function tone(freq, dur = 0.12, type = 'sine', vol = 0.12, delay = 0) {
    if (!state.sound) return;
    try {
      const ac = ctx();
      if (!ac) return;
      const t0 = ac.currentTime + delay;
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(vol, t0);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
      osc.connect(g);
      g.connect(ac.destination);
      osc.start(t0);
      osc.stop(t0 + dur);
    } catch (_) { /* 忽略 */ }
  }
  const sndTap = () => tone(520, 0.08, 'sine', 0.1);
  const sndGood = () => { tone(523, 0.1, 'triangle', 0.14); tone(659, 0.1, 'triangle', 0.14, 0.09); tone(784, 0.18, 'triangle', 0.14, 0.18); };
  const sndBad = () => { tone(260, 0.16, 'sine', 0.1); tone(220, 0.2, 'sine', 0.1, 0.13); };
  const sndWin = () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.22, 'triangle', 0.15, i * 0.13));
  const sndMagic = () => [784, 988, 1175, 1568].forEach((f, i) => tone(f, 0.12, 'sine', 0.08, i * 0.06));

  function sndPop() {
    if (!state.sound) return;
    try {
      const ac = ctx();
      if (!ac) return;
      const len = Math.floor(ac.sampleRate * 0.07);
      const buf = ac.createBuffer(1, len, ac.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const src = ac.createBufferSource();
      src.buffer = buf;
      const filt = ac.createBiquadFilter();
      filt.type = 'bandpass';
      filt.frequency.value = 900 + Math.random() * 900;
      const g = ac.createGain();
      g.gain.value = 0.5;
      src.connect(filt); filt.connect(g); g.connect(ac.destination);
      src.start();
    } catch (_) { /* 忽略 */ }
    tone(500 + Math.random() * 500, 0.08, 'sine', 0.08);
  }

  // ---------- 背景音樂 (輕柔搖籃曲) ----------
  const MELODY = [
    262, 262, 392, 392, 440, 440, 392, 0, 349, 349, 330, 330, 294, 294, 262, 0,
    392, 392, 349, 349, 330, 330, 294, 0, 392, 392, 349, 349, 330, 330, 294, 0,
    262, 262, 392, 392, 440, 440, 392, 0, 349, 349, 330, 330, 294, 294, 262, 0
  ];
  let musicTimer = null;
  let musicIdx = 0;
  function startMusic() {
    if (musicTimer || !state.music) return;
    musicTimer = setInterval(() => {
      const f = MELODY[musicIdx % MELODY.length];
      musicIdx += 1;
      if (f && state.sound) {
        tone(f, 0.42, 'triangle', 0.05);
        if (musicIdx % 4 === 1) tone(f / 2, 0.6, 'sine', 0.035);
      }
    }, 480);
  }
  function stopMusic() { clearInterval(musicTimer); musicTimer = null; }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopMusic();
    else if (state.music) startMusic();
  });

  // ---------- 慶祝與貼紙 ----------
  function confetti() {
    const box = $('#confetti');
    const icons = ['🎉', '⭐', '💖', '🌈', '🎈', '✨'];
    for (let i = 0; i < 36; i++) {
      const s = document.createElement('span');
      s.textContent = pick(icons);
      s.style.left = `${Math.random() * 100}%`;
      s.style.fontSize = `${28 + Math.random() * 30}px`;
      s.style.animationDuration = `${2.2 + Math.random() * 1.8}s`;
      s.style.animationDelay = `${Math.random() * 0.6}s`;
      box.appendChild(s);
      setTimeout(() => s.remove(), 4800);
    }
  }

  function giveSticker() {
    const left = STICKERS.filter((s) => !state.stickers.includes(s));
    if (!left.length) return null;
    const s = pick(left);
    state.stickers.push(s);
    try { localStorage.setItem('gh-stickers', JSON.stringify(state.stickers)); } catch (_) { /* 忽略 */ }
    return s;
  }

  function win(text, again) {
    if (!overlay.classList.contains('hidden')) return; // 避免重複過關
    state.stars += 1;
    try { localStorage.setItem('gh-stars', String(state.stars)); } catch (_) { /* 忽略 */ }
    renderStars();
    state.onAgain = again;
    const st = giveSticker();
    $('#ov-text').textContent = text;
    $('#ov-emoji').textContent = pick(['🎉', '🌟', '🏆', '🥳']);
    $('#ov-sticker').innerHTML = st
      ? `<span class="st-new">${st}</span><small>得到新貼紙！</small>`
      : '<small>貼紙都收集完了，好厲害！</small>';
    overlay.classList.remove('hidden');
    confetti();
    sndWin();
    speak(st ? `${text}你得到一張新貼紙！` : text);
  }

  $('#ov-again').addEventListener('click', () => {
    overlay.classList.add('hidden');
    sndTap();
    if (state.onAgain) state.onAgain();
  });
  $('#ov-home').addEventListener('click', () => { overlay.classList.add('hidden'); showMenu(); });
  $('#btn-home').addEventListener('click', () => {
    sndTap();
    if (stage.querySelector('.menu-page')) { location.href = 'index.html'; return; }
    showMenu();
  });

  // ---------- 首頁 ----------
  const GAMES = [
    { k: 'memory', e: '🃏', n: '配對', sub: '找一樣的', ages: [1, 2, 3], bg: 'linear-gradient(160deg,#FF8FB1,#FF5C8A)', go: () => startMemory(0) },
    { k: 'link', e: '🔗', n: '連連看', sub: '牠愛吃什麼？', ages: [1, 2, 3], bg: 'linear-gradient(160deg,#8EE06B,#3DB860)', go: () => startLink(0) },
    { k: 'puzzle', e: '🧩', n: '拼圖', sub: '把圖拼起來', ages: [1, 2, 3], bg: 'linear-gradient(160deg,#FFB86B,#FF8A3D)', go: () => startPuzzle() },
    { k: 'catch', e: '🧺', n: '接水果', sub: '用籃子接', ages: [1, 2, 3], bg: 'linear-gradient(160deg,#86EFAC,#22C55E)', go: () => startCatch() },
    { k: 'color', e: '🌈', n: '認顏色', sub: '找找這個顏色', ages: [1, 2], bg: 'linear-gradient(160deg,#FDA4AF,#F43F5E)', go: () => startColor() },
    { k: 'shape', e: '🔺', n: '認形狀', sub: '圓形三角形', ages: [1, 2, 3], bg: 'linear-gradient(160deg,#A5B4FC,#6366F1)', go: () => startShape() },
    { k: 'size', e: '📏', n: '比一比', sub: () => byLvl('大和小', '大小多少', '算式比大小'), ages: [1, 2, 3], bg: 'linear-gradient(160deg,#FDBA74,#EA580C)', go: () => startSize() },
    { k: 'missing', e: '🙈', n: '少了誰', sub: '誰不見了？', ages: [1, 2, 3], bg: 'linear-gradient(160deg,#C4B5FD,#8B5CF6)', go: () => startMissing() },
    { k: 'order', e: '🔢', n: '數字排排站', sub: '照順序點', ages: [1, 2, 3], bg: 'linear-gradient(160deg,#67E8F9,#0891B2)', go: () => startOrder() },
    { k: 'whack', e: '🐹', n: '打地鼠', sub: '快點打牠！', ages: [1, 2, 3], bg: 'linear-gradient(160deg,#C9A27A,#8D6A45)', go: () => startWhack() },
    { k: 'piano', e: '🎹', n: '小鋼琴', sub: '彈出音樂', ages: [1, 2, 3], bg: 'linear-gradient(160deg,#B79CFF,#7C5CFA)', go: () => startPiano() },
    { k: 'count', e: '🔢', n: '數一數', sub: '有幾個？', ages: [1, 2, 3], bg: 'linear-gradient(160deg,#FFC857,#FF9F1C)', go: () => startCount() },
    { k: 'abc', e: '🔤', n: '認一認', sub: () => byLvl('數字', '字母', '國字'), ages: [1, 2, 3], bg: 'linear-gradient(160deg,#7BE0D0,#1FB5A0)', go: () => startAbc() },
    { k: 'shadow', e: '👤', n: '影子配對', sub: '誰的影子？', ages: [1, 2], bg: 'linear-gradient(160deg,#9D8CFF,#6C5CE7)', go: () => startShadow() },
    { k: 'odd', e: '🧐', n: '找不一樣', sub: '哪一個不同？', ages: [1, 2, 3], bg: 'linear-gradient(160deg,#FF9A8B,#FF6A6A)', go: () => startOdd() },
    { k: 'sound', e: '🔊', n: '誰在叫', sub: '聽聲音猜動物', ages: [1, 2], bg: 'linear-gradient(160deg,#6EE7B7,#10B981)', go: () => startSound() },
    { k: 'bubble', e: '🫧', n: '戳泡泡', sub: '點一點啵！', ages: [1, 2], bg: 'linear-gradient(160deg,#7DD3FC,#3B82F6)', go: () => startBubbles() },
    { k: 'sort', e: '🧺', n: '分類', sub: '放進對的籃子', ages: [2], bg: 'linear-gradient(160deg,#F9A8D4,#EC4899)', go: () => startSort() },
    { k: 'simon', e: '🔴', n: '記顏色', sub: '照順序按', ages: [2, 3], bg: 'linear-gradient(160deg,#FCA5A5,#EF4444)', go: () => startSimon() },
    { k: 'mix', e: '🎨', n: '調顏色', sub: '兩色變新色', ages: [2, 3], bg: 'linear-gradient(160deg,#FDE68A,#F59E0B)', go: () => startMix() },
    { k: 'math', e: '➕', n: '算一算', sub: '加加減減', ages: [2, 3], bg: 'linear-gradient(160deg,#93C5FD,#3B82F6)', go: () => startMath() }
  ];

  function showMenu() {
    leaveGame();
    overlay.classList.add('hidden');
    titleEl.textContent = '益智遊戲';
    const L = lvl();
    const list = GAMES.filter((g) => g.ages.includes(L));
    stage.innerHTML = `
      <div class="menu-page">
        <div class="menu">${list.map((g) => `
          <button class="menu-card" data-g="${g.k}" type="button" style="background:${g.bg}">
            <span class="m-emoji">${g.e}</span><span class="m-name">${g.n}</span><span class="m-sub">${typeof g.sub === 'function' ? g.sub() : g.sub}</span>
          </button>`).join('')}
          <button class="menu-card" data-g="book" type="button" style="background:linear-gradient(160deg,#FFD6A5,#FFAD5C)">
            <span class="m-emoji">📒</span><span class="m-name">貼紙簿</span><span class="m-sub">${state.stickers.length} / ${STICKERS.length}</span>
          </button>
        </div>
        <div class="menu-footer"><a href="draw.html">🎨 去畫畫</a> <a href="index.html">🏠 首頁</a> <a class="credit" href="audio/CREDITS.txt">聲音來源</a></div>
      </div>`;
    stage.querySelectorAll('.menu-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        sndTap();
        if (btn.dataset.g === 'book') return showBook();
        GAMES.find((g) => g.k === btn.dataset.g).go();
      });
    });
  }

  function showBook() {
    leaveGame();
    titleEl.textContent = '📒 貼紙簿';
    stage.innerHTML = `
      <div class="book">
        <div class="book-sub">玩遊戲過關就能得到貼紙！已收集 ${state.stickers.length} / ${STICKERS.length}</div>
        <div class="book-grid">${STICKERS.map((s) => state.stickers.includes(s)
          ? `<button class="sticker got" type="button" data-s="${s}">${s}</button>`
          : '<div class="sticker">❔</div>').join('')}</div>
      </div>`;
    stage.querySelectorAll('.sticker.got').forEach((b) => b.addEventListener('click', () => {
      b.classList.remove('wiggle'); void b.offsetWidth; b.classList.add('wiggle');
      sndMagic();
    }));
  }

  // ---------- 共用：選擇題遊戲外框 ----------
  function dotsHtml(total, done) {
    return `<div class="dots">${Array.from({ length: total }, (_, k) => `<span class="dot${k < done ? ' done' : ''}"></span>`).join('')}</div>`;
  }

  // makeRound(r) 回傳 { head, say, mid, layout, opts:[{h, ok}], after, delay, wrong }
  function quiz(title, total, makeRound, winText, again) {
    leaveGame();
    titleEl.textContent = title;
    let r = 0;

    function next() {
      if (r >= total) { win(winText, again); return; }
      const q = makeRound(r);
      stage.innerHTML = `
        <div class="find">
          <div class="target">${q.head || ''}<button class="t-speak" type="button" aria-label="再說一次">🔊</button></div>
          ${q.mid || ''}
          <div class="options ${q.layout}">${q.opts.map((o) => `<button class="opt ${o.cls || ''}" type="button" aria-label="選項">${o.h}</button>`).join('')}</div>
          ${dotsHtml(total, r)}
        </div>`;
      if (q.autoplay) later(q.autoplay, 300); else if (q.say) later(() => speak(q.say), 120);
      if (q.onShow) q.onShow();
      $('.t-speak').addEventListener('click', () => { sndTap(); if (q.replay) q.replay(); else speak(q.say); });

      let done = false;
      stage.querySelectorAll('.opt').forEach((btn, i) => {
        btn.addEventListener('click', () => {
          if (done || (q.gate && !q.gate())) return;
          if (q.opts[i].ok) {
            done = true;
            btn.classList.add('right');
            sndGood();
            if (q.praise !== null) speak(q.praise || pick(PRAISE));
            if (q.after) q.after(btn);
            r += 1;
            later(next, q.delay || 1600);
          } else {
            btn.classList.remove('wrong');
            void btn.offsetWidth;
            btn.classList.add('wrong');
            sndBad();
            speak(q.wrong || '再找找看');
          }
        });
      });
    }
    next();
  }

  const layoutFor = (n) => (n <= 3 ? 'n3' : n === 4 ? 'n4' : 'n6');

  // ---------- 配對 ----------
  function startMemory(round) {
    leaveGame();
    titleEl.textContent = '🃏 配對';
    const sizes = byLvl([3, 4], [4, 6], [6, 8]);
    const n = sizes[Math.min(round, 1)];
    const items = draw('mem', lvl() === 3 ? THINGS : EASY, n);
    const cards = shuffle([...items, ...items]);
    const cls = n === 3 ? 'c3' : n === 4 ? 'c4r2' : n === 6 ? 'c4r3' : 'c4r4';

    stage.innerHTML = `<div class="mem-grid ${cls}">${cards.map((it, i) =>
      `<button class="flip" type="button" data-i="${i}" aria-label="卡片">
         <div class="flip-inner"><div class="face back">❓</div><div class="face front">${it.e}</div></div>
       </button>`).join('')}</div>`;

    const els = [...stage.querySelectorAll('.flip')];
    let first = null;
    let lock = false;
    let matched = 0;
    if (lvl() === 1) { // 3 歲：先讓小朋友看一下牌面
      lock = true;
      els.forEach((el) => el.classList.add('open'));
      later(() => { els.forEach((el) => el.classList.remove('open')); lock = false; }, 2800);
    }

    els.forEach((el, i) => {
      el.addEventListener('click', () => {
        if (lock || el.classList.contains('open')) return;
        el.classList.add('open');
        sndTap();
        if (first === null) { first = i; return; }

        const a = first;
        first = null;
        if (cards[a].e === cards[i].e) {
          later(() => {
            els[a].classList.add('matched');
            el.classList.add('matched');
            sndGood();
            floatText(el, '✨');
            speak(cards[i].n);
            matched += 1;
            if (matched === n) later(() => win('全部配對成功！', () => startMemory(round + 1)), 1100);
          }, 450);
        } else {
          lock = true;
          later(() => {
            els[a].classList.remove('open');
            el.classList.remove('open');
            lock = false;
          }, 1100);
        }
      });
    });
  }

  // ---------- 連連看 ----------
  function startLink(round) {
    leaveGame();
    titleEl.textContent = '🔗 連連看';
    const L = lvl();
    const useMath = L === 3 && round % 2 === 0;
    const n = byLvl(3, round > 0 ? 4 : 3, 5);
    let chosen;
    if (useMath) {
      chosen = mathLinks(n);
    } else {
      const all = L === 1 ? LINKS.filter((p) => LINK_EASY.includes(p.a)) : LINKS;
      let fresh = all.filter((p) => !linkSeen.includes(p.a));
      if (fresh.length < n) { linkSeen = []; fresh = all.slice(); }
      chosen = shuffle(fresh).slice(0, n);
      chosen.forEach((p) => linkSeen.push(p.a));
    }
    const pairs = chosen.map((p, i) => ({ ...p, id: i }));
    const rights = shuffle(pairs);
    const lineColors = ['#FF5C8A', '#2E9BF0', '#3DB860', '#FF9500', '#AF52DE'];

    stage.innerHTML = `
      <div class="link-wrap${useMath ? ' math' : ''}" id="lw" style="--ns:min(22vmin,${Math.floor(78 / n)}vh)">
        <svg class="link-svg" id="lsvg"></svg>
        <div class="col">${pairs.map((p) => `<button class="node left" type="button" data-id="${p.id}">${p.a}</button>`).join('')}</div>
        <div class="col">${rights.map((p) => `<button class="node right" type="button" data-id="${p.id}">${p.b}</button>`).join('')}</div>
      </div>`;

    const wrap = $('#lw');
    const svg = $('#lsvg');
    const SVGNS = 'http://www.w3.org/2000/svg';
    const conns = [];
    let drag = null;
    let selected = null;

    const center = (el) => {
      const r = el.getBoundingClientRect();
      const w = wrap.getBoundingClientRect();
      return { x: r.left + r.width / 2 - w.left, y: r.top + r.height / 2 - w.top };
    };

    function makeLine(from, to, color) {
      const line = document.createElementNS(SVGNS, 'line');
      line.setAttribute('x1', from.x); line.setAttribute('y1', from.y);
      line.setAttribute('x2', to.x); line.setAttribute('y2', to.y);
      line.setAttribute('stroke', color);
      svg.appendChild(line);
      return line;
    }

    // 轉直向/橫向時，重新對齊已連好的線
    function redraw() {
      svg.innerHTML = '';
      conns.forEach((c) => makeLine(center(c.l), center(c.r), c.color));
      drag = null;
    }
    onResize(redraw);

    function tryConnect(leftEl, rightEl) {
      if (leftEl.classList.contains('done') || rightEl.classList.contains('done')) return false;
      if (leftEl.dataset.id === rightEl.dataset.id) {
        const pair = pairs[Number(leftEl.dataset.id)];
        const color = lineColors[conns.length % lineColors.length];
        makeLine(center(leftEl), center(rightEl), color);
        conns.push({ l: leftEl, r: rightEl, color });
        leftEl.classList.add('done');
        rightEl.classList.add('done');
        sndGood();
        speak(pair.say);
        if (conns.length === n) later(() => win('全部連好了！', () => startLink(round + 1)), 1800);
        return true;
      }
      rightEl.classList.remove('wrong');
      void rightEl.offsetWidth;
      rightEl.classList.add('wrong');
      sndBad();
      speak('再試試看');
      return false;
    }

    function clearSel() {
      if (selected) selected.classList.remove('sel');
      selected = null;
    }

    wrap.addEventListener('pointerdown', (e) => {
      const node = e.target.closest('.node');
      if (!node) return;
      e.preventDefault();

      if (node.classList.contains('right')) {
        if (selected) {
          const l = selected;
          clearSel();
          tryConnect(l, node);
        }
        return;
      }
      if (node.classList.contains('done')) return;

      clearSel();
      sndTap();
      const from = center(node);
      const line = makeLine(from, from, '#FFB347');
      line.setAttribute('opacity', '0.8');
      drag = { node, line, sx: e.clientX, sy: e.clientY, moved: false };
      wrap.setPointerCapture(e.pointerId);
    });

    wrap.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const w = wrap.getBoundingClientRect();
      drag.line.setAttribute('x2', e.clientX - w.left);
      drag.line.setAttribute('y2', e.clientY - w.top);
      if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > 14) drag.moved = true;
    });

    wrap.addEventListener('pointerup', (e) => {
      if (!drag) return;
      const d = drag;
      drag = null;
      d.line.remove();
      if (!d.moved) {
        selected = d.node;
        d.node.classList.add('sel');
        return;
      }
      const under = document.elementFromPoint(e.clientX, e.clientY);
      const target = under && under.closest('.node.right');
      if (target) tryConnect(d.node, target);
    });
    wrap.addEventListener('pointercancel', () => { if (drag) { drag.line.remove(); drag = null; } });

    speak(useMath ? '把算式和答案連起來' : '把牠和喜歡的東西連起來');
  }

  // ---------- 拼圖 ----------
  const PUZZLE_IMGS = ['images/animal-bear.png', 'images/animal-bunny.png', 'images/animal-elephant.png', 'images/toy-train.png', 'images/animal-sea.png', 'images/princess-garden.png', 'images/princess-star.png', 'images/princess-forest.png', 'images/princess-sea.png', 'images/princess-castle.png'];
  function startPuzzle() {
    leaveGame();
    titleEl.textContent = '🧩 拼圖';
    const [cols, rows] = byLvl([2, 2], [3, 2], [4, 3]);
    const img = pick(PUZZLE_IMGS);
    const total = cols * rows;
    let order = shuffle(Array.from({ length: total }, (_, i) => i));
    while (order.every((v, i) => v === i)) order = shuffle(order);
    let sel = -1;
    let finished = false;

    stage.innerHTML = `
      <div class="puz-page">
        <div class="puz-hint"><img src="${img}" alt="" draggable="false"><span>拼成這樣</span></div>
        <div class="puz-area" id="pa"><div class="puz" id="puz" style="grid-template-columns:repeat(${cols},1fr);grid-template-rows:repeat(${rows},1fr)"></div></div>
      </div>`;
    const area = $('#pa');
    const box = $('#puz');

    function fit() {
      const w = area.clientWidth;
      const h = area.clientHeight;
      const bw = Math.min(w, h * 4 / 3);
      box.style.width = `${Math.floor(bw)}px`;
      box.style.height = `${Math.floor(bw * 3 / 4)}px`;
    }
    onResize(fit);

    function render() {
      box.innerHTML = order.map((p, pos) => {
        const c = p % cols;
        const r = Math.floor(p / cols);
        const bx = cols > 1 ? (c / (cols - 1)) * 100 : 0;
        const by = rows > 1 ? (r / (rows - 1)) * 100 : 0;
        const ok = p === pos;
        return `<button class="piece${pos === sel ? ' sel' : ''}${ok ? ' ok' : ''}" type="button" data-pos="${pos}" style="background-image:url(${img});background-size:${cols * 100}% ${rows * 100}%;background-position:${bx}% ${by}%"></button>`;
      }).join('');
    }
    render();
    fit();
    later(fit, 60);

    box.addEventListener('click', (e) => {
      const b = e.target.closest('.piece');
      if (!b || finished) return;
      const pos = Number(b.dataset.pos);
      if (sel === -1) {
        sel = pos;
        sndTap();
        render();
        return;
      }
      if (sel === pos) { sel = -1; render(); return; }
      [order[sel], order[pos]] = [order[pos], order[sel]];
      sel = -1;
      sndTap();
      render();
      if (order.every((v, i) => v === i)) {
        finished = true;
        box.classList.add('solved');
        sndGood();
        later(() => win('拼好了！好漂亮！', startPuzzle), 1200);
      }
    });
    speak('點兩塊，讓它們換位置，把圖拼起來');
  }

  // ---------- 打地鼠 ----------
  function startWhack() {
    leaveGame();
    titleEl.textContent = '🐹 打地鼠';
    const L = lvl();
    const goal = byLvl(6, 10, 18);
    const stay = byLvl(2600, 1500, 900);
    const gap = byLvl(1400, 950, 650);
    const decoy = L === 3;
    const moleE = drawOne('mole', ['🐹', '🐭', '🐰', '🐿️', '🦔'], (x) => x);
    const decoyT = drawOne('decoy', [{ e: '🐱', n: '小貓' }, { e: '🐶', n: '小狗' }, { e: '🐷', n: '小豬' }], (x) => x.e);
    let hit = 0;
    let finished = false;

    stage.innerHTML = `
      <div class="find">
        <div class="whack" id="wk">${Array.from({ length: 9 }, () =>
          '<div class="hole"><div class="mole"></div><div class="dirt"></div></div>').join('')}</div>
        <div id="wdots"></div>
      </div>`;
    const holes = [...stage.querySelectorAll('.hole')];
    const downTimer = new Map();
    const dotsEl = $('#wdots');
    const renderDots = () => { dotsEl.innerHTML = dotsHtml(goal, hit); };
    renderDots();
    speak(decoy ? `打地鼠！${decoyT.n}不要打喔！` : '打地鼠！');

    holes.forEach((h) => {
      const mole = h.querySelector('.mole');
      mole.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (finished || !h.classList.contains('up')) return;
        h.classList.remove('up');
        clearTimeout(downTimer.get(h));
        if (h.dataset.kind === 'cat') {
          floatText(mole, '😵');
          sndBad();
          speak(`哎呀，是${decoyT.n}！`);
          return;
        }
        sndPop();
        floatText(mole, pick(['啪！', '好棒！', '+1⭐', '耶！']));
        hit += 1;
        renderDots();
        if (hit >= goal) {
          finished = true;
          later(() => win('地鼠都被你打跑了！', startWhack), 600);
        }
      });
    });

    state.cleanup = () => { finished = true; downTimer.forEach(clearTimeout); };
    every(() => {
      if (finished) return;
      const free = holes.filter((h) => !h.classList.contains('up'));
      if (!free.length) return;
      const h = pick(free);
      const isCat = decoy && Math.random() < 0.25;
      h.dataset.kind = isCat ? 'cat' : 'mole';
      h.querySelector('.mole').textContent = isCat ? decoyT.e : moleE;
      h.classList.add('up');
      clearTimeout(downTimer.get(h));
      downTimer.set(h, setTimeout(() => h.classList.remove('up'), stay));
    }, gap);
  }

  // ---------- 小鋼琴 ----------
  const KEYS = [
    { n: 'Do', f: 262, c: '#FF5C5C' }, { n: 'Re', f: 294, c: '#FF9F43' }, { n: 'Mi', f: 330, c: '#FFD93D' },
    { n: 'Fa', f: 349, c: '#6BCB77' }, { n: 'So', f: 392, c: '#4D96FF' }, { n: 'La', f: 440, c: '#7C5CFA' },
    { n: 'Si', f: 494, c: '#E86FD0' }, { n: 'Do', f: 523, c: '#FF5C5C' }
  ];
  const SONGS = [
    { n: '小星星', seq: [0, 0, 4, 4, 5, 5, 4, 3, 3, 2, 2, 1, 1, 0] },
    { n: '兩隻老虎', seq: [0, 1, 2, 0, 0, 1, 2, 0, 2, 3, 4, 2, 3, 4] }
  ];
  function startPiano() {
    leaveGame();
    titleEl.textContent = '🎹 小鋼琴';
    let song = null;
    let idx = 0;

    stage.innerHTML = `
      <div class="piano-page">
        <div class="songs">
          <span class="songs-label">跟著亮的鍵彈：</span>
          ${SONGS.map((s, i) => `<button class="song-btn" type="button" data-s="${i}">🎵 ${s.n}</button>`).join('')}
          <button class="song-btn free" type="button" data-s="-1">🎹 自由彈</button>
        </div>
        <div class="keys">${KEYS.map((k, i) => `<button class="key" type="button" data-k="${i}" style="--kc:${k.c}"><span>${k.n}</span></button>`).join('')}</div>
      </div>`;
    const keyEls = [...stage.querySelectorAll('.key')];

    function glow() {
      keyEls.forEach((k) => k.classList.remove('hint'));
      if (song && idx < song.seq.length) keyEls[song.seq[idx]].classList.add('hint');
    }

    stage.querySelectorAll('.song-btn').forEach((b) => b.addEventListener('click', () => {
      sndTap();
      const s = Number(b.dataset.s);
      song = s >= 0 ? SONGS[s] : null;
      idx = 0;
      stage.querySelectorAll('.song-btn').forEach((x) => x.classList.toggle('on', x === b));
      glow();
      if (song) speak(`我們來彈${song.n}，按亮亮的琴鍵`);
    }));

    keyEls.forEach((el, i) => {
      el.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        const k = KEYS[i];
        tone(k.f, 0.7, 'triangle', 0.2);
        tone(k.f * 2, 0.4, 'sine', 0.05);
        el.classList.add('press');
        floatText(el, '🎵');
        later(() => el.classList.remove('press'), 160);
        if (song) {
          if (i === song.seq[idx]) {
            idx += 1;
            if (idx >= song.seq.length) {
              const name = song.n;
              song = null;
              keyEls.forEach((x) => x.classList.remove('hint'));
              later(() => win(`你彈完${name}了！`, startPiano), 700);
              return;
            }
          }
          glow();
        }
      });
    });
  }

  // ---------- 數一數 ----------
  let lastCount = 0;
  function startCount() {
    const L = lvl();
    quiz('🔢 數一數', 5, (r) => {
      const max = L === 1 ? (r < 2 ? 3 : 5) : L === 2 ? (r < 2 ? 5 : 10) : 20;
      const min = L === 3 ? 9 : 1;
      let n = rint(min, max);
      if (n === lastCount) n = n < max ? n + 1 : min;
      lastCount = n;
      const it = drawOne('count', L === 3 ? THINGS : EASY);
      const nums = [n];
      const optN = L === 3 ? 4 : 3;
      while (nums.length < optN) {
        const c = L === 3 ? rint(Math.max(1, n - 3), Math.min(20, n + 3)) : rint(1, Math.max(max, 3));
        if (!nums.includes(c)) nums.push(c);
      }
      const say = `這裡有幾個${it.n}？`;
      const size = n > 10 ? 'clamp(30px,6.5vmin,64px)' : n > 6 ? 'clamp(40px,9vmin,90px)' : n > 4 ? 'clamp(48px,12vmin,110px)' : 'clamp(60px,15vmin,140px)';
      return {
        head: `<div class="t-text">${say}</div>`,
        say,
        mid: `<div class="count-area">${Array(n).fill(it.e).map((e, i) => `<span class="cnt-item" style="animation-delay:${i * 0.1}s;font-size:${size}">${e}</span>`).join('')}</div>`,
        layout: `${optN === 4 ? 'n4row' : 'n3'} numopts`,
        opts: shuffle(nums).map((o) => ({ h: `<span class="digit">${o}</span>${L === 3 ? '' : `<span class="pips">${'●'.repeat(o)}</span>`}`, ok: o === n, cls: 'num' })),
        after: () => speak(L === 3 ? `${CN[n]}個${it.n}！` : `${Array.from({ length: n }, (_, i) => CN[i + 1]).join('、')}，${CN[n]}個${it.n}！`),
        praise: null,
        delay: L === 3 ? 2000 : 800 + n * 520,
        wrong: '再數數看'
      };
    }, '你會數數了！', startCount);
  }

  // ---------- 認一認 (數字 / 字母 / 國字) ----------
  function startAbc() {
    const L = lvl();
    const title = L === 1 ? '🔤 認數字' : L === 2 ? '🔤 認字母' : '🔤 認國字';
    quiz(title, 6, () => {
      let pool;
      let say;
      let target;
      let all;
      if (L === 1) all = Array.from({ length: 10 }, (_, i) => ({ h: String(i + 1), key: i + 1, s: `數字${CN[i + 1]}` }));
      else if (L === 2) all = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((c) => ({ h: c, key: c, s: `字母${c}` }));
      else all = LOOKALIKE.flatMap((g, gi) => g.map(([c, w]) => ({ h: c, key: c, s: w, g: gi })));
      target = drawOne('abc' + L, all, (x) => String(x.key));
      const others = all.filter((x) => x !== target && (L !== 3 || x.g === target.g));
      pool = [target, ...shuffle(others).slice(0, L === 1 ? 2 : 3)];
      say = L === 3 ? `找一找，${target.s}` : `找一找，${target.s}在哪裡？`;
      return {
        head: `<div class="t-text">${L === 3 ? '找一找這個字' : `找一找：${target.h}`}</div>`,
        say,
        layout: layoutFor(pool.length),
        opts: shuffle(pool).map((o) => ({ h: `<span class="glyph">${o.h}</span>`, ok: o === target })),
        praise: L === 3 ? `對了！${target.s}` : `對了！是${target.s}`
      };
    }, '你認得好多！', startAbc);
  }

  // ---------- 影子配對 ----------
  function startShadow() {
    quiz('👤 影子配對', 5, (r) => {
      const count = lvl() === 1 || r < 2 ? 3 : 4;
      const src = lvl() === 1 ? EASY : THINGS;
      const target = drawOne('shadow', src);
      const pool = [target, ...shuffle(src.filter((x) => x !== target)).slice(0, count - 1)];
      return {
        head: `<div class="t-pic">${target.e}</div><div class="t-text">哪一個是影子？</div>`,
        say: `哪一個是${target.n}的影子？`,
        layout: layoutFor(count),
        opts: shuffle(pool).map((o) => ({ h: `<span class="shadow">${o.e}</span>`, ok: o === target })),
        after: (btn) => btn.querySelector('.shadow').classList.add('reveal'),
        praise: `對了！是${target.n}！`,
        delay: 1800,
        wrong: '再看看'
      };
    }, '你找到所有影子了！', startShadow);
  }

  // ---------- 找不一樣 ----------
  function startOdd() {
    quiz('🧐 找不一樣', 5, (r) => {
      const L = lvl();
      const cells = L === 1 ? 4 : L === 2 ? (r < 2 ? 4 : 6) : (r < 2 ? 6 : 12);
      const cls = { 4: 'odd4', 6: 'odd6', 12: 'odd12' }[cells];
      const [a, b] = L === 3 && r >= 1 ? shuffle(drawOne('sim', SIMILAR, (x) => x.join())) : shuffle(drawOne('oddg', GROUPS, (x) => x.join())).slice(0, 2);
      const oddAt = rint(0, cells - 1);
      return {
        head: '<div class="t-text">哪一個不一樣？</div>',
        say: '哪一個不一樣？',
        layout: cls,
        opts: Array.from({ length: cells }, (_, i) => ({ h: i === oddAt ? b : a, ok: i === oddAt })),
        praise: '找到了！',
        wrong: '再看看'
      };
    }, '你的眼睛好厲害！', startOdd);
  }

  // ---------- 誰在叫 ----------
  function startSound() {
    const play = (t) => (window.GH ? GH.playFile(`audio/animals/${t.f}.mp3`) : null);
    quiz('🔊 誰在叫', 5, (r) => {
      const count = lvl() === 1 || r < 2 ? 3 : 4;
      const target = drawOne('snd', SOUNDS, (x) => x.f);
      const pool = [target, ...shuffle(SOUNDS.filter((x) => x !== target)).slice(0, count - 1)];
      return {
        head: '<div class="t-text">是誰在叫？</div>',
        say: '',
        replay: () => play(target),
        autoplay: () => play(target),
        layout: layoutFor(count),
        opts: shuffle(pool).map((o) => ({ h: o.e, ok: o === target })),
        praise: `答對了，是${target.n}`,
        after: () => later(() => play(target), 1300),
        delay: 3200,
        wrong: '再聽聽看'
      };
    }, '你都認得出來！', startSound);
  }

  // ---------- 分類 ----------
  function startSort() {
    quiz('🧺 分類', 6, (r) => {
      const kinds = r < 3 ? 2 : 3;
      const cats = shuffle(CATS).slice(0, kinds);
      const target = pick(cats);
      const item = drawOne('sort' + target.k, target.items, (x) => x);
      return {
        head: `<div class="t-pic">${item}</div><div class="t-text">${NAME[item]}要放哪一籃？</div>`,
        say: `${NAME[item]}，要放進哪一籃？`,
        layout: kinds === 2 ? 'n3 basket2' : 'n3',
        opts: cats.map((c) => ({ h: `<span class="b-e">${c.e}</span><span class="b-n">${c.n}</span>`, ok: c === target, cls: 'basket' })),
        praise: `對了！${NAME[item]}是${target.n}`,
        delay: 1700,
        wrong: '再想想看'
      };
    }, '你很會分類！', startSort);
  }

  // ---------- 調顏色 ----------
  function startMix() {
    quiz('🎨 調顏色', 5, () => {
      const m = drawOne('mix', MIXES, (x) => x.a + x.b);
      const pool = shuffle(COLORS.filter((c) => c.n !== m.r && c.n !== m.a && c.n !== m.b)).slice(0, 2);
      const opts = shuffle([C[m.r], ...pool]);
      const ball = (c) => `<span class="ball mini" style="background:${c.c}"></span>`;
      return {
        head: `${ball(C[m.a])}<span class="t-text">＋</span>${ball(C[m.b])}<span class="t-text">＝ ？</span>`,
        say: `${m.a}加${m.b}，會變成什麼顏色？`,
        layout: 'n3',
        opts: opts.map((c) => ({ h: `<span class="ball" style="background:${c.c}"></span>`, ok: c.n === m.r })),
        praise: `對了！${m.a}加${m.b}，變成${m.r}`,
        delay: 2200,
        wrong: '再想想看'
      };
    }, '你是小小調色師！', startMix);
  }

  // ---------- 算一算 ----------
  function startMath() {
    const L = lvl();
    quiz('➕ 算一算', 6, (r) => {
      const it = drawOne('math', EASY);
      let a;
      let b;
      let op = '+';
      if (L === 2) { // 4–6 歲：看圖數，前三題 5 以內，後面到 8
        const top = r < 3 ? 5 : 8;
        a = rint(1, top - 1);
        b = rint(1, top - a);
      } else {
        op = r >= 3 && r % 2 === 1 ? '×' : Math.random() < 0.55 ? '+' : '-';
        if (op === '×') { a = rint(2, 5); b = rint(2, Math.floor(20 / a)); }
        else if (op === '+') { a = rint(4, 12); b = rint(3, 20 - a); }
        else { a = rint(9, 20); b = rint(3, a - 1); }
      }
      const ans = op === '+' ? a + b : op === '-' ? a - b : a * b;
      const nums = [ans];
      while (nums.length < 3) {
        const c = Math.max(1, ans + rint(-3, 3));
        if (!nums.includes(c)) nums.push(c);
      }
      const sym = { '+': '＋', '-': '－', '×': '×' }[op];
      const head = L === 2
        ? `<div class="eq-pics">${it.e.repeat(a)}</div><span class="t-text">＋</span><div class="eq-pics">${it.e.repeat(b)}</div><span class="t-text">＝ ？</span>`
        : `<div class="t-text eq">${a} ${sym} ${b} ＝ ？</div>`;
      return {
        head,
        say: `${CN[a]}${{ '+': '加', '-': '減', '×': '乘' }[op]}${CN[b]}，等於多少？`,
        layout: 'n3 numopts',
        opts: shuffle(nums).map((o) => ({ h: `<span class="digit">${o}</span>`, ok: o === ans, cls: 'num' })),
        praise: `對了！等於${CN[ans] || ans}`,
        delay: 1800,
        wrong: '再算算看'
      };
    }, '你的算術好棒！', startMath);
  }

  // ---------- 記顏色 (照順序按) ----------
  function startSimon() {
    leaveGame();
    titleEl.textContent = '🔴 記顏色';
    const goal = byLvl(3, 4, 7);
    const pads = [
      { c: '#FF5C5C', f: 330 }, { c: '#4D96FF', f: 392 }, { c: '#FFD93D', f: 523 }, { c: '#6BCB77', f: 262 }
    ];
    const seq = [];
    let input = 0;
    let locked = true;
    let finished = false;

    stage.innerHTML = `
      <div class="find">
        <div class="target"><div class="t-text" id="stxt">看仔細喔！</div></div>
        <div class="simon">${pads.map((p, i) => `<button class="pad" type="button" data-i="${i}" style="--pc:${p.c}"></button>`).join('')}</div>
        <div id="sdots"></div>
      </div>`;
    const padEls = [...stage.querySelectorAll('.pad')];
    const txt = $('#stxt');
    const dots = $('#sdots');

    function flash(i, ms = 420) {
      padEls[i].classList.add('lit');
      tone(pads[i].f, 0.35, 'triangle', 0.2);
      later(() => padEls[i].classList.remove('lit'), ms - 120);
    }

    function playSeq() {
      locked = true;
      input = 0;
      txt.textContent = '看仔細喔！';
      dots.innerHTML = dotsHtml(goal, seq.length - 1);
      seq.forEach((p, k) => later(() => flash(p), 800 + k * 700));
      later(() => { locked = false; txt.textContent = '換你了！'; speak('換你了'); }, 800 + seq.length * 700);
    }

    function grow() {
      seq.push(rint(0, 3));
      playSeq();
    }

    padEls.forEach((el, i) => el.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (locked || finished) return;
      flash(i, 300);
      if (i === seq[input]) {
        input += 1;
        if (input === seq.length) {
          locked = true;
          if (seq.length >= goal) {
            finished = true;
            sndGood();
            later(() => win('你的記憶力好棒！', startSimon), 700);
          } else {
            sndGood();
            txt.textContent = '答對了！再一個';
            later(grow, 1000);
          }
        }
      } else {
        locked = true;
        sndBad();
        txt.textContent = '再看一次';
        speak('沒關係，再看一次');
        later(playSeq, 1300);
      }
    }));

    speak('看哪個顏色亮，等一下照順序按');
    later(grow, 1500);
  }

  // ---------- 戳泡泡 ----------
  function startBubbles() {
    leaveGame();
    titleEl.textContent = '🫧 戳泡泡';
    const GOAL = byLvl(8, 12, 12);
    let popped = 0;
    let finished = false;

    stage.innerHTML = '<div class="find"><div class="bubble-area" id="ba"></div><div id="bdots"></div></div>';
    const area = $('#ba');
    const dotsEl = $('#bdots');
    const renderDots = () => { dotsEl.innerHTML = dotsHtml(GOAL, popped); };
    renderDots();
    speak('戳泡泡！');

    const palette = ['#FF8FB1', '#7DD3FC', '#FDE047', '#86EFAC', '#C4B5FD', '#FDBA74'];

    function spawn() {
      if (finished) return;
      if (area.querySelectorAll('.bubble').length >= 7) return;
      const size = 100 + Math.random() * 70;
      const it = drawOne('bub', EASY);
      const b = document.createElement('div');
      b.className = 'bubble';
      b.style.width = b.style.height = `${size}px`;
      b.style.left = `${Math.random() * Math.max(10, area.clientWidth - size)}px`;
      b.style.setProperty('--rise', `${area.clientHeight + size + 40}px`);
      b.style.setProperty('--c', pick(palette));
      b.style.animationDuration = `${7 + Math.random() * 4}s`;
      b.innerHTML = `<span style="font-size:${size * 0.5}px">${it.e}</span>`;
      b.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (b.classList.contains('popping') || finished) return;
        b.classList.add('popping');
        sndPop();
        floatText(b, it.n);
        speak(it.n);
        popped += 1;
        renderDots();
        later(() => b.remove(), 260);
        if (popped >= GOAL) {
          finished = true;
          later(() => win('泡泡全部戳完了！', startBubbles), 700);
        }
      });
      b.addEventListener('animationend', () => b.remove());
      area.appendChild(b);
    }

    every(spawn, 750);
    for (let i = 0; i < 3; i++) later(spawn, i * 250);
    state.cleanup = () => { finished = true; };
  }


  // ---------- 認顏色 ----------
  const COLOR_ITEMS = {
    紅色: ['🍎', '🍓', '🍒', '🚒', '❤️', '🍅'],
    黃色: ['🍌', '🌞', '🍋', '🐥', '⭐', '🧀'],
    綠色: ['🐸', '🥦', '🥝', '🌳', '🐢', '🍀'],
    藍色: ['🐳', '🌊', '🫐', '🧢', '🦋', '💙'],
    橘色: ['🍊', '🥕', '🎃', '🦊', '🏀'],
    紫色: ['🍇', '🍆', '🔮', '🦄', '💜'],
    粉紅色: ['🌸', '🐷', '🎀', '🍭', '🦩', '💗']
  };
  function startColor() {
    const names = byLvl(['紅色', '黃色', '綠色', '藍色'], Object.keys(COLOR_ITEMS), Object.keys(COLOR_ITEMS));
    const hex = { 紅色: '#FF3B30', 黃色: '#FFD60A', 綠色: '#34C759', 藍色: '#2E9BF0', 橘色: '#FF9500', 紫色: '#AF52DE', 粉紅色: '#FF7EB6' };
    quiz('🌈 認顏色', 6, () => {
      const cn = drawOne('colorn', names, (x) => x);
      const item = drawOne('colori' + cn, COLOR_ITEMS[cn], (x) => x);
      const others = shuffle(names.filter((n) => n !== cn)).slice(0, byLvl(2, 3, 3))
        .map((n) => pick(COLOR_ITEMS[n]));
      const opts = shuffle([item, ...others]);
      return {
        head: `<span class="ball mini" style="background:${hex[cn]}"></span><div class="t-text">哪一個是${cn}？</div>`,
        say: `哪一個是${cn}？`,
        layout: layoutFor(opts.length),
        opts: opts.map((e) => ({ h: e, ok: e === item })),
        praise: `對了！是${cn}`,
        wrong: '再找找看'
      };
    }, '你認得好多顏色！', startColor);
  }

  // ---------- 認形狀 ----------
  const SHAPES = [
    { n: '圓形', svg: '<circle cx="50" cy="50" r="42"/>' },
    { n: '正方形', svg: '<rect x="10" y="10" width="80" height="80" rx="5"/>' },
    { n: '三角形', svg: '<polygon points="50,8 94,88 6,88"/>' },
    { n: '星星', svg: '<polygon points="50,5 61,38 96,38 68,58 79,92 50,71 21,92 32,58 4,38 39,38"/>' },
    { n: '愛心', svg: '<path d="M50 90 C8 56 4 26 27 16 C40 11 50 21 50 29 C50 21 60 11 73 16 C96 26 92 56 50 90Z"/>' },
    { n: '長方形', svg: '<rect x="3" y="24" width="94" height="52" rx="4"/>' },
    { n: '菱形', svg: '<polygon points="50,4 94,50 50,96 6,50"/>' },
    { n: '橢圓形', svg: '<ellipse cx="50" cy="50" rx="46" ry="30"/>' },
    { n: '五邊形', svg: '<polygon points="50,6 94,39 77,91 23,91 6,39"/>' },
    { n: '六邊形', svg: '<polygon points="27,10 73,10 96,50 73,90 27,90 4,50"/>' },
    { n: '八邊形', svg: '<polygon points="31,5 69,5 95,31 95,69 69,95 31,95 5,69 5,31"/>' },
    { n: '梯形', svg: '<polygon points="28,20 72,20 96,82 4,82"/>' },
    { n: '平行四邊形', svg: '<polygon points="28,22 97,22 72,78 3,78"/>' }
  ];
  const SHAPE_COLORS = ['#FF5C5C', '#4D96FF', '#FFB400', '#38C172', '#A855F7', '#FF7EB6', '#F97316'];
  const shapeSvg = (sh, c) => `<span class="shp"><svg viewBox="0 0 100 100" fill="${c}" stroke="#fff" stroke-width="3">${sh.svg}</svg></span>`;
  function startShape() {
    // 7 歲以上：拿掉太簡單的，改認多邊形
    const pool = lvl() === 3 ? SHAPES.slice(5) : SHAPES.slice(0, byLvl(4, 6));
    quiz('🔺 認形狀', 6, () => {
      const target = drawOne('shape' + lvl(), pool, (x) => x.n);
      const cols = shuffle(SHAPE_COLORS);
      const opts = shuffle([target, ...shuffle(pool.filter((x) => x !== target)).slice(0, byLvl(2, 3, 5))]);
      return {
        head: `<div class="t-text">哪一個是${target.n}？</div>`,
        say: `哪一個是${target.n}？`,
        layout: layoutFor(opts.length),
        opts: opts.map((o, i) => ({ h: shapeSvg(o, cols[i]), ok: o === target })),
        praise: `對了！是${target.n}`,
        wrong: '再找找看'
      };
    }, '你認得好多形狀！', startShape);
  }

  // ---------- 比一比 (大小 / 多少) ----------
  function startSize() {
    const L = lvl();
    const modes = L === 1 ? ['big', 'small'] : ['big', 'small', 'more', 'less'];
    let mi = rint(0, modes.length - 1);
    const expr = () => {
      const plus = Math.random() < 0.5;
      const a = plus ? rint(3, 12) : rint(9, 20);
      const b = plus ? rint(2, 8) : rint(2, 8);
      return { t: `${a} ${plus ? '＋' : '－'} ${b}`, v: plus ? a + b : a - b };
    };
    quiz('📏 比一比', 6, () => {
      if (L === 3) {
        const more = Math.random() < 0.5;
        const x = expr();
        let y = expr();
        while (y.v === x.v || Math.abs(y.v - x.v) > 5) y = expr();
        const word = more ? '比較多' : '比較少';
        const okX = more ? x.v > y.v : x.v < y.v;
        return {
          head: `<div class="t-text">哪一邊${word}？</div>`,
          say: `哪一邊${word}？`,
          layout: 'n3 basket2',
          opts: [[x, okX], [y, !okX]].map(([e, ok]) => ({ h: `<span class="expr">${e.t}</span>`, ok, cls: 'heapopt' })),
          praise: `對了！這邊${word}`,
          wrong: '再算算看'
        };
      }
      const mode = modes[mi % modes.length];
      mi += 1;
      const it = drawOne('size', EASY);
      if (mode === 'big' || mode === 'small') {
        const cnt = 3;
        const sizes = shuffle([5, 9.5, 14]);
        const want = mode === 'big' ? Math.max(...sizes) : Math.min(...sizes);
        const word = mode === 'big' ? '最大' : '最小';
        return {
          head: `<div class="t-text">哪一個${word}？</div>`,
          say: `哪一個${word}？`,
          layout: layoutFor(cnt),
          opts: sizes.map((v) => ({ h: `<span class="szitem" style="font-size:${v}vmin">${it.e}</span>`, ok: v === want })),
          praise: `對了！這個${word}`,
          wrong: '再看看'
        };
      }
      // 多 / 少：兩堆
      const a = rint(2, 7);
      let b = rint(1, 7);
      if (b === a) b = a > 1 ? a - 1 : a + 1;
      const wantMore = mode === 'more';
      const okA = wantMore ? a > b : a < b;
      const word = wantMore ? '比較多' : '比較少';
      const heap = (n) => `<span class="heap">${Array(n).fill(it.e).join('')}</span>`;
      return {
        head: `<div class="t-text">哪一邊${word}？</div>`,
        say: `哪一邊${word}？`,
        layout: 'n3 basket2',
        opts: [{ h: heap(a), ok: okA, cls: 'heapopt' }, { h: heap(b), ok: !okA, cls: 'heapopt' }],
        praise: `對了！這邊${word}`,
        wrong: '再數數看'
      };
    }, '你很會比較！', startSize);
  }

  // ---------- 少了誰 ----------
  function startMissing() {
    const L = lvl();
    const n = byLvl(3, 4, 7);
    quiz('🙈 少了誰', 5, () => {
      const set = draw('miss', EASY, n);
      const gone = pick(set);
      const rest = set.filter((x) => x !== gone);
      const decoys = shuffle(EASY.filter((x) => !set.includes(x))).slice(0, byLvl(2, 2, 3));
      const opts = shuffle([gone, ...decoys]);
      let revealed = false;
      return {
        head: '<div class="t-text" id="mtxt">記住有哪些喔！</div>',
        say: '記住有哪些，等一下有一個會不見',
        mid: `<div class="count-area" id="mset">${set.map((x) => `<span class="cnt-item" style="font-size:clamp(54px,13vmin,120px)">${x.e}</span>`).join('')}</div>`,
        layout: layoutFor(opts.length),
        opts: opts.map((o) => ({ h: o.e, ok: o === gone })),
        gate: () => revealed,
        onShow: () => later(() => {
          const box = document.getElementById('mset');
          const t = document.getElementById('mtxt');
          if (!box || !t) return;
          box.innerHTML = rest.map((x) => `<span class="cnt-item" style="font-size:clamp(54px,13vmin,120px)">${x.e}</span>`).join('') + '<span class="cnt-item" style="font-size:clamp(54px,13vmin,120px)">❓</span>';
          t.textContent = '誰不見了？';
          revealed = true;
          speak('誰不見了？');
        }, byLvl(5000, 5000, 5500)),
        after: () => { const box = document.getElementById('mset'); if (box) box.innerHTML = set.map((x) => `<span class="cnt-item" style="font-size:clamp(54px,13vmin,120px)">${x.e}</span>`).join(''); },
        praise: `對了！是${gone.n}`,
        delay: 1800,
        wrong: '再想想看'
      };
    }, '你的記性真好！', startMissing);
  }

  // ---------- 數字排排站 ----------
  function startOrder() {
    leaveGame();
    titleEl.textContent = '🔢 數字排排站';
    const L = lvl();
    let round = 0;
    const totalRounds = 3;

    function begin() {
      const n = byLvl(3, 5, 8) + (round > 0 ? 1 : 0);
      const down = L === 3 && round === 2;
      let nums;
      if (L === 3) {
        const set = new Set();
        while (set.size < n) set.add(rint(1, 100));
        nums = [...set];
      } else {
        nums = Array.from({ length: n }, (_, i) => i + 1);
      }
      const want = nums.slice().sort((a, b) => (down ? b - a : a - b));
      let idx = 0;
      let order = shuffle(nums);
      if (order.every((v, i) => v === want[i])) order = order.reverse();
      stage.innerHTML = `
        <div class="find">
          <div class="target"><div class="t-text">${down ? '從大到小，照順序點！' : '從小到大，照順序點！'}</div><button class="t-speak" type="button" aria-label="再說一次">🔊</button></div>
          <div class="order-area" id="oa">${order.map((v) => `<button class="ord" type="button" data-v="${v}"><span>${v}</span></button>`).join('')}</div>
          ${dotsHtml(totalRounds, round)}
        </div>`;
      speak(down ? '從大到小，照順序點' : '從小到大，照順序點');
      $('.t-speak').addEventListener('click', () => { sndTap(); speak(down ? '從大到小，照順序點' : '從小到大，照順序點'); });
      stage.querySelectorAll('.ord').forEach((b) => b.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (b.classList.contains('done')) return;
        const v = Number(b.dataset.v);
        if (v === want[idx]) {
          b.classList.add('done');
          sndPop();
          if (CN[v]) speak(CN[v]);
          idx += 1;
          if (idx >= want.length) {
            round += 1;
            if (round >= totalRounds) later(() => win('數字都排好了！', startOrder), 900);
            else later(begin, 1100);
          }
        } else {
          b.classList.remove('wrong');
          void b.offsetWidth;
          b.classList.add('wrong');
          sndBad();
          speak('再找找看');
        }
      }));
    }
    begin();
  }

  // ---------- 接水果 ----------
  function startCatch() {
    leaveGame();
    titleEl.textContent = '🧺 接水果';
    const L = lvl();
    const goal = byLvl(6, 10, 20);
    const fallSec = byLvl(6.2, 4.6, 3);
    const gap = byLvl(1500, 1100, 700);
    const rocks = L >= 2; // 4 歲以上會有石頭，接到會扣一個
    const fruits = ['🍎', '🍌', '🍓', '🍇', '🍊', '🍉', '🍑', '🍒'];
    let got = 0;
    let finished = false;
    let alive = true;

    stage.innerHTML = `
      <div class="find">
        <div class="catch-area" id="ca"><div class="catch-basket" id="cb">🧺</div></div>
        <div id="cdots"></div>
      </div>`;
    const area = $('#ca');
    const bk = $('#cb');
    const dotsEl = $('#cdots');
    const renderDots = () => { dotsEl.innerHTML = dotsHtml(goal, got); };
    renderDots();
    speak(rocks ? '接水果！石頭不要接喔！' : '接水果！用籃子接，或是直接點水果');

    let bx = 0.5;
    const placeBasket = () => { bk.style.left = `${bx * 100}%`; };
    placeBasket();
    const moveTo = (e) => {
      const r = area.getBoundingClientRect();
      bx = Math.min(0.94, Math.max(0.06, (e.clientX - r.left) / r.width));
      placeBasket();
    };
    area.addEventListener('pointerdown', (e) => { if (!e.target.closest('.c-item')) moveTo(e); });
    area.addEventListener('pointermove', (e) => { if (e.buttons || e.pointerType === 'touch') moveTo(e); });

    function caught(it, isRock) {
      if (finished || it.dataset.done) return;
      it.dataset.done = '1';
      it.remove();
      if (isRock) {
        got = Math.max(0, got - 1);
        sndBad();
        floatText(bk, '哎呀！');
        speak('是石頭！');
      } else {
        got += 1;
        sndPop();
        floatText(bk, pick(['+1', '好棒！', '接到了！']));
      }
      renderDots();
      if (got >= goal) {
        finished = true;
        later(() => win('水果都接到了！', startCatch), 600);
      }
    }

    function spawn() {
      if (finished) return;
      const rock = rocks && Math.random() < 0.22;
      const size = 70 + Math.random() * 30;
      const it = document.createElement('div');
      it.className = 'c-item';
      it.textContent = rock ? '🪨' : pick(fruits);
      it.style.fontSize = `${size}px`;
      it.style.left = `${6 + Math.random() * 82}%`;
      it.style.setProperty('--fall', `${area.clientHeight + size * 1.4}px`);
      it.style.animationDuration = `${fallSec + Math.random() * 0.8}s`;
      it.dataset.rock = rock ? '1' : '';
      // 直接點水果也算接到 (給小小朋友)
      it.addEventListener('pointerdown', (e) => { e.preventDefault(); caught(it, rock); });
      it.addEventListener('animationend', () => it.remove());
      area.appendChild(it);
    }

    function loop() {
      if (!alive) return;
      if (!finished) {
        const b = bk.getBoundingClientRect();
        area.querySelectorAll('.c-item').forEach((it) => {
          if (it.dataset.done) return;
          const r = it.getBoundingClientRect();
          const hit = r.bottom > b.top + b.height * 0.2 && r.top < b.bottom &&
            r.right > b.left + b.width * 0.1 && r.left < b.right - b.width * 0.1;
          if (hit) caught(it, !!it.dataset.rock);
        });
      }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);

    every(spawn, gap);
    later(spawn, 200);
    state.cleanup = () => { alive = false; finished = true; };
  }

  // 年齡層換了就回到對應的選單
  if (GH) {
    GH.mountAgeChip($('#age-chip-slot'));
    GH.onAge(() => showMenu());
  }

  showMenu();

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }
})();
