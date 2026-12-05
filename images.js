// AI 生成的簡單粗線條公主著色圖 (適合 3 歲小朋友)，放在圖案清單最前面
(function () {
  const items = [
    { id: 'img-garden', name: '花園公主', emoji: '🌸', src: 'images/princess-garden.png' },
    { id: 'img-star', name: '星空公主', emoji: '🌟', src: 'images/princess-star.png' },
    { id: 'img-forest', name: '森林公主', emoji: '🦌', src: 'images/princess-forest.png' },
    { id: 'img-sea', name: '海邊公主', emoji: '🐚', src: 'images/princess-sea.png' },
    { id: 'img-castle', name: '城堡公主', emoji: '🏰', src: 'images/princess-castle.png' },
    // 7 歲以上：精緻細節版
    { id: 'img-hard-garden', name: '玫瑰花園公主', emoji: '🌹', src: 'images/princess-hard-garden.png' },
    { id: 'img-hard-star', name: '星夜公主', emoji: '🌙', src: 'images/princess-hard-star.png' },
    { id: 'img-hard-castle', name: '皇宮公主', emoji: '👑', src: 'images/princess-hard-castle.png' }
  ].map((t) => ({ ...t, thumbUrl: t.src }));

  window.COLORING_TEMPLATES.unshift(...items);
})();
