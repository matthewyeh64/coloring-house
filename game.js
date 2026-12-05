(() => {
  'use strict';

  // ---------- 資料 ----------
  const THINGS = [
    { e: '🐶', n: '小狗' }, { e: '🐱', n: '小貓' }, { e: '🐰', n: '兔子' }, { e: '🐻', n: '小熊' },
    { e: '🐼', n: '熊貓' }, { e: '🐸', n: '青蛙' }, { e: '🐥', n: '小雞' }, { e: '🐷', n: '小豬' },
    { e: '🐮', n: '乳牛' }, { e: '🐵', n: '猴子' }, { e: '🍎', n: '蘋果' }, { e: '🍌', n: '香蕉' },
    { e: '🍓', n: '草莓' }, { e: '🍇', n: '葡萄' }, { e: '🚗', n: '汽車' }, { e: '🚌', n: '公車' },
    { e: '✈️', n: '飛機' }, { e: '🌞', n: '太陽' }, { e: '⭐', n: '星星' }, { e: '🌈', n: '彩虹' },
    { e: '🎈', n: '氣球' }, { e: '🦋', n: '蝴蝶' }
  ];

  const COLORS = [
    { c: '#FF3B30', n: '紅色' }, { c: '#FFD60A', n: '黃色' }, { c: '#34C759', n: '綠色' },
    { c: '#2E9BF0', n: '藍色' }, { c: '#FF9500', n: '橘色' }, { c: '#AF52DE', n: '紫色' }
  ];

  const LINKS = [
    { a: '🐶', b: '🦴', say: '小狗愛吃骨頭' },
    { a: '🐱', b: '🐟', say: '小貓愛吃魚' },
    { a: '🐰', b: '🥕', say: '兔子愛吃紅蘿蔔' },
    { a: '🐵', b: '🍌', say: '猴子愛吃香蕉' },
    { a: '🐻', b: '🍯', say: '小熊愛吃蜂蜜' },
    { a: '🐦', b: '🪺', say: '小鳥住在鳥巢' }
  ];

  const PRAISE = ['太棒了！', '好厲害！', '答對了！', '你好聰明！', '耶！'];

  // ---------- 小工具 ----------
  const $ = (s) => document.querySelector(s);
  const stage = $('#stage');
  const titleEl = $('#title');
  const starsEl = $('#stars');
  const soundBtn = $('#btn-sound');
  const overlay = $('#overlay');

  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  const state = {
    sound: localStorage.getItem('gh-sound') !== '0',
    stars: Number(localStorage.getItem('gh-stars') || 0),
    music: localStorage.getItem('gh-music') === '1',
    onAgain: null,
    cleanup: null // 離開遊戲時要清掉的計時器
  };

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
  // 瀏覽器要求先有點擊才能出聲：第一次碰螢幕時才開始播放已記住的音樂
  document.addEventListener('pointerdown', () => { if (state.music) startMusic(); }, { once: true });

  soundBtn.addEventListener('click', () => {
    state.sound = !state.sound;
    localStorage.setItem('gh-sound', state.sound ? '1' : '0');
    soundBtn.textContent = state.sound ? '🔊' : '🔇';
    if (!state.sound && window.speechSynthesis) speechSynthesis.cancel();
    else tone(660, 0.1);
  });

  // ---------- 聲音 ----------
  let audioCtx = null;
  function tone(freq, dur = 0.12, type = 'sine', vol = 0.12, delay = 0) {
    if (!state.sound) return;
    try {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        audioCtx = new AC();
      }
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const t0 = audioCtx.currentTime + delay;
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(vol, t0);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
      osc.connect(g);
      g.connect(audioCtx.destination);
      osc.start(t0);
      osc.stop(t0 + dur);
    } catch (_) { /* 忽略 */ }
  }
  const sndTap = () => tone(520, 0.08, 'sine', 0.1);
  const sndGood = () => { tone(523, 0.1, 'triangle', 0.14); tone(659, 0.1, 'triangle', 0.14, 0.09); tone(784, 0.18, 'triangle', 0.14, 0.18); };
  const sndBad = () => { tone(260, 0.16, 'sine', 0.1); tone(220, 0.2, 'sine', 0.1, 0.13); };
  const sndWin = () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.22, 'triangle', 0.15, i * 0.13));

  // 泡泡「啵」聲：短促的噪音 + 上揚音
  function sndPop() {
    if (!state.sound) return;
    try {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        audioCtx = new AC();
      }
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const len = Math.floor(audioCtx.sampleRate * 0.07);
      const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const src = audioCtx.createBufferSource();
      src.buffer = buf;
      const filt = audioCtx.createBiquadFilter();
      filt.type = 'bandpass';
      filt.frequency.value = 900 + Math.random() * 900;
      const g = audioCtx.createGain();
      g.gain.value = 0.5;
      src.connect(filt); filt.connect(g); g.connect(audioCtx.destination);
      src.start();
    } catch (_) { /* 忽略 */ }
    tone(500 + Math.random() * 500, 0.08, 'sine', 0.08);
  }
  const sndMagic = () => [784, 988, 1175, 1568].forEach((f, i) => tone(f, 0.12, 'sine', 0.08, i * 0.06));
  const sndWhoosh = () => { tone(300, 0.18, 'sine', 0.06); tone(450, 0.18, 'sine', 0.05, 0.05); };

  // ---------- 背景音樂 (輕柔搖籃曲，用合成器彈奏) ----------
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
  function stopMusic() {
    clearInterval(musicTimer);
    musicTimer = null;
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopMusic();
    else if (state.music) startMusic();
  });

  function speak(text) {
    if (!state.sound || !window.speechSynthesis) return;
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'zh-TW';
      u.rate = 0.85;
      u.pitch = 1.25;
      speechSynthesis.speak(u);
    } catch (_) { /* 忽略 */ }
  }

  // ---------- 慶祝 ----------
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

  function win(text, again) {
    state.stars += 1;
    localStorage.setItem('gh-stars', String(state.stars));
    renderStars();
    state.onAgain = again;
    $('#ov-text').textContent = text;
    $('#ov-emoji').textContent = pick(['🎉', '🌟', '🏆', '🥳']);
    overlay.classList.remove('hidden');
    confetti();
    sndWin();
    speak(text);
  }

  $('#ov-again').addEventListener('click', () => {
    overlay.classList.add('hidden');
    sndTap();
    if (state.onAgain) state.onAgain();
  });
  $('#ov-home').addEventListener('click', () => { overlay.classList.add('hidden'); showMenu(); });
  $('#btn-home').addEventListener('click', () => { sndTap(); showMenu(); });

  // ---------- 首頁 ----------
  const GAMES = [
    { k: 'memory', e: '🃏', n: '配對', sub: '找一樣的', bg: 'linear-gradient(160deg,#FF8FB1,#FF5C8A)', go: () => startMemory(0) },
    { k: 'find', e: '🔍', n: '找一找', sub: '哪一個一樣？', bg: 'linear-gradient(160deg,#5FD0FF,#2E9BF0)', go: () => startFind() },
    { k: 'link', e: '🔗', n: '連連看', sub: '牠愛吃什麼？', bg: 'linear-gradient(160deg,#8EE06B,#3DB860)', go: () => startLink(0) },
    { k: 'count', e: '🔢', n: '數一數', sub: '有幾個？', bg: 'linear-gradient(160deg,#FFC857,#FF9F1C)', go: () => startCount() },
    { k: 'shadow', e: '👤', n: '影子配對', sub: '誰的影子？', bg: 'linear-gradient(160deg,#9D8CFF,#6C5CE7)', go: () => startShadow() },
    { k: 'odd', e: '🧐', n: '找不一樣', sub: '哪一個不同？', bg: 'linear-gradient(160deg,#FF9A8B,#FF6A6A)', go: () => startOdd() },
    { k: 'sound', e: '🔊', n: '誰在叫', sub: '聽聲音猜動物', bg: 'linear-gradient(160deg,#6EE7B7,#10B981)', go: () => startSound() },
    { k: 'bubble', e: '🫧', n: '戳泡泡', sub: '點一點啵！', bg: 'linear-gradient(160deg,#7DD3FC,#3B82F6)', go: () => startBubbles() }
  ];

  function leaveGame() {
    if (state.cleanup) { state.cleanup(); state.cleanup = null; }
  }

  function showMenu() {
    leaveGame();
    if (window.speechSynthesis) speechSynthesis.cancel();
    titleEl.textContent = '小小益智樂園';
    stage.innerHTML = `
      <div class="menu-page">
        <div class="menu">${GAMES.map((g) => `
          <button class="menu-card" data-g="${g.k}" type="button" style="background:${g.bg}">
            <span class="m-emoji">${g.e}</span><span class="m-name">${g.n}</span><span class="m-sub">${g.sub}</span>
          </button>`).join('')}
        </div>
        <div class="menu-footer"><a href="index.html">🎨 去著色畫畫</a></div>
      </div>`;
    stage.querySelectorAll('.menu-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        sndTap();
        GAMES.find((g) => g.k === btn.dataset.g).go();
      });
    });
  }

  // ---------- 遊戲 1：配對 ----------
  function startMemory(round) {
    leaveGame();
    titleEl.textContent = '🃏 配對';
    const sizes = [3, 4, 6];
    const n = sizes[Math.min(round, sizes.length - 1)];
    const items = shuffle(THINGS).slice(0, n);
    const cards = shuffle([...items, ...items]);
    const cls = n === 3 ? 'c3' : n === 4 ? 'c4r2' : 'c4r3';

    stage.innerHTML = `<div class="mem-grid ${cls}">${cards.map((it, i) =>
      `<button class="flip" type="button" data-i="${i}" aria-label="卡片">
         <div class="flip-inner"><div class="face back">❓</div><div class="face front">${it.e}</div></div>
       </button>`).join('')}</div>`;

    const els = [...stage.querySelectorAll('.flip')];
    let first = null;
    let lock = false;
    let matched = 0;

    els.forEach((el, i) => {
      el.addEventListener('click', () => {
        if (lock || el.classList.contains('open')) return;
        el.classList.add('open');
        sndTap();
        if (first === null) { first = i; return; }

        const a = first;
        first = null;
        if (cards[a].e === cards[i].e) {
          setTimeout(() => {
            els[a].classList.add('matched');
            el.classList.add('matched');
            sndGood();
            speak(cards[i].n);
            matched += 1;
            if (matched === n) {
              setTimeout(() => win('全部配對成功！', () => startMemory(round + 1)), 1100);
            }
          }, 450);
        } else {
          lock = true;
          setTimeout(() => {
            els[a].classList.remove('open');
            el.classList.remove('open');
            lock = false;
          }, 1100);
        }
      });
    });
  }

  // ---------- 遊戲 2：找一找 ----------
  function startFind() {
    leaveGame();
    titleEl.textContent = '🔍 找一找';
    const TOTAL = 6;
    let round = 0;

    function next() {
      if (round >= TOTAL) {
        win('你找到全部了！', startFind);
        return;
      }
      const isColor = round % 3 === 2;
      const count = round < 2 ? 3 : round < 4 ? 4 : 6;

      let pool, target, label, say;
      if (isColor) {
        pool = shuffle(COLORS).slice(0, count);
        target = pool[0];
        label = target.n;
        say = `找一找，${target.n}在哪裡？`;
      } else {
        pool = shuffle(THINGS).slice(0, count);
        target = pool[0];
        label = target.n;
        say = `找一找，${target.n}在哪裡？`;
      }
      const options = shuffle(pool);
      const pic = (o) => (isColor ? `<span class="ball" style="background:${o.c}"></span>` : o.e);

      stage.innerHTML = `
        <div class="find">
          <div class="target">
            <div class="t-pic">${pic(target)}</div>
            <div class="t-text">找一找：${label}</div>
            <button class="t-speak" type="button" aria-label="再說一次">🔊</button>
          </div>
          <div class="options n${count}">${options.map((o, i) =>
            `<button class="opt" type="button" data-i="${i}" aria-label="選項">${pic(o)}</button>`).join('')}</div>
          <div class="dots">${Array.from({ length: TOTAL }, (_, k) => `<span class="dot${k < round ? ' done' : ''}"></span>`).join('')}</div>
        </div>`;

      speak(say);
      $('.t-speak').addEventListener('click', () => { sndTap(); speak(say); });

      let done = false;
      stage.querySelectorAll('.opt').forEach((btn, i) => {
        btn.addEventListener('click', () => {
          if (done) return;
          if (options[i] === target) {
            done = true;
            btn.classList.add('right');
            sndGood();
            speak(`${pick(PRAISE)}`);
            round += 1;
            setTimeout(next, 1500);
          } else {
            btn.classList.remove('wrong');
            void btn.offsetWidth;
            btn.classList.add('wrong');
            sndBad();
            speak('再找找看');
          }
        });
      });
    }
    next();
  }

  // ---------- 遊戲 3：連連看 ----------
  function startLink(round) {
    leaveGame();
    titleEl.textContent = '🔗 連連看';
    const n = round === 0 ? 3 : 4;
    const pairs = shuffle(LINKS).slice(0, n).map((p, i) => ({ ...p, id: i }));
    const rights = shuffle(pairs);
    const lineColors = ['#FF5C8A', '#2E9BF0', '#3DB860', '#FF9500', '#AF52DE'];

    stage.innerHTML = `
      <div class="link-wrap" id="lw">
        <svg class="link-svg" id="lsvg"></svg>
        <div class="col">${pairs.map((p) => `<button class="node left" type="button" data-id="${p.id}">${p.a}</button>`).join('')}</div>
        <div class="col">${rights.map((p) => `<button class="node right" type="button" data-id="${p.id}">${p.b}</button>`).join('')}</div>
      </div>`;

    const wrap = $('#lw');
    const svg = $('#lsvg');
    const nodes = [...wrap.querySelectorAll('.node')];
    const SVGNS = 'http://www.w3.org/2000/svg';
    let connected = 0;
    let drag = null;      // { node, line, moved }
    let selected = null;  // 點選模式：先點左邊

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

    function tryConnect(leftEl, rightEl) {
      if (leftEl.classList.contains('done') || rightEl.classList.contains('done')) return false;
      if (leftEl.dataset.id === rightEl.dataset.id) {
        const pair = pairs[Number(leftEl.dataset.id)];
        makeLine(center(leftEl), center(rightEl), lineColors[connected % lineColors.length]);
        leftEl.classList.add('done');
        rightEl.classList.add('done');
        connected += 1;
        sndGood();
        speak(pair.say);
        if (connected === n) setTimeout(() => win('全部連好了！', () => startLink(round + 1)), 1800);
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
        // 點選模式：已選了左邊，再點右邊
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
      drag = { node, line, from, sx: e.clientX, sy: e.clientY, moved: false };
      wrap.setPointerCapture(e.pointerId);
    });

    wrap.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const w = wrap.getBoundingClientRect();
      drag.line.setAttribute('x2', e.clientX - w.left);
      drag.line.setAttribute('y2', e.clientY - w.top);
      if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > 14) drag.moved = true;
    });

    function endDrag(e) {
      if (!drag) return;
      const d = drag;
      drag = null;
      d.line.remove();
      if (!d.moved) {
        // 只是輕點：進入點選模式
        selected = d.node;
        d.node.classList.add('sel');
        return;
      }
      const under = document.elementFromPoint(e.clientX, e.clientY);
      const target = under && under.closest('.node.right');
      if (target) tryConnect(d.node, target);
    }
    wrap.addEventListener('pointerup', endDrag);
    wrap.addEventListener('pointercancel', () => { if (drag) { drag.line.remove(); drag = null; } });

    speak('把牠和喜歡的東西連起來');
  }

  // ---------- 共用：選項格子遊戲的外框 ----------
  function dotsHtml(total, done) {
    return `<div class="dots">${Array.from({ length: total }, (_, k) => `<span class="dot${k < done ? ' done' : ''}"></span>`).join('')}</div>`;
  }

  function bindOptions(options, isRight, onRight, wrongSay = '再找找看') {
    let done = false;
    stage.querySelectorAll('.opt').forEach((btn, i) => {
      btn.addEventListener('click', () => {
        if (done) return;
        if (isRight(options[i])) {
          done = true;
          btn.classList.add('right');
          sndGood();
          onRight(btn);
        } else {
          btn.classList.remove('wrong');
          void btn.offsetWidth;
          btn.classList.add('wrong');
          sndBad();
          speak(wrongSay);
        }
      });
    });
  }

  // ---------- 遊戲 4：數一數 ----------
  const NUMW = ['零', '一', '二', '三', '四', '五', '六'];
  function startCount() {
    leaveGame();
    titleEl.textContent = '🔢 數一數';
    const TOTAL = 5;
    let round = 0;

    function next() {
      if (round >= TOTAL) { win('你會數數了！', startCount); return; }
      const max = round < 2 ? 3 : 5;
      const n = 1 + Math.floor(Math.random() * max);
      const it = pick(THINGS);
      const nums = [n];
      while (nums.length < 3) {
        const c = 1 + Math.floor(Math.random() * Math.max(max, 3));
        if (!nums.includes(c)) nums.push(c);
      }
      const options = shuffle(nums);
      const say = `這裡有幾個${it.n}？`;

      stage.innerHTML = `
        <div class="find">
          <div class="target"><div class="t-text">${say}</div><button class="t-speak" type="button" aria-label="再說一次">🔊</button></div>
          <div class="count-area">${Array(n).fill(it.e).map((e, i) => `<span class="cnt-item" style="animation-delay:${i * 0.12}s">${e}</span>`).join('')}</div>
          <div class="options n3 numopts">${options.map((o) =>
            `<button class="opt num" type="button"><span class="digit">${o}</span><span class="pips">${'●'.repeat(o)}</span></button>`).join('')}</div>
          ${dotsHtml(TOTAL, round)}
        </div>`;
      speak(say);
      $('.t-speak').addEventListener('click', () => { sndTap(); speak(say); });
      bindOptions(options, (o) => o === n, () => {
        const counting = Array.from({ length: n }, (_, i) => NUMW[i + 1]).join('、');
        speak(`${counting}，${NUMW[n]}個${it.n}！`);
        round += 1;
        setTimeout(next, 2600);
      }, '再數數看');
    }
    next();
  }

  // ---------- 遊戲 5：影子配對 ----------
  function startShadow() {
    leaveGame();
    titleEl.textContent = '👤 影子配對';
    const TOTAL = 5;
    let round = 0;

    function next() {
      if (round >= TOTAL) { win('你找到所有影子了！', startShadow); return; }
      const count = round < 2 ? 3 : 4;
      const pool = shuffle(THINGS).slice(0, count);
      const target = pool[0];
      const options = shuffle(pool);
      const say = `哪一個是${target.n}的影子？`;

      stage.innerHTML = `
        <div class="find">
          <div class="target">
            <div class="t-pic">${target.e}</div>
            <div class="t-text">哪一個是影子？</div>
            <button class="t-speak" type="button" aria-label="再說一次">🔊</button>
          </div>
          <div class="options n${count}">${options.map((o) => `<button class="opt" type="button"><span class="shadow">${o.e}</span></button>`).join('')}</div>
          ${dotsHtml(TOTAL, round)}
        </div>`;
      speak(say);
      $('.t-speak').addEventListener('click', () => { sndTap(); speak(say); });
      bindOptions(options, (o) => o === target, (btn) => {
        btn.querySelector('.shadow').classList.add('reveal');
        speak(`對了！是${target.n}！`);
        round += 1;
        setTimeout(next, 1800);
      }, '再看看');
    }
    next();
  }

  // ---------- 遊戲 6：找不一樣 ----------
  const GROUPS = [
    ['🐶', '🐱', '🐰', '🐻', '🐼', '🐸', '🐷', '🐮'],
    ['🍎', '🍌', '🍓', '🍇', '🍊', '🍉'],
    ['🚗', '🚌', '🚲', '✈️', '🚂', '🚁'],
    ['🌞', '⭐', '🌙', '☁️', '🌈', '❄️']
  ];
  function startOdd() {
    leaveGame();
    titleEl.textContent = '🧐 找不一樣';
    const TOTAL = 5;
    let round = 0;

    function next() {
      if (round >= TOTAL) { win('你的眼睛好厲害！', startOdd); return; }
      const cells = round < 2 ? 4 : round < 4 ? 6 : 9;
      const cls = cells === 4 ? 'odd4' : cells === 6 ? 'odd6' : 'odd9';
      const [a, b] = shuffle(pick(GROUPS)).slice(0, 2);
      const oddAt = Math.floor(Math.random() * cells);
      const items = Array.from({ length: cells }, (_, i) => (i === oddAt ? b : a));
      const say = '哪一個不一樣？';

      stage.innerHTML = `
        <div class="find">
          <div class="target"><div class="t-text">${say}</div><button class="t-speak" type="button" aria-label="再說一次">🔊</button></div>
          <div class="options ${cls}">${items.map((e) => `<button class="opt" type="button">${e}</button>`).join('')}</div>
          ${dotsHtml(TOTAL, round)}
        </div>`;
      speak(say);
      $('.t-speak').addEventListener('click', () => { sndTap(); speak(say); });
      const idxs = items.map((_, i) => i);
      bindOptions(idxs, (i) => i === oddAt, () => {
        speak('找到了！');
        round += 1;
        setTimeout(next, 1500);
      }, '再看看');
    }
    next();
  }

  // ---------- 遊戲 7：誰在叫 ----------
  const SOUNDS = [
    { e: '🐶', n: '小狗', s: '汪汪汪' }, { e: '🐱', n: '小貓', s: '喵喵喵' }, { e: '🐮', n: '乳牛', s: '哞哞哞' },
    { e: '🐷', n: '小豬', s: '哼哼哼' }, { e: '🐥', n: '小雞', s: '啾啾啾' }, { e: '🐸', n: '青蛙', s: '呱呱呱' },
    { e: '🐑', n: '綿羊', s: '咩咩咩' }, { e: '🦆', n: '鴨子', s: '嘎嘎嘎' }
  ];
  function startSound() {
    leaveGame();
    titleEl.textContent = '🔊 誰在叫';
    const TOTAL = 5;
    let round = 0;

    function next() {
      if (round >= TOTAL) { win('你都認得出來！', startSound); return; }
      const count = round < 2 ? 3 : 4;
      const pool = shuffle(SOUNDS).slice(0, count);
      const target = pool[0];
      const options = shuffle(pool);

      stage.innerHTML = `
        <div class="find">
          <div class="target">
            <button class="t-speak big" type="button" aria-label="聽聲音">🔊</button>
            <div class="t-text">是誰在叫？</div>
          </div>
          <div class="options n${count}">${options.map((o) => `<button class="opt" type="button">${o.e}</button>`).join('')}</div>
          ${dotsHtml(TOTAL, round)}
        </div>`;
      const play = () => speak(`${target.s}。${target.s}`);
      setTimeout(play, 300);
      $('.t-speak').addEventListener('click', () => { sndTap(); play(); });
      bindOptions(options, (o) => o === target, () => {
        speak(`答對了，是${target.n}，${target.s}`);
        round += 1;
        setTimeout(next, 2400);
      }, '再聽聽看');
    }
    next();
  }

  // ---------- 遊戲 8：戳泡泡 ----------
  function startBubbles() {
    leaveGame();
    titleEl.textContent = '🫧 戳泡泡';
    const GOAL = 10;
    let popped = 0;
    let finished = false;

    stage.innerHTML = `<div class="find"><div class="bubble-area" id="ba"></div><div id="bdots"></div></div>`;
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
      const it = pick(THINGS);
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
        speak(it.n);
        popped += 1;
        renderDots();
        setTimeout(() => b.remove(), 260);
        if (popped >= GOAL) {
          finished = true;
          setTimeout(() => win('泡泡全部戳完了！', startBubbles), 700);
        }
      });
      b.addEventListener('animationend', () => b.remove());
      area.appendChild(b);
    }

    const timer = setInterval(spawn, 750);
    for (let i = 0; i < 3; i++) setTimeout(spawn, i * 250);
    state.cleanup = () => { finished = true; clearInterval(timer); };
  }

  showMenu();

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }
})();
