// 应用的法律文档：src/content/legal/<应用>/<语言>/<文档>.md 是唯一的源文件。
// 同一份源文件生成两样东西：
//   1. 官网页面  /<语言>/apps/<应用>/<文档>/（Google Play 版）、…/<文档>/china/（国内商店版）、…/<文档>/ios/（App Store 版）
//   2. App 内置版 /embed/<应用>/<渠道>/<语言>/<文档>.html，App 用 ./gradlew syncLegal 拉进 assets
//
// 源文件写法：
//   <!-- china --> … <!-- /china -->   只在国内版出现（可以在一行中间用）
//   <!-- play --> … <!-- /play -->     只在 Google Play 版出现
//   privacy.ios.md、sdk.ios.md         iOS 版和 Android 版差别大，单独写一份；有这种文件的应用才有 iOS 版
//   terms.md、terms.ios.md             用户协议，可以没有
//   {{email}} {{site}}                 联系邮箱、官网
//   {{privacy}} {{sdk}} {{terms}}      指向同一渠道、同一语言的另一份文档

import { marked } from 'marked';
import { contactEmail } from './data/site';
import { langs, type Lang } from './i18n';

export const channels = ['play', 'china', 'ios'] as const;
export type Channel = (typeof channels)[number];
const docs = ['privacy', 'sdk', 'terms'] as const;
export type Doc = (typeof docs)[number];

const sources = import.meta.glob('./content/legal/*/*/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

type Parsed = { app: string; lang: Lang; doc: Doc; channel?: Channel; raw: string };

const parsed: Parsed[] = Object.entries(sources).map(([path, raw]) => {
  const [, , , app, lang, file] = path.split('/');
  const [doc, channel] = file.replace(/\.md$/, '').split('.');
  return { app, lang: lang as Lang, doc: doc as Doc, channel: channel as Channel | undefined, raw };
});

/** 有法律文档的应用。少了某种语言或某份文档时直接构建失败，避免线上缺页。 */
export const legalApps = [...new Set(parsed.map((p) => p.app))];

/** 这个应用有哪几个版本的文档。写了 *.ios.md 的才有 iOS 版，写了不带后缀的才有 Google Play 版和国内版。 */
export const channelsOf = (app: string): Channel[] =>
  channels.filter((c) => parsed.some((p) => p.app === app && p.channel === (c === 'ios' ? c : undefined)));

/** 这个应用有哪几份文档。隐私政策和 SDK 清单一定要有，用户协议可以没有。 */
export const docsOf = (app: string): Doc[] =>
  docs.filter((doc) => doc !== 'terms' || parsed.some((p) => p.app === app && p.doc === doc));

for (const app of legalApps) {
  for (const channel of new Set(channelsOf(app).map((c) => (c === 'ios' ? c : undefined)))) {
    for (const lang of langs) {
      for (const doc of docsOf(app)) {
        if (!parsed.some((p) => p.app === app && p.lang === lang && p.doc === doc && p.channel === channel)) {
          throw new Error(`缺少法律文档：src/content/legal/${app}/${lang}/${doc}${channel ? `.${channel}` : ''}.md`);
        }
      }
    }
  }
}

export type LegalDoc = { title: string; updated: string; html: string };

export type LinkStyle = 'site' | 'embed';

/** 官网上的地址。Google Play 版不带后缀，国内版加 china/，App Store 版加 ios/。 */
export function sitePath(app: string, lang: Lang, doc: Doc, channel: Channel) {
  return `/${lang}/apps/${app}/${doc}/${channel === 'play' ? '' : `${channel}/`}`;
}

export function renderLegal(app: string, lang: Lang, doc: Doc, channel: Channel, links: LinkStyle): LegalDoc {
  const own = (c?: Channel) => parsed.find((p) => p.app === app && p.lang === lang && p.doc === doc && p.channel === c);
  const source = own(channel) ?? own();
  if (!source) throw new Error(`no legal doc ${app}/${lang}/${doc}`);

  const match = source.raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`front matter missing in ${app}/${lang}/${doc}.md`);
  const meta = Object.fromEntries(
    match[1].split('\n').map((line) => {
      const i = line.indexOf(':');
      return [line.slice(0, i).trim(), line.slice(i + 1).trim()];
    }),
  );

  let body = match[2].replace(new RegExp(`<!-- /?${channel} -->\\n?`, 'g'), '');
  // 去掉其他渠道的段落，保留本渠道的内容
  for (const other of channels) {
    if (other !== channel) body = body.replace(new RegExp(`<!-- ${other} -->[\\s\\S]*?<!-- /${other} -->\\n?`, 'g'), '');
  }

  const link = (target: Doc) =>
    links === 'embed' ? `${target}.html` : sitePath(app, lang, target, channel);
  body = body
    .replaceAll('{{email}}', `[${contactEmail}](mailto:${contactEmail})`)
    .replaceAll('{{site}}', '[https://tusizi.net](https://tusizi.net)')
    .replaceAll('{{privacy}}', link('privacy'))
    .replaceAll('{{sdk}}', link('sdk'))
    .replaceAll('{{terms}}', link('terms'));

  let html = marked.parse(body, { async: false, gfm: true }) as string;
  // 纯文字网址由 GFM 自动变成链接。表格包一层，窄屏可以横向滚动
  html = html
    .replace(/<table>/g, '<div class="table"><table>')
    .replace(/<\/table>/g, '</table></div>');

  return { title: meta.title, updated: meta.updated, html };
}
