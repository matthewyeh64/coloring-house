// AI 生成的著色圖 (3 歲粗線條 / 4–6 歲適中 / 7 歲以上精緻)，放在圖案清單最前面
(function () {
  const items = [
    { id: 'img-garden', name: '花園公主', emoji: '🌸', src: 'images/princess-garden.png' },
    { id: 'img-star', name: '星空公主', emoji: '🌟', src: 'images/princess-star.png' },
    { id: 'img-forest', name: '森林公主', emoji: '🦌', src: 'images/princess-forest.png' },
    { id: 'img-sea', name: '海邊公主', emoji: '🐚', src: 'images/princess-sea.png' },
    { id: 'img-castle', name: '城堡公主', emoji: '🏰', src: 'images/princess-castle.png' },
    { id: 'img-bear', name: '抱氣球小熊', emoji: '🐻', src: 'images/animal-bear.png' },
    { id: 'img-bunny', name: '紅蘿蔔小兔', emoji: '🐰', src: 'images/animal-bunny.png' },
    { id: 'img-elephant', name: '噴水大象', emoji: '🐘', src: 'images/animal-elephant.png' },
    { id: 'img-fish', name: '海裡的小魚', emoji: '🐟', src: 'images/animal-sea.png' },
    { id: 'img-train', name: '開心小火車', emoji: '🚂', src: 'images/toy-train.png' },
    // 4–6 歲：細節適中
    { id: 'img-mid-unicorn', name: '彩虹獨角獸', emoji: '🦄', src: 'images/mid-unicorn.png' },
    { id: 'img-mid-mermaid', name: '貝殼小美人魚', emoji: '🧜‍♀️', src: 'images/mid-mermaid.png' },
    // 7 歲以上：精緻細節版
    { id: 'img-hard-garden', name: '玫瑰花園公主', emoji: '🌹', src: 'images/princess-hard-garden.png' },
    { id: 'img-hard-star', name: '星夜公主', emoji: '🌙', src: 'images/princess-hard-star.png' },
    { id: 'img-hard-castle', name: '皇宮公主', emoji: '👑', src: 'images/princess-hard-castle.png' },
    { id: 'img-hard-owl', name: '花朵貓頭鷹', emoji: '🦉', src: 'images/hard-owl.png' },
    { id: 'img-hard-under', name: '繽紛海底', emoji: '🐙', src: 'images/hard-under.png' },
    { id: 'img-hard-forest', name: '魔法森林小屋', emoji: '🍄', src: 'images/hard-forest.png' }
  ].map((t) => ({ ...t, thumbUrl: t.src.replace('images/', 'images/thumbs/').replace('.png', '.jpg') }));

  window.COLORING_TEMPLATES.unshift(...items);
})();
