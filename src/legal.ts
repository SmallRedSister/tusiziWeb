// 应用的法律文档：src/content/legal/<应用>/<语言>/<文档>.md 是唯一的源文件。
// 同一份源文件生成两样东西：
//   1. 官网页面  /<语言>/apps/<应用>/<文档>/（Google Play 版）和 …/<文档>/china/（国内商店版）
//   2. App 内置版 /embed/<应用>/<渠道>/<语言>/<文档>.html，App 用 ./gradlew syncLegal 拉进 assets
//
// 源文件写法：
//   <!-- china --> … <!-- /china -->   只在国内版出现（可以在一行中间用）
//   <!-- play --> … <!-- /play -->     只在 Google Play 版出现
//   {{email}} {{site}}                 联系邮箱、官网
//   {{privacy}} {{sdk}}                指向同一渠道、同一语言的另一份文档

import { marked } from 'marked';
import { contactEmail } from './data/site';
import { langs, type Lang } from './i18n';

export const channels = ['play', 'china'] as const;
export type Channel = (typeof channels)[number];
export const docs = ['privacy', 'sdk'] as const;
export type Doc = (typeof docs)[number];

const sources = import.meta.glob('./content/legal/*/*/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

type Parsed = { app: string; lang: Lang; doc: Doc; raw: string };

const parsed: Parsed[] = Object.entries(sources).map(([path, raw]) => {
  const [, , , app, lang, file] = path.split('/');
  return { app, lang: lang as Lang, doc: file.replace(/\.md$/, '') as Doc, raw };
});

/** 有法律文档的应用。少了某种语言或某份文档时直接构建失败，避免线上缺页。 */
export const legalApps = [...new Set(parsed.map((p) => p.app))];
for (const app of legalApps) {
  for (const lang of langs) {
    for (const doc of docs) {
      if (!parsed.some((p) => p.app === app && p.lang === lang && p.doc === doc)) {
        throw new Error(`缺少法律文档：src/content/legal/${app}/${lang}/${doc}.md`);
      }
    }
  }
}

export type LegalDoc = { title: string; updated: string; html: string };

export type LinkStyle = 'site' | 'embed';

/** 官网上的地址。Google Play 版不带后缀，国内版加 china/。 */
export function sitePath(app: string, lang: Lang, doc: Doc, channel: Channel) {
  return `/${lang}/apps/${app}/${doc}/${channel === 'china' ? 'china/' : ''}`;
}

export function renderLegal(app: string, lang: Lang, doc: Doc, channel: Channel, links: LinkStyle): LegalDoc {
  const source = parsed.find((p) => p.app === app && p.lang === lang && p.doc === doc);
  if (!source) throw new Error(`no legal doc ${app}/${lang}/${doc}`);

  const match = source.raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`front matter missing in ${app}/${lang}/${doc}.md`);
  const meta = Object.fromEntries(
    match[1].split('\n').map((line) => {
      const i = line.indexOf(':');
      return [line.slice(0, i).trim(), line.slice(i + 1).trim()];
    }),
  );

  const other = channel === 'china' ? 'play' : 'china';
  let body = match[2]
    // 去掉另一个渠道的段落，保留本渠道的内容
    .replace(new RegExp(`<!-- ${other} -->[\\s\\S]*?<!-- /${other} -->\\n?`, 'g'), '')
    .replace(new RegExp(`<!-- /?${channel} -->\\n?`, 'g'), '');

  const link = (target: Doc) =>
    links === 'embed' ? `${target}.html` : sitePath(app, lang, target, channel);
  body = body
    .replaceAll('{{email}}', `[${contactEmail}](mailto:${contactEmail})`)
    .replaceAll('{{site}}', '[https://tusizi.net](https://tusizi.net)')
    .replaceAll('{{privacy}}', link('privacy'))
    .replaceAll('{{sdk}}', link('sdk'));

  let html = marked.parse(body, { async: false, gfm: true }) as string;
  // 纯文字网址由 GFM 自动变成链接。表格包一层，窄屏可以横向滚动
  html = html
    .replace(/<table>/g, '<div class="table"><table>')
    .replace(/<\/table>/g, '</table></div>');

  return { title: meta.title, updated: meta.updated, html };
}
