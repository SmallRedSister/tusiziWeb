// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 三种语言都带前缀：/zh-hans/、/zh-hant/、/en/。根路径 / 按浏览器语言跳转（见 src/pages/index.astro）。
export default defineConfig({
  site: 'https://tusizi.net',
  trailingSlash: 'always',
  build: { format: 'directory' },
  i18n: {
    defaultLocale: 'zh-hans',
    locales: ['zh-hans', 'zh-hant', 'en'],
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
  integrations: [
    sitemap({
      // 旧网址跳转页和樱花日语分享页不进站点地图
      filter: (page) => /\/(zh-hans|zh-hant|en)\//.test(page),
      i18n: {
        defaultLocale: 'zh-hans',
        locales: { 'zh-hans': 'zh-CN', 'zh-hant': 'zh-TW', en: 'en' },
      },
    }),
  ],
});
