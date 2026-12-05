// 依年齡層標記圖案：1 = 3 歲 (粗線條)、2 = 4–6 歲 (可愛卡通)、3 = 7 歲以上 (精緻細節)、0 = 每個年齡都顯示
(function () {
  window.COLORING_TEMPLATES.forEach((t) => {
    if (t.id === 'blank-canvas') t.age = 0;
    else if (t.id.startsWith('img-hard-')) t.age = 3;
    else if (t.id.startsWith('img-mid-')) t.age = 2;
    else if (t.id.startsWith('img-')) t.age = 1;
    else t.age = 2;
  });
})();
