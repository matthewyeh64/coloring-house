// 著色頁與遊戲頁共用：年齡層選擇、語音朗讀、設定儲存
(function () {
  'use strict';

  // iPhone 側邊的靜音開關預設會讓網頁的 Web Audio 全部沒聲音 (藍牙喇叭、iPad 則不受影響)。
  // 告訴 Safari 這是「播放媒體」，就不會被靜音開關擋掉。
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (_) { /* 忽略 */ }
  // 舊版 iOS (16.4 以前) 沒有 audioSession：第一次點擊時放一段無聲的 <audio>，效果相同
  if (!navigator.audioSession) {
    const unlock = () => {
      document.removeEventListener('pointerdown', unlock, true);
      try {
        const n = 4410; // 0.1 秒、44.1kHz、16-bit 單聲道的靜音 WAV
        const b = new Uint8Array(44 + n * 2);
        const dv = new DataView(b.buffer);
        const w = (o, s) => { for (let i = 0; i < s.length; i++) b[o + i] = s.charCodeAt(i); };
        w(0, 'RIFF'); dv.setUint32(4, 36 + n * 2, true); w(8, 'WAVEfmt ');
        dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
        dv.setUint32(24, 44100, true); dv.setUint32(28, 88200, true); dv.setUint16(32, 2, true); dv.setUint16(34, 16, true);
        w(36, 'data'); dv.setUint32(40, n * 2, true);
        const a = new Audio(URL.createObjectURL(new Blob([b], { type: 'audio/wav' })));
        a.loop = true;
        a.setAttribute('playsinline', '');
        a.play().catch(() => {});
      } catch (_) { /* 忽略 */ }
    };
    document.addEventListener('pointerdown', unlock, true);
  }

  const AGES = {
    '1': { emoji: '🐣', label: '3 歲', sub: '粗線條・簡單遊戲' },
    '2': { emoji: '🧒', label: '4–6 歲', sub: '可愛卡通・更多變化' },
    '3': { emoji: '🧑‍🎨', label: '7 歲以上', sub: '精緻細節・動腦挑戰' }
  };

  const GH = (window.GH = {
    AGES,
    listeners: [],
    get age() {
      const a = localStorage.getItem('gh-age');
      return AGES[a] ? a : null;
    },
    setAge(a) {
      if (!AGES[a]) return;
      localStorage.setItem('gh-age', a);
      GH.listeners.forEach((fn) => fn(a));
    },
    onAge(fn) { GH.listeners.push(fn); }
  });

  // ---------- 語音：自動挑最像真人的中文(台灣)聲音 ----------
  let voice = null;
  let voicesReady = false;

  function scoreVoice(v) {
    const t = `${v.name} ${v.lang}`;
    let s = 0;
    if (/zh[-_]?TW|cmn[-_]?Hant[-_]?TW/i.test(v.lang)) s += 20;
    else if (/zh[-_]?HK|yue/i.test(v.lang)) s += 8;
    else if (/zh|cmn/i.test(v.lang)) s += 4;
    else return -1;
    if (/natural|neural|online|premium|enhanced|siri|wavenet/i.test(t)) s += 14;
    if (/meijia|mei-jia|美佳|hsiaochen|hsiaoyu|yating|hanhan|sinji|tracy|google/i.test(t)) s += 6;
    if (/zhiwei|danny|male|kangkang/i.test(t)) s -= 4; // 小朋友比較習慣女聲
    if (!v.localService) s += 1;
    return s;
  }

  function chooseVoice() {
    if (!window.speechSynthesis) return;
    const list = speechSynthesis.getVoices();
    if (!list.length) return;
    voicesReady = true;
    let best = null;
    let bestScore = -1;
    list.forEach((v) => {
      const sc = scoreVoice(v);
      if (sc > bestScore) { best = v; bestScore = sc; }
    });
    voice = best;
  }
  if (window.speechSynthesis) {
    chooseVoice();
    speechSynthesis.addEventListener('voiceschanged', chooseVoice);
  }

  GH.soundOn = () => localStorage.getItem('gh-sound') !== '0';

  // ---------- 預錄的真人感神經語音：把句子拆成片段，依序播放 ----------
  let manifest = null;
  let manifestKeys = [];
  let manifestLoading = null;
  const buffers = {};
  let actx = null;
  let active = [];
  GH.misses = [];

  function loadManifest() {
    if (manifestLoading) return manifestLoading;
    manifestLoading = fetch('audio/manifest.json')
      .then((r) => (r.ok ? r.json() : null))
      .then((m) => {
        if (m) { manifest = m; manifestKeys = Object.keys(m).sort((a, b) => b.length - a.length); }
      })
      .catch(() => {});
    return manifestLoading;
  }
  loadManifest();

  const PUNCT = /[\s，。！？、；,.!?]/;
  function segment(text) {
    if (!manifest) return null;
    const out = [];
    let i = 0;
    while (i < text.length) {
      let hit = null;
      for (const k of manifestKeys) {
        if (text.startsWith(k, i)) { hit = k; break; }
      }
      if (hit) { out.push(hit); i += hit.length; continue; }
      if (PUNCT.test(text[i])) { i += 1; continue; }
      return null; // 有沒錄到的字，整句改用系統語音
    }
    return out.length ? out : null;
  }

  function getCtx() {
    if (!actx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      actx = new AC();
    }
    if (actx.state === 'suspended') actx.resume();
    return actx;
  }

  // 去掉 mp3 前後的靜音，銜接比較順
  function trim(buf) {
    const d = buf.getChannelData(0);
    const th = 0.012;
    let a = 0;
    let b = d.length - 1;
    while (a < b && Math.abs(d[a]) < th) a++;
    while (b > a && Math.abs(d[b]) < th) b--;
    const pad = Math.floor(buf.sampleRate * 0.02);
    a = Math.max(0, a - pad);
    b = Math.min(d.length - 1, b + pad);
    return { buf, off: a / buf.sampleRate, dur: (b - a) / buf.sampleRate };
  }

  function getClip(key) {
    if (buffers[key]) return buffers[key];
    const ac = getCtx();
    buffers[key] = fetch('audio/' + manifest[key])
      .then((r) => r.arrayBuffer())
      .then((ab) => new Promise((res, rej) => ac.decodeAudioData(ab, res, rej)))
      .then(trim);
    buffers[key].catch(() => { delete buffers[key]; });
    return buffers[key];
  }

  function stopClips() {
    active.forEach((n) => { try { n.stop(); } catch (_) { /* 忽略 */ } });
    active = [];
  }

  function speakTTS(text, opts) {
    if (!window.speechSynthesis) return;
    speechSynthesis.cancel();
    const parts = String(text).split(/(?<=[，。！？、；,.!?])/).map((p) => p.trim()).filter(Boolean);
    setTimeout(() => {
      if (!voicesReady) chooseVoice();
      parts.forEach((p) => {
        const u = new SpeechSynthesisUtterance(p);
        u.lang = (voice && voice.lang) || 'zh-TW';
        if (voice) u.voice = voice;
        u.rate = opts.rate || 0.88;
        u.pitch = opts.pitch || 1.18;
        speechSynthesis.speak(u);
      });
    }, 40);
  }

  let speakSeq = 0;
  GH.speak = function (text, opts = {}) {
    if (!GH.soundOn() || !text || !String(text).trim()) return;
    const my = ++speakSeq;
    stopClips();
    if (window.speechSynthesis) speechSynthesis.cancel();
    const go = () => {
      if (my !== speakSeq) return;
      const segs = segment(String(text));
      const ac = segs && getCtx();
      if (!segs || !ac) {
        if (String(text).trim().length > 1) GH.misses.push(text);
        speakTTS(text, opts);
        return;
      }
      Promise.all(segs.map(getClip)).then((clips) => {
        if (my !== speakSeq) return;
        let t = ac.currentTime + 0.05;
        clips.forEach((c, i) => {
          const src = ac.createBufferSource();
          src.buffer = c.buf;
          const g = ac.createGain();
          g.gain.value = 1.15;
          src.connect(g);
          g.connect(ac.destination);
          src.start(t, c.off, c.dur);
          active.push(src);
          t += c.dur + (/[，、]$/.test(segs[i]) ? 0.12 : /[。！？]$/.test(segs[i]) ? 0.2 : 0.04);
        });
      }).catch(() => { if (my === speakSeq) speakTTS(text, opts); });
    };
    if (manifest) go(); else loadManifest().then(go);
  };
  // 播放一個音檔 (動物叫聲等)，可被 stopSpeak 打斷
  GH.playFile = function (url) {
    if (!GH.soundOn()) return;
    const ac = getCtx();
    if (!ac) return;
    const my = ++speakSeq;
    stopClips();
    if (window.speechSynthesis) speechSynthesis.cancel();
    if (!buffers['file:' + url]) {
      buffers['file:' + url] = fetch(url).then((r) => r.arrayBuffer()).then((ab) => new Promise((res, rej) => ac.decodeAudioData(ab, res, rej)));
    }
    buffers['file:' + url].then((buf) => {
      if (my !== speakSeq) return;
      const src = ac.createBufferSource();
      src.buffer = buf;
      src.connect(ac.destination);
      src.start();
      active.push(src);
    }).catch(() => { delete buffers['file:' + url]; });
  };
  GH.stopSpeak = () => { speakSeq++; stopClips(); if (window.speechSynthesis) speechSynthesis.cancel(); };

  // ---------- 年齡選擇畫面 ----------
  const css = `
  .gh-age-back{position:fixed;inset:0;z-index:9999;background:linear-gradient(160deg,#FFE9C7,#FFD1E3 55%,#CDEBFF);display:flex;align-items:center;justify-content:center;padding:16px;font-family:"PingFang TC","Noto Sans TC","Microsoft JhengHei",system-ui,sans-serif;color:#3B2F2F}
  .gh-age-card{width:100%;max-width:980px;text-align:center}
  .gh-age-mascot{font-size:clamp(64px,13vmin,120px);line-height:1;animation:gh-bob 1.6s ease-in-out infinite}
  .gh-age-title{font-size:clamp(28px,5.4vmin,52px);font-weight:800;color:#C2571A;margin:8px 0 4px}
  .gh-age-sub{font-size:clamp(16px,2.6vmin,24px);font-weight:700;opacity:.8;margin-bottom:18px}
  .gh-age-row{display:flex;gap:clamp(10px,2vw,22px);justify-content:center;flex-wrap:wrap}
  .gh-age-btn{flex:1 1 220px;max-width:300px;min-height:clamp(150px,26vmin,240px);border:6px solid #fff;border-radius:36px;box-shadow:0 8px 0 rgba(0,0,0,.08),0 14px 24px rgba(120,70,20,.16);cursor:pointer;font-family:inherit;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:12px}
  .gh-age-btn:active{transform:scale(.96)}
  .gh-age-btn .e{font-size:clamp(56px,11vmin,100px);line-height:1;filter:drop-shadow(0 4px 0 rgba(0,0,0,.12))}
  .gh-age-btn .l{font-size:clamp(26px,4.6vmin,42px);font-weight:800;text-shadow:0 3px 0 rgba(0,0,0,.14)}
  .gh-age-btn .s{font-size:clamp(13px,2vmin,19px);font-weight:700;opacity:.95}
  .gh-age-btn[data-age="1"]{background:linear-gradient(160deg,#FFC857,#FF9F1C)}
  .gh-age-btn[data-age="2"]{background:linear-gradient(160deg,#5FD0FF,#2E9BF0)}
  .gh-age-btn[data-age="3"]{background:linear-gradient(160deg,#B79CFF,#7C5CFA)}
  .gh-age-btn.on{outline:6px solid #FF5C8A;outline-offset:3px}
  .gh-age-note{margin-top:16px;font-size:clamp(13px,2vmin,18px);opacity:.7}
  .gh-age-close{margin-top:14px;border:0;background:#fff;border-radius:999px;padding:10px 26px;font-size:clamp(16px,2.4vmin,22px);font-weight:800;color:#C2571A;cursor:pointer;font-family:inherit}
  @keyframes gh-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
  .gh-age-chip{display:inline-flex;align-items:center;gap:6px;border:0;border-radius:999px;background:#fff;box-shadow:0 4px 0 rgba(0,0,0,.1);padding:6px 14px;font-family:inherit;font-weight:800;font-size:1rem;color:#6B4A2B;cursor:pointer;text-decoration:none;white-space:nowrap;flex-shrink:0}
  .gh-age-chip .e{font-size:1.4rem;line-height:1}
  `;
  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  let pickerEl = null;
  GH.openAgePicker = function (required) {
    if (pickerEl) pickerEl.remove();
    const cur = GH.age;
    pickerEl = document.createElement('div');
    pickerEl.className = 'gh-age-back';
    pickerEl.innerHTML = `
      <div class="gh-age-card">
        <div class="gh-age-mascot">🦊</div>
        <div class="gh-age-title">${required ? '嗨！小朋友你幾歲呀？' : '換一個年齡層'}</div>
        <div class="gh-age-sub">選一個，遊戲和圖案就會剛剛好</div>
        <div class="gh-age-row">
          ${Object.entries(AGES).map(([k, a]) => `
            <button class="gh-age-btn${cur === k ? ' on' : ''}" data-age="${k}" type="button">
              <span class="e">${a.emoji}</span><span class="l">${a.label}</span><span class="s">${a.sub}</span>
            </button>`).join('')}
        </div>
        <div class="gh-age-note">家長可以隨時從畫面上方的年齡按鈕更換</div>
        ${required ? '' : '<button class="gh-age-close" type="button">取消</button>'}
      </div>`;
    document.body.appendChild(pickerEl);
    pickerEl.querySelectorAll('.gh-age-btn').forEach((b) => {
      b.addEventListener('click', () => {
        GH.setAge(b.dataset.age);
        pickerEl.remove();
        pickerEl = null;
        GH.speak(b.dataset.age === '1' ? '好！我們來玩簡單的遊戲！' : b.dataset.age === '2' ? '好！我們開始吧！' : '好！準備接受挑戰吧！');
      });
    });
    const c = pickerEl.querySelector('.gh-age-close');
    if (c) c.addEventListener('click', () => { pickerEl.remove(); pickerEl = null; });
  };

  // 在容器裡放一個「目前年齡」按鈕
  GH.mountAgeChip = function (container) {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'gh-age-chip';
    chip.setAttribute('aria-label', '更換年齡層');
    const render = () => {
      const a = AGES[GH.age] || AGES['1'];
      chip.innerHTML = `<span class="e">${a.emoji}</span><span>${a.label}</span>`;
    };
    render();
    GH.onAge(render);
    chip.addEventListener('click', () => GH.openAgePicker(false));
    container.appendChild(chip);
    return chip;
  };

  document.addEventListener('DOMContentLoaded', () => {
    if (!GH.age) GH.openAgePicker(true);
  });
  if (document.readyState !== 'loading' && !GH.age) GH.openAgePicker(true);
})();
