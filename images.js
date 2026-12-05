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
    { id: 'img-fruit-basket', name: '水果籃', emoji: '🧺', cat: 'fruit', src: 'images/fruit-basket.png' },
    { id: 'img-fruit-banana', name: '香蕉和鳳梨', emoji: '🍍', cat: 'fruit', src: 'images/fruit-banana.png' },
    { id: 'img-fruit-melon', name: '西瓜和葡萄', emoji: '🍉', cat: 'fruit', src: 'images/fruit-melon.png' },
    { id: 'img-kid-girl', name: '拿花的小女孩', emoji: '👧', cat: 'people', src: 'images/kid-girl.png' },
    { id: 'img-kid-kite', name: '放風箏的小男孩', emoji: '🪁', cat: 'people', src: 'images/kid-kite.png' },
    { id: 'img-animal-cat', name: '玩毛線的小貓', emoji: '🐱', cat: 'animal', src: 'images/animal-cat.png' },
    { id: 'img-animal-dog', name: '叼骨頭的小狗', emoji: '🐶', cat: 'animal', src: 'images/animal-dog.png' },
    { id: 'img-animal-panda', name: '吃竹子的熊貓', emoji: '🐼', cat: 'animal', src: 'images/animal-panda.png' },
    { id: 'img-vehicle-car', name: '開心小汽車', emoji: '🚗', cat: 'vehicle', src: 'images/vehicle-car.png' },
    { id: 'img-vehicle-plane', name: '飛在雲上的飛機', emoji: '✈️', cat: 'vehicle', src: 'images/vehicle-plane.png' },
    { id: 'img-nature-house', name: '小房子和大樹', emoji: '🏡', cat: 'nature', src: 'images/nature-house.png' },
    { id: 'img-nature-rainbow', name: '彩虹和花朵', emoji: '🌈', cat: 'nature', src: 'images/nature-rainbow.png' },
    { id: 'img-nature-beach', name: '海邊沙堡', emoji: '🏖️', cat: 'nature', src: 'images/nature-beach.png' },
    { id: 'img-fantasy-dragon', name: '微笑小龍', emoji: '🐲', cat: 'fantasy', src: 'images/fantasy-dragon.png' },
    { id: 'img-fantasy-fairy', name: '魔法小仙子', emoji: '🧚', cat: 'fantasy', src: 'images/fantasy-fairy.png' },
    { id: 'img-fantasy-unicorn', name: '可愛獨角獸', emoji: '🦄', cat: 'fantasy', src: 'images/fantasy-unicorn.png' },
    // 4–6 歲：細節適中
    { id: 'img-mid-zoo', name: '動物園好朋友', emoji: '🦁', cat: 'animal', src: 'images/mid-zoo.png' },
    { id: 'img-mid-playground', name: '公園遊樂場', emoji: '🛝', cat: 'people', src: 'images/mid-playground.png' },
    { id: 'img-mid-firetruck', name: '消防車和巴士', emoji: '🚒', cat: 'vehicle', src: 'images/mid-firetruck.png' },
    { id: 'img-mid-mermaid', name: '貝殼小美人魚', emoji: '🧜‍♀️', src: 'images/mid-mermaid.png' },
    { id: 'img-mid-appletree', name: '蘋果樹', emoji: '🍎', cat: 'fruit', src: 'images/mid-appletree.png' },
    { id: 'img-mid-fruitfriends', name: '水果好朋友', emoji: '🍓', cat: 'fruit', src: 'images/mid-fruitfriends.png' },
    { id: 'img-mid-lake', name: '湖邊小帆船', emoji: '⛵', cat: 'nature', src: 'images/mid-lake.png' },
    { id: 'img-mid-garden', name: '蝴蝶花園', emoji: '🦋', cat: 'nature', src: 'images/mid-garden.png' },
    // 7 歲以上：精緻細節版
    { id: 'img-hard-space', name: '太空旅行', emoji: '🚀', cat: 'fantasy', src: 'images/hard-space.png' },
    { id: 'img-hard-dino', name: '恐龍世界', emoji: '🦕', cat: 'animal', src: 'images/hard-dino.png' },
    { id: 'img-hard-star', name: '星夜公主', emoji: '🌙', src: 'images/princess-hard-star.png' },
    { id: 'img-hard-dragon', name: '友善小龍與城堡', emoji: '🐉', src: 'images/hard-dragon.png' },
    { id: 'img-hard-picnic', name: '森林動物野餐', emoji: '🧺', src: 'images/hard-picnic.png' }
  ].map((t) => ({ ...t, thumbUrl: t.src.replace('images/', 'images/thumbs/').replace('.png', '.jpg') }));

  window.COLORING_TEMPLATES.unshift(...items);
})();

