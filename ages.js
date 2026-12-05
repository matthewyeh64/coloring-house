// 依年齡層標記圖案：1 = 3 歲 (粗線條)、2 = 4–6 歲 (可愛卡通)、3 = 7 歲以上 (精緻細節)、0 = 每個年齡都顯示
(function () {
  // 主題分類：animal 動物 / fruit 水果 / people 人物 / vehicle 交通 / fantasy 奇幻 / nature 風景
  const CAT = {
    'magic-mouse': 'animal', 'magic-castle': 'fantasy', 'snow-princess': 'people', 'ocean-mermaid': 'people',
    'little-lion': 'animal', 'flying-elephant': 'animal', 'rainbow-unicorn': 'fantasy', 'happy-dino': 'animal',
    'space-bear': 'animal', 'butterfly-garden': 'nature', 'happy-train': 'vehicle', 'cute-bunny-cake': 'fruit',
    'img-garden': 'people', 'img-star': 'people', 'img-forest': 'people', 'img-sea': 'people', 'img-castle': 'people',
    'img-bear': 'animal', 'img-bunny': 'animal', 'img-elephant': 'animal', 'img-fish': 'animal', 'img-train': 'vehicle',
    'img-mid-mermaid': 'people', 'img-hard-star': 'people', 'img-hard-dragon': 'fantasy', 'img-hard-picnic': 'animal'
  };
  window.COLORING_TEMPLATES.forEach((t) => {
    t.cat = t.cat || CAT[t.id] || 'other';
    if (t.id === 'blank-canvas') t.age = 0;
    else if (t.id.startsWith('img-hard-')) t.age = 3;
    else if (t.id.startsWith('img-mid-')) t.age = 2;
    else if (t.id.startsWith('img-')) t.age = 1;
    else t.age = 2;
  });
})();
