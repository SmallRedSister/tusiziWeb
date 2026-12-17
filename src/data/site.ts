import type { Text } from '../i18n';

const s = (zh: string, tw: string, en: string): Text => ({ 'zh-hans': zh, 'zh-hant': tw, en });

/**
 * 联系邮箱。现在用的是原来官网上的邮箱。
 * 建议换成公司域名邮箱（如 support@tusizi.net，可用 Cloudflare 免费邮件转发），改这一处即可。
 */
export const contactEmail = 'L2279833535@163.com';

/** ICP 备案号。已备案网站必须在首页底部显示，并链接到工信部备案系统，不要删。 */
export const icp = { number: '黔ICP备2021005553号-1', url: 'https://beian.miit.gov.cn/' };

export const slogan = s('做小、做少、做慢', '做小、做少、做慢', 'Small, few, slow');

/** 首页“做小、做少、做慢”三栏 */
export const principles: { word: Text; title: Text; body: Text }[] = [
  {
    word: s('做小', '做小', 'Small'),
    title: s('一个应用，把一件事做好', '一個應用，把一件事做好', 'One app, one job, done well'),
    body: s(
      '每款应用只解决一类问题：看星空、学发音、背日语、随手画。不用注册，打开就能用。',
      '每款應用只解決一類問題：看星空、學發音、背日語、隨手畫。不用註冊，打開就能用。',
      'Each app solves one kind of problem: reading the sky, fixing pronunciation, learning Japanese, sketching. No sign-up; open it and start.',
    ),
  },
  {
    word: s('做少', '做少', 'Few'),
    title: s('少收集，少打扰', '少收集，少打擾', 'Collect less, interrupt less'),
    body: s(
      '我们没有用户账号，学习记录和设置留在你的手机里。不做营销推送，隐私政策和第三方 SDK 都公开列出。',
      '我們沒有使用者帳號，學習紀錄和設定留在你的手機裡。不做行銷推播，隱私政策和第三方 SDK 都公開列出。',
      'We have no user accounts; your progress and settings stay on your phone. No marketing pushes, and every privacy policy and third-party SDK is published.',
    ),
  },
  {
    word: s('做慢', '做慢', 'Slow'),
    title: s('内容慢慢打磨，注明出处', '內容慢慢打磨，註明出處', 'Content refined over time, with sources'),
    body: s(
      '天文数据、课程和词库一点点补充和校对，数字写明来源。一款应用会持续更新很多年，而不是追一阵热点。',
      '天文資料、課程和詞庫一點點補充和校對，數字寫明來源。一款應用會持續更新很多年，而不是追一陣熱點。',
      'Astronomy data, lessons and word lists are added and checked bit by bit, with sources for the numbers. Our apps are maintained for years, not built for a trend.',
    ),
  },
];

export const about = {
  title: s('关于我们', '關於我們', 'About us'),
  lead: s(
    '一家在贵州做移动应用的小公司',
    '一家在貴州做行動應用的小公司',
    'A small mobile app company in Guizhou, China',
  ),
  paragraphs: [
    s(
      '贵州菟丝子科技有限公司是一家独立应用开发公司，开发和维护天文科普、日语和英语学习、绘画类移动应用。',
      '貴州菟絲子科技有限公司是一家獨立應用開發公司，開發和維護天文科普、日語和英語學習、繪畫類行動應用。',
      'Guizhou Cuscuta Science and Technology Co., Ltd. is an independent app developer. We build and maintain mobile apps for astronomy, Japanese and English learning, and drawing.',
    ),
    s(
      '我们的应用都不需要注册账号。每个应用都公开隐私政策，并列出接入的第三方 SDK。',
      '我們的應用都不需要註冊帳號。每個應用都公開隱私政策，並列出接入的第三方 SDK。',
      'None of our apps require an account. Each app publishes its privacy policy and lists the third-party SDKs it uses.',
    ),
    s(
      '我们是一家“AI + 一个人”的公司：用 AI 提高开发效率，把省下来的时间花在产品细节和内容质量上。',
      '我們是一家「AI + 一個人」的公司：用 AI 提高開發效率，把省下來的時間花在產品細節和內容品質上。',
      'We are a one-person company working with AI: AI makes development faster, and the time it saves goes into product details and content quality.',
    ),
  ],
  /** 公司信息。业务范围按公司招牌上的写法。 */
  facts: [
    { label: s('公司名称', '公司名稱', 'Company'), value: s('贵州菟丝子科技有限公司', '貴州菟絲子科技有限公司', 'Guizhou Cuscuta Science and Technology Co., Ltd.') },
    { label: s('所在地', '所在地', 'Location'), value: s('中国贵州', '中國貴州', 'Guizhou, China') },
    {
      label: s('业务范围', '業務範圍', 'Business'),
      value: s(
        '计算机软、硬件技术研发，大数据、物联网领域技术研发',
        '電腦軟、硬體技術研發，大數據、物聯網領域技術研發',
        'Software and hardware R&D; big data and IoT technology R&D',
      ),
    },
  ],
  officePhoto: '/img/about/office.webp',
  officeAlt: s('贵州菟丝子科技有限公司办公室', '貴州菟絲子科技有限公司辦公室', 'Our office'),
  /** 创始人介绍是草稿，用户确认后再定稿。 */
  founder: {
    photo: '/img/about/founder.webp',
    name: s('小红妹', '小紅妹', 'Xiaohongmei'),
    role: s('创始人 · CEO', '創辦人 · CEO', 'Founder & CEO'),
    bio: s(
      '贵州菟丝子科技有限公司创始人，负责产品设计和开发。从樱花日语开始做独立应用，现在主要维护星地图、世说英语、樱花日语和画想家。日常与 AI 协作完成开发、翻译和上架工作。',
      '貴州菟絲子科技有限公司創辦人，負責產品設計和開發。從櫻花日語開始做獨立應用，現在主要維護星地圖、世說英語、櫻花日語和畫想家。日常與 AI 協作完成開發、翻譯和上架工作。',
      'Founder of Guizhou Cuscuta Science and Technology. Designs and builds the products, starting with Sakura Japanese, and now maintains Star Map, World English, Sakura Japanese and ImagiCanvas, working with AI every day on development, translation and store releases.',
    ),
    github: 'https://github.com/SmallRedSister',
  },
};

/** 首页“一个人，加上 AI”一节。不写具体 AI 工具名。 */
export const aiWork = {
  title: s('一个人，加上 AI', '一個人，加上 AI', 'One person, plus AI'),
  lead: s(
    '菟丝子是一家一个人的公司：产品设计、开发、测试、上架和运营都由一个人完成。我们把 AI 当作日常的开发伙伴，它承担大量重复、繁琐的工作，人负责判断和取舍。所以一个人也能同时维护四款应用、三种语言和多个应用商店。',
    '菟絲子是一家一個人的公司：產品設計、開發、測試、上架和營運都由一個人完成。我們把 AI 當作日常的開發夥伴，它承擔大量重複、繁瑣的工作，人負責判斷和取捨。所以一個人也能同時維護四款應用、三種語言和多個應用商店。',
    'Tusizi is a one-person company: product design, development, testing, store releases and operations are all done by one person. AI is our everyday development partner. It takes on the repetitive, tedious work while a person makes the judgment calls. That is how one person can maintain four apps, three languages and several app stores at once.',
  ),
  cards: [
    {
      title: s('写代码，也查代码', '寫程式，也查程式', 'Writing code, and checking it'),
      body: s(
        '新功能的实现、重构旧代码、排查崩溃和兼容问题，AI 参与每一天的开发。每一处改动都经过人工审阅和真机测试才会发布。',
        '新功能的實作、重構舊程式、排查當機和相容問題，AI 參與每一天的開發。每一處改動都經過人工審閱和真機測試才會發布。',
        'Building new features, refactoring old code, tracking down crashes and compatibility issues: AI is part of development every day. Every change is reviewed by a person and tested on real devices before release.',
      ),
    },
    {
      title: s('一次写好，三种语言', '一次寫好，三種語言', 'Written once, in three languages'),
      body: s(
        '应用界面、商店介绍、隐私政策和这个网站都有简体、繁体和英文三个版本。AI 负责翻译初稿，我们按各地的用语习惯校对。',
        '應用介面、商店介紹、隱私政策和這個網站都有簡體、繁體和英文三個版本。AI 負責翻譯初稿，我們按各地的用語習慣校對。',
        'App screens, store listings, privacy policies and this website come in Simplified Chinese, Traditional Chinese and English. AI drafts the translations; we check them against local usage.',
      ),
    },
    {
      title: s('把合规当成日常工作', '把合規當成日常工作', 'Compliance as everyday work'),
      body: s(
        '隐私政策、第三方 SDK 清单、不同应用商店的上架要求，规则多且常常变。AI 帮我们逐条对照代码检查：申请了哪些权限、接入了哪些 SDK、文档写得对不对。',
        '隱私政策、第三方 SDK 清單、不同應用商店的上架要求，規則多且常常變。AI 幫我們逐條對照程式檢查：申請了哪些權限、接入了哪些 SDK、文件寫得對不對。',
        'Privacy policies, SDK lists and app store requirements are many and keep changing. AI helps us check them line by line against the code: which permissions we request, which SDKs we include, and whether the documents match.',
      ),
    },
    {
      title: s('把重复的事交给流程', '把重複的事交給流程', 'Repetitive work becomes a pipeline'),
      body: s(
        '打包不同渠道的安装包、生成商店截图、同步网站和应用里的隐私政策，这些都做成了自动流程。人只需要确认结果。',
        '打包不同渠道的安裝包、產生商店截圖、同步網站和應用裡的隱私政策，這些都做成了自動流程。人只需要確認結果。',
        'Building packages for each store, producing store screenshots, and syncing privacy policies between the website and the apps are all automated. A person only checks the result.',
      ),
    },
  ],
  limitsTitle: s('AI 不做什么', 'AI 不做什麼', 'What AI does not do'),
  limits: [
    {
      title: s('数据和事实由人核对', '資料和事實由人核對', 'People check data and facts'),
      body: s(
        '天文数据、课程和词库都来自公开资料，并注明出处。AI 可以帮忙整理，但数字和事实都要人工核对。',
        '天文資料、課程和詞庫都來自公開資料，並註明出處。AI 可以幫忙整理，但數字和事實都要人工核對。',
        'Astronomy data, lessons and word lists come from public sources and are credited. AI can help organize them, but a person checks every number and fact.',
      ),
    },
    {
      title: s('你的数据不会交给 AI', '你的資料不會交給 AI', 'Your data is not given to AI'),
      body: s(
        '我们没有用户账号，学习记录留在你的手机里。开发时用 AI，不意味着把用户数据交给 AI。',
        '我們沒有使用者帳號，學習紀錄留在你的手機裡。開發時用 AI，不代表把使用者資料交給 AI。',
        'We have no user accounts, and your learning records stay on your phone. Using AI in development does not mean handing user data to AI.',
      ),
    },
    {
      title: s('最后拍板的是人', '最後拍板的是人', 'A person makes the final call'),
      body: s(
        '做什么功能、不做什么功能、什么时候发布，都由人来决定。',
        '做什麼功能、不做什麼功能、什麼時候發布，都由人來決定。',
        'What to build, what to leave out and when to release are always decided by a person.',
      ),
    },
  ],
};
