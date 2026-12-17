import type { Text } from '../i18n';

export type Store = { name: Text; url?: string };

export type App = {
  slug: string;
  icon: string;
  name: Text;
  tagline: Text;
  intro: Text;
  /** 首页展示用的三条亮点，短一些 */
  highlights: Text[];
  /** 应用页的完整功能列表 */
  features: Text[];
  /** 品牌色：首页展示区和应用页头部的底色 */
  accent: { from: string; to: string };
  /** 手机截图（竖屏，9:20），没有就用图标展示 */
  shots: string[];
  /** 应用界面只有简体中文时为 true，英文、繁体页会加一句提示。 */
  chineseOnly: boolean;
  stores: Store[];
  /** 还没把法律文档搬到 src/content/legal/<slug>/ 的应用，填旧的隐私政策地址。搬过来之后删掉这一项。 */
  privacyUrl?: string;
};

const s = (zh: string, tw: string, en: string): Text => ({ 'zh-hans': zh, 'zh-hant': tw, en });

const store = {
  huawei: s('华为应用市场', '華為應用市場', 'Huawei AppGallery'),
  xiaomi: s('小米应用商店', '小米應用商店', 'Xiaomi GetApps'),
  vivo: s('vivo 应用商店', 'vivo 應用商店', 'vivo App Store'),
  oppo: s('OPPO 软件商店', 'OPPO 軟體商店', 'OPPO App Market'),
  honor: s('荣耀应用市场', '榮耀應用市場', 'Honor App Market'),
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
    highlights: [
      s('按你的位置，算出今晚行星的方向和高度', '按你的位置，算出今晚行星的方向和高度', 'Planet directions and altitudes for your location tonight'),
      s('5044 颗恒星、88 星座、312 个中国星官，离线可用', '5044 顆恆星、88 星座、312 個中國星官，離線可用', '5,044 stars, 88 constellations, 312 Chinese asterisms, offline'),
      s('巡天实拍、实时云图、空间站过境和整个地球', '巡天實拍、即時雲圖、太空站過境和整個地球', 'Survey images, live clouds, space station passes, the whole Earth'),
    ],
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
    accent: { from: '#0b1030', to: '#1d2a6b' },
    shots: ['/img/shots/starmap-home.webp', '/img/shots/starmap-dome.webp', '/img/shots/starmap-m31.webp'],
    chineseOnly: false,
    stores: [
      { name: store.huawei, url: 'https://appgallery.huawei.com/app/C106452101' },
      { name: store.coolapk, url: 'https://www.coolapk.com/apk/295344' },
      { name: store.xiaomi },
      { name: store.baidu },
    ],
  },
  {
    slug: 'english',
    icon: '/img/apps/english.png',
    name: s('世说英语', '世說英語', 'World English'),
    tagline: s(
      '看词会读，听音会拼。每天 6 分钟，重建你的英语发音。',
      '看詞會讀，聽音會拼。每天 6 分鐘，重建你的英語發音。',
      'Read any word, spell what you hear. Six minutes a day to rebuild your English pronunciation.',
    ),
    intro: s(
      '世说英语给想把发音补回来的成年人：从 26 个字母的发音开始，把音标和自然拼读串成一条完整的学习路线，每天一课，约 6 分钟。',
      '世說英語給想把發音補回來的成年人：從 26 個字母的發音開始，把音標和自然拼讀串成一條完整的學習路線，每天一課，約 6 分鐘。',
      'World English is for adults who want to fix their pronunciation. It starts from the sounds of the 26 letters and links phonetics and phonics into one path: one lesson a day, about six minutes.',
    ),
    highlights: [
      s('95 课系统课程，每课四步：预览、声音卡、短句、小测', '95 課系統課程，每課四步：預覽、聲音卡、短句、小測', '95 lessons, four steps each: preview, sound card, sentence, quiz'),
      s('48 个音标配口型图，107 条自然拼读规则', '48 個音標配口型圖，107 條自然拼讀規則', '48 IPA sounds with mouth diagrams and 107 phonics rules'),
      s('任意单词一键拆读，告诉你每个字母块读什么', '任意單詞一鍵拆讀，告訴你每個字母塊讀什麼', 'Break down any word into the sound of each letter group'),
    ],
    features: [
      s('每天一课：95 课从字母发音、短元音到长元音和字母组合，循序渐进', '每天一課：95 課從字母發音、短元音到長元音和字母組合，循序漸進', 'A lesson a day: 95 lessons from letter sounds and short vowels to long vowels and letter teams'),
      s('48 个音标：口型示意图、舌位唇形要点、例词发音和常见拼写', '48 個音標：口型示意圖、舌位唇形要點、例詞發音和常見拼寫', '48 IPA sounds: mouth diagrams, tongue and lip tips, example words and common spellings'),
      s('107 条自然拼读规则，分 16 类，每条配例词和发音', '107 條自然拼讀規則，分 16 類，每條配例詞和發音', '107 phonics rules in 16 groups, each with examples and audio'),
      s('单词拆读：输入任意单词，逐个字母块告诉你读什么音、为什么这么读', '單詞拆讀：輸入任意單詞，逐個字母塊告訴你讀什麼音、為什麼這麼讀', 'Word decoder: type any word to see what each letter group says and why'),
      s('查词与背词：英美音标、双语例句、词根词缀、词书和错词本', '查詞與背詞：英美音標、雙語例句、詞根詞綴、詞書和錯詞本', 'Dictionary and word lists: UK/US pronunciation, bilingual examples, roots and affixes, review lists'),
      s('无需注册，课程随安装包提供，大部分功能可离线使用', '無需註冊，課程隨安裝包提供，大部分功能可離線使用', 'No sign-up; lessons ship with the app and most features work offline'),
    ],
    accent: { from: '#14213d', to: '#2b3a67' },
    shots: ['/img/shots/english-home.webp', '/img/shots/english-lesson_card.webp', '/img/shots/english-ipa_detail.webp'],
    chineseOnly: true,
    stores: [
      { name: store.huawei, url: 'https://appgallery.huawei.com/app/C104140865' },
      { name: store.xiaomi },
      { name: store.oppo },
      { name: store.vivo, url: 'https://info.appstore.vivo.com.cn/detail/3082490' },
      { name: store.honor },
      { name: store.tencent },
    ],
  },
  {
    slug: 'sakura',
    icon: '/img/apps/sakura.png',
    name: s('樱花日语', '櫻花日語', 'Sakura Japanese'),
    tagline: s(
      '日语入门、词本与每日学习计划。今天学什么，打开就知道。',
      '日語入門、詞本與每日學習計畫。今天學什麼，打開就知道。',
      'Japanese for beginners, with a word book and a daily study plan.',
    ),
    intro: s(
      '樱花日语帮你从五十音开始，把教材词汇、分级单词、听读和翻译放进一个每天能执行的学习计划里。',
      '櫻花日語幫你從五十音開始，把教材詞彙、分級單字、聽讀和翻譯放進一個每天能執行的學習計畫裡。',
      'Sakura Japanese starts you with kana and puts textbook vocabulary, JLPT word lists, listening, reading and translation into a plan you can follow every day.',
    ),
    highlights: [
      s('学习计划：按你每天的时间排好今天的一小步', '學習計畫：按你每天的時間排好今天的一小步', 'A study plan that fits the time you have each day'),
      s('花间词本：遇到的词留在手机里，按记忆复习', '花間詞本：遇到的詞留在手機裡，按記憶複習', 'A word book on your phone, reviewed by memory curve'),
      s('五十音、教材词库、N1–N5、翻译注音', '五十音、教材詞庫、N1–N5、翻譯注音', 'Kana, textbook vocabulary, JLPT N1–N5, translation with furigana'),
    ],
    features: [
      s('学习计划：按每天可学的时间排出今天的任务，到点提醒', '學習計畫：按每天可學的時間排出今天的任務，到點提醒', 'Study plan: today’s tasks based on the time you have, with reminders'),
      s('花间词本：单词、释义、例句和进度保存在本机，按遗忘复习', '花間詞本：單字、釋義、例句和進度保存在本機，按遺忘複習', 'Word book: words, meanings, examples and progress stay on your phone, reviewed before you forget'),
      s('语法单词：常见教材按课查词，N1–N5 分级，语法整理和高频动词', '文法單字：常見教材按課查詞，N1–N5 分級，文法整理和高頻動詞', 'Grammar and vocabulary: textbook lessons, JLPT N1–N5 levels, grammar notes and common verbs'),
      s('听力阅读：每日一句、常用短句、阅读和听力素材', '聽力閱讀：每日一句、常用短句、閱讀和聽力素材', 'Listening and reading: a daily sentence, common phrases and practice material'),
      s('五十音：平假名、片假名的发音和笔顺，跟读和小练习', '五十音：平假名、片假名的發音和筆順，跟讀和小練習', 'Kana: hiragana and katakana sounds and stroke order, with practice'),
      s('翻译：中日英互译，日文可显示假名注音并朗读', '翻譯：中日英互譯，日文可顯示假名注音並朗讀', 'Translation between Chinese, Japanese and English, with furigana and audio'),
    ],
    accent: { from: '#f6d7de', to: '#e9a3b3' },
    shots: [],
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
    slug: 'paintingboard',
    icon: '/img/apps/paintingboard.png',
    name: s('画想家', '畫想家', 'ImagiCanvas'),
    tagline: s(
      '轻巧的手机画板：绘图、练字、涂鸦都能做。',
      '輕巧的手機畫板：繪圖、練字、塗鴉都能做。',
      'A light drawing board for sketching, handwriting practice and doodles.',
    ),
    intro: s(
      '画想家是一款占用空间小的手机绘画板，适合随手画、练签名和在照片上涂鸦。',
      '畫想家是一款佔用空間小的手機繪畫板，適合隨手畫、練簽名和在照片上塗鴉。',
      'ImagiCanvas is a small drawing app for quick sketches, signature practice and doodling on photos.',
    ),
    highlights: [
      s('曲线、直线和各种形状，保存后可以继续编辑', '曲線、直線和各種形狀，儲存後可以繼續編輯', 'Curves, lines and shapes; reopen saved work to keep editing'),
      s('空白和田字格两种纸，练签名、练字', '空白和田字格兩種紙，練簽名、練字', 'Blank and grid paper for handwriting practice'),
      s('上百种贴图，在照片上涂鸦、填色、加文字', '上百種貼圖，在照片上塗鴉、填色、加文字', 'Hundreds of stickers, doodles, fill and text on photos'),
    ],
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
    accent: { from: '#2d2a4a', to: '#6a4c93' },
    shots: [],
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
