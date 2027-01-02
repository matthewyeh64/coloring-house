// 圖案分類與年齡層：age 1 = 3 歲 (粗線條)、2 = 4–6 歲、3 = 7 歲以上、0 = 每個年齡都顯示
// cat：animal 動物 / fruit 水果 / people 人物 / vehicle 交通 / fantasy 奇幻 / nature 風景 /
//      ocean 海洋 / dino 恐龍 / space 太空 / food 美食 / cny 過年 / dragonboat 端午 / midautumn 中秋 / mother 母親節 /
//      father 父親節 / children 兒童節 / halloween 萬聖節 / xmas 聖誕節 / bug 昆蟲 / sport 運動 / job 職業
(function () {
  // 舊的手繪向量圖案已移除，只保留 AI 線稿與空白畫布
  window.COLORING_TEMPLATES = window.COLORING_TEMPLATES.filter((t) => t.id === 'blank-canvas' || t.id.startsWith('img-'));
  window.COLORING_TEMPLATES.forEach((t) => {
    if (t.id === 'blank-canvas') { t.age = 0; t.cat = 'other'; return; }
    t.cat = t.cat || 'other';
    t.age = t.age || (t.id.startsWith('img-hard-') ? 3 : t.id.startsWith('img-mid-') ? 2 : 1);
  });
})();
