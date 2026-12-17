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
      '贵州菟丝子科技有限公司创始人，负责产品设计和开发。从樱花日语开始做独立应用，现在主要维护星地图、世说英语、樱花日语和画想家。',
      '貴州菟絲子科技有限公司創辦人，負責產品設計和開發。從櫻花日語開始做獨立應用，現在主要維護星地圖、世說英語、櫻花日語和畫想家。',
      'Founder of Guizhou Cuscuta Science and Technology. Designs and builds the products, starting with Sakura Japanese, and now maintains Star Map, World English, Sakura Japanese and ImagiCanvas.',
    ),
    github: 'https://github.com/SmallRedSister',
  },
};
