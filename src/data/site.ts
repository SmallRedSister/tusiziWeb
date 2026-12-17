import type { Text } from '../i18n';

/**
 * 联系邮箱。现在用的是原来官网上的邮箱。
 * 建议换成公司域名邮箱（如 support@tusizi.net，可用 Cloudflare 免费邮件转发），改这一处即可。
 */
export const contactEmail = 'L2279833535@163.com';

export const about: { title: Text; paragraphs: Text[] } = {
  title: { 'zh-hans': '关于我们', 'zh-hant': '關於我們', en: 'About us' },
  paragraphs: [
    {
      'zh-hans': '贵州菟丝子科技有限公司是一家位于中国贵州的独立应用开发公司，开发和维护天文科普、日语、英语学习和绘画类移动应用。',
      'zh-hant': '貴州菟絲子科技有限公司是一家位於中國貴州的獨立應用開發公司，開發和維護天文科普、日語、英語學習和繪畫類行動應用。',
      en: 'Guizhou Cuscuta Science and Technology Co., Ltd. is an independent app developer based in Guizhou, China. We build and maintain mobile apps for astronomy, Japanese and English learning, and drawing.',
    },
    {
      'zh-hans': '我们的应用都不需要注册账号。每个应用都公开隐私政策，并列出接入的第三方 SDK。',
      'zh-hant': '我們的應用都不需要註冊帳號。每個應用都公開隱私政策，並列出接入的第三方 SDK。',
      en: 'None of our apps require an account. Each app publishes its privacy policy and lists the third-party SDKs it uses.',
    },
  ],
};

/** ICP 备案号。已备案网站必须在首页底部显示，并链接到工信部备案系统，不要删。 */
export const icp = { number: '黔ICP备2021005553号-1', url: 'https://beian.miit.gov.cn/' };

export const slogan: Text = { 'zh-hans': '做小、做少、做慢', 'zh-hant': '做小、做少、做慢', en: 'Small, few, slow' };
