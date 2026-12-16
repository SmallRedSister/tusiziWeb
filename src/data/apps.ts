import type { Text } from '../i18n';

export type Store = { name: Text; url?: string };

export type App = {
  slug: string;
  icon: string;
  name: Text;
  tagline: Text;
  intro: Text;
  features: Text[];
  /** 应用界面只有简体中文时为 true，英文、繁体页会加一句提示。 */
  chineseOnly: boolean;
  stores: Store[];
  /** 暂时还是旧博客上的地址。第二步会换成本站的 /<lang>/<slug>/privacy/。 */
  privacyUrl?: string;
};

const s = (zh: string, tw: string, en: string): Text => ({ 'zh-hans': zh, 'zh-hant': tw, en });

const store = {
  huawei: s('华为应用市场', '華為應用市場', 'Huawei AppGallery'),
  xiaomi: s('小米应用商店', '小米應用商店', 'Xiaomi GetApps'),
  vivo: s('vivo 应用商店', 'vivo 應用商店', 'vivo App Store'),
  coolapk: s('酷安', '酷安', 'Coolapk'),
  baidu: s('百度手机助手', '百度手機助手', 'Baidu Mobile Assistant'),
  tencent: s('应用宝', '應用寶', 'Tencent MyApp'),
};

export const apps: App[] = [
  {
    slug: 'starmap',
    icon: '/img/apps/starmap.png',
    name: s('星地图', '星地圖', 'Star Map'),
    tagline: s(
      '看今晚的星空，查天体实拍和观看时间，从地球一路逛到深空。',
      '看今晚的星空，查天體實拍和觀看時間，從地球一路逛到深空。',
      "See tonight's sky, real images of what's up there, and when to look.",
    ),
    intro: s(
      '星地图是一款以地球为起点、带你逛宇宙的天文科普应用。不用注册，打开就能看。',
      '星地圖是一款以地球為起點、帶你逛宇宙的天文科普應用。不用註冊，打開就能看。',
      'Star Map starts on Earth and takes you out into the universe. No account needed.',
    ),
    features: [
      s(
        '今晚看什么：按你的位置算出行星的方向和高度、月相，每天一张 NASA 天文图',
        '今晚看什麼：按你的位置算出行星的方向和高度、月相，每天一張 NASA 天文圖',
        "What's up tonight: planet direction and altitude for your location, the Moon's phase, and a NASA picture every day",
      ),
      s(
        '头顶的星空：5044 颗恒星、110 个梅西耶天体、88 星座和 312 个中国星官，离线可用',
        '頭頂的星空：5044 顆恆星、110 個梅西耶天體、88 星座和 312 個中國星官，離線可用',
        'The sky above you: 5,044 stars, 110 Messier objects, 88 constellations and 312 Chinese asterisms, all offline',
      ),
      s(
        '天文数据库：按名称或编号查天体，看巡天实拍和升落时间，一键在星空中定位',
        '天文資料庫：按名稱或編號查天體，看巡天實拍和升落時間，一鍵在星空中定位',
        'Object catalog: search by name or number, view survey images and rise times, and find it in the sky',
      ),
      s(
        '太阳系与月球：每个天体一张卡片，月相、月出月落、月食和登月任务',
        '太陽系與月球：每個天體一張卡片，月相、月出月落、月食和登月任務',
        'Solar system and Moon: a card for every world, plus phases, moonrise, eclipses and landing missions',
      ),
      s(
        '地球：实时云图、空间站过境、地震、台风路径和深空拍到的整个地球',
        '地球：即時雲圖、太空站過境、地震、颱風路徑和深空拍到的整個地球',
        'Earth: cloud maps, space station passes, earthquakes, typhoon tracks and whole-Earth photos',
      ),
    ],
    chineseOnly: false,
    stores: [
      { name: store.huawei, url: 'https://appgallery.huawei.com/app/C106452101' },
      { name: store.coolapk, url: 'https://www.coolapk.com/apk/295344' },
      { name: store.xiaomi },
      { name: store.baidu },
    ],
    privacyUrl: 'https://liaichuan.com/2022/05/13/StarMapPrivacyPolicy/',
  },
  {
    slug: 'sakura',
    icon: '/img/apps/sakura.png',
    name: s('樱花日语', '櫻花日語', 'Sakura Japanese'),
    tagline: s(
      '五十音、单词、语法，日语入门慢慢来。',
      '五十音、單字、文法，日語入門慢慢來。',
      'Kana, vocabulary and grammar for Japanese beginners.',
    ),
    intro: s(
      '樱花日语是一个简单的日语学习和单词记忆应用，收录了常见日语教材的词库，帮初学者从五十音开始。',
      '櫻花日語是一個簡單的日語學習和單字記憶應用，收錄了常見日語教材的詞庫，幫初學者從五十音開始。',
      'Sakura Japanese is a simple app for learning Japanese and memorizing words. It includes vocabulary from popular textbooks and starts beginners with kana.',
    ),
    features: [
      s(
        '五十音图：平假名、片假名的发音和笔顺，分清音、浊音、拗音',
        '五十音圖：平假名、片假名的發音和筆順，分清音、濁音、拗音',
        'Kana chart: hiragana and katakana with audio and stroke order',
      ),
      s(
        '单词：新版标准日本语、大家的日本语、新编日语等教材词库，可以点读',
        '單字：新版標準日本語、大家的日本語、新編日語等教材詞庫，可以點讀',
        'Vocabulary from popular Japanese textbooks, with audio for every word',
      ),
      s(
        '语法：新标准日语初、中、高级语法总结',
        '文法：新標準日語初、中、高級文法總結',
        'Grammar notes for beginner, intermediate and advanced levels',
      ),
      s(
        '练习：假名小游戏、N1 单词训练、听力和动漫经典台词',
        '練習：假名小遊戲、N1 單字訓練、聽力和動漫經典台詞',
        'Practice: kana games, JLPT N1 vocabulary drills, listening and anime lines',
      ),
    ],
    chineseOnly: true,
    stores: [
      { name: store.huawei },
      { name: store.xiaomi, url: 'https://app.mi.com/details?id=com.youqian.cherryblossomsassistant' },
      { name: store.vivo, url: 'https://info.appstore.vivo.com.cn/detail/2759306' },
      { name: store.coolapk, url: 'https://www.coolapk.com/apk/238878' },
      { name: store.baidu, url: 'https://shouji.baidu.com/software/27086924.html' },
    ],
    privacyUrl:
      'https://liaichuan.com/2019/07/25/%E6%A8%B1%E8%8A%B1%E6%97%A5%E8%AF%AD%E5%AE%98%E6%96%B9%E9%9A%90%E7%A7%81%E5%A3%B0%E6%98%8E/',
  },
  {
    slug: 'english',
    icon: '/img/apps/english.png',
    name: s('世说英语', '世說英語', 'World English'),
    tagline: s(
      '音标、查词、翻译和考试词库，随时随地免费学英语。',
      '音標、查詞、翻譯和考試詞庫，隨時隨地免費學英語。',
      'Phonetics, dictionary, translation and exam word lists, free.',
    ),
    intro: s(
      '世说英语是一款免费的英语学习应用，从国际音标到四六级、考研、雅思和托福词汇都能练。',
      '世說英語是一款免費的英語學習應用，從國際音標到四六級、考研、雅思和托福詞彙都能練。',
      'World English is a free English learning app for Chinese speakers, from phonetic symbols to CET, IELTS and TOEFL vocabulary.',
    ),
    features: [
      s('国际音标：48 个音标的发音方法和规则', '國際音標：48 個音標的發音方法和規則', 'All 48 IPA sounds with pronunciation tips'),
      s('查词和双语互译，带单词发音', '查詞和雙語互譯，帶單字發音', 'Dictionary and bilingual translation with audio'),
      s(
        '核心词库：中考、高考、四六级、考研、专四专八、雅思、托福',
        '核心詞庫：中考、高考、四六級、考研、專四專八、雅思、托福',
        'Word lists for school exams, CET-4/6, postgraduate exams, IELTS and TOEFL',
      ),
      s('专项训练：选词、听音选意和拼写', '專項訓練：選詞、聽音選意和拼寫', 'Drills: word choice, listening and spelling'),
    ],
    chineseOnly: true,
    stores: [
      { name: store.huawei, url: 'https://appgallery.huawei.com/app/C104140865' },
      { name: store.vivo, url: 'https://info.appstore.vivo.com.cn/detail/3082490' },
      { name: store.xiaomi },
      { name: store.baidu },
    ],
  },
  {
    slug: 'paintingboard',
    icon: '/img/apps/paintingboard.png',
    name: s('画想家', '畫想家', 'Sketch Dreamer'),
    tagline: s(
      '轻巧的手机画板：绘图、练字、涂鸦都能做。',
      '輕巧的手機畫板：繪圖、練字、塗鴉都能做。',
      'A light drawing board for sketching, handwriting practice and doodles.',
    ),
    intro: s(
      '画想家是一款占用空间小的手机绘画板，适合随手画、练签名和在照片上涂鸦。',
      '畫想家是一款佔用空間小的手機繪畫板，適合隨手畫、練簽名和在照片上塗鴉。',
      'Sketch Dreamer is a small drawing app for quick sketches, signature practice and doodling on photos.',
    ),
    features: [
      s(
        '画板：曲线、直线、矩形、圆形和多边形，可设颜色和粗细，保存后可继续编辑',
        '畫板：曲線、直線、矩形、圓形和多邊形，可設顏色和粗細，儲存後可繼續編輯',
        'Drawing: curves, lines and shapes with custom color and width; reopen saved work to keep editing',
      ),
      s('练习签字：空白和田字格两种书写纸', '練習簽字：空白和田字格兩種書寫紙', 'Handwriting practice on blank or grid paper'),
      s(
        '涂鸦：上百种贴图，用照片作背景，区域填色和文字',
        '塗鴉：上百種貼圖，用照片作背景，區域填色和文字',
        'Doodles: hundreds of stickers, photo backgrounds, fill and text tools',
      ),
    ],
    chineseOnly: true,
    stores: [
      { name: store.huawei, url: 'https://appgallery.huawei.com/app/C102380885' },
      { name: store.xiaomi, url: 'https://app.mi.com/details?id=com.youqian.paintingboard' },
      { name: store.vivo, url: 'https://info.appstore.vivo.com.cn/detail/2894703' },
      { name: store.coolapk, url: 'https://www.coolapk.com/apk/239642' },
      { name: store.tencent, url: 'https://sj.qq.com/appdetail/com.youqian.paintingboard' },
    ],
  },
];
