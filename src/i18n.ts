// 站点语言与界面文字。页面正文（应用介绍等）在 src/data 里，也按这三种语言写。

export const langs = ['zh-hans', 'zh-hant', 'en'] as const;
export type Lang = (typeof langs)[number];

/** URL 前缀 → HTML lang / hreflang */
export const htmlLang: Record<Lang, string> = {
  'zh-hans': 'zh-CN',
  'zh-hant': 'zh-TW',
  en: 'en',
};

/** 语言切换里显示的名字（用该语言自己的写法） */
export const langLabel: Record<Lang, string> = {
  'zh-hans': '简体中文',
  'zh-hant': '繁體中文',
  en: 'English',
};

export type Text = Record<Lang, string>;

/** 三种语言都要填，少了一种构建时类型检查会报错。 */
export const t = (text: Text, lang: Lang) => text[lang];

export const ui = {
  company: {
    'zh-hans': '贵州菟丝子科技有限公司',
    'zh-hant': '貴州菟絲子科技有限公司',
    en: 'Guizhou Cuscuta Science and Technology Co., Ltd.',
  },
  brand: { 'zh-hans': '菟丝子', 'zh-hant': '菟絲子', en: 'Tusizi' },
  navApps: { 'zh-hans': '应用', 'zh-hant': '應用', en: 'Apps' },
  navAbout: { 'zh-hans': '关于我们', 'zh-hant': '關於我們', en: 'About' },
  language: { 'zh-hans': '语言', 'zh-hant': '語言', en: 'Language' },
  skip: { 'zh-hans': '跳到正文', 'zh-hant': '跳到正文', en: 'Skip to content' },
  heroTitle: {
    'zh-hans': '做小而好用的学习与科普应用',
    'zh-hant': '做小而好用的學習與科普應用',
    en: 'Small, useful apps for learning and curiosity',
  },
  heroBody: {
    'zh-hans': '我们是一家独立的移动应用公司，专注天文科普和语言学习。不用注册，打开就能用。',
    'zh-hant': '我們是一家獨立的行動應用公司，專注天文科普和語言學習。不用註冊，打開就能用。',
    en: 'We are an independent mobile app studio focused on astronomy and language learning. No sign-up needed: open the app and start.',
  },
  heroCta: { 'zh-hans': '看看我们的应用', 'zh-hant': '看看我們的應用', en: 'See our apps' },
  appsTitle: { 'zh-hans': '我们的应用', 'zh-hant': '我們的應用', en: 'Our apps' },
  appMore: { 'zh-hans': '了解更多', 'zh-hant': '了解更多', en: 'Learn more' },
  features: { 'zh-hans': '主要功能', 'zh-hant': '主要功能', en: 'Features' },
  download: { 'zh-hans': '下载', 'zh-hant': '下載', en: 'Download' },
  downloadNote: {
    'zh-hans': '部分应用商店没有网页链接，请在商店里搜索应用名称。',
    'zh-hant': '部分應用商店沒有網頁連結，請在商店裡搜尋應用名稱。',
    en: 'Some stores have no web link. Search for the app name in the store.',
  },
  chineseOnly: {
    'zh-hans': '',
    'zh-hant': '此應用介面為簡體中文。',
    en: 'This app is available in Chinese only.',
  },
  legal: { 'zh-hans': '隐私与条款', 'zh-hant': '隱私與條款', en: 'Privacy & terms' },
  privacy: { 'zh-hans': '隐私政策', 'zh-hant': '隱私政策', en: 'Privacy policy' },
  contactTitle: { 'zh-hans': '联系我们', 'zh-hant': '聯絡我們', en: 'Contact' },
  contactBody: {
    'zh-hans': '应用问题、合作或版权事宜，请发邮件给我们。',
    'zh-hant': '應用問題、合作或版權事宜，請寄電子郵件給我們。',
    en: 'For app support, partnerships or copyright matters, email us.',
  },
  allRights: { 'zh-hans': '保留所有权利', 'zh-hant': '保留所有權利', en: 'All rights reserved' },
  terms: { 'zh-hans': '用户协议', 'zh-hant': '使用者協議', en: 'Terms of use' },
  sdkList: { 'zh-hans': '第三方 SDK 清单', 'zh-hant': '第三方 SDK 清單', en: 'Third-party SDK list' },
  updated: { 'zh-hans': '更新日期', 'zh-hant': '更新日期', en: 'Last updated' },
  playVersion: {
    'zh-hans': 'Google Play 和海外版',
    'zh-hant': 'Google Play 和海外版',
    en: 'Google Play and international version',
  },
  chinaVersion: {
    'zh-hans': '中国大陆应用商店版',
    'zh-hant': '中國大陸應用商店版',
    en: 'Mainland China app store version',
  },
  iosVersion: { 'zh-hans': 'iOS 版（App Store）', 'zh-hant': 'iOS 版（App Store）', en: 'iOS version (App Store)' },
  versionNote: {
    'zh-hans': '本应用在不同应用商店的功能和广告服务不同，各个版本的文档分开列出。',
    'zh-hant': '本應用在不同應用商店的功能和廣告服務不同，各個版本的文件分開列出。',
    en: 'Features and ad services differ between app stores, so each version has its own document.',
  },
  thisPage: { 'zh-hans': '本页', 'zh-hant': '本頁', en: 'This page' },
  otherVersion: { 'zh-hans': '其他版本', 'zh-hant': '其他版本', en: 'Other versions' },
  navPrinciples: { 'zh-hans': '理念', 'zh-hant': '理念', en: 'Principles' },
  navContact: { 'zh-hans': '联系', 'zh-hant': '聯絡', en: 'Contact' },
  heroEyebrow: { 'zh-hans': '贵州菟丝子科技有限公司', 'zh-hant': '貴州菟絲子科技有限公司', en: 'Guizhou Cuscuta Science and Technology' },
  heroContact: { 'zh-hans': '联系我们', 'zh-hant': '聯絡我們', en: 'Contact us' },
  productsKicker: { 'zh-hans': '产品', 'zh-hant': '產品', en: 'Products' },
  productsBody: {
    'zh-hans': '四款应用，覆盖天文科普、英语发音、日语入门和手机绘画。全部免费下载，不需要注册。',
    'zh-hant': '四款應用，涵蓋天文科普、英語發音、日語入門和手機繪畫。全部免費下載，不需要註冊。',
    en: 'Four apps for astronomy, English pronunciation, beginner Japanese and drawing. All free to download, no account needed.',
  },
  principlesKicker: { 'zh-hans': '我们怎么做产品', 'zh-hant': '我們怎麼做產品', en: 'How we build' },
  aboutKicker: { 'zh-hans': '公司', 'zh-hant': '公司', en: 'Company' },
  founderKicker: { 'zh-hans': '创始人', 'zh-hant': '創辦人', en: 'Founder' },
  ctaTitle: { 'zh-hans': '有问题，或者想合作？', 'zh-hant': '有問題，或者想合作？', en: 'Questions or partnership ideas?' },
  ctaButton: { 'zh-hans': '给我们写邮件', 'zh-hant': '寫信給我們', en: 'Email us' },
  footProducts: { 'zh-hans': '产品', 'zh-hant': '產品', en: 'Products' },
  footCompany: { 'zh-hans': '公司', 'zh-hant': '公司', en: 'Company' },
  footLegal: { 'zh-hans': '隐私与条款', 'zh-hant': '隱私與條款', en: 'Legal' },
  footBlurb: {
    'zh-hans': '做小而好用的学习与科普应用。',
    'zh-hant': '做小而好用的學習與科普應用。',
    en: 'Small, useful apps for learning and curiosity.',
  },
  aiKicker: { 'zh-hans': '我们怎么工作', 'zh-hant': '我們怎麼工作', en: 'How we work' },
  getApp: { 'zh-hans': '下载渠道', 'zh-hant': '下載渠道', en: 'Where to get it' },
  backHome: { 'zh-hans': '返回首页', 'zh-hant': '返回首頁', en: 'Back to home' },
} satisfies Record<string, Text>;
