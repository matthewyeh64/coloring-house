// 原創童話／卡通風格著色線稿圖庫 (1000x750 4:3 iPad 比例)
// 使用 fill="#FFFFFF" 做前後層遮蔽，載入畫布時會將白色自動轉為透明底線稿

window.COLORING_TEMPLATES = [
  {
    id: 'magic-mouse',
    name: '魔法小老鼠',
    emoji: '🪄',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 750">
        <g stroke="#1E1B18" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="#FFFFFF">
          <!-- 背景星星與月亮 -->
          <path d="M 140 130 Q 100 180 140 230 Q 175 215 160 180 Q 175 145 140 130 Z"/>
          <polygon points="840,100 855,138 895,138 863,162 875,200 840,176 805,200 817,162 785,138 825,138"/>
          <polygon points="210,320 220,345 245,345 225,360 232,385 210,370 188,385 195,360 175,345 200,345"/>
          <polygon points="790,340 800,365 825,365 805,380 812,405 790,390 768,405 775,380 755,365 780,365"/>

          <!-- 地面草坡與小雲朵 -->
          <path d="M 40 650 Q 260 580 500 620 Q 740 580 960 650 L 960 720 L 40 720 Z"/>

          <!-- 尾巴 -->
          <path d="M 380 570 Q 260 590 250 510 Q 245 450 295 460 Q 320 468 300 495" fill="none" stroke-width="10"/>

          <!-- 身體 (魔法袍) -->
          <path d="M 410 420 L 350 630 Q 500 660 650 630 L 590 420 Z"/>
          <!-- 魔法袍領結 -->
          <polygon points="500,435 455,412 455,458"/>
          <polygon points="500,435 545,412 545,458"/>
          <circle cx="500" cy="435" r="14"/>
          <!-- 魔法袍上的星星月亮裝飾 -->
          <polygon points="445,530 455,552 478,552 460,565 467,587 445,574 423,587 430,565 412,552 435,552"/>
          <circle cx="555" cy="560" r="22"/>

          <!-- 左手與右手 -->
          <path d="M 395 455 Q 320 470 305 520 Q 295 550 325 555 Q 355 555 375 505 Z"/>
          <path d="M 605 455 Q 690 440 725 395 Q 745 375 725 358 Q 705 348 680 380 L 620 430 Z"/>

          <!-- 雙腳大鞋子 -->
          <ellipse cx="425" cy="642" rx="52" ry="26"/>
          <ellipse cx="575" cy="642" rx="52" ry="26"/>

          <!-- 魔法棒 -->
          <line x1="715" y1="365" x2="775" y2="255" stroke-width="10"/>
          <polygon points="785,205 800,240 838,242 809,266 818,303 785,283 752,303 761,266 732,242 770,240"/>

          <!-- 兩個大圓耳朵 -->
          <circle cx="370" cy="215" r="88"/>
          <circle cx="370" cy="215" r="52"/>
          <circle cx="630" cy="215" r="88"/>
          <circle cx="630" cy="215" r="52"/>

          <!-- 圓圓頭部 -->
          <circle cx="500" cy="315" r="120"/>

          <!-- 魔法師尖帽 (蓋在頭頂上) -->
          <path d="M 380 235 Q 500 205 620 235 Q 595 255 500 250 Q 405 255 380 235 Z"/>
          <path d="M 415 225 L 490 75 Q 510 60 525 85 L 585 225 Q 500 205 415 225 Z"/>
          <polygon points="500,130 510,152 533,152 515,166 522,188 500,175 478,188 485,166 467,152 490,152"/>

          <!-- 臉部表情 -->
          <ellipse cx="452" cy="305" rx="18" ry="25"/>
          <ellipse cx="548" cy="305" rx="18" ry="25"/>
          <ellipse cx="455" cy="310" rx="10" ry="14" fill="#1E1B18"/>
          <ellipse cx="545" cy="310" rx="10" ry="14" fill="#1E1B18"/>
          <circle cx="458" cy="304" r="4" stroke="none"/>
          <circle cx="548" cy="304" r="4" stroke="none"/>

          <!-- 紅暈與鼻子微笑 -->
          <ellipse cx="410" cy="348" rx="20" ry="12"/>
          <ellipse cx="590" cy="348" rx="20" ry="12"/>
          <ellipse cx="500" cy="345" rx="22" ry="15" fill="#1E1B18"/>
          <path d="M 455 375 Q 500 412 545 375" fill="none"/>
          <path d="M 450 370 Q 458 378 463 372" fill="none"/>
          <path d="M 550 370 Q 542 378 537 372" fill="none"/>
        </g>
      </svg>
    `
  },
  {
    id: 'magic-castle',
    name: '夢幻童話城堡',
    emoji: '🏰',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 750">
        <g stroke="#1E1B18" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="#FFFFFF">
          <!-- 微笑太陽 -->
          <circle cx="155" cy="135" r="55"/>
          <line x1="155" y1="55" x2="155" y2="32"/>
          <line x1="155" y1="215" x2="155" y2="238"/>
          <line x1="75" y1="135" x2="52" y2="135"/>
          <line x1="235" y1="135" x2="258" y2="135"/>
          <line x1="98" y1="78" x2="82" y2="62"/>
          <line x1="212" y1="192" x2="228" y2="208"/>
          <line x1="212" y1="78" x2="228" y2="62"/>
          <line x1="98" y1="192" x2="82" y2="208"/>
          <circle cx="138" cy="128" r="5" fill="#1E1B18"/>
          <circle cx="172" cy="128" r="5" fill="#1E1B18"/>
          <path d="M 135 148 Q 155 168 175 148" fill="none"/>

          <!-- 軟綿綿雲朵 -->
          <path d="M 765 120 Q 748 84 788 70 Q 812 40 858 58 Q 904 48 922 84 Q 958 94 940 130 Q 848 138 765 120 Z"/>
          <path d="M 75 305 Q 60 275 95 265 Q 115 240 150 255 Q 185 248 195 278 Q 220 285 205 312 Q 135 320 75 305 Z"/>

          <!-- 山丘草地 -->
          <path d="M 30 620 Q 250 560 500 590 Q 750 560 970 620 L 970 725 L 30 725 Z"/>
          <!-- 小路 -->
          <path d="M 445 595 Q 430 660 390 725 L 610 725 Q 570 660 555 595 Z"/>

          <!-- 城堡後方高塔 -->
          <rect x="440" y="185" width="120" height="220"/>
          <polygon points="425,185 500,65 575,185"/>
          <line x1="500" y1="65" x2="500" y2="28"/>
          <path d="M 500 28 L 560 45 L 500 62 Z"/>
          <path d="M 480 285 L 480 245 Q 500 225 520 245 L 520 285 Z"/>

          <!-- 左右側塔 -->
          <rect x="225" y="290" width="95" height="305"/>
          <polygon points="210,290 272,175 335,290"/>
          <line x1="272" y1="175" x2="272" y2="140"/>
          <path d="M 272 140 L 320 154 L 272 168 Z"/>
          <path d="M 255 410 L 255 375 Q 272 355 290 375 L 290 410 Z"/>

          <rect x="680" y="290" width="95" height="305"/>
          <polygon points="665,290 728,175 790,290"/>
          <line x1="728" y1="175" x2="728" y2="140"/>
          <path d="M 728 140 L 776 154 L 728 168 Z"/>
          <path d="M 710 410 L 710 375 Q 728 355 745 375 L 745 410 Z"/>

          <!-- 城堡主牆體與城垛 -->
          <path d="M 320 355 L 350 355 L 350 385 L 395 385 L 395 355 L 435 355 L 435 385 L 480 385 L 480 355 L 520 355 L 520 385 L 565 385 L 565 355 L 605 355 L 605 385 L 650 385 L 650 355 L 680 355 L 680 595 L 320 595 Z"/>

          <!-- 大拱門 -->
          <path d="M 435 595 L 435 485 Q 500 420 565 485 L 565 595 Z"/>
          <line x1="500" y1="452" x2="500" y2="595"/>
          <circle cx="480" cy="535" r="8"/>
          <circle cx="520" cy="535" r="8"/>

          <!-- 兩側小樹叢與花朵 -->
          <path d="M 110 620 Q 105 555 150 550 Q 175 510 215 540 Q 245 550 235 610 Z"/>
          <path d="M 765 610 Q 755 550 795 540 Q 830 510 860 550 Q 895 555 890 620 Z"/>
        </g>
      </svg>
    `
  },
  {
    id: 'snow-princess',
    name: '冰雪小公主',
    emoji: '👑',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 750">
        <g stroke="#1E1B18" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="#FFFFFF">
          <!-- 雪花裝飾 -->
          <g fill="none">
            <line x1="160" y1="120" x2="160" y2="210"/>
            <line x1="120" y1="142" x2="200" y2="188"/>
            <line x1="200" y1="142" x2="120" y2="188"/>
            <line x1="840" y1="140" x2="840" y2="230"/>
            <line x1="800" y1="162" x2="880" y2="208"/>
            <line x1="880" y1="162" x2="800" y2="208"/>
            <circle cx="230" cy="340" r="18" fill="#FFFFFF"/>
            <circle cx="780" cy="360" r="18" fill="#FFFFFF"/>
          </g>

          <!-- 可愛小雪人陪襯 -->
          <circle cx="805" cy="575" r="65"/>
          <circle cx="805" cy="480" r="46"/>
          <circle cx="790" cy="472" r="5" fill="#1E1B18"/>
          <circle cx="820" cy="472" r="5" fill="#1E1B18"/>
          <polygon points="805,482 848,490 805,498"/>
          <path d="M 785 505 Q 805 520 825 505" fill="none"/>
          <circle cx="805" cy="560" r="7" fill="#1E1B18"/>
          <circle cx="805" cy="590" r="7" fill="#1E1B18"/>

          <!-- 公主大蓬蓬裙 -->
          <path d="M 415 395 Q 320 510 275 660 Q 500 700 725 660 Q 680 510 585 395 Z"/>
          <!-- 裙子領口與腰帶 -->
          <path d="M 415 395 Q 500 435 585 395 L 570 335 Q 500 355 430 335 Z"/>
          <path d="M 420 390 Q 500 420 580 390 Q 585 415 580 425 Q 500 450 420 425 Z"/>
          <!-- 裙襬波浪與雪花點綴 -->
          <path d="M 315 620 Q 380 590 435 630 Q 500 590 565 630 Q 620 590 685 620" fill="none"/>
          <circle cx="420" cy="520" r="20"/>
          <circle cx="580" cy="520" r="20"/>
          <polygon points="500,480 512,505 540,508 518,526 525,553 500,538 475,553 482,526 460,508 488,505"/>

          <!-- 雙手 -->
          <path d="M 428 345 Q 340 365 315 415 Q 305 435 330 442 Q 355 445 385 395 L 425 385 Z"/>
          <path d="M 572 345 Q 660 365 685 415 Q 695 435 670 442 Q 645 445 615 395 L 575 385 Z"/>

          <!-- 脖子與辮子 -->
          <rect x="478" y="295" width="44" height="50"/>
          <path d="M 395 235 Q 355 290 365 360 Q 380 385 410 360 Q 425 310 420 265 Z"/>
          <path d="M 605 235 Q 645 290 635 360 Q 620 385 590 360 Q 575 310 580 265 Z"/>

          <!-- 公主圓臉 -->
          <circle cx="500" cy="220" r="95"/>
          <!-- 瀏海 -->
          <path d="M 405 205 Q 450 150 500 185 Q 550 150 595 205 Q 565 120 500 120 Q 435 120 405 205 Z"/>

          <!-- 閃亮皇冠 -->
          <polygon points="435,135 448,70 478,108 500,55 522,108 552,70 565,135"/>
          <circle cx="500" cy="108" r="10"/>

          <!-- 眼睛與微笑 -->
          <circle cx="462" cy="222" r="14" fill="#1E1B18"/>
          <circle cx="538" cy="222" r="14" fill="#1E1B18"/>
          <circle cx="466" cy="216" r="5" stroke="none"/>
          <circle cx="542" cy="216" r="5" stroke="none"/>
          <ellipse cx="435" cy="252" rx="16" ry="9"/>
          <ellipse cx="565" cy="252" rx="16" ry="9"/>
          <path d="M 472 265 Q 500 292 528 265" fill="none"/>
        </g>
      </svg>
    `
  },
  {
    id: 'ocean-mermaid',
    name: '海洋美人魚與小魚',
    emoji: '🧜‍♀️',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 750">
        <g stroke="#1E1B18" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="#FFFFFF">
          <!-- 海水波浪與氣泡 -->
          <circle cx="220" cy="140" r="24"/>
          <circle cx="255" cy="195" r="15"/>
          <circle cx="760" cy="150" r="26"/>
          <circle cx="720" cy="205" r="16"/>
          <circle cx="500" cy="95" r="18"/>

          <!-- 海底沙地與珊瑚貝殼 -->
          <path d="M 30 635 Q 280 585 520 625 Q 760 585 970 635 L 970 725 L 30 725 Z"/>
          <path d="M 110 630 Q 95 540 130 530 Q 150 570 155 520 Q 185 520 175 585 Q 205 555 215 585 Q 200 630 165 635 Z"/>
          <!-- 大貝殼 -->
          <path d="M 745 640 Q 730 545 815 540 Q 900 545 885 640 Z"/>
          <line x1="815" y1="640" x2="775" y2="560"/>
          <line x1="815" y1="640" x2="815" y2="545"/>
          <line x1="815" y1="640" x2="855" y2="560"/>

          <!-- 可愛微笑小魚 -->
          <ellipse cx="220" cy="380" rx="75" ry="52"/>
          <polygon points="145,380 90,335 90,425"/>
          <path d="M 205 328 Q 230 295 250 328 Z"/>
          <path d="M 230 340 Q 210 380 230 420" fill="none"/>
          <circle cx="255" cy="368" r="10" fill="#1E1B18"/>
          <circle cx="258" cy="364" r="3" stroke="none"/>
          <path d="M 262 395 Q 278 402 290 390" fill="none"/>

          <!-- 美人魚長長捲髮 -->
          <path d="M 415 205 Q 345 270 370 365 Q 395 405 450 380 L 580 380 Q 635 405 660 365 Q 685 270 615 205 Z"/>

          <!-- 美人魚魚尾 -->
          <path d="M 455 410 Q 435 525 510 585 Q 580 635 665 590 Q 615 530 580 410 Z"/>
          <!-- 大尾鰭 -->
          <path d="M 655 585 Q 725 515 765 565 Q 730 615 680 610 Q 745 645 720 690 Q 665 685 640 615 Z"/>

          <!-- 上半身與貝殼上衣 -->
          <path d="M 455 315 L 455 415 Q 515 435 580 415 L 580 315 Z"/>
          <path d="M 460 360 Q 485 330 515 365 Q 545 330 575 360 Q 550 395 515 390 Q 480 395 460 360 Z"/>

          <!-- 手臂 -->
          <path d="M 455 330 Q 385 335 370 300 Q 360 280 385 275 Q 405 275 415 305 L 455 315 Z"/>
          <path d="M 580 330 Q 655 335 675 300 Q 685 280 660 275 Q 640 275 630 305 L 580 315 Z"/>

          <!-- 頭部與臉龐 -->
          <circle cx="515" cy="235" r="88"/>
          <path d="M 428 220 Q 475 165 525 200 Q 565 170 603 220 Q 580 140 515 140 Q 450 140 428 220 Z"/>
          <!-- 頭上海星髮飾 -->
          <polygon points="575,148 585,172 612,174 590,190 597,215 575,200 553,215 560,190 538,174 565,172"/>

          <!-- 眼睛與笑容 -->
          <circle cx="482" cy="238" r="13" fill="#1E1B18"/>
          <circle cx="548" cy="238" r="13" fill="#1E1B18"/>
          <circle cx="485" cy="233" r="4" stroke="none"/>
          <circle cx="551" cy="233" r="4" stroke="none"/>
          <ellipse cx="458" cy="264" rx="14" ry="8"/>
          <ellipse cx="572" cy="264" rx="14" ry="8"/>
          <path d="M 490 278 Q 515 300 540 278" fill="none"/>
        </g>
      </svg>
    `
  },
  {
    id: 'little-lion',
    name: '森林小獅子',
    emoji: '🦁',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 750">
        <g stroke="#1E1B18" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="#FFFFFF">
          <!-- 雲與小蝴蝶 -->
          <path d="M 110 145 Q 95 110 135 100 Q 160 70 200 90 Q 240 85 250 120 Q 280 130 260 160 Q 180 170 110 145 Z"/>
          <ellipse cx="790" cy="180" rx="32" ry="24"/>
          <ellipse cx="845" cy="180" rx="32" ry="24"/>
          <ellipse cx="818" cy="182" rx="8" ry="30"/>

          <!-- 草地 -->
          <path d="M 35 615 Q 250 560 500 595 Q 750 560 965 615 L 965 725 L 35 725 Z"/>

          <!-- 尾巴 -->
          <path d="M 615 535 Q 745 520 755 420" fill="none" stroke-width="11"/>
          <path d="M 755 420 Q 730 375 765 360 Q 805 375 785 420 Z"/>

          <!-- 坐著的小身體與腿 -->
          <ellipse cx="500" cy="495" rx="125" ry="120"/>
          <ellipse cx="500" cy="510" rx="75" ry="75"/>
          <ellipse cx="425" cy="605" rx="48" ry="32"/>
          <ellipse cx="575" cy="605" rx="48" ry="32"/>
          <ellipse cx="450" cy="515" rx="30" ry="65"/>
          <ellipse cx="550" cy="515" rx="30" ry="65"/>

          <!-- 大蓬鬆鬃毛 (波浪花瓣形) -->
          <path d="M 500 88 Q 545 75 568 112 Q 618 100 635 142 Q 682 148 678 195 Q 715 225 692 270 Q 715 315 678 345 Q 682 392 635 398 Q 618 440 568 428 Q 545 465 500 452 Q 455 465 432 428 Q 382 440 365 398 Q 318 392 322 345 Q 285 315 308 270 Q 285 225 322 195 Q 318 148 365 142 Q 382 100 432 112 Q 455 75 500 88 Z"/>

          <!-- 圓耳朵 -->
          <circle cx="385" cy="175" r="38"/>
          <circle cx="615" cy="175" r="38"/>

          <!-- 獅子臉蛋 -->
          <circle cx="500" cy="272" r="112"/>
          <!-- 眼睛 -->
          <circle cx="456" cy="252" r="15" fill="#1E1B18"/>
          <circle cx="544" cy="252" r="15" fill="#1E1B18"/>
          <circle cx="460" cy="246" r="5" stroke="none"/>
          <circle cx="548" cy="246" r="5" stroke="none"/>

          <!-- 鼻子與嘴巴 -->
          <polygon points="478,286 522,286 500,312" fill="#1E1B18"/>
          <path d="M 500 312 L 500 330 Q 480 348 460 330" fill="none"/>
          <path d="M 500 330 Q 520 348 540 330" fill="none"/>
          <ellipse cx="425" cy="295" rx="18" ry="10"/>
          <ellipse cx="575" cy="295" rx="18" ry="10"/>
        </g>
      </svg>
    `
  },
  {
    id: 'flying-elephant',
    name: '飛天大耳象',
    emoji: '🐘',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 750">
        <g stroke="#1E1B18" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="#FFFFFF">
          <!-- 天空雲朵 -->
          <path d="M 80 185 Q 60 140 110 130 Q 140 90 195 115 Q 245 105 260 150 Q 295 160 275 198 Q 180 210 80 185 Z"/>
          <path d="M 735 555 Q 715 515 760 505 Q 790 470 840 490 Q 885 485 895 525 Q 930 535 910 570 Q 820 580 735 555 Z"/>

          <!-- 氣球 -->
          <line x1="775" y1="315" x2="710" y2="455" fill="none"/>
          <ellipse cx="785" cy="225" rx="68" ry="85"/>
          <polygon points="785,310 773,326 797,326"/>

          <!-- 兩個超大耳朵 -->
          <path d="M 380 245 Q 195 180 185 335 Q 180 465 340 455 Q 395 445 405 385 Z"/>
          <path d="M 620 245 Q 805 180 815 335 Q 820 465 660 455 Q 605 445 595 385 Z"/>

          <!-- 小象圓滾滾身體與四隻腳 -->
          <ellipse cx="500" cy="495" rx="130" ry="115"/>
          <ellipse cx="425" cy="595" rx="45" ry="38"/>
          <ellipse cx="575" cy="595" rx="45" ry="38"/>

          <!-- 可愛大頭 -->
          <circle cx="500" cy="310" r="122"/>

          <!-- 領巾/小領結 -->
          <path d="M 410 400 Q 500 445 590 400 Q 565 445 500 455 Q 435 445 410 400 Z"/>

          <!-- 小小尖帽子 -->
          <polygon points="445,205 500,90 555,205"/>
          <circle cx="500" cy="85" r="20"/>

          <!-- 眼睛與微笑臉頰 -->
          <circle cx="445" cy="288" r="15" fill="#1E1B18"/>
          <circle cx="555" cy="288" r="15" fill="#1E1B18"/>
          <circle cx="449" cy="283" r="5" stroke="none"/>
          <circle cx="559" cy="283" r="5" stroke="none"/>
          <ellipse cx="408" cy="325" rx="18" ry="10"/>
          <ellipse cx="592" cy="325" rx="18" ry="10"/>

          <!-- 捲起來的可愛長鼻子 -->
          <path d="M 472 320 Q 475 395 545 405 Q 605 405 605 358 Q 605 322 568 328 Q 548 332 555 352 Q 565 368 532 365 Q 508 362 508 320 Z"/>
        </g>
      </svg>
    `
  },
  {
    id: 'rainbow-unicorn',
    name: '彩虹獨角獸',
    emoji: '🦄',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 750">
        <g stroke="#1E1B18" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="#FFFFFF">
          <!-- 大彩虹拱門 -->
          <path d="M 110 560 A 390 390 0 0 1 890 560" fill="none" stroke-width="7"/>
          <path d="M 150 560 A 350 350 0 0 1 850 560" fill="none" stroke-width="7"/>
          <path d="M 190 560 A 310 310 0 0 1 810 560" fill="none" stroke-width="7"/>
          <path d="M 230 560 A 270 270 0 0 1 770 560" fill="none" stroke-width="7"/>

          <!-- 左右兩朵大雲 -->
          <path d="M 65 595 Q 40 535 100 515 Q 130 465 195 495 Q 250 480 275 535 Q 315 555 290 610 Q 175 630 65 595 Z"/>
          <path d="M 710 610 Q 685 555 725 535 Q 750 480 805 495 Q 870 465 900 515 Q 960 535 935 595 Q 825 630 710 610 Z"/>

          <!-- 獨角獸尾巴 -->
          <path d="M 350 465 Q 245 435 235 520 Q 225 585 295 570 Q 345 555 365 505 Z"/>

          <!-- 獨角獸身體與四隻小腿 -->
          <rect x="375" y="510" width="48" height="125" rx="22"/>
          <rect x="445" y="520" width="48" height="120" rx="22"/>
          <rect x="530" y="515" width="48" height="125" rx="22"/>
          <rect x="585" y="505" width="48" height="125" rx="22"/>
          <ellipse cx="495" cy="480" rx="145" ry="95"/>

          <!-- 脖子與鬃毛 -->
          <path d="M 415 315 Q 370 365 395 430 Q 430 415 445 365 Z"/>
          <path d="M 475 305 L 445 445 L 555 445 L 545 315 Z"/>

          <!-- 獨角獸大頭 -->
          <ellipse cx="545" cy="285" rx="115" ry="92"/>
          <!-- 鼻子圓潤區 -->
          <ellipse cx="622" cy="308" rx="52" ry="44"/>
          <circle cx="635" cy="300" r="6" fill="#1E1B18"/>
          <path d="M 595 330 Q 625 348 652 325" fill="none"/>

          <!-- 耳朵與螺旋魔法角 -->
          <path d="M 468 205 L 445 140 L 505 185 Z"/>
          <polygon points="520,192 555,75 585,195"/>
          <line x1="535" y1="145" x2="572" y2="152" fill="none"/>
          <line x1="544" y1="112" x2="566" y2="118" fill="none"/>

          <!-- 可愛大眼睛與瀏海 -->
          <path d="M 470 225 Q 495 170 535 205 Q 515 245 470 225 Z"/>
          <circle cx="540" cy="268" r="15" fill="#1E1B18"/>
          <circle cx="545" cy="262" r="5" stroke="none"/>
          <ellipse cx="510" cy="305" rx="16" ry="9"/>
          <!-- 身上愛心印記 -->
          <path d="M 465 465 Q 465 442 485 442 Q 500 442 500 460 Q 500 442 515 442 Q 535 442 535 465 Q 535 495 500 515 Q 465 495 465 465 Z"/>
        </g>
      </svg>
    `
  },
  {
    id: 'happy-dino',
    name: '可愛恐龍寶寶',
    emoji: '🦕',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 750">
        <g stroke="#1E1B18" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="#FFFFFF">
          <!-- 遠處小火山與太陽 -->
          <circle cx="835" cy="125" r="52"/>
          <polygon points="690,590 775,380 835,380 920,590"/>
          <path d="M 760 355 Q 745 315 785 305 Q 805 280 835 305 Q 865 315 850 355 Z"/>

          <!-- 地面 -->
          <path d="M 35 615 Q 250 565 500 595 Q 750 565 965 615 L 965 725 L 35 725 Z"/>

          <!-- 恐龍背鰭骨板 -->
          <polygon points="340,265 290,245 325,305"/>
          <polygon points="325,335 275,325 320,375"/>
          <polygon points="330,405 280,415 335,450"/>

          <!-- 大粗尾巴與胖身體 -->
          <path d="M 350 485 Q 210 515 155 435 Q 195 595 365 565 Z"/>
          <ellipse cx="465" cy="485" rx="145" ry="115"/>
          <!-- 肚子紋路 -->
          <path d="M 480 410 Q 575 440 555 565" fill="none"/>

          <!-- 雙腳 -->
          <ellipse cx="395" cy="600" rx="48" ry="34"/>
          <ellipse cx="535" cy="600" rx="48" ry="34"/>

          <!-- 長脖子與大頭 -->
          <path d="M 340 245 Q 335 385 375 445 L 510 420 Q 475 335 485 245 Z"/>
          <ellipse cx="465" cy="215" rx="125" ry="92"/>

          <!-- 身上可愛圓點 -->
          <circle cx="415" cy="465" r="24"/>
          <circle cx="380" cy="525" r="16"/>
          <circle cx="450" cy="525" r="18"/>

          <!-- 表情 -->
          <circle cx="485" cy="195" r="15" fill="#1E1B18"/>
          <circle cx="490" cy="189" r="5" stroke="none"/>
          <circle cx="555" cy="202" r="6" fill="#1E1B18"/>
          <path d="M 495 252 Q 535 278 572 242" fill="none"/>
          <ellipse cx="448" cy="235" rx="18" ry="10"/>

          <!-- 大樹葉植物 -->
          <path d="M 135 615 Q 115 510 175 495 Q 195 545 170 615 Z"/>
          <path d="M 185 615 Q 205 515 265 530 Q 250 580 215 615 Z"/>
        </g>
      </svg>
    `
  },
  {
    id: 'space-bear',
    name: '太空熊熊火箭',
    emoji: '🚀',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 750">
        <g stroke="#1E1B18" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="#FFFFFF">
          <!-- 土星與月球星星 -->
          <circle cx="170" cy="195" r="62"/>
          <ellipse cx="170" cy="195" rx="108" ry="26" fill="none" stroke-width="8" transform="rotate(-18 170 195)"/>
          <circle cx="830" cy="175" r="55"/>
          <circle cx="812" cy="160" r="12"/>
          <circle cx="848" cy="195" r="8"/>
          <polygon points="220,450 232,478 262,480 238,500 245,528 220,512 195,528 202,500 178,480 208,478"/>
          <polygon points="810,435 820,460 848,462 826,480 832,505 810,490 788,505 794,480 772,462 800,460"/>

          <!-- 火箭尾翼與火焰 -->
          <path d="M 435 585 Q 440 695 500 720 Q 560 695 565 585 Z"/>
          <path d="M 465 585 Q 475 655 500 675 Q 525 655 535 585 Z"/>
          <path d="M 380 430 Q 290 480 305 585 L 385 535 Z"/>
          <path d="M 620 430 Q 710 480 695 585 L 615 535 Z"/>

          <!-- 火箭主體 -->
          <path d="M 500 75 Q 635 190 620 555 L 380 555 Q 365 190 500 75 Z"/>
          <!-- 火箭鼻錐分線與底座 -->
          <path d="M 412 205 Q 500 225 588 205" fill="none"/>
          <rect x="415" y="555" width="170" height="32" rx="10"/>

          <!-- 大圓窗戶裡的太空熊熊 -->
          <circle cx="500" cy="365" r="112"/>
          <circle cx="500" cy="365" r="92"/>

          <!-- 小熊耳朵與頭 -->
          <circle cx="445" cy="308" r="24"/>
          <circle cx="555" cy="308" r="24"/>
          <circle cx="500" cy="360" r="68"/>
          <ellipse cx="500" cy="380" rx="30" ry="22"/>
          <ellipse cx="500" cy="372" rx="12" ry="8" fill="#1E1B18"/>
          <circle cx="472" cy="348" r="9" fill="#1E1B18"/>
          <circle cx="528" cy="348" r="9" fill="#1E1B18"/>
          <path d="M 488 388 Q 500 398 512 388" fill="none"/>
        </g>
      </svg>
    `
  },
  {
    id: 'butterfly-garden',
    name: '微笑蝴蝶花園',
    emoji: '🦋',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 750">
        <g stroke="#1E1B18" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="#FFFFFF">
          <!-- 左上角大翅膀 -->
          <path d="M 475 275 Q 335 90 185 160 Q 115 205 165 305 Q 225 385 470 355 Z"/>
          <!-- 右上角大翅膀 -->
          <path d="M 525 275 Q 665 90 815 160 Q 885 205 835 305 Q 775 385 530 355 Z"/>
          <!-- 左下角翅膀 -->
          <path d="M 475 355 Q 245 365 215 475 Q 205 565 315 555 Q 425 535 478 415 Z"/>
          <!-- 右下角翅膀 -->
          <path d="M 525 355 Q 755 365 785 475 Q 795 565 685 555 Q 575 535 522 415 Z"/>

          <!-- 翅膀對稱大圓點與愛心裝飾 -->
          <circle cx="285" cy="245" r="52"/>
          <circle cx="715" cy="245" r="52"/>
          <circle cx="315" cy="465" r="38"/>
          <circle cx="685" cy="465" r="38"/>

          <!-- 蝴蝶身體與頭部 -->
          <ellipse cx="500" cy="395" rx="34" ry="128"/>
          <line x1="472" y1="355" x2="528" y2="355" fill="none"/>
          <line x1="468" y1="405" x2="532" y2="405" fill="none"/>
          <line x1="472" y1="455" x2="528" y2="455" fill="none"/>

          <!-- 觸角 -->
          <path d="M 475 210 Q 440 130 400 140" fill="none"/>
          <circle cx="395" cy="142" r="14"/>
          <path d="M 525 210 Q 560 130 600 140" fill="none"/>
          <circle cx="605" cy="142" r="14"/>

          <!-- 可愛大頭 -->
          <circle cx="500" cy="238" r="52"/>
          <circle cx="482" cy="232" r="9" fill="#1E1B18"/>
          <circle cx="518" cy="232" r="9" fill="#1E1B18"/>
          <path d="M 482 256 Q 500 272 518 256" fill="none"/>

          <!-- 底下兩朵大花 -->
          <g>
            <circle cx="150" cy="600" r="24"/>
            <circle cx="192" cy="630" r="24"/>
            <circle cx="175" cy="678" r="24"/>
            <circle cx="125" cy="678" r="24"/>
            <circle cx="108" cy="630" r="24"/>
            <circle cx="150" cy="642" r="26"/>
          </g>
          <g>
            <circle cx="850" cy="600" r="24"/>
            <circle cx="892" cy="630" r="24"/>
            <circle cx="875" cy="678" r="24"/>
            <circle cx="825" cy="678" r="24"/>
            <circle cx="808" cy="630" r="24"/>
            <circle cx="850" cy="642" r="26"/>
          </g>
        </g>
      </svg>
    `
  },
  {
    id: 'happy-train',
    name: '魔法小火車',
    emoji: '🚂',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 750">
        <g stroke="#1E1B18" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="#FFFFFF">
          <!-- 冒出的雲朵泡泡煙 -->
          <circle cx="290" cy="195" r="32"/>
          <circle cx="345" cy="155" r="45"/>
          <circle cx="425" cy="135" r="55"/>
          <circle cx="505" cy="145" r="42"/>

          <!-- 地面鐵軌 -->
          <line x1="35" y1="620" x2="965" y2="620" stroke-width="9"/>
          <rect x="35" y="620" width="930" height="90"/>

          <!-- 火車頭與車廂 -->
          <rect x="575" y="345" width="285" height="205" rx="18"/>
          <rect x="615" y="385" width="85" height="75" rx="10"/>
          <rect x="735" y="385" width="85" height="75" rx="10"/>
          <rect x="530" y="475" width="55" height="22"/>

          <!-- 火車頭駕駛室 -->
          <rect x="370" y="255" width="165" height="295" rx="14"/>
          <path d="M 350 255 L 555 255 L 535 220 L 370 220 Z"/>
          <rect x="405" y="295" width="95" height="85" rx="10"/>

          <!-- 火車頭鍋爐與煙囪 -->
          <rect x="195" y="345" width="175" height="205" rx="18"/>
          <polygon points="245,345 230,245 305,245 290,345"/>
          <polygon points="195,550 135,550 195,475"/>

          <!-- 大車輪 -->
          <circle cx="265" cy="560" r="56"/>
          <circle cx="265" cy="560" r="22"/>
          <circle cx="450" cy="560" r="56"/>
          <circle cx="450" cy="560" r="22"/>
          <circle cx="645" cy="560" r="56"/>
          <circle cx="645" cy="560" r="22"/>
          <circle cx="795" cy="560" r="56"/>
          <circle cx="795" cy="560" r="22"/>
        </g>
      </svg>
    `
  },
  {
    id: 'cute-bunny-cake',
    name: '小兔生日蛋糕',
    emoji: '🎂',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 750">
        <g stroke="#1E1B18" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="#FFFFFF">
          <!-- 彩帶氣球 -->
          <ellipse cx="170" cy="215" rx="58" ry="72"/>
          <path d="M 170 287 Q 155 370 190 440" fill="none"/>
          <ellipse cx="830" cy="215" rx="58" ry="72"/>
          <path d="M 830 287 Q 845 370 810 440" fill="none"/>

          <!-- 蛋糕盤子 -->
          <ellipse cx="500" cy="635" rx="285" ry="38"/>

          <!-- 雙層大蛋糕底層 -->
          <rect x="275" y="455" width="450" height="170" rx="28"/>
          <path d="M 275 495 Q 325 540 375 495 Q 425 540 475 495 Q 525 540 575 495 Q 625 540 675 495 Q 700 520 725 495 L 725 455 L 275 455 Z"/>

          <!-- 上層蛋糕 -->
          <rect x="345" y="325" width="310" height="130" rx="24"/>
          <path d="M 345 365 Q 390 405 435 365 Q 480 405 525 365 Q 570 405 615 365 Q 635 385 655 365 L 655 325 L 345 325 Z"/>

          <!-- 可愛小兔站在蛋糕頂端 -->
          <ellipse cx="458" cy="145" rx="24" ry="72" transform="rotate(-12 458 145)"/>
          <ellipse cx="542" cy="145" rx="24" ry="72" transform="rotate(12 542 145)"/>
          <circle cx="500" cy="255" r="78"/>
          <circle cx="472" cy="245" r="11" fill="#1E1B18"/>
          <circle cx="528" cy="245" r="11" fill="#1E1B18"/>
          <circle cx="475" cy="240" r="4" stroke="none"/>
          <circle cx="531" cy="240" r="4" stroke="none"/>
          <ellipse cx="445" cy="272" rx="14" ry="8"/>
          <ellipse cx="555" cy="272" rx="14" ry="8"/>
          <ellipse cx="500" cy="268" rx="10" ry="7" fill="#1E1B18"/>
          <path d="M 484 285 Q 500 298 516 285" fill="none"/>

          <!-- 蛋糕上的草莓/櫻桃裝飾 -->
          <circle cx="385" cy="312" r="22"/>
          <circle cx="615" cy="312" r="22"/>
          <circle cx="350" cy="570" r="20"/>
          <circle cx="450" cy="570" r="20"/>
          <circle cx="550" cy="570" r="20"/>
          <circle cx="650" cy="570" r="20"/>
        </g>
      </svg>
    `
  },
  {
    id: 'blank-canvas',
    name: '自由白紙畫布',
    emoji: '📄',
    svg: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 750">
        <!-- 空白畫布讓小朋友自由塗鴉 -->
      </svg>
    `
  }
];
